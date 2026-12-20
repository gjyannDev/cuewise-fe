"use client";

import {
  BarVisualizer,
  RoomAudioRenderer,
  RoomContext,
  useRoomContext,
  useVoiceAssistant,
} from "@livekit/components-react";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { LiveCallScreen } from "@/modules/interviews/components/live/LiveCallScreen";
import {
  LIVE_AGENT_JOINED_LABEL,
  LIVE_AGENT_STATE_LABELS,
} from "@/modules/interviews/constants";
import { useLiveCall } from "@/modules/interviews/hooks/use-live-call";
import { useLiveCaptions, useLiveRoom } from "@/modules/interviews/hooks/use-live-room";
import { useRoomClock } from "@/modules/interviews/hooks/use-room-clock";
import {
  useReadInterviewStatus,
  useRefetchInterview,
} from "@/modules/interviews/queries/interviews.queries";
import { useLiveTokenMutation } from "@/modules/interviews/queries/live.queries";
import type {
  InterviewSession,
  LiveCallState,
  LiveCaption,
  RoomCamera,
} from "@/modules/interviews/types/interviews.types";
import { liveClockRunning } from "@/modules/interviews/utils/live.utils";

type LiveCallProps = {
  session: InterviewSession;
  /** The progress number: the main question of the saved turns (the container rereads them as the call goes). */
  mainNumber: number;
  /** The lobby's camera, handed down whole: the call only shows it, it never publishes video. */
  camera: RoomCamera;
  /** The lobby's microphone check (true when usable); the lobby shows why when it isn't. */
  checkMic: () => Promise<boolean>;
  /** The call is over or was never joined (Leave, a refused token, no microphone, the interview finished): back to the lobby or on to the feedback. */
  onClose: (
    result: Pick<LiveCallState, "refusal" | "joinDisabledUntil" | "completed">,
  ) => void;
  /** "Continue with voice answers" on the "interviewer didn't join" screen (U8c3); the container runs the fallback. */
  onFallback: () => void;
  fallbackBusy: boolean;
  /** AF3a: the format card for the current question (built by the interview screen from its cache), or nothing. */
  formatHint?: ReactNode;
  /** AFP1: a drill's latest result, built by the interview screen from the drill read, or nothing. */
  drillPanel?: ReactNode;
};

/**
 * The live call's container, loaded only when "Join live" is used (it brings the LiveKit libraries with it). Joins on
 * mount, runs the call with `useLiveCall`, and gives the room to LiveKit's components, which it reads (agent state,
 * the interviewer's audio, captions) and hands down as plain props. The only file that imports components-react.
 */
export default function LiveCall({
  session,
  mainNumber,
  camera,
  checkMic,
  onClose,
  onFallback,
  fallbackBusy,
  formatHint,
  drillPanel,
}: LiveCallProps) {
  const { room, port } = useLiveRoom();
  const { mutateAsync: fetchToken } = useLiveTokenMutation(session.id);
  const refetch = useRefetchInterview(session.id);
  const readStatus = useReadInterviewStatus(session.id);
  const { state, join, leave, toggleMic, toggleSpeaker, agentStoppedSpeaking } =
    useLiveCall({
      port,
      checkMic,
      fetchToken,
      refetch,
      readStatus,
    });
  // Closed every time the call opens (this component mounts per call), as the room's panel is.
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const clock = useRoomClock(liveClockRunning(state.phase));

  useEffect(() => {
    join();
  }, [join]);

  const { phase, attempt, refusal, joinDisabledUntil, completed } = state;
  useEffect(() => {
    if (phase === "idle" && attempt > 0)
      onClose({ refusal, joinDisabledUntil, completed });
  }, [phase, attempt, refusal, joinDisabledUntil, completed, onClose]);

  if (phase === "idle") return null;

  return (
    <RoomContext.Provider value={room}>
      {/* `volume`, never `muted`: a muted renderer makes the server stop sending, which would freeze the visualizer. */}
      <RoomAudioRenderer volume={state.speakerMuted ? 0 : 1} />
      <CallBody
        phase={phase}
        reason={state.reason}
        roomInfo={{ session, mainNumber, clock }}
        camera={camera}
        mute={{
          mic: state.micMuted,
          speaker: state.speakerMuted,
          onToggleMic: toggleMic,
          onToggleSpeaker: toggleSpeaker,
        }}
        transcript={{ open: transcriptOpen, onOpenChange: setTranscriptOpen }}
        actions={{ onLeave: leave, onRejoin: join, onFallback, fallbackBusy }}
        onAgentStoppedSpeaking={agentStoppedSpeaking}
        formatHint={formatHint}
        drillPanel={drillPanel}
      />
    </RoomContext.Provider>
  );
}

type CallBodyProps = {
  phase: Exclude<LiveCallState["phase"], "idle">;
  reason: LiveCallState["reason"];
  roomInfo: { session: InterviewSession; mainNumber: number; clock: number };
  camera: RoomCamera;
  mute: ComponentProps<typeof LiveCallScreen>["mute"];
  transcript: ComponentProps<typeof LiveCallScreen>["transcript"];
  actions: ComponentProps<typeof LiveCallScreen>["actions"];
  onAgentStoppedSpeaking: () => void;
  formatHint?: ReactNode;
  drillPanel?: ReactNode;
};

function CallBody({
  phase,
  reason,
  roomInfo,
  camera,
  mute,
  transcript,
  actions,
  onAgentStoppedSpeaking,
  formatHint,
  drillPanel,
}: CallBodyProps) {
  const { state: agentState, audioTrack } = useVoiceAssistant();
  const updates = useLiveCaptions(useRoomContext());
  const captions = useMemo<LiveCaption[]>(
    () =>
      updates.map(({ id, speaker, text, final }) => ({
        id,
        speaker,
        text,
        final,
      })),
    [updates],
  );

  // The interviewer finishing a spoken turn is an external event, so the progress is reread from an effect that
  // watches the agent state change (not derived state).
  const wasSpeaking = useRef(false);
  useEffect(() => {
    if (wasSpeaking.current && agentState !== "speaking") onAgentStoppedSpeaking();
    wasSpeaking.current = agentState === "speaking";
  }, [agentState, onAgentStoppedSpeaking]);

  const agentLabel =
    agentState === "listening" ||
    agentState === "thinking" ||
    agentState === "speaking"
      ? LIVE_AGENT_STATE_LABELS[agentState]
      : LIVE_AGENT_JOINED_LABEL;

  return (
    <LiveCallScreen
      room={roomInfo}
      call={{ phase, reason, agentLabel, speaking: agentState === "speaking" }}
      camera={camera}
      mute={mute}
      transcript={transcript}
      actions={actions}
      visualizer={
        <BarVisualizer
          state={agentState}
          track={audioTrack}
          barCount={7}
          className="flex h-16 items-center justify-center gap-1.5 [&_.lk-audio-bar]:w-2 [&_.lk-audio-bar]:rounded-full [&_.lk-audio-bar]:bg-primary/30 **:data-[lk-highlighted=true]:bg-primary"
        />
      }
      captions={captions}
      formatHint={formatHint}
      drillPanel={drillPanel}
    />
  );
}
