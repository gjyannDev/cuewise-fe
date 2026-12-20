import { isNoResponseError, parseApiError } from "@/lib/config/api.helper";

import {
  DRILL_ERROR_CODES,
  feedbackRoute,
  interviewSessionRoute,
} from "../constants";
import type {
  CompletedLink,
  Drill,
  DrillAttempt,
  DrillErrorResult,
  DrillResult,
  DrillSummaryRow,
  InterviewListItem,
  PartChange,
  FormatPart,
} from "../types/interviews.types";

const CONFLICT_KINDS: Record<
  string,
  Exclude<DrillErrorResult["kind"], "field">
> = {
  [DRILL_ERROR_CODES.attemptsUsed]: "attempts-used",
  [DRILL_ERROR_CODES.notCurrent]: "not-current",
  [DRILL_ERROR_CODES.notActive]: "not-active",
  [DRILL_ERROR_CODES.answerNeeded]: "answer-needed",
  [DRILL_ERROR_CODES.notADrill]: "not-a-drill",
};

/**
 * What a failed drill call means for the page. No answer at all is its own kind: an attempt is saved after the model
 * call, so it may have succeeded and the page reads the drill instead of guessing. A 422 on the answer keeps the
 * backend's message (it names the limit); every other message comes from the page's own copy.
 */
export function getDrillErrorResult(error: unknown): DrillErrorResult {
  if (isNoResponseError(error)) {
    return { kind: "no-response" };
  }
  const { status, code, fieldErrors } = parseApiError(error);
  if (status === 409 && code !== undefined && code in CONFLICT_KINDS) {
    return { kind: CONFLICT_KINDS[code] };
  }
  if (status === 404) {
    return { kind: "not-found" };
  }
  if (status === 429) {
    return { kind: "rate-limited" };
  }
  if (status === 503 && code === DRILL_ERROR_CODES.unavailable) {
    return { kind: "unavailable" };
  }
  if (status === 422 && fieldErrors.answer) {
    return { kind: "field", message: fieldErrors.answer };
  }
  return { kind: "failed" };
}

/**
 * The retry's before/after view: this attempt's parts in format order, each with its state on the previous attempt.
 * Null when there is nothing to compare (a first attempt, an unmarked previous one, or this one unmarked).
 */
export function compareParts(
  previous: FormatPart[] | null,
  parts: FormatPart[] | null,
): PartChange[] | null {
  if (!previous || !parts) {
    return null;
  }
  return parts.map(({ part, label, state }) => {
    const before =
      previous.find((candidate) => candidate.part === part)?.state ?? null;
    return { part, label, before, after: state, changed: before !== state };
  });
}

/** The end summary: each question with its best attempt (null when none of its attempts could be checked). */
export function drillSummaryRows({ questions }: Drill): DrillSummaryRow[] {
  return questions.map(({ question, attempts, best_attempt }) => {
    const best = attempts.find(
      (attempt) => attempt.attempt_number === best_attempt,
    );
    return {
      number: question.main_number,
      text: question.text,
      type: question.question_type,
      attempts: attempts.length,
      best: best?.parts
        ? {
            attempt_number: best.attempt_number,
            parts: best.parts,
            tip: best.tip,
          }
        : null,
    };
  });
}

/** The page's view of a reply. */
export function toDrillResult(reply: DrillAttempt): DrillResult {
  return {
    attemptNumber: reply.attempt_number,
    attemptsLeft: reply.attempts_left,
    marked: reply.marked,
    parts: reply.parts,
    tip: reply.tip,
    previousParts: reply.previous_parts,
  };
}

/**
 * The latest result of a question, rebuilt from the stored drill (a resume or a reload): its last attempt, compared with
 * the attempt before it. Null before the first attempt, for a question the drill doesn't hold, or without a drill read.
 */
export function storedResult(
  drill: Drill | undefined,
  questionId: string,
): DrillResult | null {
  const entry = drill?.questions.find(
    ({ question }) => question.id === questionId,
  );
  const last = entry?.attempts.at(-1);
  if (!entry || !last) {
    return null;
  }
  return {
    attemptNumber: last.attempt_number,
    attemptsLeft: entry.attempts_left,
    marked: last.marked,
    parts: last.parts,
    tip: last.tip,
    previousParts: entry.attempts.at(-2)?.parts ?? null,
  };
}

/** A completed row's destination: an interview has feedback to open; a drill has none, so it opens its summary. */
export function getCompletedLink({
  id,
  practice_style,
}: Pick<InterviewListItem, "id" | "practice_style">): CompletedLink {
  return practice_style === "drill"
    ? { href: interviewSessionRoute(id), kind: "summary" }
    : { href: feedbackRoute(id), kind: "feedback" };
}
