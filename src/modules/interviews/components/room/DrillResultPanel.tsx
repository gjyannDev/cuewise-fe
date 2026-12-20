import { Loader2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FeedbackFormatBreakdown } from "@/modules/interviews/components/feedback/FeedbackFormatBreakdown";
import {
  DRILL_CHECKING_LABEL,
  DRILL_RESULT_COPY,
  type QuestionTypeId,
} from "@/modules/interviews/constants";
import type { DrillResult } from "@/modules/interviews/types/interviews.types";

type DrillResultPanelProps = {
  type: QuestionTypeId | null;
  /** The latest attempt's result; null before the first attempt. */
  result: DrillResult | null;
  /** The answer before the latest one, kept in the page's memory only; null when there is none. */
  previousAnswer: string | null;
  /** An attempt is being checked right now. */
  isChecking: boolean;
  /** Moving on is in flight. */
  isMoving: boolean;
  /** This is the drill's last question: moving on finishes the drill. */
  isLastQuestion?: boolean;
  canRetry?: boolean;
  canNext?: boolean;
  /** Both ways forward are left out for a read-only view (the live call: the candidate says which one out loud). */
  onTryAgain?: () => void;
  onNext?: () => void;
};

/**
 * What an attempt got (AF4b): the format's parts with what changed since the attempt before, the tip, the attempts left,
 * and the two ways forward. Display only; the answer hook owns the data and the calls. The live region is always
 * rendered, so a screen reader hears "Checking your answer" and then the result appear.
 */
export function DrillResultPanel({
  type,
  result,
  previousAnswer,
  isChecking,
  isMoving,
  isLastQuestion = false,
  canRetry = false,
  canNext = false,
  onTryAgain,
  onNext,
}: DrillResultPanelProps) {
  return (
    <section
      aria-label={DRILL_RESULT_COPY.heading}
      className="flex flex-col gap-4 rounded-lg border bg-card p-4 text-card-foreground"
    >
      <p
        role="status"
        aria-live="polite"
        className="text-sm text-muted-foreground empty:hidden"
      >
        {isChecking
          ? DRILL_CHECKING_LABEL
          : isMoving
            ? DRILL_RESULT_COPY.moving
            : null}
      </p>

      {result && !isChecking && (
        <>
          <h3 className="text-base font-semibold">
            {DRILL_RESULT_COPY.attempt(
              result.attemptNumber,
              result.attemptsLeft,
            )}
          </h3>

          {result.marked ? (
            <FeedbackFormatBreakdown
              type={type}
              parts={result.parts}
              tip={result.tip}
              previousParts={result.previousParts}
            />
          ) : (
            <p className="max-w-prose text-sm leading-relaxed">
              {DRILL_RESULT_COPY.unmarked}
            </p>
          )}

          {previousAnswer && (
            <details className="text-sm">
              <summary className="cursor-pointer font-medium">
                {DRILL_RESULT_COPY.previousAnswer}
              </summary>
              <p className="mt-2 whitespace-pre-wrap wrap-break-word text-muted-foreground">
                {previousAnswer}
              </p>
            </details>
          )}

          {result.attemptsLeft === 0 && (
            <p className="text-sm text-muted-foreground">
              {DRILL_RESULT_COPY.noneLeft}
            </p>
          )}

          {onTryAgain && onNext && (
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                className="h-11"
                disabled={!canRetry}
                onClick={onTryAgain}
              >
                {DRILL_RESULT_COPY.tryAgain}
              </Button>
              <Button
                type="button"
                className="h-11"
                disabled={!canNext}
                onClick={onNext}
              >
                {isMoving && (
                  <Loader2Icon
                    aria-hidden
                    className="animate-spin motion-reduce:animate-none"
                  />
                )}
                {isLastQuestion
                  ? DRILL_RESULT_COPY.finish
                  : DRILL_RESULT_COPY.next}
              </Button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
