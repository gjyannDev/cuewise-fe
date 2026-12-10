"use client";

import {
  BarVisualizer,
  RoomAudioRenderer,
  RoomContext,
  useRoomContext,
  useVoiceAssistant,
} from "@livekit/components-react";
import { useEffect, useMemo } from "react";

import { LiveCallScreen } from "@/modules/interviews/components/live/LiveCallScreen";
import {
  LIVE_AGENT_JOINED_LABEL,
  LIVE_AGENT_STATE_LABELS,
} from "@/modules/interviews/constants";
import { useLiveCall } from "@/modules/interviews/hooks/use-live-call";
import { useLiveCaptions, useLiveRoom } from "@/modules/interviews/hooks/use-live-room";
import {
  useReadInterviewStatus,
  useRefetchInterview,
} from "@/modules/interviews/queries/interviews.queries";
import { useLiveTokenMutation } from "@/modules/interviews/queries/live.queries";
import type {
  LiveCallState,
  LiveCaption,
} from "@/modules/interviews/types/interviews.types";

type LiveCallProps = {
  sessionId: string;
  /** The lobby's microphone check (true when usable); the lobby shows why when it isn't. */
  checkMic: () => Promise<boolean>;
  releaseCamera: () => void;
  /** The call is over or was never joined (Leave, a refused token, no microphone, the interview finished): back to the lobby or on to the feedback. */
  onClose: (
    result: Pick<LiveCallState, "refusal" | "joinDisabledUntil" | "completed">,
  ) => void;
  /** "Continue with voice answers" on the "interviewer didn't join" screen (U8c3); the container runs the fallback. */
  onFallback: () => void;
  fallbackBusy: boolean;
};

/**
 * The live call's container, loaded only when "Join live" is used (it brings the LiveKit libraries with it). Joins on
 * mount, runs the call with `useLiveCall`, and gives the room to LiveKit's components, which it reads (agent state,
 * the interviewer's audio, captions) and hands down as plain props. The only file that imports components-react.
 */
export default function LiveCall({
  sessionId,
  checkMic,
  releaseCamera,
  onClose,
  onFallback,
  fallbackBusy,
}: LiveCallProps) {
  const { room, port } = useLiveRoom();
  const { mutateAsync: fetchToken } = useLiveTokenMutation(sessionId);
  const refetch = useRefetchInterview(sessionId);
  const readStatus = useReadInterviewStatus(sessionId);
  const { state, join, leave } = useLiveCall({
    port,
    checkMic,
    fetchToken,
    releaseCamera,
    refetch,
    readStatus,
  });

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
      <RoomAudioRenderer />
      <CallBody
        phase={phase}
        reason={state.reason}
        onLeave={leave}
        onRejoin={join}
        onFallback={onFallback}
        fallbackBusy={fallbackBusy}
      />
    </RoomContext.Provider>
  );
}

function CallBody({
  phase,
  reason,
  onLeave,
  onRejoin,
  onFallback,
  fallbackBusy,
}: {
  phase: Exclude<LiveCallState["phase"], "idle">;
  reason: LiveCallState["reason"];
  onLeave: () => void;
  onRejoin: () => void;
  onFallback: () => void;
  fallbackBusy: boolean;
}) {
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

  const agentLabel =
    agentState === "listening" ||
    agentState === "thinking" ||
    agentState === "speaking"
      ? LIVE_AGENT_STATE_LABELS[agentState]
      : LIVE_AGENT_JOINED_LABEL;

  return (
    <LiveCallScreen
      phase={phase}
      reason={reason}
      agentLabel={agentLabel}
      visualizer={
        <BarVisualizer
          state={agentState}
          track={audioTrack}
          barCount={7}
          className="flex h-16 items-center justify-center gap-1.5 [&_.lk-audio-bar]:w-2 [&_.lk-audio-bar]:rounded-full [&_.lk-audio-bar]:bg-primary/30 **:data-[lk-highlighted=true]:bg-primary"
        />
      }
      captions={captions}
      onLeave={onLeave}
      onRejoin={onRejoin}
      onFallback={onFallback}
      fallbackBusy={fallbackBusy}
    />
  );
}
