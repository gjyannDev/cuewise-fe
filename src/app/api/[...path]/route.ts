import {
  apiErrorBodySchema,
  GENERIC_ERROR_MESSAGE,
  isSessionErrorCode,
} from "@/lib/config/api.helper";
import { errorResponse } from "@/lib/config/bff.server";
import { getApiUrl } from "@/lib/config/env.server";
import {
  clearAccessTokenCookie,
  getAccessToken,
} from "@/modules/auth/session/auth-cookie.server";
import {
  ANSWER_TIMEOUT_MS,
  FEEDBACK_FORWARD_TIMEOUT_MS,
  SPEECH_FORWARD_TIMEOUT_MS,
  START_TIMEOUT_MS,
  TRANSCRIBE_FORWARD_TIMEOUT_MS,
} from "@/modules/interviews/constants";
import { RESUME_UPLOAD_FORWARD_TIMEOUT_MS } from "@/modules/profile/constants";

/**
 * Catch-all BFF forwarder: the browser calls /api/<path>, this calls cuewise-be /api/v1/<path>
 * with the token from the httpOnly cookie. Status and body come back unchanged.
 * /api/auth/{login,register,logout} have their own Route Handlers (they set/clear the cookie).
 */

type ForwardContext = { params: Promise<{ path: string[] }> };

const REQUEST_TIMEOUT_MS = 15_000;
const OWNED_BY_NEXT = new Set(["auth/login", "auth/register", "auth/logout"]);

/**
 * Calls where cuewise-be waits on a model (the LLM up to 30s, plus a job-description summary on start; Deepgram up to
 * 20s for a recording and 10s for an interviewer line; two feedback LLM calls up to 60s; résumé extraction up to 20s),
 * so the default 15s would cut off requests that are still succeeding. Same budgets as the browser side (interviews
 * and profile constants).
 */
const SLOW_ROUTES: { method: string; path: RegExp; timeoutMs: number }[] = [
  {
    method: "POST",
    path: /^interviews\/[^/]+\/messages$/,
    timeoutMs: ANSWER_TIMEOUT_MS,
  },
  {
    method: "POST",
    path: /^interviews\/[^/]+\/messages\/stream$/,
    timeoutMs: ANSWER_TIMEOUT_MS,
  },
  {
    method: "POST",
    path: /^interviews\/[^/]+\/transcriptions$/,
    timeoutMs: TRANSCRIBE_FORWARD_TIMEOUT_MS,
  },
  {
    method: "POST",
    path: /^interviews\/[^/]+\/feedback$/,
    timeoutMs: FEEDBACK_FORWARD_TIMEOUT_MS,
  },
  { method: "POST", path: /^interviews$/, timeoutMs: START_TIMEOUT_MS },
  // A drill (AF4a): one question written on start, one attempt marked or one question written per call.
  { method: "POST", path: /^interviews\/drills$/, timeoutMs: START_TIMEOUT_MS },
  {
    method: "POST",
    path: /^interviews\/[^/]+\/drill\/(attempts|next)$/,
    timeoutMs: ANSWER_TIMEOUT_MS,
  },
  {
    method: "POST",
    path: /^profile\/resume$/,
    timeoutMs: RESUME_UPLOAD_FORWARD_TIMEOUT_MS,
  },
  {
    method: "GET",
    path: /^interviews\/[^/]+\/(questions|messages)\/[^/]+\/speech$/,
    timeoutMs: SPEECH_FORWARD_TIMEOUT_MS,
  },
];

/** POSTs answered as Server-Sent Events: the body is passed through as it arrives, never read to the end here. */
const STREAMING_POSTS = [/^interviews\/[^/]+\/messages\/stream$/];

/**
 * Headers that keep every hop from holding events back: no caching, `no-transform` so compression (Next's gzip
 * included) leaves the stream alone, and `X-Accel-Buffering: no` for nginx-style proxies.
 */
const STREAM_HEADERS = {
  "Cache-Control": "no-cache, no-transform",
  "X-Accel-Buffering": "no",
};

const isStreaming = (method: string, path: string) =>
  method === "POST" && STREAMING_POSTS.some((route) => route.test(path));

/** JSON and text bodies are read as text (the 401 check needs it); anything else (audio) is passed on as bytes. */
const isTextual = (contentType: string) =>
  /^text\/|[/+]json\b/i.test(contentType);

function timeoutFor(method: string, path: string) {
  const slow = SLOW_ROUTES.find(
    (route) => route.method === method && route.path.test(path),
  );
  return slow?.timeoutMs ?? REQUEST_TIMEOUT_MS;
}

function parseJsonOrNull(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function forward(request: Request, { params }: ForwardContext) {
  const { path } = await params;

  // `.`/`..` segments would let the joined URL climb out of /api/v1.
  if (
    OWNED_BY_NEXT.has(path.join("/")) ||
    path.some((segment) => segment === "." || segment === "..")
  ) {
    return errorResponse(404, "NOT_FOUND", "Not found");
  }

  const url = new URL(
    `${getApiUrl()}/${path.map(encodeURIComponent).join("/")}`,
  );
  url.search = new URL(request.url).search;
  const streaming = isStreaming(request.method, path.join("/"));

  // Built from scratch: browser headers (including any Authorization) are never forwarded.
  const headers = new Headers({
    Accept: streaming ? "text/event-stream" : "application/json",
  });
  const contentType = request.headers.get("content-type");
  if (contentType) {
    headers.set("Content-Type", contentType);
  }
  const token = await getAccessToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  let upstream: Response;
  try {
    const budget = AbortSignal.timeout(
      timeoutFor(request.method, path.join("/")),
    );
    upstream = await fetch(url, {
      method: request.method,
      headers,
      // Bytes, not text: a recorded answer (multipart audio) must arrive unchanged; JSON is the same on the wire.
      body:
        request.method === "GET" || request.method === "HEAD"
          ? undefined
          : await request.arrayBuffer(),
      cache: "no-store",
      // A stream also ends when the browser leaves, so cuewise-be sees the disconnect and stops its LLM call.
      signal: streaming ? AbortSignal.any([budget, request.signal]) : budget,
    });
  } catch {
    return errorResponse(503, "SERVICE_UNAVAILABLE", GENERIC_ERROR_MESSAGE);
  }

  if (streaming && upstream.ok && upstream.body) {
    const streamHeaders = new Headers(STREAM_HEADERS);
    streamHeaders.set(
      "Content-Type",
      upstream.headers.get("content-type") ?? "text/event-stream",
    );
    return new Response(upstream.body, {
      status: upstream.status,
      headers: streamHeaders,
    });
  }

  const upstreamType = upstream.headers.get("content-type");
  if (upstreamType && !isTextual(upstreamType)) {
    // An interviewer's spoken line (audio/mpeg, ...): bytes in, bytes out. Reading it as text would corrupt it.
    const binaryHeaders = new Headers({ "Content-Type": upstreamType });
    const cacheControl = upstream.headers.get("cache-control");
    if (cacheControl) {
      binaryHeaders.set("Cache-Control", cacheControl);
    }
    return new Response(await upstream.arrayBuffer(), {
      status: upstream.status,
      headers: binaryHeaders,
    });
  }

  const text = await upstream.text();

  if (upstream.status === 401) {
    const body = apiErrorBodySchema.safeParse(parseJsonOrNull(text));
    if (body.success && isSessionErrorCode(body.data.error.code)) {
      await clearAccessTokenCookie();
    }
  }

  const responseHeaders = new Headers();
  if (upstreamType) {
    responseHeaders.set("Content-Type", upstreamType);
  }
  // A 429's wait and a secret's `private, no-store` must reach the browser; nothing else is copied.
  for (const name of ["Retry-After", "Cache-Control"]) {
    const value = upstream.headers.get(name);
    if (value) {
      responseHeaders.set(name, value);
    }
  }
  return new Response(text || null, {
    status: upstream.status,
    headers: responseHeaders,
  });
}

export {
  forward as DELETE,
  forward as GET,
  forward as PATCH,
  forward as POST,
  forward as PUT,
};
