import { CheckIcon, CircleHelpIcon, XIcon } from "lucide-react";

import { QUESTION_TYPE_LABELS } from "@/modules/interviews/constants";
import type { FeedbackQuestion } from "@/modules/interviews/types/interviews.types";

type Part = NonNullable<FeedbackQuestion["format_parts"]>[number];

const STATE_WORDS: Record<Part["state"], string> = {
  present: "present",
  missing: "missing",
  not_confirmed: "not confirmed",
};

const NOT_CONFIRMED_NOTE =
  "We could not match your words to this part. This is not a mark against you.";

function StateIcon({ state }: { state: Part["state"] }) {
  const Icon =
    state === "present"
      ? CheckIcon
      : state === "missing"
        ? XIcon
        : CircleHelpIcon;
  return <Icon aria-hidden className="size-4 shrink-0" />;
}

/**
 * Which parts of the question type's answer format the answer had (cuewise-be marked them and verified every quote).
 * Each state has an icon and a word, so colour never carries the meaning. Nothing renders for an untyped question or
 * feedback stored before the breakdown existed.
 */
export function FeedbackFormatBreakdown({
  question,
}: {
  question: FeedbackQuestion;
}) {
  const { question_type: type, format_parts: parts, lens_tip: tip } = question;
  if (!type) return null;
  const typeLabel = QUESTION_TYPE_LABELS[type];
  if (!parts?.length)
    return (
      <p className="text-sm text-muted-foreground">{typeLabel} question</p>
    );

  return (
    <section aria-label="Answer format" className="flex flex-col gap-3">
      <p
        data-testid="format-line"
        className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium"
      >
        <span>{typeLabel}</span>
        {parts.map((part) => (
          <span key={part.part} className="flex items-center gap-1">
            <span aria-hidden>·</span>
            <span>{part.label}</span>
            <StateIcon state={part.state} />
            <span className="sr-only">{STATE_WORDS[part.state]}</span>
          </span>
        ))}
      </p>
      <ul className="flex flex-col gap-2">
        {parts.map((part) => (
          <li
            key={part.part}
            aria-label={part.label}
            className="flex flex-col gap-1"
          >
            <span className="flex items-center gap-1.5 text-sm">
              <StateIcon state={part.state} />
              <span className="font-medium">{part.label}</span>
              <span className="text-muted-foreground">
                {STATE_WORDS[part.state]}
              </span>
            </span>
            {part.state === "present" && part.quote && (
              <blockquote className="border-l-2 border-border pl-3 leading-relaxed wrap-break-word">
                &ldquo;{part.quote}&rdquo;
              </blockquote>
            )}
            {part.state === "missing" && part.note && (
              <p className="text-sm leading-relaxed">{part.note}</p>
            )}
            {part.state === "not_confirmed" && (
              <p className="text-sm leading-relaxed text-muted-foreground">
                {NOT_CONFIRMED_NOTE}
              </p>
            )}
          </li>
        ))}
      </ul>
      {tip && <p className="max-w-prose text-sm leading-relaxed">{tip}</p>}
    </section>
  );
}
