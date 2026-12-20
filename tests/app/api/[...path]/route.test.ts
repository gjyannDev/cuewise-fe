import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  ANSWER_TIMEOUT_MS,
  SPEECH_FORWARD_TIMEOUT_MS,
} from "@/modules/interviews/constants";
import { errorBody } from "@tests/helpers/axios";
import { cookieJar } from "@tests/helpers/cookie-jar";
import { openStream, sseFrame, streamOf } from "@tests/helpers/sse";

vi.mock(
  "next/headers",
  async () => (await import("@tests/helpers/cookie-jar")).nextHeadersMock,
);

const { GET, POST, DELETE } = await import("@/app/api/[...path]/route");

const BACKEND = "http://backend.test/api/v1";
const fetchMock = vi.fn<typeof fetch>();

const ctx = (...path: string[]) => ({ params: Promise.resolve({ path }) });
const jsonResponse = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
const sentRequest = () => {
  const [url, init] = fetchMock.mock.calls[0];
  return {
    url: String(url),
    init: init as RequestInit,
    headers: new Headers(init?.headers),
  };
};

beforeEach(() => {
  cookieJar.reset();
  vi.stubEnv("API_URL", BACKEND);
  vi.stubGlobal("fetch", fetchMock);
});

describe("/api/[...path] forwarder", () => {
  it("forwards GET with the query string and the cookie's token as a bearer header", async () => {
    cookieJar.store.set("access_token", { value: "cookie-token" });
    fetchMock.mockResolvedValueOnce(jsonResponse(200, { items: [] }));

    const response = await GET(
      new Request("http://localhost/api/users?limit=5&offset=10"),
      ctx("users"),
    );

    const sent = sentRequest();
    expect(sent.url).toBe(`${BACKEND}/users?limit=5&offset=10`);
    expect(sent.init.method).toBe("GET");
    expect(sent.headers.get("authorization")).toBe("Bearer cookie-token");
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ items: [] });
  });

  it("forwards a POST JSON body and content type", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(201, { id: "x" }));

    const response = await POST(
      new Request("http://localhost/api/interviews", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ title: "Mock" }),
      }),
      ctx("interviews"),
    );

    const sent = sentRequest();
    expect(new TextDecoder().decode(sent.init.body as ArrayBuffer)).toBe(
      JSON.stringify({ title: "Mock" }),
    );
    expect(sent.headers.get("content-type")).toBe("application/json");
    expect(response.status).toBe(201);
  });

  it("forwards a binary multipart upload byte for byte with its boundary (voice AC11)", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(200, { text: "hi" }));
    const audio = new Uint8Array([
      0x1a, 0x45, 0xdf, 0xa3, 0x00, 0xff, 0x80, 0x0d, 0x0a, 0xc3,
    ]);
    const form = new FormData();
    form.append(
      "audio",
      new Blob([audio], { type: "audio/webm" }),
      "answer.webm",
    );
    const request = new Request(
      "http://localhost/api/interviews/x/transcriptions",
      { method: "POST", body: form },
    );
    const expected = new Uint8Array(await request.clone().arrayBuffer());

    const response = await POST(
      request,
      ctx("interviews", "x", "transcriptions"),
    );

    const sent = sentRequest();
    expect(new Uint8Array(sent.init.body as ArrayBuffer)).toEqual(expected);
    expect(sent.headers.get("content-type")).toBe(
      request.headers.get("content-type"),
    );
    expect(sent.headers.get("content-type")).toMatch(
      /^multipart\/form-data; boundary=/,
    );
    expect(response.status).toBe(200);
  });

  it("ignores an Authorization header sent by the browser (EC11)", async () => {
    cookieJar.store.set("access_token", { value: "cookie-token" });
    fetchMock.mockResolvedValueOnce(jsonResponse(200, {}));

    await GET(
      new Request("http://localhost/api/auth/me", {
        headers: { authorization: "Bearer attacker" },
      }),
      ctx("auth", "me"),
    );

    expect(sentRequest().headers.get("authorization")).toBe(
      "Bearer cookie-token",
    );
  });

  it("sends no Authorization header without a cookie and passes the backend 401 through (EC10)", async () => {
    const body = errorBody("TOKEN_MISSING", "Authentication required");
    fetchMock.mockResolvedValueOnce(jsonResponse(401, body));

    const response = await GET(
      new Request("http://localhost/api/auth/me"),
      ctx("auth", "me"),
    );

    expect(sentRequest().headers.has("authorization")).toBe(false);
    expect(response.status).toBe(401);
    expect(await response.json()).toEqual(body);
  });

  it.each(["TOKEN_EXPIRED", "TOKEN_INVALID", "TOKEN_MISSING"])(
    "clears the cookie on 401 %s and passes the body through (EC6)",
    async (code) => {
      cookieJar.store.set("access_token", { value: "dead-token" });
      fetchMock.mockResolvedValueOnce(
        jsonResponse(401, errorBody(code, "Session ended")),
      );

      const response = await GET(
        new Request("http://localhost/api/auth/me"),
        ctx("auth", "me"),
      );

      expect(response.status).toBe(401);
      expect((await response.json()).error.code).toBe(code);
      expect(cookieJar.store.has("access_token")).toBe(false);
    },
  );

  it.each([
    [403, "FORBIDDEN"],
    [500, "INTERNAL_ERROR"],
  ])("keeps the cookie on %i (EC12, EC13)", async (status, code) => {
    cookieJar.store.set("access_token", { value: "live-token" });
    fetchMock.mockResolvedValueOnce(
      jsonResponse(status, errorBody(code, "Nope")),
    );

    const response = await GET(
      new Request("http://localhost/api/users"),
      ctx("users"),
    );

    expect(response.status).toBe(status);
    expect(cookieJar.store.has("access_token")).toBe(true);
  });

  it("returns 503 in the standard error shape when the backend is unreachable", async () => {
    fetchMock.mockRejectedValueOnce(new TypeError("fetch failed"));

    const response = await GET(
      new Request("http://localhost/api/users"),
      ctx("users"),
    );

    expect(response.status).toBe(503);
    expect((await response.json()).error.code).toBe("SERVICE_UNAVAILABLE");
  });

  it.each([
    [
      "POST",
      ["interviews", "0b7c2f4e-5d1a-4c3b-9e8f-1a2b3c4d5e6f", "messages"],
      45_000,
    ],
    ["POST", ["interviews"], 60_000],
    ["POST", ["interviews", "drills"], 60_000],
    [
      "POST",
      [
        "interviews",
        "0b7c2f4e-5d1a-4c3b-9e8f-1a2b3c4d5e6f",
        "drill",
        "attempts",
      ],
      45_000,
    ],
    [
      "POST",
      ["interviews", "0b7c2f4e-5d1a-4c3b-9e8f-1a2b3c4d5e6f", "drill", "next"],
      45_000,
    ],
    [
      "GET",
      ["interviews", "0b7c2f4e-5d1a-4c3b-9e8f-1a2b3c4d5e6f", "drill"],
      15_000,
    ],
    [
      "POST",
      ["interviews", "0b7c2f4e-5d1a-4c3b-9e8f-1a2b3c4d5e6f", "transcriptions"],
      25_000,
    ],
    [
      "POST",
      ["interviews", "0b7c2f4e-5d1a-4c3b-9e8f-1a2b3c4d5e6f", "feedback"],
      70_000,
    ],
    [
      "GET",
      ["interviews", "0b7c2f4e-5d1a-4c3b-9e8f-1a2b3c4d5e6f", "feedback"],
      15_000,
    ],
    [
      "GET",
      ["interviews", "0b7c2f4e-5d1a-4c3b-9e8f-1a2b3c4d5e6f", "messages"],
      15_000,
    ],
    ["GET", ["interviews"], 15_000],
    ["POST", ["profile", "resume"], 30_000],
    ["GET", ["profile"], 15_000],
    ["POST", ["users"], 15_000],
    [
      "GET",
      [
        "interviews",
        "0b7c2f4e-5d1a-4c3b-9e8f-1a2b3c4d5e6f",
        "questions",
        "9c1d2e3f-4a5b-4c6d-8e7f-0a1b2c3d4e5f",
        "speech",
      ],
      SPEECH_FORWARD_TIMEOUT_MS,
    ],
    [
      "GET",
      [
        "interviews",
        "0b7c2f4e-5d1a-4c3b-9e8f-1a2b3c4d5e6f",
        "messages",
        "9c1d2e3f-4a5b-4c6d-8e7f-0a1b2c3d4e5f",
        "speech",
      ],
      SPEECH_FORWARD_TIMEOUT_MS,
    ],
  ])(
    "gives %s %j a %i ms budget (only the model-backed calls wait longer)",
    async (method, path, budget) => {
      const timeout = vi.spyOn(AbortSignal, "timeout");
      fetchMock.mockResolvedValueOnce(jsonResponse(200, {}));
      const handler = method === "POST" ? POST : GET;

      await handler(
        new Request(`http://localhost/api/${path.join("/")}`, {
          method,
          body: method === "POST" ? "{}" : undefined,
        }),
        ctx(...path),
      );

      expect(timeout).toHaveBeenCalledWith(budget);
      timeout.mockRestore();
    },
  );

  it("passes a non-JSON 401 through without crashing and keeps the cookie", async () => {
    cookieJar.store.set("access_token", { value: "live-token" });
    fetchMock.mockResolvedValueOnce(
      new Response("<html>401</html>", { status: 401 }),
    );

    const response = await GET(
      new Request("http://localhost/api/users"),
      ctx("users"),
    );

    expect(response.status).toBe(401);
    expect(cookieJar.store.has("access_token")).toBe(true);
  });

  it("passes a 204 with no body through", async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));

    const response = await DELETE(
      new Request("http://localhost/api/things/1", { method: "DELETE" }),
      ctx("things", "1"),
    );

    expect(response.status).toBe(204);
  });

  it.each([
    [["auth", "login"]],
    [["auth", "register"]],
    [["auth", "logout"]],
    [["..", "health"]],
    [["users", ".", "x"]],
  ])("refuses %j with 404 without calling the backend", async (path) => {
    const response = await POST(
      new Request("http://localhost/api/x", { method: "POST" }),
      ctx(...path),
    );

    expect(response.status).toBe(404);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("/api/[...path] forwarder, streamed answer turn", () => {
  const STREAM_PATH = [
    "interviews",
    "0b7c2f4e-5d1a-4c3b-9e8f-1a2b3c4d5e6f",
    "messages",
    "stream",
  ];
  const streamRequest = (init: RequestInit = {}) =>
    new Request(`http://localhost/api/${STREAM_PATH.join("/")}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{}",
      ...init,
    });
  const sseResponse = (body: ReadableStream<Uint8Array>) =>
    new Response(body, {
      status: 200,
      headers: { "content-type": "text/event-stream; charset=utf-8" },
    });

  it("passes the first event through while the backend is still writing (AC1)", async () => {
    const upstream = openStream(sseFrame("status", { phase: "received" }));
    fetchMock.mockResolvedValueOnce(sseResponse(upstream.body));

    const response = await POST(streamRequest(), ctx(...STREAM_PATH));
    const reader = response.body!.getReader();
    const first = await reader.read();

    expect(new TextDecoder().decode(first.value)).toContain(
      '"phase":"received"',
    );
    upstream.finish();
    expect((await reader.read()).done).toBe(true);
  });

  it("asks for an event stream with the answer budget and marks the response unbuffered (AC2)", async () => {
    const timeout = vi.spyOn(AbortSignal, "timeout");
    fetchMock.mockResolvedValueOnce(
      sseResponse(streamOf(sseFrame("reset", {}))),
    );

    const response = await POST(streamRequest(), ctx(...STREAM_PATH));

    expect(sentRequest().headers.get("accept")).toBe("text/event-stream");
    expect(timeout).toHaveBeenCalledWith(ANSWER_TIMEOUT_MS);
    expect(response.headers.get("content-type")).toBe(
      "text/event-stream; charset=utf-8",
    );
    expect(response.headers.get("cache-control")).toBe(
      "no-cache, no-transform",
    );
    expect(response.headers.get("x-accel-buffering")).toBe("no");
    timeout.mockRestore();
  });

  it("aborts the backend request when the browser leaves (EC17)", async () => {
    const browser = new AbortController();
    fetchMock.mockResolvedValueOnce(sseResponse(streamOf()));

    await POST(streamRequest({ signal: browser.signal }), ctx(...STREAM_PATH));
    const upstreamSignal = sentRequest().init.signal!;
    browser.abort();

    expect(upstreamSignal.aborted).toBe(true);
  });

  it.each([
    [409, "QUESTION_NOT_CURRENT"],
    [422, "VALIDATION_ERROR"],
    [404, "NOT_FOUND"],
  ])(
    "returns a %i before the stream as buffered JSON with the same body (AC3)",
    async (status, code) => {
      const body = errorBody(code, "Nope");
      fetchMock.mockResolvedValueOnce(jsonResponse(status, body));

      const response = await POST(streamRequest(), ctx(...STREAM_PATH));

      expect(response.status).toBe(status);
      expect(await response.json()).toEqual(body);
    },
  );

  it("clears the cookie on a session-ending 401 before the stream (EC1)", async () => {
    cookieJar.store.set("access_token", { value: "dead-token" });
    fetchMock.mockResolvedValueOnce(
      jsonResponse(401, errorBody("TOKEN_EXPIRED", "Session ended")),
    );

    const response = await POST(streamRequest(), ctx(...STREAM_PATH));

    expect(response.status).toBe(401);
    expect(cookieJar.store.has("access_token")).toBe(false);
  });

  it("returns the standard 503 when the backend is unreachable (EC4)", async () => {
    fetchMock.mockRejectedValueOnce(new TypeError("fetch failed"));

    const response = await POST(streamRequest(), ctx(...STREAM_PATH));

    expect(response.status).toBe(503);
    expect((await response.json()).error.code).toBe("SERVICE_UNAVAILABLE");
  });

  it("leaves the JSON answer route buffered with Accept: application/json (AC4)", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(201, { ok: true }));

    const response = await POST(
      new Request("http://localhost/api/interviews/x/messages", {
        method: "POST",
        body: "{}",
      }),
      ctx("interviews", "x", "messages"),
    );

    expect(sentRequest().headers.get("accept")).toBe("application/json");
    expect(response.headers.get("cache-control")).toBeNull();
    expect(await response.json()).toEqual({ ok: true });
  });
});

describe("/api/[...path] forwarder, interviewer speech (interview-room)", () => {
  const SPEECH_PATH = ["interviews", "s-1", "questions", "q-1", "speech"];
  // An MP3 frame header and bytes that aren't valid UTF-8: reading them as text would corrupt them.
  const CLIP = new Uint8Array([
    0x49, 0x44, 0x33, 0x04, 0x00, 0xff, 0xfb, 0x90, 0x80, 0xc3, 0x28,
  ]);
  const audioResponse = (headers: Record<string, string>) =>
    new Response(CLIP, { status: 200, headers });
  const speak = () =>
    GET(
      new Request(`http://localhost/api/${SPEECH_PATH.join("/")}`),
      ctx(...SPEECH_PATH),
    );

  it("passes an audio clip through byte for byte with its type", async () => {
    fetchMock.mockResolvedValueOnce(
      audioResponse({ "content-type": "audio/mpeg" }),
    );

    const response = await speak();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("audio/mpeg");
    expect(new Uint8Array(await response.arrayBuffer())).toEqual(CLIP);
  });

  it("passes the backend's cache policy on with the clip", async () => {
    fetchMock.mockResolvedValueOnce(
      audioResponse({
        "content-type": "audio/ogg",
        "cache-control": "private, no-store",
      }),
    );

    const response = await speak();

    expect(response.headers.get("content-type")).toBe("audio/ogg");
    expect(response.headers.get("cache-control")).toBe("private, no-store");
  });

  it("still passes a JSON error from a speech route through unchanged", async () => {
    const body = {
      error: {
        code: "SPEECH_UNAVAILABLE",
        message: "The interviewer's voice isn't available right now",
      },
    };
    fetchMock.mockResolvedValueOnce(jsonResponse(503, body));

    const response = await speak();

    expect(response.status).toBe(503);
    expect(response.headers.get("content-type")).toBe("application/json");
    expect(await response.json()).toEqual(body);
  });
});

describe("/api/[...path] forwarder: JSON headers (U8f AC16)", () => {
  const liveToken = () =>
    POST(
      new Request("http://localhost/api/interviews/abc/live-token", {
        method: "POST",
      }),
      ctx("interviews", "abc", "live-token"),
    );

  it("keeps the upstream Retry-After on a JSON 429", async () => {
    const body = {
      error: { code: "RATE_LIMITED", message: "Too many requests" },
    };
    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify(body), {
        status: 429,
        headers: { "content-type": "application/json", "retry-after": "12" },
      }),
    );

    const response = await liveToken();

    expect(response.status).toBe(429);
    expect(response.headers.get("retry-after")).toBe("12");
  });

  it("keeps Cache-Control: private, no-store on a JSON 200", async () => {
    fetchMock.mockResolvedValueOnce(
      new Response("{}", {
        status: 200,
        headers: {
          "content-type": "application/json",
          "cache-control": "private, no-store",
        },
      }),
    );

    const response = await liveToken();

    expect(response.headers.get("cache-control")).toBe("private, no-store");
  });

  it("adds neither header when the upstream sent none", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(200, {}));

    const response = await liveToken();

    expect(response.headers.has("retry-after")).toBe(false);
    expect(response.headers.has("cache-control")).toBe(false);
  });
});
