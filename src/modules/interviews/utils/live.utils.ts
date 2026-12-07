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
  LiveCallState,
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
  reason: null,
  refusal: null,
  joinDisabledUntil: null,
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
          { type: "releaseCamera" },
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
      if (
        state.phase !== "connecting" &&
        state.phase !== "waiting-agent" &&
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
      return state.agentPresent
        ? { state: { ...state, phase: "in-call" }, effects: [] }
        : {
            state: { ...state, phase: "waiting-agent" },
            effects: [{ type: "startAgentTimer", attempt: state.attempt }],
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

    default:
      return unchanged(state);
  }
}
