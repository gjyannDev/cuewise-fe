// @vitest-environment happy-dom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { RecentInterviewsCard } from "@/modules/interviews/components/dashboard/RecentInterviewsCard";
import { interviewListItem } from "@tests/helpers/interviews";

afterEach(cleanup);

describe("RecentInterviewsCard drill rows (AF4b AC14)", () => {
  it("sends a completed drill to its summary, not to feedback, and names it a practice", () => {
    const drill = interviewListItem({
      id: "drill-1",
      status: "completed",
      practice_style: "drill",
      drill_type: "story",
    });

    render(<RecentInterviewsCard status="success" interviews={[drill]} onRetry={vi.fn()} />);

    const link = screen.getByRole("link", { name: /^View summary for / });
    expect(link.getAttribute("href")).toBe("/interviews?session=drill-1");
    expect(link.textContent).toBe("Summary");
    expect(screen.getByText("Junior Backend Story practice")).toBeTruthy();
    expect(screen.queryByRole("link", { name: /feedback/i })).toBeNull();
  });

  it("still resumes a drill in progress from the room route", () => {
    const drill = interviewListItem({ id: "drill-2", practice_style: "drill", drill_type: "story" });

    render(<RecentInterviewsCard status="success" interviews={[drill]} onRetry={vi.fn()} />);

    expect(screen.getByRole("link", { name: /^Resume / }).getAttribute("href")).toBe("/interviews?session=drill-2");
  });
});

describe("RecentInterviewsCard mode (C2 AC11)", () => {
  it("marks only the custom rows with a Custom badge", () => {
    const interviews = [
      interviewListItem({ id: "custom-1", mode: "custom", status: "completed" }),
      interviewListItem({ id: "generated-1", mode: "generated", status: "completed" }),
    ];

    render(<RecentInterviewsCard status="success" interviews={interviews} onRetry={vi.fn()} />);

    const [customRow, generatedRow] = screen.getAllByRole("listitem");
    expect(within(customRow).getByText("Custom")).toBeTruthy();
    expect(within(generatedRow).queryByText("Custom")).toBeNull();
  });
});
