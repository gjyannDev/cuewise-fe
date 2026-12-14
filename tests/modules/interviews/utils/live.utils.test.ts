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
  latestInterviewerCaption,
  liveClockRunning,
  mergeCaption,
  readCaptionStream,
  reduceLiveCall,
} from "@/modules/interviews/utils/live.utils";
import type {
  LiveCallEvent,
  LiveCallPhase,
  LiveCallState,
  LiveCaptionUpdate,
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

  it("a token connects with exactly its url and token and keeps the camera (AC4, FR4)", () => {
    const { state, effects } = run(toConnecting);

    expect(state.phase).toBe("connecting");
    expect(effects.at(-1)).toEqual({ type: "connect", attempt: 1, ...GRANT });
    expect(effects.some((e) => (e.type as string) === "releaseCamera")).toBe(false);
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
      run(
        [{ type: "reconnected", attempt: 1, agentsInRoom: 1 }],
        reconnecting.state,
      ).state.phase,
    ).toBe("in-call");
  });

  it("reconnected before any agent returns to waiting and restarts the timer", () => {
    const { state, effects } = run([
      ...toWaiting,
      { type: "reconnecting", attempt: 1 },
      { type: "reconnected", attempt: 1, agentsInRoom: 0 },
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

describe("mergeCaption (U8b2b)", () => {
  const line = (over: Partial<LiveCaptionUpdate> = {}): LiveCaptionUpdate => ({
    id: "s1",
    segmentId: null,
    timestamp: 100,
    speaker: "interviewer",
    text: "Hello",
    final: true,
    ...over,
  });

  it("a new stream id appends a caption", () => {
    const merged = mergeCaption([line()], line({ id: "s2", timestamp: 200, text: "Next" }));

    expect(merged.map((c) => c.text)).toEqual(["Hello", "Next"]);
  });

  it("the same stream id replaces the text in place (a line growing chunk by chunk)", () => {
    const merged = mergeCaption([line()], line({ text: "Hello there" }));

    expect(merged).toEqual([line({ text: "Hello there" })]);
  });

  it("transcription updates sharing a segment id merge, and the final flag flips", () => {
    const interim = line({ id: "a", segmentId: "seg-1", speaker: "you", text: "I led", final: false });
    const final = line({ id: "b", segmentId: "seg-1", speaker: "you", text: "I led a team", final: true, timestamp: 150 });

    const merged = mergeCaption([interim], final);

    expect(merged).toHaveLength(1);
    expect(merged[0]).toMatchObject({ id: "a", text: "I led a team", final: true, timestamp: 100 });
  });

  it("different segment ids stay separate even from the same speaker", () => {
    const merged = mergeCaption(
      [line({ id: "a", segmentId: "seg-1", timestamp: 100 })],
      line({ id: "b", segmentId: "seg-2", timestamp: 200 }),
    );

    expect(merged).toHaveLength(2);
  });

  it("order follows timestamps, whatever order the updates arrive in", () => {
    const merged = mergeCaption(
      [line({ id: "late", timestamp: 300 })],
      line({ id: "early", timestamp: 100 }),
    );

    expect(merged.map((c) => c.id)).toEqual(["early", "late"]);
  });

  it("does not change the captions it was given", () => {
    const before = [line()];
    mergeCaption(before, line({ text: "Changed" }));

    expect(before[0].text).toBe("Hello");
  });
});

describe("readCaptionStream (U8b2b)", () => {
  async function* chunks(items: string[], thenThrow?: Error) {
    for (const item of items) yield item;
    if (thenThrow) throw thenThrow;
  }

  it("reports the text accumulated so far after each chunk", async () => {
    const seen: string[] = [];

    await readCaptionStream(chunks(["Tell me ", "about ", "a project."]), (t) =>
      seen.push(t),
    );

    expect(seen).toEqual(["Tell me ", "Tell me about ", "Tell me about a project."]);
  });

  it("a stream that throws mid-line (the room disconnected) resolves with the text so far and nothing escapes (AC10, EC19)", async () => {
    const seen: string[] = [];
    const error = Object.assign(new Error("Room disconnected in the middle of receiving data"), {
      name: "DataStreamError",
    });

    await expect(
      readCaptionStream(chunks(["Tell me ", "ab"], error), (t) => seen.push(t)),
    ).resolves.toBeUndefined();

    expect(seen).toEqual(["Tell me ", "Tell me ab"]);
  });

  it("a stream that fails before any text resolves with nothing reported", async () => {
    const seen: string[] = [];

    await expect(
      readCaptionStream(chunks([], new Error("gone")), (t) => seen.push(t)),
    ).resolves.toBeUndefined();

    expect(seen).toEqual([]);
  });
});

describe("reduceLiveCall: the agent leaves and the interview is read (U8b2b)", () => {
  const READ = { type: "readInterview", attempt: 1 };
  const agentLeft = (agentsRemaining: number): LiveCallEvent => ({
    type: "agentLeft",
    attempt: 1,
    agentsRemaining,
  });
  const read = (
    status: "completed" | "in-progress" | "failed",
  ): LiveCallEvent => ({ type: "interviewRead", attempt: 1, status });

  it("an agent leaving while another is still in the room changes nothing (AC4, EC15)", () => {
    const inCall = run(toInCall).state;

    const { state, effects } = run([agentLeft(1)], inCall);

    expect(state).toEqual(inCall);
    expect(effects).toEqual([]);
  });

  it("the last agent leaving keeps the call on screen and reads the interview (AC3, EC10)", () => {
    const { state, effects } = run([...toInCall, agentLeft(0)]);

    expect(state).toMatchObject({ phase: "in-call", agentPresent: false });
    expect(effects.at(-1)).toEqual(READ);
  });

  it("a completed interview ends the call on idle with completed set, so the page can open the feedback (AC3, EC10)", () => {
    const { state, effects } = run([
      ...toInCall,
      agentLeft(0),
      read("completed"),
    ]);

    expect(state).toMatchObject({ phase: "idle", completed: true });
    expect(effects.slice(-2)).toEqual([
      { type: "stopAgentTimer" },
      { type: "disconnect" },
    ]);
  });

  it("an interview still in progress goes back to waiting for an agent with the timer, and an agent joining resumes the call (AC3, EC14, EC16)", () => {
    const waiting = run([...toInCall, agentLeft(0), read("in-progress")]);

    expect(waiting.state).toMatchObject({
      phase: "waiting-agent",
      agentPresent: false,
    });
    expect(waiting.effects.at(-1)).toEqual({
      type: "startAgentTimer",
      attempt: 1,
    });
    expect(
      run([{ type: "agentJoined", attempt: 1 }], waiting.state).state,
    ).toMatchObject({ phase: "in-call", agentPresent: true });
    expect(
      run([{ type: "agentTimeout", attempt: 1 }], waiting.state).state,
    ).toMatchObject({ phase: "ended", reason: "no-agent" });
  });

  it("a failed read ends the call as dropped, with Rejoin (AC3, EC17)", () => {
    const { state, effects } = run([...toInCall, agentLeft(0), read("failed")]);

    expect(state).toMatchObject({ phase: "ended", reason: "dropped" });
    expect(effects.at(-1)).toEqual({ type: "disconnect" });
  });

  it("an agent that is back by the time the read answers wins: the in-progress or failed result is ignored (EC16)", () => {
    const back = run([
      ...toInCall,
      agentLeft(0),
      { type: "agentJoined", attempt: 1 },
    ]).state;

    expect(run([read("in-progress")], back).state).toEqual(back);
    expect(run([read("failed")], back).state).toEqual(back);
  });

  it("a read result before any agent left, or from an earlier attempt, is ignored", () => {
    const inCall = run(toInCall).state;

    expect(run([read("completed")], inCall).state).toEqual(inCall);
    expect(
      run(
        [{ type: "interviewRead", attempt: 0, status: "completed" }],
        run([...toInCall, agentLeft(0)]).state,
      ).state.phase,
    ).toBe("in-call");
  });

  it("an agent leaving while the call is still waiting or connecting does not read the interview", () => {
    expect(run([...toWaiting, agentLeft(0)]).effects).not.toContainEqual(READ);
    expect(run([...toConnecting, agentLeft(0)]).effects).not.toContainEqual(
      READ,
    );
  });

  it("reconnecting with no agent left in the room reads the interview (EC18)", () => {
    const { state, effects } = run([
      ...toInCall,
      { type: "reconnecting", attempt: 1 },
      { type: "reconnected", attempt: 1, agentsInRoom: 0 },
    ]);

    expect(state).toMatchObject({ phase: "in-call", agentPresent: false });
    expect(effects.at(-1)).toEqual(READ);
  });

  it("reconnecting with an agent still in the room just resumes (EC18)", () => {
    const { state, effects } = run([
      ...toInCall,
      { type: "reconnecting", attempt: 1 },
      { type: "reconnected", attempt: 1, agentsInRoom: 1 },
    ]);

    expect(state).toMatchObject({ phase: "in-call", agentPresent: true });
    expect(effects).not.toContainEqual(READ);
  });

  it("the agent leaving while reconnecting reads once, and the read result waits for the connection (EC18)", () => {
    const reading = run([
      ...toInCall,
      { type: "reconnecting", attempt: 1 },
      agentLeft(0),
    ]);
    expect(reading.state.phase).toBe("reconnecting");
    expect(reading.effects.at(-1)).toEqual(READ);

    const answered = run([read("in-progress")], reading.state);
    expect(answered.state).toMatchObject({
      phase: "reconnecting",
      agentPresent: false,
    });

    const back = run(
      [{ type: "reconnected", attempt: 1, agentsInRoom: 0 }],
      answered.state,
    );
    expect(back.state.phase).toBe("waiting-agent");
    expect(back.effects).toEqual([{ type: "startAgentTimer", attempt: 1 }]);
  });

  it("a new join starts with completed cleared", () => {
    const finished = run([...toInCall, agentLeft(0), read("completed")]).state;

    expect(run([JOIN], finished).state.completed).toBe(false);
  });
});

describe("reduceLiveCall: mute and the progress reread (live-call-room-ui)", () => {
  const toggleMic: LiveCallEvent = { type: "toggleMic", attempt: 1 };

  it("toggleMic in a call flips micMuted and sets the microphone, both ways (AC6)", () => {
    const muted = run([...toInCall, toggleMic]);
    expect(muted.state.micMuted).toBe(true);
    expect(muted.effects.at(-1)).toEqual({ type: "setMic", enabled: false });

    const unmuted = run([toggleMic], muted.state);
    expect(unmuted.state.micMuted).toBe(false);
    expect(unmuted.effects).toEqual([{ type: "setMic", enabled: true }]);
  });

  it.each([
    ["connecting", toConnecting],
    ["waiting-agent", toWaiting],
  ] as const)("toggleMic while %s does nothing (EC5)", (_phase, events) => {
    const before = run(events).state;
    const after = run([toggleMic], before);
    expect(after.state).toBe(before);
    expect(after.effects).toEqual([]);
  });

  it("toggleMic while reconnecting does nothing (EC5)", () => {
    const before = run([...toInCall, { type: "reconnecting", attempt: 1 }]).state;
    expect(run([toggleMic], before)).toEqual({ state: before, effects: [] });
  });

  it("a toggleMic from an earlier join is ignored", () => {
    const before = run(toInCall).state;
    expect(run([{ type: "toggleMic", attempt: 0 }], before)).toEqual({ state: before, effects: [] });
  });

  it("a new join after a mute starts unmuted (D10, EC4)", () => {
    const muted = run([...toInCall, toggleMic, { type: "toggleSpeaker" }, { type: "disconnected", attempt: 1, reason: "closed" }]).state;
    expect(muted).toMatchObject({ micMuted: true, speakerMuted: true });
    expect(run([JOIN], muted).state).toMatchObject({ micMuted: false, speakerMuted: false });
  });

  it("toggleSpeaker flips speakerMuted with no effect, in any phase but idle", () => {
    const first = run([...toWaiting, { type: "toggleSpeaker" }]);
    expect(first.state.speakerMuted).toBe(true);
    expect(run([{ type: "toggleSpeaker" }], first.state)).toMatchObject({ state: { speakerMuted: false }, effects: [] });
    expect(run([{ type: "toggleSpeaker" }]).state.speakerMuted).toBe(false);
  });

  it("agentStoppedSpeaking in a call rereads the interview, and does nothing elsewhere (FR9)", () => {
    const stopped: LiveCallEvent = { type: "agentStoppedSpeaking", attempt: 1 };
    expect(run([stopped], run(toInCall).state).effects).toEqual([{ type: "refetchInterview" }]);
    const waiting = run(toWaiting).state;
    expect(run([stopped], waiting)).toEqual({ state: waiting, effects: [] });
  });
});

describe("liveClockRunning", () => {
  it.each([
    ["idle", false],
    ["checking-mic", false],
    ["fetching-token", false],
    ["connecting", false],
    ["waiting-agent", true],
    ["in-call", true],
    ["reconnecting", true],
    ["ended", false],
  ] as [LiveCallPhase, boolean][])("%s -> %s", (phase, running) => {
    expect(liveClockRunning(phase)).toBe(running);
  });
});

describe("latestInterviewerCaption", () => {
  const line = (speaker: "you" | "interviewer", text: string) => ({ id: text, speaker, text, final: true });

  it("is undefined with no captions", () => {
    expect(latestInterviewerCaption([])).toBeUndefined();
  });

  it("is the last interviewer line, also when you spoke after it", () => {
    expect(
      latestInterviewerCaption([line("interviewer", "one"), line("you", "mine"), line("interviewer", "two"), line("you", "later")]),
    ).toBe("two");
  });

  it("is undefined when only you have spoken", () => {
    expect(latestInterviewerCaption([line("you", "hello")])).toBeUndefined();
  });
});
