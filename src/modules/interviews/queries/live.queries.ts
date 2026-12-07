import { useMutation } from "@tanstack/react-query";

import { liveService } from "../services/live.services";
import { interviewKeys } from "./interviews.keys";

/**
 * Fetches a fresh live-call token. Nothing is cached: the token lives only in the join that asked for it. A refusal
 * is read by `use-live-call` (`getLiveTokenErrorResult`), which also refetches the interview on a 409.
 */
export function useLiveTokenMutation(id: string) {
  return useMutation({
    mutationKey: interviewKeys.liveToken(id),
    mutationFn: () => liveService.token(id),
  });
}
