"use client";

import { FlagIcon, RotateCcwIcon, TriangleAlertIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { useMutationCallbacks } from "@/hooks/use-mutation-callback";
import { isNoResponseError, parseApiError } from "@/lib/config/api.helper";
import { DrillSetupForm } from "@/modules/interviews/components/setup/DrillSetupForm";
import { InterviewConfigForm } from "@/modules/interviews/components/setup/InterviewConfigForm";
import { InterviewMessageCard } from "@/modules/interviews/components/common/InterviewMessageCard";
import { InterviewNotFoundCard } from "@/modules/interviews/components/common/InterviewNotFoundCard";
import { DrillSummary } from "@/modules/interviews/components/room/DrillSummary";
import { SessionSkeleton } from "@/modules/interviews/components/room/SessionSkeleton";
import {
  DRILL_ERROR_MESSAGES,
  DRILL_PAGE_COPY,
  DRILL_SETUP_COPY,
  DRILL_SUMMARY_COPY,
  INTERVIEWS_ROUTE,
  SETUP_MODES,
  START_TIMEOUT_MESSAGE,
} from "@/modules/interviews/constants";
import {
  useDrillQuery,
  useImportJobTextMutation,
  useImportJobUrlMutation,
  useInterviewMessagesQuery,
  useInterviewQuery,
  useStartDrillMutation,
  useStartInterviewMutation,
} from "@/modules/interviews/queries/interviews.queries";
import type {
  DrillRequest,
  ResumeStatus,
  SessionParam,
  StartInterviewFieldErrors,
  StartInterviewRequest,
} from "@/modules/interviews/types/interviews.types";
import { useEndedSession } from "@/modules/interviews/hooks/use-ended-session";
import { drillSummaryRows } from "@/modules/interviews/utils/drill.utils";
import { getStartErrorResult } from "@/modules/interviews/utils/interview.utils";
import {
  useMarkProfileMissing,
  useProfileQuery,
} from "@/modules/profile/queries/profile.queries";

import { ActiveInterview } from "./ActiveInterview";

type InterviewsContainerProps = {
  sessionParam: SessionParam;
  /** The signed-in user's initials, for the room's camera-off tile. */
  initials: string;
  /** The signed-in user's id, for the room's per-user browser preference. */
  userId: string;
};

/**
 * Picks the screen from `?session=` (setup card without it, interview screen with it), owns the
 * interview queries and navigation, and passes data and callbacks to presentational components.
 */
export function InterviewsContainer({
  sessionParam,
  initials,
  userId,
}: InterviewsContainerProps) {
  const router = useRouter();
  const sessionId = sessionParam.kind === "valid" ? sessionParam.id : undefined;
  const startInterview = useStartInterviewMutation();
  const startDrill = useStartDrillMutation();
  const [setupMode, setSetupMode] =
    useState<(typeof SETUP_MODES)[number]["value"]>("interview");
  // Fill the setup form's job description from a link or a whole pasted page; the form shows the result.
  const importJobUrl = useImportJobUrlMutation();
  const importJobText = useImportJobTextMutation();
  const interview = useInterviewQuery(sessionId);
  const messages = useInterviewMessagesQuery(sessionId);
  // A finished drill shows its summary, which needs the drill read; nothing else reads it here (the room reads its own).
  const finishedDrill =
    interview.data?.session.practice_style === "drill" &&
    interview.data.session.status === "completed";
  const drill = useDrillQuery(finishedDrill ? sessionId : undefined);
  // Gates the setup form's "Use my résumé" toggle; the same cached query as /resume.
  const profile = useProfileQuery();
  const markProfileMissing = useMarkProfileMissing();
  const resumeStatus: ResumeStatus = profile.isPending
    ? "checking"
    : profile.data === undefined
      ? "error"
      : profile.data === null
        ? "missing"
        : "available";
  // Keeps the form busy until the interview screen has actually replaced it.
  const [isNavigating, startNavigation] = useTransition();
  const ended = useEndedSession(sessionId);

  const { buildCallbacks } = useMutationCallbacks({ entityName: "Interview" });
  const startCallbacks = buildCallbacks("start", "interview", {
    errorMessage: "Couldn't start the interview",
  });
  // No reply within START_TIMEOUT_MS: a session may exist on the backend, but nothing can find it yet.
  const startTimeoutCallbacks = buildCallbacks("start", "interview", {
    errorMessage: START_TIMEOUT_MESSAGE,
  });

  const goToSetup = () => startNavigation(() => router.push(INTERVIEWS_ROUTE));
  const drillStartCallbacks = buildCallbacks("start", "interview", {
    errorMessage: DRILL_SETUP_COPY.startError,
  });

  async function handleStart(
    request: StartInterviewRequest,
  ): Promise<StartInterviewFieldErrors | void> {
    try {
      const created = await startInterview.mutateAsync(request);
      startNavigation(() =>
        router.push(`${INTERVIEWS_ROUTE}?session=${created.session.id}`),
      );
    } catch (error) {
      const fieldErrors = getStartErrorResult(error);
      if (fieldErrors) {
        // PROFILE_REQUIRED: cuewise-be just said there is no résumé (deleted since the form last checked), so the
        // profile cache says so too and the toggle turns off, even if a refetch would have failed.
        if (fieldErrors.use_profile) {
          markProfileMissing();
        }
        return fieldErrors;
      }
      (isNoResponseError(error)
        ? startTimeoutCallbacks
        : startCallbacks
      ).onError(error);
    }
  }

  /** Starts a drill. Failures are toasted here (the form keeps its values), so the form only has to wait. */
  async function handleStartDrill(request: DrillRequest): Promise<void> {
    try {
      const created = await startDrill.mutateAsync(request);
      startNavigation(() =>
        router.push(`${INTERVIEWS_ROUTE}?session=${created.session.id}`),
      );
    } catch (error) {
      (isNoResponseError(error)
        ? startTimeoutCallbacks
        : drillStartCallbacks
      ).onError(error);
    }
  }

  const notFound = (
    <InterviewNotFoundCard
      action={
        <Button size="lg" className="h-11" onClick={goToSetup}>
          Start a new interview
        </Button>
      }
    />
  );

  if (sessionParam.kind === "none") {
    return (
      <div className="flex flex-col gap-6">
        <div
          role="group"
          aria-label={DRILL_PAGE_COPY.modeGroup}
          className="flex flex-wrap gap-2"
        >
          {SETUP_MODES.map(({ value, label }) => (
            <Button
              key={value}
              type="button"
              size="lg"
              className="h-11"
              variant={setupMode === value ? "default" : "outline"}
              aria-pressed={setupMode === value}
              onClick={() => setSetupMode(value)}
            >
              {label}
            </Button>
          ))}
        </div>
        {setupMode === "drill" ? (
          <DrillSetupForm
            isPending={startDrill.isPending || isNavigating}
            onSubmit={handleStartDrill}
          />
        ) : (
          <InterviewConfigForm
            isPending={startInterview.isPending || isNavigating}
            onSubmit={handleStart}
            resumeStatus={resumeStatus}
            jobImport={{
              importJobUrl: importJobUrl.mutateAsync,
              importJobText: importJobText.mutateAsync,
              isImportingLink: importJobUrl.isPending,
              isImportingPaste: importJobText.isPending,
            }}
          />
        )}
      </div>
    );
  }
  if (sessionParam.kind === "invalid") {
    return notFound;
  }
  if (interview.isPending || messages.isPending) {
    return <SessionSkeleton />;
  }
  if (
    [interview, messages].some(
      (query) => query.isError && parseApiError(query.error).status === 404,
    )
  ) {
    return notFound;
  }
  // Only when nothing is cached: a failed background refetch keeps the interview on screen.
  if (!interview.data) {
    return (
      <InterviewMessageCard
        role="alert"
        icon={TriangleAlertIcon}
        title="We couldn't load this interview"
        description="Check your connection and try again."
        action={
          <Button
            variant="outline"
            size="lg"
            className="h-11"
            onClick={() => interview.refetch()}
          >
            <RotateCcwIcon aria-hidden data-icon="inline-start" />
            Try again
          </Button>
        }
      />
    );
  }
  if (
    interview.data.session.practice_style === "drill" &&
    interview.data.session.status === "abandoned"
  ) {
    // EC3: a drill that is no longer active can't be answered; say so and offer a new one.
    return (
      <InterviewMessageCard
        icon={FlagIcon}
        title={DRILL_SUMMARY_COPY.endedTitle}
        description={DRILL_ERROR_MESSAGES["not-active"]}
        action={
          <Button size="lg" className="h-11" onClick={goToSetup}>
            {DRILL_SUMMARY_COPY.startNew}
          </Button>
        }
      />
    );
  }
  if (finishedDrill) {
    if (drill.isError && parseApiError(drill.error).status === 404) {
      return notFound;
    }
    if (!drill.data) {
      return drill.isError ? (
        <InterviewMessageCard
          role="alert"
          icon={TriangleAlertIcon}
          title={DRILL_PAGE_COPY.loadErrorTitle}
          description={DRILL_PAGE_COPY.loadErrorDescription}
          action={
            <Button
              variant="outline"
              size="lg"
              className="h-11"
              onClick={() => drill.refetch()}
            >
              <RotateCcwIcon aria-hidden data-icon="inline-start" />
              {DRILL_PAGE_COPY.retry}
            </Button>
          }
        />
      ) : (
        <SessionSkeleton />
      );
    }
    return (
      <DrillSummary
        rows={drillSummaryRows(drill.data)}
        onStartNew={goToSetup}
      />
    );
  }
  return (
    <ActiveInterview
      key={sessionId}
      interview={interview.data}
      transcript={messages.data?.items}
      onRetryThread={() => messages.refetch()}
      isEnded={ended.isEnded}
      onEnd={ended.end}
      onStartNew={goToSetup}
      initials={initials}
      userId={userId}
    />
  );
}
