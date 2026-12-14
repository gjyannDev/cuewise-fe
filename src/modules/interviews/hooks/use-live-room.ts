import { DisconnectReason, Room, RoomEvent, TrackEvent } from "livekit-client";
import { useEffect, useState } from "react";

import type {
  LiveCaptionUpdate,
  LivePort,
} from "../types/interviews.types";
import { mergeCaption, readCaptionStream } from "../utils/live.utils";

function agentCount(room: Room): number {
  return [...room.remoteParticipants.values()].filter((p) => p.isAgent).length;
}

function createLivePort(room: Room): LivePort {
  let stopListening = () => {};

  return {
    async connect(url, token, handlers) {
      stopListening();
      const onParticipant = (participant: { isAgent: boolean }) => {
        if (participant.isAgent) handlers.onAgentJoined();
      };
      // The agent's job ends by disconnecting from the room, so a participant leaving is how the call learns the
      // interviewer is gone. LiveKit has already dropped it from `remoteParticipants` when this fires.
      const onParticipantLeft = (participant: { isAgent: boolean }) => {
        if (participant.isAgent) handlers.onAgentLeft(agentCount(room));
      };
      const onDisconnected = (reason?: DisconnectReason) =>
        handlers.onDisconnected(
          reason === DisconnectReason.DUPLICATE_IDENTITY
            ? "duplicate-identity"
            : "closed",
        );
      const onReconnected = () => handlers.onReconnected(agentCount(room));
      room.on(RoomEvent.ParticipantConnected, onParticipant);
      room.on(RoomEvent.ParticipantDisconnected, onParticipantLeft);
      room.on(RoomEvent.Reconnecting, handlers.onReconnecting);
      room.on(RoomEvent.Reconnected, onReconnected);
      room.on(RoomEvent.Disconnected, onDisconnected);
      stopListening = () => {
        room.off(RoomEvent.ParticipantConnected, onParticipant);
        room.off(RoomEvent.ParticipantDisconnected, onParticipantLeft);
        room.off(RoomEvent.Reconnecting, handlers.onReconnecting);
        room.off(RoomEvent.Reconnected, onReconnected);
        room.off(RoomEvent.Disconnected, onDisconnected);
      };

      await room.connect(url, token);
      const mic = await room.localParticipant.setMicrophoneEnabled(true);
      mic?.track?.on(TrackEvent.Ended, handlers.onMicLost);
      handlers.onConnected();
      room.remoteParticipants.forEach(onParticipant);
    },

    disconnect() {
      stopListening();
      stopListening = () => {};
      void room.disconnect();
    },

    // Mutes the track that is already published, so unmuting needs no new negotiation.
    async setMicEnabled(enabled) {
      await room.localParticipant.setMicrophoneEnabled(enabled);
    },
  };
}

/**
 * The live call's LiveKit adapter, and the only file that imports `livekit-client` (an ESLint rule keeps it so).
 * Joins the room with the microphone published (echo cancellation on, nothing else) and turns LiveKit's room events
 * into the port's plain callbacks. Returns the `Room` too, for the rendering container's room context.
 *
 * Covered by the hands-on run (U8f Step 6), not by unit tests: what matters here is what LiveKit really reports.
 */
export function useLiveRoom() {
  const [live] = useState(() => {
    const room = new Room({ audioCaptureDefaults: { echoCancellation: true } });
    return { room, port: createLivePort(room) };
  });
  return live;
}

const TRANSCRIPTION_TOPIC = "lk.transcription";

/**
 * The call's captions, read from the room's `lk.transcription` text streams (the interviewer's lines and the
 * candidate's own speech). Our own reader instead of LiveKit's `useTranscriptions`, whose stream reads reject with an
 * unhandled `DataStreamError` when the room disconnects mid-line (U8b2b R6). Held in memory only.
 */
export function useLiveCaptions(room: Room): LiveCaptionUpdate[] {
  const [captions, setCaptions] = useState<LiveCaptionUpdate[]>([]);

  useEffect(() => {
    let active = true;
    room.registerTextStreamHandler(TRANSCRIPTION_TOPIC, (reader, sender) => {
      const { id, timestamp, attributes } = reader.info;
      const speaker =
        sender.identity === room.localParticipant.identity
          ? "you"
          : "interviewer";
      const segmentId = attributes?.["lk.segment_id"] ?? null;
      const final = attributes?.["lk.transcription_final"] !== "false";
      void readCaptionStream(reader, (text) => {
        if (!active) return;
        setCaptions((current) =>
          mergeCaption(current, {
            id,
            segmentId,
            timestamp,
            speaker,
            text,
            final,
          }),
        );
      });
    });
    return () => {
      active = false;
      room.unregisterTextStreamHandler(TRANSCRIPTION_TOPIC);
    };
  }, [room]);

  return captions;
}
