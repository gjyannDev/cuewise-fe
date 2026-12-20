import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FeedbackFormatBreakdown } from "@/modules/interviews/components/feedback/FeedbackFormatBreakdown";
import { DRILL_SUMMARY_COPY } from "@/modules/interviews/constants";
import type { DrillSummaryRow } from "@/modules/interviews/types/interviews.types";

type DrillSummaryProps = {
  rows: DrillSummaryRow[];
  onStartNew: () => void;
};

/**
 * A finished drill (AF4b): each question with its best checked attempt, or a plain note when none could be checked.
 * Display only. Question text is the interviewer's, rendered as text.
 */
export function DrillSummary({ rows, onStartNew }: DrillSummaryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-display text-lg font-semibold">
            {DRILL_SUMMARY_COPY.title}
          </h2>
        </CardTitle>
        <CardDescription>{DRILL_SUMMARY_COPY.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <ol className="flex flex-col gap-6">
          {rows.map((row) => (
            <li
              key={row.number}
              aria-label={`Question ${row.number}`}
              className="flex flex-col gap-3"
            >
              <div className="flex flex-col gap-1">
                <h3 className="text-base font-semibold">
                  {row.number}. {row.text}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {DRILL_SUMMARY_COPY.attempts(row.attempts)}
                  {row.best &&
                    ` · ${DRILL_SUMMARY_COPY.best(row.best.attempt_number)}`}
                </p>
              </div>
              {row.best ? (
                <FeedbackFormatBreakdown
                  type={row.type}
                  parts={row.best.parts}
                  tip={row.best.tip}
                />
              ) : (
                <p className="max-w-prose text-sm leading-relaxed">
                  {DRILL_SUMMARY_COPY.noneChecked}
                </p>
              )}
            </li>
          ))}
        </ol>
        <div>
          <Button type="button" size="lg" className="h-11" onClick={onStartNew}>
            {DRILL_SUMMARY_COPY.startNew}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
