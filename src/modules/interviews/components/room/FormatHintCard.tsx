import {
  FORMAT_HINTS,
  QUESTION_TYPE_LABELS,
  type QuestionTypeId,
} from "@/modules/interviews/constants";
import { cn } from "@/lib/utils";

/**
 * The format card (AF3a): the question's type, its parts in order, and one line on each. Display only; the Join now
 * room shows it beside the question when the candidate switched the hint on, and the drill page reuses it.
 * Optional parts say so in words, so colour never carries the meaning.
 */
export function FormatHintCard({
  type,
  className,
}: {
  type: QuestionTypeId;
  className?: string;
}) {
  const { parts, variants } = FORMAT_HINTS[type];

  return (
    <section
      aria-label="Answer format"
      className={cn(
        "flex flex-col gap-2 rounded-lg border bg-card p-3 text-sm text-card-foreground",
        className,
      )}
    >
      <p data-testid="format-line" className="font-medium">
        {[
          QUESTION_TYPE_LABELS[type],
          parts.map((p) => p.label).join(" → "),
        ].join(" · ")}
      </p>
      <ol className="flex flex-col gap-1 text-muted-foreground">
        {parts.map(({ part, label, line, optional }) => (
          <li key={part}>
            <span className="font-medium text-foreground">{label}</span>
            {optional && " (optional)"}: {line}
          </li>
        ))}
      </ol>
      {variants && <p className="text-xs text-muted-foreground">{variants}</p>}
    </section>
  );
}
