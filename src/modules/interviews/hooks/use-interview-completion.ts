"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

import { feedbackStartRoute, interviewSessionRoute } from "../constants";
import type { InterviewSession } from "../types/interviews.types";

type InterviewCompletionOptions = {
  session: Pick<InterviewSession, "id" | "practice_style">;
};

/**
 * What happens when the interview finishes on the live screen: the feedback start page opens, for a generated and a
 * custom interview alike. A drill has no feedback (that page answers it with a 409), so it opens its own screen, where
 * the finished drill shows its summary. The three finish paths (the last answer, Leave, a lost call) all end here.
 *
 * `complete` keeps one identity per interview: the live call re-runs its close effect whenever the callback changes, so
 * a new identity after the call closed would close it a second time.
 */
export function useInterviewCompletion({ session }: InterviewCompletionOptions) {
  const router = useRouter();
  const { id, practice_style: practiceStyle } = session;

  const complete = useCallback(async () => {
    router.push(
      practiceStyle === "drill" ? interviewSessionRoute(id) : feedbackStartRoute(id),
    );
  }, [router, id, practiceStyle]);

  return { complete };
}
