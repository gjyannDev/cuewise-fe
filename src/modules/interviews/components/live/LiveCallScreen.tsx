import { PhoneOffIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  LIVE_BACK_LABEL,
  LIVE_CAPTION_LINES,
  LIVE_CAPTION_SPEAKERS,
  LIVE_CAPTIONS_LABEL,
  LIVE_ENDED_COPY,
  LIVE_FALLBACK_LABEL,
  LIVE_LEAVE_LABEL,
  LIVE_STATUS_LABELS,
} from "@/modules/interviews/constants";
import type { LiveCallPhase, LiveCaption, LiveEndReason } from "@/modules/interviews/types/interviews.types";

type LiveCallScreenProps = {
  phase: Exclude<LiveCallPhase, "idle">;
  reason: LiveEndReason | null;
  /** The interviewer's state once in the call ("The interviewer is speaking"). */
  agentLabel: string;
  /** The audio visualizer, drawn by the container (it needs the live room). */
  visualizer: ReactNode;
  captions: LiveCaption[];
  onLeave: () => void;
  /** Join again with a new token: Retry, Use this tab and Rejoin. */
  onRejoin: () => void;
  /** "Continue with voice answers" (U8c3): offered only when the interviewer didn't join. */
  onFallback?: () => void;
  /** The fallback is refreshing the interview: the button is disabled so it can't run twice. */
  fallbackBusy?: boolean;
};

/**
 * What the candidate sees during a live call: one status line (announced to screen readers), the interviewer's
 * visualizer, captions of both speakers, and Leave. A call that ended on its own shows what happened and the one
 * action that starts over. Plain props only: nothing here knows about LiveKit.
 */
export function LiveCallScreen({ phase, reason, agentLabel, visualizer, captions, onLeave, onRejoin, onFallback, fallbackBusy }: LiveCallScreenProps) {
  if (phase === "ended" && reason) {
    const copy = LIVE_ENDED_COPY[reason];
    return (
      <div role="alert" className="flex flex-col items-center gap-6 py-12 text-center">
        <h1 className="text-2xl font-medium tracking-tight">{copy.title}</h1>
        <div className="flex flex-wrap justify-center gap-3">
          <Button type="button" size="lg" className="h-12 rounded-full px-8" onClick={onRejoin}>
            {copy.action}
          </Button>
          {reason === "no-agent" && onFallback && (
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="h-12 rounded-full px-6"
              disabled={fallbackBusy}
              aria-busy={fallbackBusy ? "true" : undefined}
              onClick={onFallback}
            >
              {fallbackBusy && <Spinner aria-hidden className="size-4" />}
              {LIVE_FALLBACK_LABEL}
            </Button>
          )}
          <Button type="button" variant="outline" size="lg" className="h-12 rounded-full px-6" onClick={onLeave}>
            {reason === "other-tab" ? LIVE_BACK_LABEL : LIVE_LEAVE_LABEL}
          </Button>
        </div>
      </div>
    );
  }

  const status = phase === "in-call" ? agentLabel : LIVE_STATUS_LABELS[phase as keyof typeof LIVE_STATUS_LABELS];

  return (
    <div className="flex flex-col items-center gap-8 py-12 text-center">
      <p role="status" className="flex items-center gap-2 text-xl font-medium">
        {phase !== "in-call" && <Spinner aria-hidden className="size-5" />}
        {status}
      </p>
      <div aria-hidden className="h-16">
        {visualizer}
      </div>
      <ul
        aria-live="polite"
        aria-label={LIVE_CAPTIONS_LABEL}
        className="flex min-h-24 w-full max-w-xl flex-col gap-2 text-left"
      >
        {captions.slice(-LIVE_CAPTION_LINES).map((line) => (
          <li key={line.id} className={line.final ? undefined : "text-muted-foreground italic"}>
            <span className="font-medium">{LIVE_CAPTION_SPEAKERS[line.speaker]}: </span>
            {line.text}
            {!line.final && <span aria-hidden>…</span>}
          </li>
        ))}
      </ul>
      <Button type="button" variant="outline" size="lg" className="h-12 rounded-full px-8" onClick={onLeave}>
        <PhoneOffIcon aria-hidden data-icon="inline-start" />
        {LIVE_LEAVE_LABEL}
      </Button>
    </div>
  );
}
