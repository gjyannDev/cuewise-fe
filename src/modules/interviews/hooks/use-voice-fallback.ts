import { useCallback, useEffect, useRef, useState } from "react";

type VoiceFallbackOptions = {
  /** Refetches the interview and its messages; says whether the interview is over. Rejects when a refetch fails. */
  refresh: () => Promise<"completed" | "in-progress">;
  /** Opens the old voice room. Runs from an effect, so it is the `join` of the render that holds the refreshed messages. */
  join: () => void;
  onCompleted: () => void;
  onFailed: () => void;
};

/**
 * "Continue with voice answers" (U8c3): refresh the interview, then open the old room on its open question. The room
 * reads that question from the render it joins in, so the join runs from an effect after the refresh, not from the
 * promise. A second `start` while busy does nothing. After the join the hook stays busy: the call screen is gone.
 */
export function useVoiceFallback({ refresh, join, onCompleted, onFailed }: VoiceFallbackOptions) {
  const [status, setStatus] = useState<"idle" | "refreshing" | "joining">("idle");
  const running = useRef(false);
  const joined = useRef(false);

  const start = useCallback(() => {
    if (running.current) return;
    running.current = true;
    joined.current = false;
    setStatus("refreshing");
    refresh().then(
      (result) => {
        if (result === "in-progress") {
          setStatus("joining");
          return;
        }
        running.current = false;
        setStatus("idle");
        onCompleted();
      },
      () => {
        running.current = false;
        setStatus("idle");
        onFailed();
      },
    );
  }, [refresh, onCompleted, onFailed]);

  useEffect(() => {
    if (status !== "joining" || joined.current) return;
    joined.current = true;
    join();
  }, [status, join]);

  return { start, busy: status !== "idle" };
}
