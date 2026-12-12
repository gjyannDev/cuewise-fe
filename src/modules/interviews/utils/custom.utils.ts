import { parseApiError } from "@/lib/config/api.helper";

import {
  CUSTOM_INTERVIEW_COPY,
  CUSTOM_QUESTION_MAX_LENGTH,
  CUSTOM_QUESTIONS_MAX,
} from "../constants";
import type { CustomInterviewFieldErrors } from "../types/interviews.types";

// A list marker at the start of a line: "1." / "12)" / "-" / "*" / "•", then whitespace or the end of the line.
// "1.5 million" and "-5 degrees" are not markers (no whitespace after).
const LIST_MARKER = /^(?:\d{1,3}[.)]|[-*•])(?:\s+|$)/;

/** The pasted text as the questions to send: one per line, trimmed, one leading list marker removed, blanks dropped. */
export function cleanQuestionLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim().replace(LIST_MARKER, "").trim())
    .filter(Boolean);
}

/**
 * What is wrong with a cleaned list, in the backend's terms (1 to 10 questions, each up to 500 characters, no NUL), or
 * null. Names the count or the line's position, never its text. A line's length counts characters like the backend
 * does, so an emoji is one, not two.
 */
export function getQuestionsError(lines: string[]): string | null {
  const copy = CUSTOM_INTERVIEW_COPY.errors;
  if (lines.length === 0) return copy.none;
  if (lines.length > CUSTOM_QUESTIONS_MAX) return copy.tooMany;
  for (const [index, line] of lines.entries()) {
    if ([...line].length > CUSTOM_QUESTION_MAX_LENGTH) return copy.tooLong(index + 1);
    if (line.includes("\0")) return copy.badCharacter(index + 1);
  }
  return null;
}

const CHOICE_FIELDS = new Set(["role", "level", "interview_type"]);

/**
 * Field errors to show on the Custom Interviewer form after a failed start, or null when the error belongs in a toast.
 * A 422 on `questions` or `questions.N` becomes one line of our own: the backend's text names a rule or an index and the
 * pasted text is never shown back. Choice fields keep the backend's text, which names only the allowed values.
 */
export function getCustomStartErrorResult(error: unknown): CustomInterviewFieldErrors | null {
  const { fieldErrors } = parseApiError(error);
  const result: CustomInterviewFieldErrors = {};
  for (const [field, issue] of Object.entries(fieldErrors)) {
    if (field === "questions" || field.startsWith("questions.")) {
      result.questions = CUSTOM_INTERVIEW_COPY.rejected;
    } else if (CHOICE_FIELDS.has(field)) {
      result[field as "role" | "level" | "interview_type"] = issue;
    }
  }
  return Object.keys(result).length > 0 ? result : null;
}
