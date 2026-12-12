"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { useMutationCallbacks } from "@/hooks/use-mutation-callback";
import { isNoResponseError } from "@/lib/config/api.helper";
import { CustomInterviewForm } from "@/modules/interviews/components/setup/CustomInterviewForm";
import { interviewSessionRoute, START_TIMEOUT_MESSAGE } from "@/modules/interviews/constants";
import { useStartCustomInterviewMutation } from "@/modules/interviews/queries/interviews.queries";
import type {
  CustomInterviewFieldErrors,
  StartCustomInterviewRequest,
} from "@/modules/interviews/types/interviews.types";
import { getCustomStartErrorResult } from "@/modules/interviews/utils/custom.utils";

/** Starts a custom interview and opens its lobby; the form is presentational. */
export function CustomInterviewContainer() {
  const router = useRouter();
  const startCustom = useStartCustomInterviewMutation();
  // Keeps the form busy until the lobby has actually replaced it.
  const [isNavigating, startNavigation] = useTransition();

  const { buildCallbacks } = useMutationCallbacks({ entityName: "Interview" });
  const startCallbacks = buildCallbacks("start", "interview", { errorMessage: "Couldn't start the interview" });
  // No reply within the budget: a session may exist on the backend, but nothing can find it yet.
  const startTimeoutCallbacks = buildCallbacks("start", "interview", { errorMessage: START_TIMEOUT_MESSAGE });

  async function handleStart(request: StartCustomInterviewRequest): Promise<CustomInterviewFieldErrors | void> {
    try {
      const created = await startCustom.mutateAsync(request);
      startNavigation(() => router.push(interviewSessionRoute(created.session.id)));
    } catch (error) {
      const fieldErrors = getCustomStartErrorResult(error);
      if (fieldErrors) {
        return fieldErrors;
      }
      (isNoResponseError(error) ? startTimeoutCallbacks : startCallbacks).onError(error);
    }
  }

  return <CustomInterviewForm isPending={startCustom.isPending || isNavigating} onSubmit={handleStart} />;
}
