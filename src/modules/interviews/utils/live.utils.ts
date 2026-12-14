import axios, { AxiosHeaders, type RawAxiosHeaders } from "axios";

import { parseApiError } from "@/lib/config/api.helper";

import {
  LIVE_TOKEN_DEFAULT_RETRY_SECONDS,
  LIVE_TOKEN_MAX_RETRY_SECONDS,
  LIVE_TOKEN_MESSAGES,
} from "../constants";
import type {
  LiveCallEffect,
  LiveCallEvent,
  LiveCallPhase,
  LiveCallState,
  LiveCaption,
  LiveCaptionUpdate,
  LiveEndReason,
  LiveTokenErrorResult,
} from "../types/interviews.types";

/** Seconds from a Retry-After header, at most `LIVE_TOKEN_MAX_RETRY_SECONDS`; anything that isn't a positive whole number reads as the default wait. */
function retryAfterSeconds(error: unknown): number {
  const raw = axios.isAxiosError(error)
    ? new AxiosHeaders(
        error.response?.headers as RawAxiosHeaders | undefined,
      ).get("retry-after")
    : undefined;
  const seconds =
    typeof raw === "string" && /^\d+$/.test(raw) ? Number(raw) : 0;
  return seconds > 0
    ? Math.min(seconds, LIVE_TOKEN_MAX_RETRY_SECONDS)
    : LIVE_TOKEN_DEFAULT_RETRY_SECONDS;
}

/**
 * What a refused live-token request means (EC3–EC6). 401 never reaches here (the session-expired redirect handles it).
 * Backend text is never shown; no response, a timeout and 503 all read as "not available", and Join now still works.
 */
export function getLiveTokenErrorResult(error: unknown): LiveTokenErrorResult {
  const { status } = parseApiError(error);
  if (status === 404)
    return { kind: "not-found", message: LIVE_TOKEN_MESSAGES.notFound };
  if (status === 409)
    return { kind: "resync", message: LIVE_TOKEN_MESSAGES.notInProgress };
  if (status === 429)
    return {
      kind: "rate-limited",
      retryAfterSeconds: retryAfterSeconds(error),
    };
  return { kind: "unavailable", message: LIVE_TOKEN_MESSAGES.unavailable };
}

/**
 * The live call's whole flow as one pure function, like `reduceRoomTurn`: given what happened, the next state and the
 * effects to run (check the mic, fetch a token, connect, disconnect, the agent timer). It never touches the network or
 * LiveKit; `use-live-call` runs the effects. Every join, retry and rejoin is the same `join` event, so each one checks
 * the microphone first and fetches a new token (never reused). Events carry their attempt number; one from an earlier
 * join (a Leave in between, a late LiveKit callback) is ignored.
 */
type Result = { state: LiveCallState; effects: LiveCallEffect[] };

export const initialLiveCallState: LiveCallState = {
  phase: "idle",
  attempt: 0,
  agentPresent: false,
  completed: false,
  reason: null,
  refusal: null,
  joinDisabledUntil: null,
  micMuted: false,
  speakerMuted: false,
};

const unchanged = (state: LiveCallState): Result => ({ state, effects: [] });

/** The call is over on its own: stop the timer, close the connection, and wait for Rejoin or Leave. */
const end = (state: LiveCallState, reason: LiveEndReason): Result => ({
  state: { ...state, phase: "ended", reason },
  effects: [{ type: "stopAgentTimer" }, { type: "disconnect" }],
});

const CONNECTED_PHASES = new Set<LiveCallState["phase"]>([
  "connecting",
  "waiting-agent",
  "in-call",
  "reconnecting",
]);

export function reduceLiveCall(
  state: LiveCallState,
  event: LiveCallEvent,
): Result {
  if (event.type === "join") {
    const blocked =
      state.joinDisabledUntil !== null && event.now < state.joinDisabledUntil;
    if ((state.phase !== "idle" && state.phase !== "ended") || blocked)
      return unchanged(state);
    const attempt = state.attempt + 1;
    return {
      state: {
        ...initialLiveCallState,
        phase: "checking-mic",
        attempt,
        joinDisabledUntil: state.joinDisabledUntil,
      },
      effects: [{ type: "checkMic", attempt }],
    };
  }

  if (event.type === "leave") {
    if (state.phase === "idle") return unchanged(state);
    return {
      state: {
        ...initialLiveCallState,
        attempt: state.attempt + 1,
        joinDisabledUntil: state.joinDisabledUntil,
      },
      effects: [{ type: "stopAgentTimer" }, { type: "disconnect" }],
    };
  }

  if (event.type === "toggleSpeaker") {
    if (state.phase === "idle") return unchanged(state);
    return { state: { ...state, speakerMuted: !state.speakerMuted }, effects: [] };
  }

  if (event.attempt !== state.attempt) return unchanged(state);

  switch (event.type) {
    case "micChecked": {
      if (state.phase !== "checking-mic") return unchanged(state);
      // The lobby already shows why the microphone failed; nothing else happens (EC1, EC2).
      if (!event.usable)
        return { state: { ...state, phase: "idle" }, effects: [] };
      return {
        state: { ...state, phase: "fetching-token" },
        effects: [{ type: "fetchToken", attempt: state.attempt }],
      };
    }

    case "tokenFetched": {
      if (state.phase !== "fetching-token") return unchanged(state);
      return {
        state: { ...state, phase: "connecting" },
        effects: [
          {
            type: "connect",
            attempt: state.attempt,
            url: event.url,
            token: event.token,
          },
        ],
      };
    }

    case "tokenRefused": {
      if (state.phase !== "fetching-token") return unchanged(state);
      const { result, now } = event;
      return {
        state: {
          ...state,
          phase: "idle",
          refusal: result,
          joinDisabledUntil:
            result.kind === "rate-limited"
              ? now + result.retryAfterSeconds * 1000
              : state.joinDisabledUntil,
        },
        effects: result.kind === "resync" ? [{ type: "refetchInterview" }] : [],
      };
    }

    case "connected": {
      if (state.phase !== "connecting") return unchanged(state);
      return {
        state: { ...state, phase: "waiting-agent" },
        effects: [{ type: "startAgentTimer", attempt: state.attempt }],
      };
    }

    case "agentJoined": {
      // Also while `in-call` without an agent: the last one left and a new one came before the read answered.
      if (
        state.phase !== "connecting" &&
        state.phase !== "waiting-agent" &&
        state.phase !== "in-call" &&
        state.phase !== "reconnecting"
      ) {
        return unchanged(state);
      }
      const phase = state.phase === "reconnecting" ? "reconnecting" : "in-call";
      return {
        state: { ...state, phase, agentPresent: true },
        effects: [{ type: "stopAgentTimer" }],
      };
    }

    case "agentLeft": {
      // The last interviewer left: either the interview is over (the agent leaves after the closing) or the call broke.
      // The database decides, so read the interview. Another agent still in the room (a quick rejoin) changes nothing.
      if (state.phase !== "in-call" && state.phase !== "reconnecting")
        return unchanged(state);
      if (event.agentsRemaining > 0) return unchanged(state);
      return {
        state: { ...state, agentPresent: false },
        effects: [{ type: "readInterview", attempt: state.attempt }],
      };
    }

    case "interviewRead": {
      if (state.phase !== "in-call" && state.phase !== "reconnecting")
        return unchanged(state);
      // An agent that joined while the interview was being read wins: the call goes on.
      if (state.agentPresent) return unchanged(state);
      if (event.status === "completed") {
        return {
          state: { ...state, phase: "idle", completed: true },
          effects: [{ type: "stopAgentTimer" }, { type: "disconnect" }],
        };
      }
      if (event.status === "failed") return end(state, "dropped");
      // Still in progress: wait for an agent with the usual timer. While reconnecting, `reconnected` starts it.
      return state.phase === "reconnecting"
        ? unchanged(state)
        : {
            state: { ...state, phase: "waiting-agent" },
            effects: [{ type: "startAgentTimer", attempt: state.attempt }],
          };
    }

    case "agentTimeout": {
      if (state.phase !== "waiting-agent") return unchanged(state);
      return end(state, "no-agent");
    }

    case "reconnecting": {
      if (state.phase !== "waiting-agent" && state.phase !== "in-call")
        return unchanged(state);
      return { state: { ...state, phase: "reconnecting" }, effects: [] };
    }

    case "reconnected": {
      if (state.phase !== "reconnecting") return unchanged(state);
      if (!state.agentPresent) {
        return {
          state: { ...state, phase: "waiting-agent" },
          effects: [{ type: "startAgentTimer", attempt: state.attempt }],
        };
      }
      // The agent left while the connection was down: the same as it leaving now.
      return event.agentsInRoom > 0
        ? { state: { ...state, phase: "in-call" }, effects: [] }
        : {
            state: { ...state, phase: "in-call", agentPresent: false },
            effects: [{ type: "readInterview", attempt: state.attempt }],
          };
    }

    case "disconnected": {
      if (!CONNECTED_PHASES.has(state.phase)) return unchanged(state);
      return end(
        state,
        event.reason === "duplicate-identity" ? "other-tab" : "dropped",
      );
    }

    case "micLost": {
      if (!CONNECTED_PHASES.has(state.phase)) return unchanged(state);
      return end(state, "mic-lost");
    }

    // Only while the call is up: the toggle is disabled outside it (EC5).
    case "toggleMic": {
      if (state.phase !== "in-call") return unchanged(state);
      const micMuted = !state.micMuted;
      return {
        state: { ...state, micMuted },
        effects: [{ type: "setMic", enabled: !micMuted }],
      };
    }

    case "agentStoppedSpeaking": {
      if (state.phase !== "in-call") return unchanged(state);
      return { state, effects: [{ type: "refetchInterview" }] };
    }

    default:
      return unchanged(state);
  }
}

/** The clock counts from the connect and keeps going through a reconnect. */
export function liveClockRunning(phase: LiveCallPhase): boolean {
  return phase === "waiting-agent" || phase === "in-call" || phase === "reconnecting";
}

/** The interviewer's last caption line, for the stage (the candidate's own lines only show in the transcript). */
export function latestInterviewerCaption(captions: readonly LiveCaption[]): string | undefined {
  return captions.findLast((caption) => caption.speaker === "interviewer")?.text;
}

/**
 * Puts one caption update into the list: the same stream id, or the same transcription segment, replaces the text
 * (keeping the first id and time, so a line stays where it began); anything else appends. Sorted by start time.
 */
export function mergeCaption(
  captions: readonly LiveCaptionUpdate[],
  update: LiveCaptionUpdate,
): LiveCaptionUpdate[] {
  const index = captions.findIndex(
    (c) =>
      c.id === update.id ||
      (update.segmentId !== null && c.segmentId === update.segmentId),
  );
  const next =
    index === -1
      ? [...captions, update]
      : captions.map((c, i) =>
          i === index
            ? { ...c, text: update.text, final: update.final }
            : c,
        );
  return next.sort((a, b) => a.timestamp - b.timestamp);
}

/**
 * Reads one caption stream and reports the text so far after each chunk. A stream that ends badly (the room
 * disconnected in the middle of a line, `DataStreamError`) stops quietly: the caption keeps what arrived, and nothing
 * escapes to become an unhandled rejection.
 */
export async function readCaptionStream(
  chunks: AsyncIterable<string>,
  onText: (text: string) => void,
): Promise<void> {
  let text = "";
  try {
    for await (const chunk of chunks) {
      text += chunk;
      onText(text);
    }
  } catch {
    // Captions are a convenience; a broken stream is no reason to fail the call.
  }
}
