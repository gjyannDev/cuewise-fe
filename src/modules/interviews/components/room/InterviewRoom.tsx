"use client";

import { MessageSquareTextIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Toggle } from "@/components/ui/toggle";
import type { LevelSource } from "@/lib/media";

import { TranscriptPanel } from "@/modules/interviews/components/transcript/TranscriptPanel";
import {
  CONTROL_LABELS,
  SILENCE_HINT,
  SPEECH_BLOCKED_HINT,
} from "@/modules/interviews/constants";
import type {
  InterviewerLine,
  InterviewSession,
  RoomPhase,
  TranscriptView,
} from "@/modules/interviews/types/interviews.types";
import { formatClock } from "@/modules/interviews/utils/format.utils";
import { roomStatusLabel } from "@/modules/interviews/utils/room.utils";
import { latestInterviewerText } from "@/modules/interviews/utils/transcript.utils";
import { LevelMeter } from "./LevelMeter";
import { RoomFrame } from "./RoomFrame";

type InterviewRoomProps = {
  session: InterviewSession;
  view: TranscriptView;
  phase: RoomPhase;
  /** The answer hook's rotating or slow label while the interviewer replies. */
  thinkingLabel?: string;
  /** Lines of the turn in progress are streaming and not saved yet. */
  isStreaming?: boolean;
  /** The browser refused automatic playback: a quiet "tap replay" hint (EC24). */
  blocked?: boolean;
  /** 3 s of silence while recording: said once in the status region (AC4). */
  silent?: boolean;
  /** The recording's clock and the microphone's level, for the stage's recording chip (AC3). */
  recording?: { elapsed: number; maxSeconds: number; level?: LevelSource };
  /** The candidate's own tile; null shows their initials. Omit both on a finished interview (no camera). */
  cameraStream?: MediaStream | null;
  initials?: string;
  /** Transcript actions (see `TranscriptPanel`). */
  onReplay?: (line: InterviewerLine) => void;
  canReplay?: boolean;
  /** The transcript beside the stage (desktop) or in a bottom drawer (phone); the control bar's toggle drives it. */
  transcriptOpen: boolean;
  onTranscriptOpenChange: (open: boolean) => void;
  /** The question's format card (AF3a), shown under the stage while the candidate answers. */
  formatHint?: ReactNode;
  /** Under the stage: the control bar while the interview runs, or a retry notice. */
  footer?: ReactNode;
  /**
   * Once the interview is over: shown in the middle of the stage in place of the tiles and captions, like a call app's
   * "you left the call" screen.
   */
  closing?: ReactNode;
  onJump: () => void;
};

/**
 * Join now's room: maps the turn's phase and the saved transcript onto the shared `RoomFrame` (the status, the
 * captions, the recording chip, the transcript panel). Join live maps its own call state onto the same frame.
 */
export function InterviewRoom({
  session,
  view,
  phase,
  thinkingLabel,
  isStreaming,
  blocked = false,
  silent = false,
  recording,
  cameraStream = null,
  initials,
  onReplay,
  canReplay,
  transcriptOpen,
  onTranscriptOpenChange,
  formatHint,
  footer,
  closing,
  onJump,
}: InterviewRoomProps) {
  const overlay = (
    <>
      {phase === "recording" && recording && (
        <div className="absolute top-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full whitespace-nowrap bg-destructive px-3 py-1.5 text-sm font-medium text-destructive-foreground shadow-md">
          <span
            aria-hidden
            className="size-2 rounded-full bg-current motion-safe:animate-pulse"
          />
          <span>Recording</span>
          {/* Not announced every second: the status region already said "Recording". */}
          <span role="timer" aria-live="off" className="tabular-nums">
            {formatClock(recording.elapsed)} /{" "}
            {formatClock(recording.maxSeconds)}
          </span>
          {recording.level && <LevelMeter source={recording.level} />}
        </div>
      )}

      {/* Once the interview is over the control bar is gone, so the transcript gets its own toggle here. */}
      {phase === "closed" && (
        <Toggle
          pressed={transcriptOpen}
          onPressedChange={onTranscriptOpenChange}
          className="absolute top-3 left-3 h-11 rounded-full bg-background/70 px-4 backdrop-blur-sm aria-pressed:bg-primary/20"
        >
          <MessageSquareTextIcon aria-hidden />
          {CONTROL_LABELS.transcript}
        </Toggle>
      )}
    </>
  );

  return (
    <RoomFrame
      session={session}
      mainNumber={view.mainNumber}
      stage={{
        speaking: phase === "speaking",
        status: roomStatusLabel(phase, thinkingLabel),
        statusExtra: (
          <>
            {blocked && (
              <p className="text-xs text-muted-foreground">
                {SPEECH_BLOCKED_HINT}
              </p>
            )}
            {silent && phase === "recording" && (
              <p className="text-sm font-medium text-destructive">
                {SILENCE_HINT}
              </p>
            )}
          </>
        ),
        captions: latestInterviewerText(view.items),
        overlay,
      }}
      camera={
        initials === undefined ? undefined : { stream: cameraStream, initials }
      }
      transcript={{
        panel: (
          <TranscriptPanel
            items={view.items}
            total={session.question_count}
            thinkingLabel={thinkingLabel}
            isStreaming={isStreaming}
            onJump={onJump}
            onReplay={onReplay}
            canReplay={canReplay}
          />
        ),
        open: transcriptOpen,
        onOpenChange: onTranscriptOpenChange,
      }}
      formatHint={formatHint}
      footer={footer}
      closing={closing}
    />
  );
}
