import { DisconnectReason, Room, RoomEvent, TrackEvent } from "livekit-client";
import { useState } from "react";

import type { LivePort } from "../types/interviews.types";

function createLivePort(room: Room): LivePort {
  let stopListening = () => {};

  return {
    async connect(url, token, handlers) {
      stopListening();
      const onParticipant = (participant: { isAgent: boolean }) => {
        if (participant.isAgent) handlers.onAgentJoined();
      };
      const onDisconnected = (reason?: DisconnectReason) =>
        handlers.onDisconnected(
          reason === DisconnectReason.DUPLICATE_IDENTITY
            ? "duplicate-identity"
            : "closed",
        );
      room.on(RoomEvent.ParticipantConnected, onParticipant);
      room.on(RoomEvent.Reconnecting, handlers.onReconnecting);
      room.on(RoomEvent.Reconnected, handlers.onReconnected);
      room.on(RoomEvent.Disconnected, onDisconnected);
      stopListening = () => {
        room.off(RoomEvent.ParticipantConnected, onParticipant);
        room.off(RoomEvent.Reconnecting, handlers.onReconnecting);
        room.off(RoomEvent.Reconnected, handlers.onReconnected);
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
