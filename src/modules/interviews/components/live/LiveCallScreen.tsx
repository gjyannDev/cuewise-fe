import { MicIcon, MicOffIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Conversation, ConversationContent } from "@/components/ai-elements/conversation";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { RoomControlBar } from "@/modules/interviews/components/room/RoomControlBar";
import { RoomFrame } from "@/modules/interviews/components/room/RoomFrame";
import {
  CONTROL_LABELS,
  LIVE_BACK_LABEL,
  LIVE_CAPTION_SPEAKERS,
  LIVE_CAPTIONS_EMPTY,
  LIVE_CAPTIONS_LABEL,
  LIVE_ENDED_COPY,
  LIVE_FALLBACK_LABEL,
  LIVE_LEAVE_LABEL,
  LIVE_MIC_LABEL,
  LIVE_STATUS_LABELS,
} from "@/modules/interviews/constants";
import type {
  InterviewSession,
  LiveCallPhase,
  LiveCaption,
  LiveEndReason,
  RoomCamera,
} from "@/modules/interviews/types/interviews.types";
import { latestInterviewerCaption } from "@/modules/interviews/utils/live.utils";

type LiveCallScreenProps = {
  room: { session: InterviewSession; mainNumber: number; clock: number };
  call: {
    phase: Exclude<LiveCallPhase, "idle">;
    reason: LiveEndReason | null;
    /** The interviewer's state once in the call ("The interviewer is speaking"). */
    agentLabel: string;
    /** The interviewer is speaking: the avatar's ring shows. */
    speaking: boolean;
  };
  /** The candidate's tile and the camera toggle, built once by the container. */
  camera: RoomCamera;
  mute: { mic: boolean; speaker: boolean; onToggleMic: () => void; onToggleSpeaker: () => void };
  transcript: { open: boolean; onOpenChange: (open: boolean) => void };
  actions: {
    onLeave: () => void;
    /** Join again with a new token: Retry, Use this tab and Rejoin. */
    onRejoin: () => void;
    /** "Continue with voice answers" (U8c3): offered only when the interviewer didn't join. */
    onFallback?: () => void;
    /** The fallback is refreshing the interview: the button is disabled so it can't run twice. */
    fallbackBusy?: boolean;
  };
  /** The audio visualizer, drawn by the container (it needs the live room). */
  visualizer: ReactNode;
  captions: LiveCaption[];
  /** AF3a: the format card, built by the container; left out when the candidate didn't ask for it. */
  formatHint?: ReactNode;
  /** AFP1: a drill's latest result, shown above the controls while in the call; left out for an interview. */
  drillPanel?: ReactNode;
};

/**
 * What the candidate sees during a live call: Join now's room (`RoomFrame`) with the live call's own parts: the
 * interviewer's state in the status region, its visualizer under the avatar, its latest line as the stage caption, both
 * speakers' captions in the transcript, and a control bar without Answer or Replay. A call that ended on its own shows
 * what happened in the stage's middle, with the one action that starts over. Plain props: nothing here knows LiveKit.
 */
export function LiveCallScreen({
  room,
  call,
  camera,
  mute,
  transcript,
  actions,
  visualizer,
  captions,
  formatHint,
  drillPanel,
}: LiveCallScreenProps) {
  const { phase, reason } = call;
  const { onLeave, onRejoin, onFallback, fallbackBusy } = actions;

  let closing: ReactNode;
  if (phase === "ended" && reason) {
    const copy = LIVE_ENDED_COPY[reason];
    closing = (
      <div role="alert" className="flex flex-col items-center gap-6 text-center">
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

  const inCall = phase === "in-call";
  const controls = (
    <RoomControlBar
      clock={room.clock}
      camera={camera}
      speaker={{ muted: mute.speaker, onToggle: mute.onToggleSpeaker }}
      transcript={{ open: transcript.open, onToggle: () => transcript.onOpenChange(!transcript.open) }}
      end={{ label: LIVE_LEAVE_LABEL, confirm: false, onEnd: onLeave }}
      buttons={[
        {
          label: LIVE_MIC_LABEL,
          icon: mute.mic ? <MicOffIcon aria-hidden /> : <MicIcon aria-hidden />,
          onClick: mute.onToggleMic,
          pressed: mute.mic,
          disabled: !inCall,
          position: "start",
        },
      ]}
    />
  );
  const status = closing ? null : inCall ? call.agentLabel : LIVE_STATUS_LABELS[phase as keyof typeof LIVE_STATUS_LABELS];

  return (
    <RoomFrame
      session={room.session}
      mainNumber={room.mainNumber}
      stage={{
        speaking: call.speaking,
        status: (
          <>
            {!closing && !inCall && <Spinner aria-hidden className="size-4" />}
            {status}
          </>
        ),
        captions: latestInterviewerCaption(captions),
        // Decorative: the status region and the transcript carry the words.
        avatarExtra: (
          <div aria-hidden className="h-16">
            {visualizer}
          </div>
        ),
      }}
      camera={camera}
      transcript={{
        panel: <CaptionList captions={captions} />,
        open: transcript.open,
        onOpenChange: transcript.onOpenChange,
      }}
      closing={closing}
      formatHint={closing ? undefined : formatHint}
      footer={
        closing ? undefined : drillPanel ? (
          <div className="flex flex-col gap-3">
            {drillPanel}
            {controls}
          </div>
        ) : (
          controls
        )
      }
    />
  );
}

/** Both speakers' captions, newest at the bottom; a polite list only while the panel is open (it isn't mounted closed). */
function CaptionList({ captions }: { captions: LiveCaption[] }) {
  return (
    <Conversation role="region" aria-label={CONTROL_LABELS.transcript} className="min-h-0">
      <ConversationContent className="gap-4 px-0 pt-4 pb-8 sm:px-2">
        {captions.length === 0 ? (
          <p className="text-sm text-muted-foreground">{LIVE_CAPTIONS_EMPTY}</p>
        ) : (
          <ul aria-live="polite" aria-label={LIVE_CAPTIONS_LABEL} className="flex flex-col gap-3 text-sm">
            {captions.map((line) => (
              <li key={line.id} className={line.final ? undefined : "text-muted-foreground italic"}>
                <span className="font-medium">{LIVE_CAPTION_SPEAKERS[line.speaker]}: </span>
                {line.text}
                {!line.final && <span aria-hidden>…</span>}
              </li>
            ))}
          </ul>
        )}
      </ConversationContent>
    </Conversation>
  );
}
