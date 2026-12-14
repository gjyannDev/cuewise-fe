// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ComponentProps } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { TooltipProvider } from "@/components/ui/tooltip";
import { RoomControlBar } from "@/modules/interviews/components/room/RoomControlBar";
import { CONTROL_LABELS } from "@/modules/interviews/constants";

afterEach(cleanup);

function renderBar(overrides: Partial<ComponentProps<typeof RoomControlBar>> = {}) {
  const props: ComponentProps<typeof RoomControlBar> = {
    clock: 65,
    camera: { on: true, starting: false, onToggle: vi.fn() },
    speaker: { muted: false, onToggle: vi.fn() },
    transcript: { open: false, onToggle: vi.fn() },
    end: { label: "Leave", confirm: false, onEnd: vi.fn() },
    ...overrides,
  };
  render(
    <TooltipProvider>
      <RoomControlBar {...props} />
    </TooltipProvider>,
  );
  return props;
}

const labels = () => screen.getAllByRole("button").map((b) => b.getAttribute("aria-label") ?? b.textContent);

describe("RoomControlBar", () => {
  it("calls onEnd on the click when confirm is off, with no dialog", () => {
    const props = renderBar();
    fireEvent.click(screen.getByRole("button", { name: "Leave" }));
    expect(props.end.onEnd).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("asks first when confirm is on, and only the confirmation calls onEnd", async () => {
    const props = renderBar({ end: { label: CONTROL_LABELS.end, confirm: true, onEnd: vi.fn() } });
    fireEvent.click(screen.getByRole("button", { name: CONTROL_LABELS.end }));
    expect(props.end.onEnd).not.toHaveBeenCalled();

    const dialog = await screen.findByRole("dialog");
    fireEvent.click(within(dialog).getByRole("button", { name: "Keep going" }));
    expect(props.end.onEnd).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: CONTROL_LABELS.end }));
    fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button", { name: CONTROL_LABELS.end }));
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });
    expect(props.end.onEnd).toHaveBeenCalledTimes(1);
  });

  it("places main and the data buttons around the shared toggles, each with a label, tooltip and pressed state", async () => {
    const onMic = vi.fn();
    renderBar({
      main: <button type="button">Main</button>,
      buttons: [
        { label: "Microphone", icon: <i />, onClick: onMic, pressed: true, position: "start" },
        { label: "Replay", icon: <i />, onClick: vi.fn(), disabled: true, position: "beforeEnd" },
      ],
    });
    expect(labels()).toEqual(["Main", "Microphone", CONTROL_LABELS.camera, CONTROL_LABELS.mute, "Replay", "Leave", CONTROL_LABELS.transcript]);

    const mic = screen.getByRole("button", { name: "Microphone" });
    expect(mic.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(mic);
    expect(onMic).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Replay" }).hasAttribute("disabled")).toBe(true);
    expect(screen.getByRole("button", { name: "Replay" }).hasAttribute("aria-pressed")).toBe(false);

    act(() => screen.getByRole("button", { name: "Microphone" }).focus());
    expect((await screen.findByRole("tooltip")).textContent).toBe("Microphone");
  });

  it("shows the shortcuts popover only when shortcuts is on", () => {
    renderBar();
    expect(screen.queryByRole("button", { name: CONTROL_LABELS.shortcuts })).toBeNull();
    cleanup();
    renderBar({ shortcuts: true });
    expect(screen.getByRole("button", { name: CONTROL_LABELS.shortcuts })).toBeTruthy();
  });
});
