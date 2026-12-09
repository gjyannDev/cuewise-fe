import { useCallback, useLayoutEffect, useRef, useState } from "react";

import { LIVE_AGENT_WAIT_MS } from "../constants";
import type {
  LiveCallEffect,
  LiveCallEvent,
  LiveCallState,
  LivePort,
  LiveToken,
} from "../types/interviews.types";
import {
  getLiveTokenErrorResult,
  initialLiveCallState,
  reduceLiveCall,
} from "../utils/live.utils";

type Deps = {
  port: LivePort;
  /** Asks for the microphone; true when it can be used. The lobby shows why when it can't. */
  checkMic: () => Promise<boolean>;
  fetchToken: () => Promise<LiveToken>;
  releaseCamera: () => void;
  refetch: () => Promise<unknown>;
  /** Reads the interview fresh once the last agent left: is it over? Rejects when the read fails. */
  readStatus: () => Promise<"completed" | "in-progress">;
};

/**
 * Runs the live call: feeds events to `reduceLiveCall` and carries out its effects with the injected collaborators
 * (the LiveKit port, the microphone check, the token request). Holds the 15 s agent timer, and disconnects and resets
 * when the screen goes away: under `cacheComponents` a left page is hidden, not unmounted, and hiding runs this cleanup.
 * The token lives only in the `connect` effect's arguments: never in state, storage or the URL.
 */
export function useLiveCall(deps: Deps) {
  const [state, setState] = useState<LiveCallState>(initialLiveCallState);
  const stateRef = useRef(state);
  const depsRef = useRef(deps);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const dispatchRef = useRef<(event: LiveCallEvent) => void>(() => {});

  const stopTimer = useCallback(() => clearTimeout(timerRef.current), []);

  const run = useCallback((effect: LiveCallEffect) => {
    const { port, checkMic, fetchToken, releaseCamera, refetch, readStatus } =
      depsRef.current;
    const dispatch = (event: LiveCallEvent) => dispatchRef.current(event);
    switch (effect.type) {
      case "checkMic": {
        const { attempt } = effect;
        checkMic().then(
          (usable) => dispatch({ type: "micChecked", attempt, usable }),
          () => dispatch({ type: "micChecked", attempt, usable: false }),
        );
        return;
      }
      case "fetchToken": {
        const { attempt } = effect;
        fetchToken().then(
          ({ url, token }) =>
            dispatch({ type: "tokenFetched", attempt, url, token }),
          (error: unknown) =>
            dispatch({
              type: "tokenRefused",
              attempt,
              result: getLiveTokenErrorResult(error),
              now: Date.now(),
            }),
        );
        return;
      }
      case "releaseCamera":
        releaseCamera();
        return;
      case "connect": {
        const { attempt, url, token } = effect;
        port
          .connect(url, token, {
            onConnected: () => dispatch({ type: "connected", attempt }),
            onAgentJoined: () => dispatch({ type: "agentJoined", attempt }),
            onAgentLeft: (agentsRemaining) =>
              dispatch({ type: "agentLeft", attempt, agentsRemaining }),
            onReconnecting: () => dispatch({ type: "reconnecting", attempt }),
            onReconnected: (agentsInRoom) =>
              dispatch({ type: "reconnected", attempt, agentsInRoom }),
            onDisconnected: (reason) =>
              dispatch({ type: "disconnected", attempt, reason }),
            onMicLost: () => dispatch({ type: "micLost", attempt }),
          })
          .catch(() =>
            dispatch({ type: "disconnected", attempt, reason: "closed" }),
          );
        return;
      }
      case "disconnect":
        port.disconnect();
        return;
      case "startAgentTimer": {
        const { attempt } = effect;
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(
          () => dispatch({ type: "agentTimeout", attempt }),
          LIVE_AGENT_WAIT_MS,
        );
        return;
      }
      case "stopAgentTimer":
        clearTimeout(timerRef.current);
        return;
      case "refetchInterview":
        void refetch();
        return;
      case "readInterview": {
        const { attempt } = effect;
        readStatus().then(
          (status) => dispatch({ type: "interviewRead", attempt, status }),
          () => dispatch({ type: "interviewRead", attempt, status: "failed" }),
        );
        return;
      }
    }
  }, []);

  useLayoutEffect(() => {
    depsRef.current = deps;
    dispatchRef.current = (event) => {
      const next = reduceLiveCall(stateRef.current, event);
      stateRef.current = next.state;
      setState(next.state);
      next.effects.forEach(run);
    };
  });

  const join = useCallback(
    () => dispatchRef.current({ type: "join", now: Date.now() }),
    [],
  );
  const leave = useCallback(() => dispatchRef.current({ type: "leave" }), []);

  useLayoutEffect(
    () => () => {
      dispatchRef.current({ type: "leave" });
      stopTimer();
    },
    [stopTimer],
  );

  return { state, join, leave };
}
