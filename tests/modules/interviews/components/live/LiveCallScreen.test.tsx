// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LiveCallScreen } from "@/modules/interviews/components/live/LiveCallScreen";
import {
  LIVE_ENDED_COPY,
  LIVE_FALLBACK_LABEL,
  LIVE_STATUS_LABELS,
} from "@/modules/interviews/constants";

afterEach(cleanup);

function renderScreen(
  overrides: Partial<ComponentProps<typeof LiveCallScreen>> = {},
) {
  const props: ComponentProps<typeof LiveCallScreen> = {
    phase: "in-call",
    reason: null,
    agentLabel: "The interviewer is speaking",
    visualizer: <div data-testid="visualizer" />,
    captions: [],
    onLeave: vi.fn(),
    onRejoin: vi.fn(),
    ...overrides,
  };
  render(<LiveCallScreen {...props} />);
  return props;
}

describe("LiveCallScreen", () => {
  it("announces the interviewer's state in the call (AC5)", () => {
    renderScreen();
    expect(screen.getByRole("status").textContent).toBe(
      "The interviewer is speaking",
    );
    expect(screen.getByTestId("visualizer")).toBeTruthy();
  });

  it.each(["connecting", "waiting-agent", "reconnecting"] as const)(
    "%s shows its own status (AC5, AC9)",
    (phase) => {
      renderScreen({ phase });
      expect(screen.getByRole("status").textContent).toBe(
        LIVE_STATUS_LABELS[phase],
      );
    },
  );

  it("labels both speakers and marks interim text (AC5)", () => {
    renderScreen({
      captions: [
        {
          id: "1",
          speaker: "interviewer",
          text: "Tell me about a project.",
          final: true,
        },
        { id: "2", speaker: "you", text: "I built an API", final: false },
      ],
    });
    const captions = screen.getByRole("list", { name: "Captions" });
    expect(captions.getAttribute("aria-live")).toBe("polite");
    expect(captions.textContent).toContain(
      "Interviewer: Tell me about a project.",
    );
    expect(captions.textContent).toContain("You: I built an API…");
  });

  it("keeps only the last few caption lines", () => {
    const captions = Array.from({ length: 7 }, (_, i) => ({
      id: String(i),
      speaker: "you" as const,
      text: `line ${i}`,
      final: true,
    }));
    renderScreen({ captions });
    expect(screen.queryByText(/line 0/)).toBeNull();
    expect(screen.getByText(/line 6/)).toBeTruthy();
  });

  it("Leave calls onLeave", () => {
    const props = renderScreen();
    fireEvent.click(screen.getByRole("button", { name: "Leave" }));
    expect(props.onLeave).toHaveBeenCalledTimes(1);
  });

  it.each(["no-agent", "other-tab", "dropped", "mic-lost"] as const)(
    "%s ends with its message and one way to start over (EC8, EC9, EC11, EC16)",
    (reason) => {
      const props = renderScreen({ phase: "ended", reason });
      expect(screen.getByRole("alert").textContent).toContain(
        LIVE_ENDED_COPY[reason].title,
      );
      fireEvent.click(
        screen.getByRole("button", { name: LIVE_ENDED_COPY[reason].action }),
      );
      expect(props.onRejoin).toHaveBeenCalledTimes(1);
    },
  );

  it("the other-tab ending offers Back to interview instead of Leave", () => {
    const props = renderScreen({ phase: "ended", reason: "other-tab" });
    fireEvent.click(screen.getByRole("button", { name: "Back to interview" }));
    expect(props.onLeave).toHaveBeenCalledTimes(1);
  });

  describe("the voice fallback (U8c3)", () => {
    const buttonNames = () =>
      screen.getAllByRole("button").map((b) => b.textContent?.trim());

    it("no-agent offers Retry, the fallback and Leave in that order (AC1, EC1, EC2)", () => {
      const onFallback = vi.fn();
      renderScreen({ phase: "ended", reason: "no-agent", onFallback });
      expect(buttonNames()).toEqual(["Retry", LIVE_FALLBACK_LABEL, "Leave"]);
      fireEvent.click(screen.getByRole("button", { name: LIVE_FALLBACK_LABEL }));
      expect(onFallback).toHaveBeenCalledTimes(1);
    });

    it.each(["dropped", "mic-lost", "other-tab"] as const)(
      "%s never offers the fallback (AC1, EC5)",
      (reason) => {
        renderScreen({ phase: "ended", reason, onFallback: vi.fn() });
        expect(screen.queryByRole("button", { name: LIVE_FALLBACK_LABEL })).toBeNull();
      },
    );

    it("is disabled and busy while the refresh runs (EC11)", () => {
      renderScreen({ phase: "ended", reason: "no-agent", onFallback: vi.fn(), fallbackBusy: true });
      const button = screen.getByRole("button", { name: LIVE_FALLBACK_LABEL });
      expect((button as HTMLButtonElement).disabled).toBe(true);
      expect(button.getAttribute("aria-busy")).toBe("true");
    });

    it("without onFallback there is no button", () => {
      renderScreen({ phase: "ended", reason: "no-agent" });
      expect(screen.queryByRole("button", { name: LIVE_FALLBACK_LABEL })).toBeNull();
    });
  });
});
