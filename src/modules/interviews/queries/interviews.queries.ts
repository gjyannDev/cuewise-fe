import {
  keepPreviousData,
  skipToken,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useCallback, useEffect, useRef } from "react";

import { ANSWER_TIMEOUT_MS, FEEDBACK_POLL_MS } from "../constants";
import { interviewsService } from "../services/interviews.services";
import type {
  AnswerOutcome,
  AnswerRequest,
  AnswerStreamEvent,
  DrillRequest,
  Feedback,
  Interview,
  InterviewListParams,
  JobTextRequest,
  StartCustomInterviewRequest,
  StartInterviewRequest,
  Transcript,
} from "../types/interviews.types";
import {
  appendAnswerTurn,
  getAnswerErrorResult,
} from "../utils/transcript.utils";
import {
  FeedbackLostError,
  getFeedbackErrorResult,
} from "../utils/feedback.utils";
import { AnswerStreamError } from "../utils/stream.utils";
import { interviewKeys } from "./interviews.keys";

export function useStartInterviewMutation() {
  const onSuccess = useOnInterviewStarted();

  return useMutation({
    mutationKey: interviewKeys.start(),
    mutationFn: (params: StartInterviewRequest) =>
      interviewsService.start(params),
    onSuccess,
  });
}

/** The Custom Interviewer's start: the candidate's own questions. Same cache updates as a generated start. */
export function useStartCustomInterviewMutation() {
  const onSuccess = useOnInterviewStarted();

  return useMutation({
    mutationKey: interviewKeys.startCustom(),
    mutationFn: (params: StartCustomInterviewRequest) =>
      interviewsService.startCustom(params),
    onSuccess,
  });
}

function useOnInterviewStarted() {
  const queryClient = useQueryClient();

  // The response is the full interview, so the session view renders from the cache without a GET.
  return (interview: Interview) => {
    queryClient.setQueryData(
      interviewKeys.detail(interview.session.id),
      interview,
    );
    // Starting abandons the previous in-progress interview and adds a row: the history is out of date.
    void queryClient.invalidateQueries({ queryKey: interviewKeys.lists() });
  };
}

/** A drill's start (AF4a): the first question comes back with the session, like any start. */
export function useStartDrillMutation() {
  const onSuccess = useOnInterviewStarted();

  return useMutation({
    mutationKey: interviewKeys.startDrill(),
    mutationFn: (params: DrillRequest) => interviewsService.startDrill(params),
    onSuccess,
  });
}

/** The drill as it stands (resume and summary). Pass no id to keep it idle (an interview has no drill to read). */
export function useDrillQuery(id: string | undefined) {
  return useQuery({
    queryKey: interviewKeys.drill(id ?? ""),
    queryFn: id ? () => interviewsService.getDrill(id) : skipToken,
  });
}

/**
 * One marked attempt. The reply is for the screen to show; the stored drill (its attempts, attempts left) and the
 * history row (`answered_count`) are now out of date. Failures go to the caller (`getDrillErrorResult` decides).
 */
export function useDrillAttemptMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: interviewKeys.drillAttempt(id),
    mutationFn: (params: AnswerRequest) =>
      interviewsService.attemptDrill(id, params),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: interviewKeys.drill(id) });
      void queryClient.invalidateQueries({ queryKey: interviewKeys.lists() });
    },
  });
}

/**
 * Moves the drill on. The reply is the whole interview (its `current_question` is null once the last question is
 * done), so the cache takes it without a GET; the conversation gains the new question, and the drill and the history
 * row change too.
 */
export function useDrillNextMutation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: interviewKeys.drillNext(id),
    mutationFn: () => interviewsService.nextDrill(id),
    onSuccess: (interview) => {
      queryClient.setQueryData(interviewKeys.detail(id), interview);
      void queryClient.invalidateQueries({
        queryKey: interviewKeys.messages(id),
      });
      void queryClient.invalidateQueries({ queryKey: interviewKeys.drill(id) });
      void queryClient.invalidateQueries({ queryKey: interviewKeys.lists() });
    },
  });
}

/**
 * A job posting's text from its link, for the setup form's job description. Nothing is cached: the text goes into
 * the form for review, and only Start sends it. Errors go to the caller (`getJobImportErrorResult` decides where).
 */
export function useImportJobUrlMutation() {
  return useMutation({
    mutationKey: interviewKeys.importJobUrl(),
    mutationFn: (url: string) => interviewsService.importJobUrl(url),
  });
}

/** A whole posting page the candidate pasted, cleaned by cuewise-be. Same rules as `useImportJobUrlMutation`. */
export function useImportJobTextMutation() {
  return useMutation({
    mutationKey: interviewKeys.importJobText(),
    mutationFn: (request: JobTextRequest) =>
      interviewsService.importJobText(request),
  });
}

/** One history page (`/history`); the previous page stays on screen while the next one loads. */
export function useInterviewHistoryQuery(params: InterviewListParams) {
  return useQuery({
    queryKey: interviewKeys.list(params),
    queryFn: () => interviewsService.list(params),
    placeholderData: keepPreviousData,
  });
}

/** Pass no id to keep the query idle (e.g. on the setup form). */
export function useInterviewQuery(id: string | undefined) {
  return useQuery({
    queryKey: interviewKeys.detail(id ?? ""),
    queryFn: id ? () => interviewsService.get(id) : skipToken,
  });
}

/** Marks an interview stale and refetches it if shown (e.g. after the live-token route says it is no longer in progress). */
export function useRefetchInterview(id: string) {
  const queryClient = useQueryClient();
  return () =>
    queryClient.invalidateQueries({ queryKey: interviewKeys.detail(id) });
}

/**
 * Reads the interview fresh (never from cache, one try) and says whether it is over. The page's cache is updated too.
 * The live call asks it when the interviewer left, and the room asks it after Leave: the database decides, not a signal.
 * The call's `onClose` effect depends on its callbacks, so this function keeps one identity per interview.
 */
export function useReadInterviewStatus(id: string) {
  const queryClient = useQueryClient();
  return useCallback(async (): Promise<"completed" | "in-progress"> => {
    const interview = await queryClient.fetchQuery({
      queryKey: interviewKeys.detail(id),
      queryFn: () => interviewsService.get(id),
      staleTime: 0,
      retry: false,
    });
    return interview.session.status === "completed"
      ? "completed"
      : "in-progress";
  }, [queryClient, id]);
}

/**
 * Refetches the shown interview and its messages (both sit under `detail(id)`), waits for them, and says whether the
 * interview is over. Rejects when a refetch fails. The voice fallback calls it so the old room opens on the question the
 * live call left open, not on the turns cached before the call. Keeps one identity per interview.
 */
export function useRefreshInterview(id: string) {
  const queryClient = useQueryClient();
  return useCallback(async (): Promise<"completed" | "in-progress"> => {
    await queryClient.invalidateQueries(
      { queryKey: interviewKeys.detail(id) },
      { throwOnError: true },
    );
    const interview = queryClient.getQueryData<Interview>(
      interviewKeys.detail(id),
    );
    return interview?.session.status === "completed"
      ? "completed"
      : "in-progress";
  }, [queryClient, id]);
}

/** The conversation so far: every shown question, then its answer and reaction. Idle without an id. */
export function useInterviewMessagesQuery(id: string | undefined) {
  return useQuery({
    queryKey: interviewKeys.messages(id ?? ""),
    queryFn: id ? () => interviewsService.messages(id) : skipToken,
  });
}

type AnswerStreamOptions = {
  /** Every event of the turn as it arrives (the screen shows them before the turn is saved). */
  onEvent: (event: AnswerStreamEvent) => void;
};

/**
 * Sends an answer as a streamed turn. Events go to `onEvent` as they arrive; the cache changes once, at `done`, with
 * the same update a full reply used to make. Leaving the screen cancels the request (cuewise-be then stops its LLM
 * call) and nothing is written; the browser's own time budget runs out like a dropped connection.
 */
export function useAnswerInterviewMutation(
  id: string,
  { onEvent }: AnswerStreamOptions,
) {
  const queryClient = useQueryClient();
  // detail(id) is a prefix of messages(id), so this covers the interview and its conversation.
  const cancelFetches = () =>
    queryClient.cancelQueries({ queryKey: interviewKeys.detail(id) });
  const leave = useRef<AbortController | null>(null);
  const onEventRef = useRef(onEvent);
  useEffect(() => {
    onEventRef.current = onEvent;
  });
  // Unmounting is a subscription ending: abort the turn in flight.
  useEffect(() => () => leave.current?.abort(), []);

  /**
   * No reply came back, but cuewise-be saves the turn at its end, so it may have succeeded. If the interview has
   * moved past the question, it did: reload the conversation and report `recovered`. Otherwise rethrow; the screen
   * says the send couldn't be confirmed, and a resend either succeeds or gets a 409 that resyncs.
   */
  async function recover(
    error: unknown,
    { question_id }: AnswerRequest,
  ): Promise<AnswerOutcome> {
    const interview = await queryClient.fetchQuery({
      queryKey: interviewKeys.detail(id),
      queryFn: () => interviewsService.get(id),
      staleTime: 0,
      retry: false,
    });
    if (interview.current_question?.id === question_id) {
      throw error;
    }
    await queryClient.invalidateQueries({
      queryKey: interviewKeys.messages(id),
    });
    return { kind: "recovered" };
  }

  async function streamTurn(
    params: AnswerRequest,
    signal: AbortSignal,
  ): Promise<AnswerOutcome> {
    try {
      for await (const event of interviewsService.answerStream(
        id,
        params,
        signal,
      )) {
        onEventRef.current(event);
        if (event.event === "done") {
          return { kind: "answered", response: event.data };
        }
        if (event.event === "error") {
          throw new AnswerStreamError("event", event.data.code);
        }
      }
    } catch (error) {
      // Our own abort (unmount) or the time budget: both end up here as an AbortError / TimeoutError.
      if (signal.aborted && !(error instanceof AnswerStreamError)) {
        throw new AnswerStreamError("interrupted");
      }
      throw error;
    }
    throw new AnswerStreamError("interrupted");
  }

  return useMutation({
    mutationKey: interviewKeys.answer(id),
    mutationFn: async (params: AnswerRequest): Promise<AnswerOutcome> => {
      const controller = new AbortController();
      leave.current = controller;
      const signal = AbortSignal.any([
        controller.signal,
        AbortSignal.timeout(ANSWER_TIMEOUT_MS),
      ]);
      try {
        const outcome = await streamTurn(params, signal);
        // A `done` that raced the unmount: the screen is gone, so nothing is written.
        return controller.signal.aborted ? { kind: "cancelled" } : outcome;
      } catch (error) {
        if (controller.signal.aborted) {
          return { kind: "cancelled" };
        }
        if (getAnswerErrorResult(error).kind !== "unknown") {
          throw error;
        }
        return recover(error, params);
      } finally {
        if (leave.current === controller) {
          leave.current = null;
        }
      }
    },
    // A refetch already in flight (e.g. on window focus) would land after the write below and erase the new turn.
    onMutate: cancelFetches,
    // The backend has moved on, so the cache does too, without a GET.
    onSuccess: async (outcome, request) => {
      if (outcome.kind === "cancelled") {
        return;
      }
      // Answered (or recovered): the interview's progress, and maybe its status, changed in the history.
      void queryClient.invalidateQueries({ queryKey: interviewKeys.lists() });
      if (outcome.kind !== "answered") {
        return;
      }
      const { response } = outcome;
      await cancelFetches();
      queryClient.setQueryData<Interview>(interviewKeys.detail(id), {
        session: response.session,
        current_question: response.current_question,
      });
      queryClient.setQueryData<Transcript>(
        interviewKeys.messages(id),
        (transcript) => appendAnswerTurn(transcript, request, response),
      );
    },
    // Answered elsewhere, completed, or gone: refetch so the screen shows what the backend says is current.
    onError: (error) => {
      if (getAnswerErrorResult(error).kind === "resync") {
        return queryClient.invalidateQueries({
          queryKey: interviewKeys.detail(id),
        });
      }
    },
  });
}

/**
 * The interview's stored feedback (null: none requested yet). A `generating` row is read again every few seconds until
 * it is generated or failed; nothing polls otherwise, and polling stops when the page goes away. Pass no id to keep it
 * idle (the dashboard, until it knows the newest completed interview).
 */
export function useFeedbackQuery(id: string | undefined) {
  return useQuery({
    queryKey: interviewKeys.feedback(id ?? ""),
    queryFn: id ? () => interviewsService.getFeedback(id) : skipToken,
    refetchInterval: (query) =>
      query.state.data?.status === "generating" ? FEEDBACK_POLL_MS : false,
  });
}

/**
 * Generates the feedback, or returns the one already stored. cuewise-be finishes and stores it even when this request
 * gets no reply, or when another request is already generating (409): then the stored row is read instead, and the
 * page polls it if it is still `generating`. Nothing stored after a lost reply is `FeedbackLostError`.
 */
export function useGenerateFeedbackMutation(id: string) {
  const queryClient = useQueryClient();
  const readStored = () =>
    queryClient.fetchQuery({
      queryKey: interviewKeys.feedback(id),
      queryFn: () => interviewsService.getFeedback(id),
      staleTime: 0,
      retry: false,
    });

  return useMutation({
    mutationKey: interviewKeys.generateFeedback(id),
    mutationFn: async (): Promise<Feedback> => {
      try {
        return await interviewsService.generateFeedback(id);
      } catch (error) {
        if (getFeedbackErrorResult(error).kind !== "poll") {
          throw error;
        }
        const stored = await readStored();
        if (stored === null) {
          throw new FeedbackLostError();
        }
        return stored;
      }
    },
    onSuccess: (feedback) => {
      queryClient.setQueryData<Feedback | null>(
        interviewKeys.feedback(id),
        feedback,
      );
    },
  });
}
