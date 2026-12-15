// @vitest-environment happy-dom
import { act, renderHook } from "@testing-library/react";
import { StrictMode, useEffect } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { LIVE_AGENT_WAIT_MS } from "@/modules/interviews/constants";
import { useLiveCall } from "@/modules/interviews/hooks/use-live-call";
import type {
  LivePort,
  LivePortHandlers,
} from "@/modules/interviews/types/interviews.types";
import { axiosErrorWith, errorBody } from "@tests/helpers/axios";

const GRANT = {
  url: "wss://x.livekit.cloud",
  token: "secret-jwt-token",
  room: "r",
  expires_at: "2026-12-07T10:10:00Z",
};

function setup(
  overrides: {
    usable?: boolean;
    fetchToken?: () => Promise<typeof GRANT>;
    readStatus?: () => Promise<"completed" | "in-progress">;
    setMicFails?: boolean;
  } = {},
) {
  const calls: string[] = [];
  let handlers: LivePortHandlers | undefined;
  let micInFlight = 0;
  let micMostInFlight = 0;
  const port: LivePort = {
    connect: vi.fn(async (_url, _token, h) => {
      calls.push("connect");
      handlers = h;
    }),
    disconnect: vi.fn(() => void calls.push("disconnect")),
    setMicEnabled: vi.fn(async (enabled: boolean) => {
      calls.push(`setMic:${enabled}`);
      micInFlight += 1;
      micMostInFlight = Math.max(micMostInFlight, micInFlight);
      await Promise.resolve();
      micInFlight -= 1;
      if (overrides.setMicFails) throw new Error("mic");
    }),
  };
  const checkMic = vi.fn(async () => {
    calls.push("mic");
    return overrides.usable ?? true;
  });
  const fetchToken = vi.fn(
    overrides.fetchToken ??
      (async () => {
        calls.push("token");
        return GRANT;
      }),
  );
  const refetch = vi.fn(async () => undefined);
  const readStatus = vi.fn(
    overrides.readStatus ?? (async () => "in-progress" as const),
  );
  const hook = renderHook(() =>
    useLiveCall({
      port,
      checkMic,
      fetchToken,
      refetch,
      readStatus,
    }),
  );
  return {
    ...hook,
    calls,
    port,
    checkMic,
    fetchToken,
    refetch,
    readStatus,
    handlers: () => handlers!,
    micMostInFlight: () => micMostInFlight,
  };
}

/** Lets the mic check and the token fetch settle. */
const settle = () => act(async () => {});

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("useLiveCall", () => {
  it("join runs the mic, then the token, then connects, and never touches the camera (AC2, AC4)", async () => {
    const t = setup();

    act(() => t.result.current.join());
    await settle();

    expect(t.calls).toEqual(["mic", "token", "connect"]);
    expect(t.port.connect).toHaveBeenCalledWith(
      GRANT.url,
      GRANT.token,
      expect.any(Object),
    );
    expect(t.result.current.state.phase).toBe("connecting");
  });

  it("a failed mic check never asks for a token and goes back to idle (AC2)", async () => {
    const t = setup({ usable: false });

    act(() => t.result.current.join());
    await settle();

    expect(t.fetchToken).not.toHaveBeenCalled();
    expect(t.result.current.state.phase).toBe("idle");
  });

  it("a refused token shows its refusal and never connects (AC3)", async () => {
    const t = setup({
      fetchToken: () =>
        Promise.reject(
          axiosErrorWith(429, errorBody("RATE_LIMITED", "x"), {
            "retry-after": "12",
          }),
        ),
    });

    act(() => t.result.current.join());
    await settle();

    expect(t.port.connect).not.toHaveBeenCalled();
    expect(t.result.current.state.refusal).toEqual({
      kind: "rate-limited",
      retryAfterSeconds: 12,
    });
  });

  it("a 409 refusal refetches the interview (EC4)", async () => {
    const t = setup({
      fetchToken: () =>
        Promise.reject(
          axiosErrorWith(409, errorBody("SESSION_NOT_IN_PROGRESS", "x")),
        ),
    });

    act(() => t.result.current.join());
    await settle();

    expect(t.refetch).toHaveBeenCalledTimes(1);
  });

  it("no agent within the agent wait ends the call and disconnects (AC7)", async () => {
    const t = setup();
    act(() => t.result.current.join());
    await settle();
    act(() => t.handlers().onConnected());

    act(() => void vi.advanceTimersByTime(LIVE_AGENT_WAIT_MS));

    expect(t.result.current.state).toMatchObject({
      phase: "ended",
      reason: "no-agent",
    });
    expect(t.port.disconnect).toHaveBeenCalled();
  });

  it("the agent joining before 15 s cancels the timer", async () => {
    const t = setup();
    act(() => t.result.current.join());
    await settle();
    act(() => t.handlers().onConnected());
    act(() => t.handlers().onAgentJoined());

    act(() => void vi.advanceTimersByTime(LIVE_AGENT_WAIT_MS * 2));

    expect(t.result.current.state.phase).toBe("in-call");
  });

  it("retry asks for a new token every time (AC11)", async () => {
    const t = setup();
    act(() => t.result.current.join());
    await settle();
    act(() => t.handlers().onConnected());
    act(() => void vi.advanceTimersByTime(LIVE_AGENT_WAIT_MS));

    act(() => t.result.current.join());
    await settle();

    expect(t.fetchToken).toHaveBeenCalledTimes(2);
    expect(t.port.connect).toHaveBeenCalledTimes(2);
  });

  it("a duplicate-identity disconnect ends the call as other-tab (AC8)", async () => {
    const t = setup();
    act(() => t.result.current.join());
    await settle();
    act(() => t.handlers().onConnected());

    act(() => t.handlers().onDisconnected("duplicate-identity"));

    expect(t.result.current.state).toMatchObject({
      phase: "ended",
      reason: "other-tab",
    });
  });

  it("a room that can't be joined ends the call as dropped", async () => {
    const t = setup();
    vi.mocked(t.port.connect).mockRejectedValueOnce(new Error("refused"));

    act(() => t.result.current.join());
    await settle();

    expect(t.result.current.state).toMatchObject({
      phase: "ended",
      reason: "dropped",
    });
  });

  it("leave disconnects and returns to idle (AC6)", async () => {
    const t = setup();
    act(() => t.result.current.join());
    await settle();

    act(() => t.result.current.leave());

    expect(t.port.disconnect).toHaveBeenCalled();
    expect(t.result.current.state.phase).toBe("idle");
  });

  it("unmounting (or the page being hidden) mid-call disconnects (AC6, EC14)", async () => {
    const t = setup();
    act(() => t.result.current.join());
    await settle();
    act(() => t.handlers().onConnected());

    t.unmount();

    expect(t.port.disconnect).toHaveBeenCalled();
  });

  it("the token never reaches storage, cookies or the URL during a join (AC10)", async () => {
    const idbOpen = vi.fn();
    vi.stubGlobal("indexedDB", { open: idbOpen });
    const stores = [
      vi.spyOn(Storage.prototype, "setItem"),
      vi.spyOn(document, "cookie", "set"),
      idbOpen,
    ];
    const t = setup();

    act(() => t.result.current.join());
    await settle();
    act(() => t.handlers().onConnected());
    act(() => t.handlers().onAgentJoined());

    for (const spy of stores)
      expect(JSON.stringify(spy.mock.calls)).not.toContain(GRANT.token);
    expect(window.location.href).not.toContain(GRANT.token);
    expect(JSON.stringify(t.result.current.state)).not.toContain(GRANT.token);
  });
});

/** A call with an agent in the room, ready for it to leave. */
async function inCall(overrides: Parameters<typeof setup>[0] = {}) {
  const t = setup(overrides);
  act(() => t.result.current.join());
  await settle();
  act(() => t.handlers().onConnected());
  act(() => t.handlers().onAgentJoined());
  return t;
}

describe("useLiveCall: the agent leaves (U8b2b)", () => {
  it("the last agent leaving reads the interview once; completed ends the call with `completed` set (AC3, EC10)", async () => {
    const t = await inCall({ readStatus: async () => "completed" });

    act(() => t.handlers().onAgentLeft(0));
    await settle();

    expect(t.readStatus).toHaveBeenCalledTimes(1);
    expect(t.result.current.state).toMatchObject({
      phase: "idle",
      completed: true,
    });
    expect(t.port.disconnect).toHaveBeenCalled();
  });

  it("an interview still in progress goes back to waiting, and an agent joining resumes the call (AC3, EC16)", async () => {
    const t = await inCall({ readStatus: async () => "in-progress" });

    act(() => t.handlers().onAgentLeft(0));
    await settle();
    expect(t.result.current.state.phase).toBe("waiting-agent");

    act(() => t.handlers().onAgentJoined());
    expect(t.result.current.state.phase).toBe("in-call");
    act(() => void vi.advanceTimersByTime(LIVE_AGENT_WAIT_MS * 2));
    expect(t.result.current.state.phase).toBe("in-call");
  });

  it("an interview still in progress and no agent in 15 s ends the call as no-agent (EC14)", async () => {
    const t = await inCall();

    act(() => t.handlers().onAgentLeft(0));
    await settle();
    act(() => void vi.advanceTimersByTime(LIVE_AGENT_WAIT_MS));

    expect(t.result.current.state).toMatchObject({
      phase: "ended",
      reason: "no-agent",
    });
  });

  it("a read that fails ends the call as dropped (AC3, EC17)", async () => {
    const t = await inCall({ readStatus: () => Promise.reject(new Error("x")) });

    act(() => t.handlers().onAgentLeft(0));
    await settle();

    expect(t.result.current.state).toMatchObject({
      phase: "ended",
      reason: "dropped",
    });
  });

  it("another agent still in the room: nothing is read (AC4, EC15)", async () => {
    const t = await inCall();

    act(() => t.handlers().onAgentLeft(1));
    await settle();

    expect(t.readStatus).not.toHaveBeenCalled();
    expect(t.result.current.state.phase).toBe("in-call");
  });

  it("reconnecting to a room with no agent reads the interview (EC18)", async () => {
    const t = await inCall({ readStatus: async () => "completed" });

    act(() => t.handlers().onReconnecting());
    act(() => t.handlers().onReconnected(0));
    await settle();

    expect(t.readStatus).toHaveBeenCalledTimes(1);
    expect(t.result.current.state.completed).toBe(true);
  });
});

describe("useLiveCall: one token per join (U8b2b R7)", () => {
  /** The join effect as `LiveCall` runs it, under React's development Strict Mode (effects run, clean up, run again). */
  function strictSetup() {
    const t = setup({});
    const hook = renderHook(
      () => {
        const call = useLiveCall({
          port: t.port,
          checkMic: t.checkMic,
          fetchToken: t.fetchToken,
          refetch: t.refetch,
          readStatus: t.readStatus,
        });
        const { join } = call;
        useEffect(() => {
          join();
        }, [join]);
        return call;
      },
      { wrapper: StrictMode },
    );
    return { ...t, hook };
  }

  it("a join asks for exactly one token (EC20)", async () => {
    const t = setup();

    act(() => t.result.current.join());
    await settle();

    expect(t.fetchToken).toHaveBeenCalledTimes(1);
  });

  it("the join effect running twice, as in Strict Mode, asks for exactly one token (AC11, EC20)", async () => {
    const t = strictSetup();
    await settle();

    expect(t.fetchToken).toHaveBeenCalledTimes(1);
    expect(t.port.connect).toHaveBeenCalledTimes(1);
  });

  it("a double click on Rejoin asks for exactly one token (EC20)", async () => {
    const t = setup();
    act(() => t.result.current.join());
    await settle();
    act(() => t.handlers().onConnected());
    act(() => void vi.advanceTimersByTime(LIVE_AGENT_WAIT_MS));
    expect(t.result.current.state.phase).toBe("ended");
    t.fetchToken.mockClear();

    act(() => {
      t.result.current.join();
      t.result.current.join();
    });
    await settle();

    expect(t.fetchToken).toHaveBeenCalledTimes(1);
  });
});

describe("useLiveCall: microphone mute and the progress reread (live-call-room-ui)", () => {
  it("toggling in a call mutes, then unmutes, through the port (AC6)", async () => {
    const t = await inCall();

    act(() => t.result.current.toggleMic());
    await settle();
    act(() => t.result.current.toggleMic());
    await settle();

    expect(t.calls.filter((c) => c.startsWith("setMic"))).toEqual(["setMic:false", "setMic:true"]);
    expect(t.result.current.state.micMuted).toBe(false);
  });

  it("two quick toggles reach the port one after the other, in order", async () => {
    const t = await inCall();

    act(() => {
      t.result.current.toggleMic();
      t.result.current.toggleMic();
    });
    await settle();

    expect(t.micMostInFlight()).toBe(1);
    expect(t.calls.filter((c) => c.startsWith("setMic"))).toEqual(["setMic:false", "setMic:true"]);
    expect(t.result.current.state.micMuted).toBe(false);
  });

  it("a rejoin connects unmuted, and the port isn't asked to mute before the connect (D10, EC4)", async () => {
    const t = await inCall();
    act(() => t.result.current.toggleMic());
    await settle();
    expect(t.result.current.state.micMuted).toBe(true);
    act(() => t.handlers().onDisconnected("closed"));
    t.calls.length = 0;

    act(() => t.result.current.join());
    await settle();

    expect(t.result.current.state.micMuted).toBe(false);
    expect(t.calls).toEqual(["mic", "token", "connect"]);
  });

  it("a mute that fails ends the call as mic-lost", async () => {
    const t = await inCall({ setMicFails: true });

    act(() => t.result.current.toggleMic());
    await settle();

    expect(t.result.current.state).toMatchObject({ phase: "ended", reason: "mic-lost" });
  });

  it("toggleMic while waiting for the agent does nothing (EC5)", async () => {
    const t = setup();
    act(() => t.result.current.join());
    await settle();
    act(() => t.handlers().onConnected());

    act(() => t.result.current.toggleMic());
    await settle();

    expect(t.port.setMicEnabled).not.toHaveBeenCalled();
  });

  it("toggleSpeaker flips the interviewer mute", async () => {
    const t = await inCall();
    act(() => t.result.current.toggleSpeaker());
    expect(t.result.current.state.speakerMuted).toBe(true);
  });

  it("agentStoppedSpeaking rereads the interview through refetch (AC10)", async () => {
    const t = await inCall();

    act(() => t.result.current.agentStoppedSpeaking());

    expect(t.refetch).toHaveBeenCalledTimes(1);
  });

  it("a refetch that rejects leaves the call as it was (EC7)", async () => {
    const t = await inCall();
    t.refetch.mockRejectedValueOnce(new Error("x"));

    act(() => t.result.current.agentStoppedSpeaking());
    await settle();

    expect(t.result.current.state.phase).toBe("in-call");
  });

  it("a whole call only asks the port for connect, setMicEnabled and disconnect, and has no camera collaborator (AC4)", async () => {
    const t = await inCall();
    act(() => t.result.current.toggleMic());
    await settle();
    act(() => t.result.current.leave());

    expect(Object.keys(t.port).sort()).toEqual(["connect", "disconnect", "setMicEnabled"]);
    expect(t.calls).toEqual(["mic", "token", "connect", "setMic:false", "disconnect"]);
  });
});
