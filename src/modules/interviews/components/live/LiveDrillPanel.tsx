import { DrillResultPanel } from "@/modules/interviews/components/room/DrillResultPanel";
import {
  DRILL_LIVE_COPY,
  type QuestionTypeId,
} from "@/modules/interviews/constants";
import type { DrillResult } from "@/modules/interviews/types/interviews.types";

type LiveDrillPanelProps = {
  type: QuestionTypeId | null;
  /** The latest attempt on the question the call is on. */
  result: DrillResult;
};

/**
 * A drill's latest result inside the live call (AFP1): what the agent just said as a tip, now with the parts, and what
 * the candidate can say next. No buttons: the choice is spoken ("try again", "next question").
 */
export function LiveDrillPanel({ type, result }: LiveDrillPanelProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-muted-foreground">{DRILL_LIVE_COPY.hint}</p>
      <DrillResultPanel
        type={type}
        result={result}
        previousAnswer={null}
        isChecking={false}
        isMoving={false}
      />
    </div>
  );
}
