"use client";

import { MicIcon, RotateCcwIcon, SendIcon, SquareIcon, XIcon } from "lucide-react";
import { type ReactNode, type Ref, useId } from "react";

import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

import { CONTROL_LABELS } from "@/modules/interviews/constants";
import type { RoomPhase } from "@/modules/interviews/types/interviews.types";
import { RoomControlBar } from "./RoomControlBar";

/** The answer waiting to be sent: its text and actions sit on the review card, so the transcript can stay closed. */
export type ReviewAnswer = {
  text: string;
  /** A failed send's message (EC12); the answer and Send stay. */
  fieldError?: string | null;
  canSend: boolean;
  onSend: () => void;
  onRerecord: () => void;
};

type RoomControlsProps = {
  phase: RoomPhase;
  /** From the turn hook's `canAnswer` / `canReplay` (the spec's turn table). */
  canAnswer: boolean;
  canReplay: boolean;
  /** Set when there's no usable microphone: Answer stays reachable but explains why it can't record (EC1). */
  micMessage?: string;
  /** Seconds since Join: the interview clock at the bar's left (desktop only). */
  clock: number;
  muted: boolean;
  cameraOn: boolean;
  cameraStarting: boolean;
  /** Off while an answer is sending (EC17). */
  canEnd: boolean;
  transcriptOpen: boolean;
  onToggleTranscript: () => void;
  /** Set while an answer is under review. */
  review?: ReviewAnswer;
  /** Focus lands on Answer when it's the candidate's turn after a send, and on Send when review starts. */
  answerRef?: Ref<HTMLButtonElement>;
  sendRef?: Ref<HTMLButtonElement>;
  onAnswer: () => void;
  onStop: () => void;
  onCancel: () => void;
  onToggleCamera: () => void;
  onToggleMute: () => void;
  onReplay: () => void;
  /** Called once the End dialog is confirmed. */
  onEnd: () => void;
};

/** Answer, Stop and Transcribing: a circle on a phone, a pill from `sm`. */
const PILL = "h-11 w-11 shrink-0 rounded-full sm:h-12 sm:w-auto sm:px-6";

/**
 * The room's control bar, like a call app's: the interview clock on the left (desktop); a floating pill with Answer (Stop
 * while recording) and Cancel, the camera and mute toggles, replay of the current question and End behind a
 * confirmation; then the transcript toggle and the shortcuts help. While an answer is under review a card above it holds
 * the answer with Send and Re-record. Everything it may do comes from props; the turn hook decides.
 */
export function RoomControls({
  phase,
  canAnswer,
  canReplay,
  micMessage,
  clock,
  muted,
  cameraOn,
  cameraStarting,
  canEnd,
  transcriptOpen,
  onToggleTranscript,
  review,
  answerRef,
  sendRef,
  onAnswer,
  onStop,
  onCancel,
  onToggleCamera,
  onToggleMute,
  onReplay,
  onEnd,
}: RoomControlsProps) {
  const micMessageId = useId();
  const recording = phase === "recording";
  const inReview = phase === "review" && review !== undefined;
  const yourTurn = phase === "your-turn" && canAnswer;

  let mainButton: ReactNode = null;
  if (recording) {
    mainButton = (
      <Button
        type="button"
        variant="destructive"
        className={cn(PILL, "bg-destructive text-destructive-foreground hover:bg-destructive/80")}
        aria-label="Stop recording"
        aria-keyshortcuts="Space"
        onClick={onStop}
      >
        <SquareIcon aria-hidden className="fill-current" />
        <span className="hidden sm:inline">Stop</span>
        <Kbd className="hidden bg-background/20 text-current sm:inline-flex">Space</Kbd>
      </Button>
    );
  } else if (phase === "transcribing") {
    mainButton = (
      <Button type="button" className={PILL} aria-label="Transcribing" disabled>
        <Spinner aria-hidden />
        <span className="hidden sm:inline">Transcribing…</span>
      </Button>
    );
  } else if (!inReview) {
    mainButton = (
      <span className="relative inline-flex shrink-0">
        {/* On the candidate's turn Answer is the obvious next step: larger, with a soft ring (static under reduced motion). */}
        {yourTurn && (
          <span aria-hidden className="absolute inset-0 rounded-full bg-primary/40 motion-safe:animate-ping" />
        )}
        <Button
          ref={answerRef}
          type="button"
          className={cn(
            PILL,
            "relative aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
            yourTurn && "ring-4 ring-primary/25 sm:h-14 sm:px-8 sm:text-base",
          )}
          aria-label="Answer"
          aria-disabled={!canAnswer}
          aria-describedby={micMessage ? micMessageId : undefined}
          aria-keyshortcuts="Space"
          onClick={onAnswer}
        >
          <MicIcon aria-hidden />
          <span className="hidden sm:inline">Answer</span>
          <Kbd className="hidden bg-primary-foreground/15 text-primary-foreground sm:inline-flex">Space</Kbd>
        </Button>
      </span>
    );
  }

  return (
    <RoomControlBar
      clock={clock}
      camera={{ on: cameraOn, starting: cameraStarting, onToggle: onToggleCamera }}
      speaker={{ muted, onToggle: onToggleMute }}
      transcript={{ open: transcriptOpen, onToggle: onToggleTranscript }}
      end={{ label: CONTROL_LABELS.end, disabled: !canEnd, confirm: true, onEnd }}
      main={mainButton}
      buttons={
        recording
          ? [{ label: CONTROL_LABELS.cancel, icon: <XIcon aria-hidden />, onClick: onCancel, shortcut: "Escape", position: "start" }]
          : // Replay can't run while recording, so it makes room for Cancel and the bar keeps one row at 360 px.
            [{ label: CONTROL_LABELS.replay, icon: <RotateCcwIcon aria-hidden />, onClick: onReplay, disabled: !canReplay, position: "beforeEnd" }]
      }
      shortcuts
    >
      {inReview && (
        <div className="flex w-full max-w-2xl flex-col gap-3 rounded-2xl border bg-card p-4 shadow-sm">
          <p className="text-xs font-medium text-muted-foreground">Your answer, not sent yet</p>
          {/* Plain text, never HTML; a long answer scrolls inside the card so its actions stay visible (EC11). */}
          <p className="max-h-32 overflow-y-auto text-sm leading-relaxed whitespace-pre-wrap wrap-anywhere">
            {review.text}
          </p>
          {review.fieldError && (
            <p role="alert" className="text-sm text-destructive">
              {review.fieldError}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button type="button" variant="outline" className="h-11 rounded-full px-5" onClick={review.onRerecord}>
              <RotateCcwIcon aria-hidden data-icon="inline-start" />
              Re-record
            </Button>
            <Button
              ref={sendRef}
              type="button"
              className="h-11 rounded-full px-6"
              onClick={review.onSend}
              disabled={!review.canSend}
              aria-keyshortcuts="Control+Enter Meta+Enter"
            >
              <SendIcon aria-hidden data-icon="inline-start" />
              Send
              <Kbd className="ml-1 hidden bg-primary-foreground/15 text-primary-foreground sm:inline-flex">Ctrl ↵</Kbd>
            </Button>
          </div>
        </div>
      )}

      {micMessage && !recording && (
        <p id={micMessageId} className="max-w-md text-center text-xs text-destructive">
          {micMessage}
        </p>
      )}
    </RoomControlBar>
  );
}
