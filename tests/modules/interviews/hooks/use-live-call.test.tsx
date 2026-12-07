// @vitest-environment happy-dom
import { act, renderHook } from "@testing-library/react";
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
  } = {},
) {
  const calls: string[] = [];
  let handlers: LivePortHandlers | undefined;
  const port: LivePort = {
    connect: vi.fn(async (_url, _token, h) => {
      calls.push("connect");
      handlers = h;
    }),
    disconnect: vi.fn(() => void calls.push("disconnect")),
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
  const releaseCamera = vi.fn(() => void calls.push("camera"));
  const refetch = vi.fn(async () => undefined);
  const hook = renderHook(() =>
    useLiveCall({ port, checkMic, fetchToken, releaseCamera, refetch }),
  );
  return {
    ...hook,
    calls,
    port,
    checkMic,
    fetchToken,
    releaseCamera,
    refetch,
    handlers: () => handlers!,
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
  it("join runs the mic, then the token, then releases the camera and connects (AC2, AC4)", async () => {
    const t = setup();

    act(() => t.result.current.join());
    await settle();

    expect(t.calls).toEqual(["mic", "token", "camera", "connect"]);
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

  it("no agent within 15 s ends the call and disconnects (AC7)", async () => {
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
