// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ComponentProps } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { TooltipProvider } from "@/components/ui/tooltip";
import { LiveCallScreen } from "@/modules/interviews/components/live/LiveCallScreen";
import {
  CONTROL_LABELS,
  LIVE_CAPTIONS_EMPTY,
  LIVE_ENDED_COPY,
  LIVE_FALLBACK_LABEL,
  LIVE_MIC_LABEL,
  LIVE_STATUS_LABELS,
} from "@/modules/interviews/constants";
import type { InterviewSession } from "@/modules/interviews/types/interviews.types";
import { SESSION_ID } from "@tests/helpers/interviews";

afterEach(cleanup);

const session = {
  id: SESSION_ID,
  role: "backend",
  level: "junior",
  interview_type: "mixed",
  question_count: 3,
  duration_minutes: null,
  status: "in_progress",
  use_profile: false,
  mode: "generated",
  created_at: "2026-11-16T09:00:00Z",
} as unknown as InterviewSession;

type Props = ComponentProps<typeof LiveCallScreen>;
type Overrides = {
  room?: Partial<Props["room"]>;
  call?: Partial<Props["call"]>;
  camera?: Partial<Props["camera"]>;
  mute?: Partial<Props["mute"]>;
  transcript?: Partial<Props["transcript"]>;
  actions?: Partial<Props["actions"]>;
  captions?: Props["captions"];
  formatHint?: Props["formatHint"];
  drillPanel?: Props["drillPanel"];
};

function renderScreen(o: Overrides = {}) {
  const props: Props = {
    room: { session, mainNumber: 2, clock: 65, ...o.room },
    call: { phase: "in-call", reason: null, agentLabel: "The interviewer is speaking", speaking: false, ...o.call },
    camera: { stream: null, initials: "SA", on: false, starting: false, onToggle: vi.fn(), ...o.camera },
    mute: { mic: false, speaker: false, onToggleMic: vi.fn(), onToggleSpeaker: vi.fn(), ...o.mute },
    transcript: { open: false, onOpenChange: vi.fn(), ...o.transcript },
    actions: { onLeave: vi.fn(), onRejoin: vi.fn(), ...o.actions },
    visualizer: <div data-testid="visualizer" />,
    captions: o.captions ?? [],
    formatHint: o.formatHint,
    drillPanel: o.drillPanel,
  };
  const view = render(
    <TooltipProvider>
      <LiveCallScreen {...props} />
    </TooltipProvider>,
  );
  return { ...view, props };
}

const button = (name: string | RegExp) => screen.getByRole("button", { name });

describe("LiveCallScreen: the room", () => {
  it("renders the same room elements as Join now's room (AC1)", () => {
    const { container } = renderScreen();
    expect(screen.getByRole("progressbar")).toBeTruthy();
    expect(screen.getByRole("region", { name: "Stage" })).toBeTruthy();
    expect(screen.getByText("Interviewer")).toBeTruthy();
    expect(screen.getByText("You")).toBeTruthy();
    expect(container.querySelectorAll('[role="status"]')).toHaveLength(1);
    expect(screen.getByRole("group", { name: "Interview controls" })).toBeTruthy();
    expect(screen.getByRole("button", { name: CONTROL_LABELS.transcript })).toBeTruthy();
  });

  it("announces the interviewer's state in the call, with the visualizer at the avatar (AC3)", () => {
    renderScreen();
    expect(screen.getByRole("status").textContent).toBe("The interviewer is speaking");
    expect(screen.getByTestId("visualizer")).toBeTruthy();
  });

  it.each(["connecting", "waiting-agent", "reconnecting"] as const)("%s shows its own status (AC3)", (phase) => {
    renderScreen({ call: { phase } });
    expect(screen.getByRole("status").textContent).toBe(LIVE_STATUS_LABELS[phase]);
  });

  it("shows the speaking ring only while the interviewer speaks (AC3)", () => {
    const quiet = renderScreen();
    expect(quiet.container.querySelector(".ring-4")).toBeNull();
    cleanup();
    const speaking = renderScreen({ call: { speaking: true } });
    expect(speaking.container.querySelector(".ring-4")).not.toBeNull();
  });

  it("shows the interviewer's latest line as the stage caption, not yours (D7)", () => {
    const { container } = renderScreen({
      captions: [
        { id: "1", speaker: "interviewer", text: "Tell me about a project.", final: true },
        { id: "2", speaker: "you", text: "I built an API", final: false },
      ],
    });
    expect(container.querySelector("p.line-clamp-3")?.textContent).toBe("Tell me about a project.");
  });

  it("shows the format card under the stage while in the call, not once the call ended (AF3a)", () => {
    renderScreen({ formatHint: <div data-testid="hint" /> });
    expect(screen.getByTestId("hint")).toBeTruthy();
    cleanup();
    renderScreen({ call: { phase: "ended", reason: "no-agent" }, formatHint: <div data-testid="hint" /> });
    expect(screen.queryByTestId("hint")).toBeNull();
  });

  it("shows a drill's result panel above the controls while in the call, not once the call ended (AFP1 AC11)", () => {
    renderScreen({ drillPanel: <div data-testid="drill-panel" /> });
    const panel = screen.getByTestId("drill-panel");
    const controls = screen.getByRole("group", { name: "Interview controls" });
    expect(panel.compareDocumentPosition(controls) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    cleanup();
    renderScreen({ call: { phase: "ended", reason: "no-agent" }, drillPanel: <div data-testid="drill-panel" /> });
    expect(screen.queryByTestId("drill-panel")).toBeNull();
  });

  it("shows the candidate's initials in the tile with no camera stream (EC1, EC2)", () => {
    renderScreen({ camera: { stream: null, initials: "SA" } });
    expect(screen.getByText("SA")).toBeTruthy();
  });
});

describe("LiveCallScreen: the control bar", () => {
  it("has exactly the live controls, in order, and no Answer, Replay or shortcuts (AC5)", () => {
    renderScreen();
    const bar = within(screen.getByRole("group", { name: "Interview controls" }));
    expect(bar.getAllByRole("button").map((b) => b.getAttribute("aria-label"))).toEqual([
      LIVE_MIC_LABEL,
      CONTROL_LABELS.camera,
      CONTROL_LABELS.mute,
      "Leave",
      CONTROL_LABELS.transcript,
    ]);
    expect(screen.getByText("1:05")).toBeTruthy();
  });

  it("the microphone toggle reports muted as pressed and calls its handler (AC6)", () => {
    const { props } = renderScreen({ mute: { mic: true } });
    expect(button(LIVE_MIC_LABEL).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(button(LIVE_MIC_LABEL));
    expect(props.mute.onToggleMic).toHaveBeenCalledTimes(1);
  });

  it.each(["connecting", "waiting-agent", "reconnecting"] as const)(
    "the microphone toggle is disabled while %s (EC5)",
    (phase) => {
      renderScreen({ call: { phase } });
      expect(button(LIVE_MIC_LABEL).hasAttribute("disabled")).toBe(true);
    },
  );

  it("the interviewer toggle reports its state and calls its handler (AC7)", () => {
    const { props } = renderScreen({ mute: { speaker: true } });
    expect(button(CONTROL_LABELS.mute).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(button(CONTROL_LABELS.mute));
    expect(props.mute.onToggleSpeaker).toHaveBeenCalledTimes(1);
  });

  it("the camera toggle calls the camera's handler", () => {
    const { props } = renderScreen({ camera: { on: true } });
    fireEvent.click(button(CONTROL_LABELS.camera));
    expect(props.camera.onToggle).toHaveBeenCalledTimes(1);
  });

  it("Leave calls onLeave at once, with no dialog (AC8, D4)", () => {
    const { props } = renderScreen();
    fireEvent.click(button("Leave"));
    expect(props.actions.onLeave).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("LiveCallScreen: the transcript panel", () => {
  it("is closed until the toggle opens it (AC9)", () => {
    const { props } = renderScreen();
    expect(screen.queryByRole("region", { name: "Transcript" })).toBeNull();
    fireEvent.click(button(CONTROL_LABELS.transcript));
    expect(props.transcript.onOpenChange).toHaveBeenCalledWith(true);
  });

  it("lists both speakers labelled, interim text marked, as a polite list (AC9)", () => {
    renderScreen({
      transcript: { open: true },
      captions: [
        { id: "1", speaker: "interviewer", text: "Tell me about a project.", final: true },
        { id: "2", speaker: "you", text: "I built an API", final: false },
      ],
    });
    const list = screen.getByRole("list", { name: "Captions" });
    expect(list.getAttribute("aria-live")).toBe("polite");
    expect(list.textContent).toContain("Interviewer: Tell me about a project.");
    expect(list.textContent).toContain("You: I built an API…");
  });

  it("shows the empty line before any caption (EC9)", () => {
    renderScreen({ transcript: { open: true } });
    expect(screen.getByText(LIVE_CAPTIONS_EMPTY)).toBeTruthy();
  });
});

describe("LiveCallScreen: ended calls", () => {
  it.each(["no-agent", "other-tab", "dropped", "mic-lost"] as const)(
    "%s shows its message in the stage with one way to start over, and no control bar (EC8, EC10)",
    (reason) => {
      const { props } = renderScreen({ call: { phase: "ended", reason } });
      expect(screen.getByRole("alert").textContent).toContain(LIVE_ENDED_COPY[reason].title);
      expect(screen.getByRole("progressbar")).toBeTruthy();
      expect(screen.queryByRole("group", { name: "Interview controls" })).toBeNull();
      expect(screen.queryByText("Interviewer")).toBeNull();
      fireEvent.click(button(LIVE_ENDED_COPY[reason].action));
      expect(props.actions.onRejoin).toHaveBeenCalledTimes(1);
    },
  );

  it("the other-tab ending offers Back to interview instead of Leave", () => {
    const { props } = renderScreen({ call: { phase: "ended", reason: "other-tab" } });
    fireEvent.click(button("Back to interview"));
    expect(props.actions.onLeave).toHaveBeenCalledTimes(1);
  });

  describe("the voice fallback (U8c3)", () => {
    const ended = { call: { phase: "ended", reason: "no-agent" } } as const;
    // The ended screen's own actions: the alert in the stage (the title bar's buttons sit outside it).
    const buttonNames = () =>
      within(screen.getByRole("alert"))
        .getAllByRole("button")
        .map((b) => b.textContent?.trim());

    it("no-agent offers Retry, the fallback and Leave in that order (EC15)", () => {
      const onFallback = vi.fn();
      renderScreen({ ...ended, actions: { onFallback } });
      expect(buttonNames()).toEqual(["Retry", LIVE_FALLBACK_LABEL, "Leave"]);
      fireEvent.click(button(LIVE_FALLBACK_LABEL));
      expect(onFallback).toHaveBeenCalledTimes(1);
    });

    it.each(["dropped", "mic-lost", "other-tab"] as const)("%s never offers the fallback", (reason) => {
      renderScreen({ call: { phase: "ended", reason }, actions: { onFallback: vi.fn() } });
      expect(screen.queryByRole("button", { name: LIVE_FALLBACK_LABEL })).toBeNull();
    });

    it("is disabled and busy while the refresh runs (EC15)", () => {
      renderScreen({ ...ended, actions: { onFallback: vi.fn(), fallbackBusy: true } });
      const fallback = button(LIVE_FALLBACK_LABEL);
      expect((fallback as HTMLButtonElement).disabled).toBe(true);
      expect(fallback.getAttribute("aria-busy")).toBe("true");
    });

    it("without onFallback there is no button", () => {
      renderScreen(ended);
      expect(screen.queryByRole("button", { name: LIVE_FALLBACK_LABEL })).toBeNull();
    });
  });
});
