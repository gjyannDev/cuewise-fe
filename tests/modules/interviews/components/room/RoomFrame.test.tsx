// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { RoomFrame } from "@/modules/interviews/components/room/RoomFrame";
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

function renderFrame(
  overrides: Partial<ComponentProps<typeof RoomFrame>> = {},
) {
  const props: ComponentProps<typeof RoomFrame> = {
    session,
    mainNumber: 2,
    stage: { speaking: false, status: "Your turn" },
    camera: { stream: null, initials: "SA" },
    transcript: {
      panel: <p>panel body</p>,
      open: false,
      onOpenChange: vi.fn(),
    },
    ...overrides,
  };
  return render(<RoomFrame {...props} />);
}

describe("RoomFrame", () => {
  it("shows the format hint under the stage, and nothing when there is none (AF3a AC7)", () => {
    const { rerender, container } = renderFrame({
      formatHint: <p>hint card</p>,
    });
    expect(screen.getByText("hint card")).toBeTruthy();
    expect(
      screen
        .getByRole("region", { name: "Stage" })
        .contains(screen.getByText("hint card")),
    ).toBe(true);

    rerender(
      <RoomFrame
        session={session}
        mainNumber={2}
        stage={{ speaking: false, status: "Your turn" }}
        transcript={{
          panel: <p>panel body</p>,
          open: false,
          onOpenChange: vi.fn(),
        }}
      />,
    );
    expect(screen.queryByText("hint card")).toBeNull();
    expect(container.querySelector("[data-format-hint]")).toBeNull();
  });

  it("renders the stage, one status region, the label and the candidate's tile", () => {
    const { container } = renderFrame();
    expect(screen.getByRole("region", { name: "Stage" })).toBeTruthy();
    expect(container.querySelectorAll('[role="status"]')).toHaveLength(1);
    expect(screen.getByText("Your turn")).toBeTruthy();
    expect(screen.getByText("Interviewer")).toBeTruthy();
    expect(screen.getByText("You")).toBeTruthy();
    expect(screen.getByRole("progressbar")).toBeTruthy();
  });

  it("replaces the avatar, captions, label and tiles with `closing`, keeping the status region", () => {
    const { container } = renderFrame({
      stage: {
        speaking: true,
        status: "Done",
        captions: "last line",
        avatarExtra: <i>viz</i>,
      },
      closing: <h1>All done</h1>,
    });
    expect(screen.getByText("All done")).toBeTruthy();
    expect(screen.getByText("Done")).toBeTruthy();
    expect(screen.queryByText("last line")).toBeNull();
    expect(screen.queryByText("viz")).toBeNull();
    expect(screen.queryByText("Interviewer")).toBeNull();
    expect(screen.queryByText("You")).toBeNull();
    expect(container.querySelector(".ring-4")).toBeNull();
  });

  it("renders `avatarExtra` and the speaking ring only while speaking", () => {
    const { container, rerender } = renderFrame({
      stage: { speaking: true, status: "s", avatarExtra: <i>viz</i> },
    });
    expect(screen.getByText("viz")).toBeTruthy();
    expect(container.querySelector(".ring-4")).not.toBeNull();
    rerender(
      <RoomFrame
        session={session}
        mainNumber={2}
        stage={{ speaking: false, status: "s" }}
        transcript={{ panel: null, open: false, onOpenChange: vi.fn() }}
      />,
    );
    expect(container.querySelector(".ring-4")).toBeNull();
  });

  it("shows no camera tile without `camera`", () => {
    renderFrame({ camera: undefined });
    expect(screen.queryByText("You")).toBeNull();
  });

  it("shows the transcript panel only while open", () => {
    const { rerender } = renderFrame();
    expect(screen.queryByText("panel body")).toBeNull();
    rerender(
      <RoomFrame
        session={session}
        mainNumber={2}
        stage={{ speaking: false, status: "s" }}
        transcript={{
          panel: <p>panel body</p>,
          open: true,
          onOpenChange: vi.fn(),
        }}
      />,
    );
    expect(screen.getByText("panel body")).toBeTruthy();
  });
});
