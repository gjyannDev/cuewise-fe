// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ContinueInterviewCard } from "@/modules/interviews/components/dashboard/ContinueInterviewCard";
import { interviewListItem } from "@tests/helpers/interviews";

afterEach(cleanup);

function renderCard(overrides: Parameters<typeof interviewListItem>[0]) {
  render(<ContinueInterviewCard status="success" interview={interviewListItem(overrides)} onRetry={vi.fn()} />);
}

describe("ContinueInterviewCard length (T1 AC6)", () => {
  it("shows the minutes of a time-based interview, with progress still in questions (EC9)", () => {
    renderCard({ question_count: 6, duration_minutes: 10, answered_count: 2 });

    expect(screen.getByText("Behavioral · about 10 min")).toBeTruthy();
    expect(screen.getByText("2 of 6 answered")).toBeTruthy();
  });

  it("shows the question count for an interview made before minutes (EC8)", () => {
    renderCard({ question_count: 5, duration_minutes: null });

    expect(screen.getByText("Behavioral · 5 questions")).toBeTruthy();
  });
});

describe("ContinueInterviewCard mode (C2 AC11)", () => {
  it("marks a custom interview with a Custom badge", () => {
    renderCard({ mode: "custom" });

    expect(screen.getByText("Custom")).toBeTruthy();
  });

  it("shows no badge for a generated interview", () => {
    renderCard({ mode: "generated" });

    expect(screen.queryByText("Custom")).toBeNull();
  });
});
