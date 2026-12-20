import type {
  Drill,
  DrillAttempt,
  DrillQuestion,
  FormatPart,
  InterviewQuestion,
  InterviewSession,
} from "@/modules/interviews/types/interviews.types";

import { Q1, SESSION_ID } from "./interviews";

/** One marked part of a hypothetical answer's format; the wording follows the state like the backend's does. */
export function formatPart(
  part: FormatPart["part"],
  state: FormatPart["state"] = "present",
  overrides: Partial<FormatPart> = {},
): FormatPart {
  return {
    part,
    label: part,
    state,
    quote: state === "present" ? `I would ${part}` : null,
    note: state === "missing" ? `The answer lacks the ${part}.` : null,
    ...overrides,
  };
}

/** A drill session, in progress, of one type. */
export function drillSession(overrides: Partial<InterviewSession> = {}): InterviewSession {
  return {
    id: SESSION_ID,
    role: "backend",
    level: "junior",
    interview_type: "technical",
    question_count: 3,
    duration_minutes: null,
    job_description: null,
    use_profile: false,
    show_format_hint: false,
    mode: "generated",
    practice_style: "drill",
    drill_type: "hypothetical",
    status: "in_progress",
    created_at: "2026-12-20T09:00:00Z",
    ...overrides,
  };
}

/** The drill's current question: a hypothetical main question, number 1 unless overridden. */
export function drillQuestion(overrides: Partial<InterviewQuestion> = {}): InterviewQuestion {
  return {
    id: Q1,
    position: 1,
    text: "How would you find why a page got slow?",
    category: "technical",
    question_type: "hypothetical",
    question_kind: "main",
    main_number: 1,
    ...overrides,
  };
}

/** POST /drill/attempts reply: marked, the first attempt, two left, unless overridden. */
export function drillAttemptReply(overrides: Partial<DrillAttempt> = {}): DrillAttempt {
  return {
    attempt_number: 1,
    attempts_left: 2,
    marked: true,
    parts: [formatPart("approach"), formatPart("steps", "missing"), formatPart("validation", "missing")],
    tip: "The answer lacks the steps.",
    previous_parts: null,
    ...overrides,
  };
}

/** GET /drill: one question in progress with the given attempts (none by default). */
export function drillRead(
  attempts: DrillQuestion["attempts"] = [],
  overrides: Partial<Drill> = {},
): Drill {
  const question = overrides.current_question ?? drillQuestion();
  return {
    session: drillSession(),
    current_question: question,
    questions: [
      {
        question,
        attempts,
        best_attempt: null,
        attempts_left: Math.max(0, 3 - attempts.length),
      },
    ],
    ...overrides,
  };
}
