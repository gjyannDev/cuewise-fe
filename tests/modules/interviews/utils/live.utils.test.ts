import { describe, expect, it } from "vitest";

import { NoResponseError } from "@/lib/config/api.helper";
import {
  LIVE_TOKEN_DEFAULT_RETRY_SECONDS,
  LIVE_TOKEN_MAX_RETRY_SECONDS,
  LIVE_TOKEN_MESSAGES,
} from "@/modules/interviews/constants";
import {
  getLiveTokenErrorResult,
  initialLiveCallState,
  reduceLiveCall,
} from "@/modules/interviews/utils/live.utils";
import type {
  LiveCallEvent,
  LiveCallState,
} from "@/modules/interviews/types/interviews.types";
import { axiosErrorWith, errorBody, networkError } from "@tests/helpers/axios";

describe("getLiveTokenErrorResult", () => {
  it("404 -> not found, with a way back", () => {
    expect(
      getLiveTokenErrorResult(axiosErrorWith(404, errorBody("NOT_FOUND", "x"))),
    ).toEqual({
      kind: "not-found",
      message: LIVE_TOKEN_MESSAGES.notFound,
    });
  });

  it("409 -> no longer in progress, resync the interview", () => {
    expect(
      getLiveTokenErrorResult(
        axiosErrorWith(409, errorBody("SESSION_NOT_IN_PROGRESS", "x")),
      ),
    ).toEqual({
      kind: "resync",
      message: LIVE_TOKEN_MESSAGES.notInProgress,
    });
  });

  it("429 with Retry-After: 12 -> wait 12 s", () => {
    const error = axiosErrorWith(429, errorBody("RATE_LIMITED", "x"), {
      "retry-after": "12",
    });
    expect(getLiveTokenErrorResult(error)).toEqual({
      kind: "rate-limited",
      retryAfterSeconds: 12,
    });
  });

  it("429 without Retry-After -> the default wait", () => {
    const error = axiosErrorWith(429, errorBody("RATE_LIMITED", "x"));
    expect(getLiveTokenErrorResult(error)).toEqual({
      kind: "rate-limited",
      retryAfterSeconds: LIVE_TOKEN_DEFAULT_RETRY_SECONDS,
    });
  });

  it("429 with a junk Retry-After -> the default wait", () => {
    const error = axiosErrorWith(429, errorBody("RATE_LIMITED", "x"), {
      "retry-after": "soon",
    });
    expect(getLiveTokenErrorResult(error)).toMatchObject({
      retryAfterSeconds: LIVE_TOKEN_DEFAULT_RETRY_SECONDS,
    });
  });

  it("429 with a huge Retry-After -> capped, so Join live is never locked for hours", () => {
    const error = axiosErrorWith(429, errorBody("RATE_LIMITED", "x"), {
      "retry-after": "86400",
    });
    expect(getLiveTokenErrorResult(error)).toMatchObject({
      retryAfterSeconds: LIVE_TOKEN_MAX_RETRY_SECONDS,
    });
  });

  it("503 -> unavailable, Join now still works", () => {
    expect(
      getLiveTokenErrorResult(
        axiosErrorWith(503, errorBody("LIVE_VOICE_UNAVAILABLE", "x")),
      ),
    ).toEqual({
      kind: "unavailable",
      message: LIVE_TOKEN_MESSAGES.unavailable,
    });
  });

  it.each([
    ["axios no response", networkError()],
    ["forwarder no response", new NoResponseError()],
  ])("%s -> unavailable", (_name, error) => {
    expect(getLiveTokenErrorResult(error)).toEqual({
      kind: "unavailable",
      message: LIVE_TOKEN_MESSAGES.unavailable,
    });
  });
});

/** Feeds events one by one, like the hook does, and returns the last state plus every effect emitted so far. */
function run(
  events: LiveCallEvent[],
  from: LiveCallState = initialLiveCallState,
) {
  let state = from;
  const effects: ReturnType<typeof reduceLiveCall>["effects"] = [];
  for (const event of events) {
    const result = reduceLiveCall(state, event);
    state = result.state;
    effects.push(...result.effects);
  }
  return { state, effects };
}

const NOW = 1_000_000;
const JOIN: LiveCallEvent = { type: "join", now: NOW };
const GRANT = { url: "wss://x.livekit.cloud", token: "jwt-1" };
// The first join is attempt 1.
const toConnecting: LiveCallEvent[] = [
  JOIN,
  { type: "micChecked", attempt: 1, usable: true },
  { type: "tokenFetched", attempt: 1, ...GRANT },
];
const toWaiting: LiveCallEvent[] = [
  ...toConnecting,
  { type: "connected", attempt: 1 },
];
const toInCall: LiveCallEvent[] = [
  ...toWaiting,
  { type: "agentJoined", attempt: 1 },
];

describe("reduceLiveCall", () => {
  it("join checks the microphone first and fetches no token (AC2)", () => {
    const { state, effects } = run([JOIN]);

    expect(state.phase).toBe("checking-mic");
    expect(effects).toEqual([{ type: "checkMic", attempt: 1 }]);
  });

  it("a mic check that fails goes back to idle with no token fetch (EC1, EC2)", () => {
    const { state, effects } = run([
      JOIN,
      { type: "micChecked", attempt: 1, usable: false },
    ]);

    expect(state.phase).toBe("idle");
    expect(effects.some((e) => e.type === "fetchToken")).toBe(false);
  });

  it("a usable mic fetches a token", () => {
    const { state, effects } = run([
      JOIN,
      { type: "micChecked", attempt: 1, usable: true },
    ]);

    expect(state.phase).toBe("fetching-token");
    expect(effects).toContainEqual({ type: "fetchToken", attempt: 1 });
  });

  it("a token connects with exactly its url and token, and releases the camera first (AC4)", () => {
    const { state, effects } = run(toConnecting);

    expect(state.phase).toBe("connecting");
    expect(effects.slice(-2)).toEqual([
      { type: "releaseCamera" },
      { type: "connect", attempt: 1, ...GRANT },
    ]);
  });

  it("the token is never kept in state (AC10)", () => {
    expect(JSON.stringify(run(toConnecting).state)).not.toContain(GRANT.token);
  });

  it.each([
    [{ kind: "not-found", message: "nf" }, "not-found"],
    [{ kind: "unavailable", message: "un" }, "unavailable"],
  ] as const)(
    "a %j refusal returns to idle with the result and no connect (AC3, EC3, EC6)",
    (result, kind) => {
      const { state, effects } = run([
        JOIN,
        { type: "micChecked", attempt: 1, usable: true },
        { type: "tokenRefused", attempt: 1, result, now: NOW },
      ]);

      expect(state.phase).toBe("idle");
      expect(state.refusal?.kind).toBe(kind);
      expect(effects.some((e) => e.type === "connect")).toBe(false);
    },
  );

  it("a 409 refusal refetches the interview (EC4)", () => {
    const { effects } = run([
      JOIN,
      { type: "micChecked", attempt: 1, usable: true },
      {
        type: "tokenRefused",
        attempt: 1,
        result: { kind: "resync", message: "m" },
        now: NOW,
      },
    ]);

    expect(effects).toContainEqual({ type: "refetchInterview" });
  });

  it("a 429 disables Join live until Retry-After has passed (EC5)", () => {
    const refused = run([
      JOIN,
      { type: "micChecked", attempt: 1, usable: true },
      {
        type: "tokenRefused",
        attempt: 1,
        result: { kind: "rate-limited", retryAfterSeconds: 12 },
        now: NOW,
      },
    ]).state;

    expect(refused.joinDisabledUntil).toBe(NOW + 12_000);
    expect(run([{ type: "join", now: NOW + 5_000 }], refused).state.phase).toBe(
      "idle",
    );
    expect(
      run([{ type: "join", now: NOW + 12_000 }], refused).state.phase,
    ).toBe("checking-mic");
  });

  it("connected waits for the agent and starts the timer (EC8)", () => {
    const { state, effects } = run(toWaiting);

    expect(state.phase).toBe("waiting-agent");
    expect(effects).toContainEqual({ type: "startAgentTimer", attempt: 1 });
  });

  it("the agent joining puts the call in progress and stops the timer", () => {
    const { state, effects } = run(toInCall);

    expect(state.phase).toBe("in-call");
    expect(effects.at(-1)).toEqual({ type: "stopAgentTimer" });
  });

  it("the timer firing with no agent ends the call as no-agent and disconnects (AC7)", () => {
    const { state, effects } = run([
      ...toWaiting,
      { type: "agentTimeout", attempt: 1 },
    ]);

    expect(state).toMatchObject({ phase: "ended", reason: "no-agent" });
    expect(effects.at(-1)).toEqual({ type: "disconnect" });
  });

  it("retry after no-agent starts over with a mic check and a new token request (AC11)", () => {
    const ended = run([...toWaiting, { type: "agentTimeout", attempt: 1 }]);
    const retried = run(
      [JOIN, { type: "micChecked", attempt: 2, usable: true }],
      ended.state,
    );

    expect(retried.state.phase).toBe("fetching-token");
    expect(retried.effects).toContainEqual({ type: "fetchToken", attempt: 2 });
  });

  it("a duplicate-identity disconnect shows the other-tab ending, and Use this tab joins again (EC9, AC8)", () => {
    const ended = run([
      ...toInCall,
      { type: "disconnected", attempt: 1, reason: "duplicate-identity" },
    ]);

    expect(ended.state).toMatchObject({ phase: "ended", reason: "other-tab" });
    expect(ended.effects.at(-1)).toEqual({ type: "disconnect" });
    expect(run([JOIN], ended.state).effects).toEqual([
      { type: "checkMic", attempt: 2 },
    ]);
  });

  it("reconnecting then reconnected resumes the call (EC10, AC9)", () => {
    const reconnecting = run([
      ...toInCall,
      { type: "reconnecting", attempt: 1 },
    ]);

    expect(reconnecting.state.phase).toBe("reconnecting");
    expect(
      run([{ type: "reconnected", attempt: 1 }], reconnecting.state).state
        .phase,
    ).toBe("in-call");
  });

  it("reconnected before any agent returns to waiting and restarts the timer", () => {
    const { state, effects } = run([
      ...toWaiting,
      { type: "reconnecting", attempt: 1 },
      { type: "reconnected", attempt: 1 },
    ]);

    expect(state.phase).toBe("waiting-agent");
    expect(effects.at(-1)).toEqual({ type: "startAgentTimer", attempt: 1 });
  });

  it("a final disconnect ends the call as dropped (EC11)", () => {
    const { state } = run([
      ...toInCall,
      { type: "reconnecting", attempt: 1 },
      { type: "disconnected", attempt: 1, reason: "closed" },
    ]);

    expect(state).toMatchObject({ phase: "ended", reason: "dropped" });
  });

  it("a lost microphone ends the call as mic-lost (EC16)", () => {
    const { state, effects } = run([
      ...toInCall,
      { type: "micLost", attempt: 1 },
    ]);

    expect(state).toMatchObject({ phase: "ended", reason: "mic-lost" });
    expect(effects.at(-1)).toEqual({ type: "disconnect" });
  });

  it("leave while connecting disconnects and returns to idle (EC15, AC6)", () => {
    const { state, effects } = run([...toConnecting, { type: "leave" }]);

    expect(state.phase).toBe("idle");
    expect(effects).toContainEqual({ type: "disconnect" });
  });

  it("leave in a call disconnects and returns to idle (AC6)", () => {
    const { state, effects } = run([...toInCall, { type: "leave" }]);

    expect(state.phase).toBe("idle");
    expect(effects.slice(-2)).toEqual([
      { type: "stopAgentTimer" },
      { type: "disconnect" },
    ]);
  });

  it("leave in idle does nothing", () => {
    expect(run([{ type: "leave" }]).effects).toEqual([]);
  });

  it("an event from an earlier attempt is ignored", () => {
    const left = run([...toConnecting, { type: "leave" }]);

    const late = run(
      [
        { type: "connected", attempt: 1 },
        { type: "agentJoined", attempt: 1 },
      ],
      left.state,
    );

    expect(late.state).toEqual(left.state);
    expect(late.effects).toEqual([]);
  });
});
