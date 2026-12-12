"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { feedbackStartRoute } from "../constants";
import { useRefreshInterview } from "../queries/interviews.queries";
import type { InterviewSession } from "../types/interviews.types";

type InterviewCompletionOptions = {
  session: Pick<InterviewSession, "id" | "mode">;
  /** A custom interview is over and refreshed: the screen shows its transcript and closing card. */
  onFinished: () => void;
};

/**
 * What happens when the interview finishes on the live screen. A generated one opens its feedback. A custom one has no
 * feedback: it is refreshed so the room opens on the saved transcript, then `onFinished` runs (also when the refresh
 * fails, so the candidate lands on the closing card with what is cached instead of a dead end).
 *
 * `complete` keeps one identity per interview: the live call re-runs its close effect whenever the callback changes, so
 * a new identity after the call closed would close it a second time. `onFinished` is read through a ref for that reason.
 */
export function useInterviewCompletion({ session, onFinished }: InterviewCompletionOptions) {
  const router = useRouter();
  const { id, mode } = session;
  const refresh = useRefreshInterview(id);
  const [finishing, setFinishing] = useState(false);
  const finished = useRef(onFinished);
  useEffect(() => {
    finished.current = onFinished;
  });

  const complete = useCallback(async () => {
    if (mode !== "custom") {
      router.push(feedbackStartRoute(id));
      return;
    }
    setFinishing(true);
    try {
      await refresh();
    } catch {
      // The cached transcript is shown instead; the next visit loads the saved one.
    }
    setFinishing(false);
    finished.current();
  }, [router, refresh, id, mode]);

  return { complete, finishing };
}
