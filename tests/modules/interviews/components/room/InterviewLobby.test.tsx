// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DEVICE_ERROR_MESSAGES, type LevelSource } from "@/lib/media";
import { InterviewLobby } from "@/modules/interviews/components/room/InterviewLobby";
import {
  LIVE_HEADPHONES_NOTE,
  LOBBY_TIP,
  MIC_CHECK_MESSAGES,
  MIC_TEST_HEARD,
  MIC_TEST_LABEL,
  MIC_TEST_LISTENING,
  MIC_TEST_NOT_HEARD,
} from "@/modules/interviews/constants";

afterEach(cleanup);

const level: LevelSource = { get: () => 0, subscribe: () => () => {} };

function renderLobby(
  overrides: Partial<ComponentProps<typeof InterviewLobby>> = {},
) {
  const props: ComponentProps<typeof InterviewLobby> = {
    summary: "Junior Backend · 3 questions · about 10 min",
    initials: "SA",
    cameraStream: null,
    cameraStarting: false,
    cameraError: null,
    onToggleCamera: vi.fn(),
    mic: "ready",
    onCheckMic: vi.fn(),
    micTest: { listening: false, heard: null, level, onTest: vi.fn() },
    onJoin: vi.fn(),
    ...overrides,
  };
  render(<InterviewLobby {...props} />);
  return props;
}

const devices = () => screen.getByRole("status", { name: "Devices" });

describe("InterviewLobby", () => {
  it("says what the interview is and gives one tip (AC17)", () => {
    renderLobby();
    expect(
      screen.getByText("Junior Backend · 3 questions · about 10 min"),
    ).toBeTruthy();
    expect(screen.getByText(LOBBY_TIP)).toBeTruthy();
  });

  it("offers a mic test that starts on press (AC5)", () => {
    const props = renderLobby();
    fireEvent.click(screen.getByRole("button", { name: MIC_TEST_LABEL }));
    expect(props.micTest?.onTest).toHaveBeenCalled();
  });

  it("shows no mic test where the browser can't read a level (EC1)", () => {
    renderLobby({ micTest: undefined });
    expect(screen.queryByRole("button", { name: MIC_TEST_LABEL })).toBeNull();
    expect(devices().textContent).toContain("Microphone ready");
  });

  describe("Join live (U8f)", () => {
    const live = { onJoin: vi.fn(), waitSeconds: 0, message: null };

    it("shows Join live next to Join now only when a live call is offered (AC1)", () => {
      renderLobby({ live });
      expect(screen.getByRole("button", { name: "Join now" })).toBeTruthy();
      expect(screen.getByRole("button", { name: "Join live" })).toBeTruthy();
    });

    it("has no Join live button without a live offer (AC1)", () => {
      renderLobby();
      expect(screen.queryByRole("button", { name: /Join live/ })).toBeNull();
    });

    it("says headphones are required and describes Join live with it (U8c2 AC6)", () => {
      renderLobby({ live });
      const note = screen.getByText(LIVE_HEADPHONES_NOTE);
      expect(note.id).not.toBe("");
      expect(
        screen
          .getByRole("button", { name: "Join live" })
          .getAttribute("aria-describedby"),
      ).toBe(note.id);
    });

    it("has no headphones line without a live offer (U8c2 EC11)", () => {
      renderLobby();
      expect(screen.queryByText(LIVE_HEADPHONES_NOTE)).toBeNull();
    });

    it("starts the call on press", () => {
      renderLobby({ live });
      fireEvent.click(screen.getByRole("button", { name: "Join live" }));
      expect(live.onJoin).toHaveBeenCalledTimes(1);
    });

    it("a 429 wait disables it with a countdown (EC5)", () => {
      renderLobby({
        live: {
          ...live,
          waitSeconds: 12,
          message: "Too many attempts. Try again in 12 s.",
        },
      });
      const button = screen.getByRole("button", { name: "Join live (12 s)" });
      expect(button.hasAttribute("disabled")).toBe(true);
      expect(screen.getByRole("alert").textContent).toContain(
        "Try again in 12 s.",
      );
    });

    it("shows a refusal under the buttons, and Join now stays usable (EC6)", () => {
      const props = renderLobby({
        live: { ...live, message: "Live voice isn't available right now." },
      });
      expect(screen.getByRole("alert").textContent).toContain(
        "Live voice isn't available right now.",
      );
      fireEvent.click(screen.getByRole("button", { name: "Join now" }));
      expect(props.onJoin).toHaveBeenCalledTimes(1);
    });

    it("offers a way back when the interview is gone (EC3)", () => {
      renderLobby({
        live: {
          ...live,
          message: "We couldn't find this interview.",
          backHref: "/interviews",
        },
      });
      expect(
        screen
          .getByRole("link", { name: "Back to interviews" })
          .getAttribute("href"),
      ).toBe("/interviews");
    });
  });

  it("asks the candidate to speak, with a meter, while the test listens", () => {
    renderLobby({
      micTest: { listening: true, heard: null, level, onTest: vi.fn() },
    });
    expect(devices().textContent).toContain(MIC_TEST_LISTENING);
    expect(devices().querySelector("[data-level]")).not.toBeNull();
    expect(
      screen
        .getByRole("button", { name: MIC_TEST_LABEL })
        .hasAttribute("disabled"),
    ).toBe(true);
  });

  it("says the result in the status region when the test ends", () => {
    renderLobby({
      micTest: { listening: false, heard: true, level, onTest: vi.fn() },
    });
    expect(devices().textContent).toContain(MIC_TEST_HEARD);
  });

  it("says when the test heard nothing", () => {
    renderLobby({
      micTest: { listening: false, heard: false, level, onTest: vi.fn() },
    });
    expect(devices().textContent).toContain(MIC_TEST_NOT_HEARD);
  });

  it("shows the microphone problem and its retry instead of the test (EC2)", () => {
    const props = renderLobby({ mic: "denied" });
    expect(devices().textContent).toContain(MIC_CHECK_MESSAGES.denied);
    expect(screen.queryByRole("button", { name: MIC_TEST_LABEL })).toBeNull();
    fireEvent.click(
      screen.getByRole("button", { name: "Check microphone again" }),
    );
    expect(props.onCheckMic).toHaveBeenCalled();
  });

  it("names the fix when the camera is blocked (EC15)", () => {
    renderLobby({ cameraError: "denied" });
    expect(devices().textContent).toContain(
      DEVICE_ERROR_MESSAGES.camera.denied,
    );
  });

  it("joins on Join now", () => {
    const props = renderLobby();
    fireEvent.click(screen.getByRole("button", { name: "Join now" }));
    expect(props.onJoin).toHaveBeenCalled();
  });
});
