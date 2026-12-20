// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { InterviewTitleBar } from "@/modules/interviews/components/room/InterviewTitleBar";
import type { InterviewSession } from "@/modules/interviews/types/interviews.types";
import { SESSION_ID } from "@tests/helpers/interviews";

afterEach(cleanup);

const session: InterviewSession = {
  id: SESSION_ID,
  role: "backend",
  level: "junior",
  interview_type: "behavioral",
  question_count: 4,
  duration_minutes: null,
  show_format_hint: false,
  job_description: null,
  use_profile: false,
  mode: "generated",
  practice_style: "interview",
  drill_type: null,
  status: "in_progress",
  created_at: "2026-11-16T09:00:00Z",
};

function renderBar(overrides: Partial<InterviewSession> = {}) {
  render(
    <InterviewTitleBar session={{ ...session, ...overrides }} mainNumber={1} />,
  );
  // The details sit in the title menu: open it with the keyboard (Radix's menu opens on ArrowDown).
  fireEvent.keyDown(screen.getByRole("button", { name: /interview/i }), {
    key: "ArrowDown",
  });
}

describe("InterviewTitleBar length (T1 AC6)", () => {
  it("shows the minutes of a time-based interview, while the progress bar still counts questions (EC9)", () => {
    renderBar({ question_count: 4, duration_minutes: 10 });

    expect(screen.getByText("Behavioral · about 10 min")).toBeTruthy();
    expect(
      screen
        .getByRole("progressbar", { name: "Interview progress" })
        .getAttribute("aria-valuetext"),
    ).toBe("Question 1 of 4");
  });

  it("shows the question count for an interview made before minutes (EC8)", () => {
    renderBar({ question_count: 5, duration_minutes: null });

    expect(screen.getByText("Behavioral · 5 questions")).toBeTruthy();
  });
});

describe("InterviewTitleBar mode (C2 AC11)", () => {
  it("marks a custom interview with a Custom badge", () => {
    render(
      <InterviewTitleBar
        session={{ ...session, mode: "custom" }}
        mainNumber={1}
      />,
    );

    expect(screen.getByText("Custom")).toBeTruthy();
  });

  it("shows no badge for a generated interview", () => {
    render(<InterviewTitleBar session={session} mainNumber={1} />);

    expect(screen.queryByText("Custom")).toBeNull();
  });
});
