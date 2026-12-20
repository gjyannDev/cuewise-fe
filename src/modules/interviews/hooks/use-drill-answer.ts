import { useState } from "react";
import { toast } from "sonner";

import { DRILL_CHECKING_LABEL, DRILL_ERROR_MESSAGES } from "../constants";
import {
  useDrillAttemptMutation,
  useDrillNextMutation,
  useRefetchInterview,
} from "../queries/interviews.queries";
import type {
  Drill,
  DrillErrorResult,
  DrillResult,
  SendResult,
  TranscriptItem,
} from "../types/interviews.types";
import {
  getDrillErrorResult,
  storedResult,
  toDrillResult,
} from "../utils/drill.utils";

/** Failures where the attempt was not saved and nothing moved: the answer stays in review to send again. */
const KEEP_UNSENT = new Set<DrillErrorResult["kind"]>([
  "rate-limited",
  "failed",
]);
/** A refused next that changed nothing: no reload, the message is enough. */
const NO_RELOAD_ON_NEXT = new Set<DrillErrorResult["kind"]>([
  "answer-needed",
  "unavailable",
  "rate-limited",
  "failed",
]);

const NO_VIEW_OPTIONS = {};

type DrillAnswerOptions = {
  sessionId: string;
  /** The drill's current question (from the interview), undefined once it is completed. */
  questionId: string | undefined;
  /** The stored drill, for a resume or a reload; undefined while it loads. */
  drill: Drill | undefined;
};

const messageFor = (outcome: DrillErrorResult) =>
  DRILL_ERROR_MESSAGES[outcome.kind === "field" ? "failed" : outcome.kind];

/**
 * A drill's answers: the room's `answer` port for the turn hook (it sends an attempt instead of an interview answer),
 * plus what the drill page shows after one. An attempt never changes the open question, so a sent attempt hands the turn
 * back as `kept`. The result comes from the reply, or from the stored drill after a resume; the text of earlier
 * attempts lives in this hook's memory only (the API never returns it, and nothing is written to browser storage).
 * Nothing is ever sent twice on its own: each attempt is paid, and counts toward the limit.
 */
export function useDrillAnswer({
  sessionId,
  questionId,
  drill,
}: DrillAnswerOptions) {
  const attempt = useDrillAttemptMutation(sessionId);
  const nextQuestion = useDrillNextMutation(sessionId);
  const reload = useRefetchInterview(sessionId);
  const [latest, setLatest] = useState<{
    questionId: string;
    result: DrillResult;
  } | null>(null);
  const [answers, setAnswers] = useState<{
    questionId: string;
    byAttempt: Record<number, string>;
  } | null>(null);

  const stored = questionId ? storedResult(drill, questionId) : null;
  const fresh =
    latest && latest.questionId === questionId ? latest.result : null;
  // A reply newer than the stored drill (still reloading) wins; after a reload the stored one catches up.
  const result =
    fresh && (!stored || fresh.attemptNumber >= stored.attemptNumber)
      ? fresh
      : stored;
  const previousAnswer =
    result && answers !== null && answers.questionId === questionId
      ? (answers.byAttempt[result.attemptNumber - 1] ?? null)
      : null;

  /** Sends `text` as an attempt at `question`. Every failure is toasted here; the result says what the turn does next. */
  async function send(
    question: TranscriptItem,
    text: string,
  ): Promise<SendResult> {
    try {
      const reply = await attempt.mutateAsync({
        question_id: question.question_id,
        answer: text,
      });
      setLatest({
        questionId: question.question_id,
        result: toDrillResult(reply),
      });
      setAnswers((current) => ({
        questionId: question.question_id,
        byAttempt: {
          ...(current?.questionId === question.question_id
            ? current.byAttempt
            : {}),
          [reply.attempt_number]: text,
        },
      }));
      return { kind: "kept" };
    } catch (error) {
      const outcome = getDrillErrorResult(error);
      if (outcome.kind === "field") {
        return { kind: "failed", fieldError: outcome.message };
      }
      toast.error(messageFor(outcome));
      if (KEEP_UNSENT.has(outcome.kind)) {
        return { kind: "failed" };
      }
      // The attempt may or may not be saved, or the drill moved on: reload it, drop the unsent text (sending it again
      // could count twice) and let the reloaded drill say where things stand.
      void reload();
      return { kind: "kept" };
    }
  }

  /** Moves the drill on. `completed`: that was the last question. */
  async function next(): Promise<"moved" | "completed" | "failed"> {
    try {
      const interview = await nextQuestion.mutateAsync();
      // The question is behind us: its result and the text of its attempts are dropped from memory.
      setLatest(null);
      setAnswers(null);
      return interview.current_question === null ? "completed" : "moved";
    } catch (error) {
      const outcome = getDrillErrorResult(error);
      toast.error(messageFor(outcome));
      if (!NO_RELOAD_ON_NEXT.has(outcome.kind)) {
        void reload();
      }
      return "failed";
    }
  }

  return {
    // The turn hook's `answer` port.
    send,
    viewOptions: NO_VIEW_OPTIONS,
    isBusy: attempt.isPending,
    isStreaming: false,
    thinkingLabel: attempt.isPending ? DRILL_CHECKING_LABEL : undefined,
    // The drill page.
    result,
    previousAnswer,
    canRetry: result !== null && result.attemptsLeft > 0 && !attempt.isPending,
    canNext: result !== null && !attempt.isPending && !nextQuestion.isPending,
    isMoving: nextQuestion.isPending,
    next,
  };
}
