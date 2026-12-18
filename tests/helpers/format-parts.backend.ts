import type {
  FormatPartId,
  QuestionTypeId,
} from "@/modules/interviews/constants";

/**
 * A copy of cuewise-be's `FORMAT_PARTS` (app/modules/interviews/constants/interviews_formats.py): each question type's
 * parts in order, and whether the part is required. The format card's copy must list the same parts in the same order;
 * `FormatHintCard.test.tsx` fails when the two drift. Change this file only together with that backend list.
 */
export const BACKEND_FORMAT_PARTS: Record<
  QuestionTypeId,
  { part: FormatPartId; required: boolean }[]
> = {
  story: [
    { part: "context", required: true },
    { part: "action", required: true },
    { part: "result", required: true },
    { part: "obstacle", required: false },
    { part: "lesson", required: false },
  ],
  hypothetical: [
    { part: "approach", required: true },
    { part: "steps", required: true },
    { part: "validation", required: true },
  ],
  opinion: [
    { part: "point", required: true },
    { part: "reason", required: true },
    { part: "example", required: true },
    { part: "point_again", required: true },
  ],
  concept: [
    { part: "what", required: true },
    { part: "how", required: true },
    { part: "why_when", required: true },
  ],
  design: [
    { part: "context", required: true },
    { part: "architecture", required: true },
    { part: "implementation", required: true },
    { part: "outcome", required: true },
  ],
};
