import {
  FOLLOW_UP_CAPTION,
  INTERVIEW_TYPE_LABELS,
  LEVEL_LABELS,
  MINUTES_PER_QUESTION,
  QUESTION_TYPE_LABELS,
  ROLE_LABELS,
} from "../constants";
import type {
  InterviewSession,
  TranscriptItem,
} from "../types/interviews.types";

/** What tells a drill from an interview; optional so callers that only have level and role keep working. */
type PracticeFields = Partial<
  Pick<InterviewSession, "practice_style" | "drill_type">
>;

/**
 * The interview named the way you'd say it out loud ("Junior Backend interview"); a drill says its format instead
 * ("Junior Backend Hypothetical practice"). The style and length live elsewhere.
 */
export const formatInterviewTitle = ({
  level,
  role,
  practice_style,
  drill_type,
}: Pick<InterviewSession, "level" | "role"> & PracticeFields) =>
  practice_style === "drill" && drill_type
    ? `${LEVEL_LABELS[level]} ${ROLE_LABELS[role]} ${QUESTION_TYPE_LABELS[drill_type]} practice`
    : `${LEVEL_LABELS[level]} ${ROLE_LABELS[role]} interview`;

/** The kind of session for a list: the interview style, or "<Format> practice" for a drill. */
export const formatInterviewKind = ({
  interview_type,
  practice_style,
  drill_type,
}: Pick<InterviewSession, "interview_type"> & PracticeFields) =>
  practice_style === "drill" && drill_type
    ? `${QUESTION_TYPE_LABELS[drill_type]} practice`
    : INTERVIEW_TYPE_LABELS[interview_type];

/** A recording's length as a clock ("1:05"). */
export const formatClock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/**
 * When an interview started, as a date and time in the reader's locale and time zone (both overridable, so tests are
 * deterministic). Only called in the browser, so the server never renders a time zone the reader isn't in.
 */
export function formatInterviewDate(
  iso: string,
  locale?: string,
  timeZone?: string,
): string {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(new Date(iso));
}

export const formatQuestionCount = (count: number) =>
  `${count} ${count === 1 ? "question" : "questions"}`;

export const formatInterviewCount = (count: number) =>
  `${count} ${count === 1 ? "interview" : "interviews"}`;

export const formatQuestionPosition = (position: number, total: number) =>
  `Question ${position} of ${total}`;

/** The history table's progress: main questions finished out of the interview's count (follow-ups aren't counted). */
export const formatProgress = (answered: number, total: number) =>
  `${answered} of ${total}`;

/** The caption above a question: main questions are counted by main number, follow-ups aren't counted. */
export const formatQuestionCaption = (
  {
    question_kind,
    main_number,
  }: Pick<TranscriptItem, "question_kind" | "main_number">,
  total: number,
) =>
  question_kind === "follow_up"
    ? FOLLOW_UP_CAPTION
    : formatQuestionPosition(main_number, total);

/** A rough length for the lobby: a few minutes a question, rounded up to the next 5 (a guide, not a promise). */
export const estimateMinutes = (questionCount: number) =>
  Math.ceil((questionCount * MINUTES_PER_QUESTION) / 5) * 5;

/** The minutes a candidate chose, said as a guide ("about 10 min"), not a promise. */
export const formatDurationMinutes = (minutes: number) =>
  `about ${minutes} min`;

/** An interview's length as the candidate thinks of it: the minutes they chose, or the count for one made without. */
export const formatInterviewLength = ({
  duration_minutes,
  question_count,
}: Pick<InterviewSession, "duration_minutes" | "question_count">) =>
  duration_minutes === null
    ? formatQuestionCount(question_count)
    : formatDurationMinutes(duration_minutes);

/** The lobby's one-line summary: "Junior Backend · 3 questions · about 10 min". */
export const formatLobbySummary = ({
  level,
  role,
  question_count,
  duration_minutes,
}: Pick<
  InterviewSession,
  "level" | "role" | "question_count" | "duration_minutes"
>) =>
  `${LEVEL_LABELS[level]} ${ROLE_LABELS[role]} · ${formatQuestionCount(question_count)} · ${formatDurationMinutes(duration_minutes ?? estimateMinutes(question_count))}`;
