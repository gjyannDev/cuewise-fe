// @vitest-environment happy-dom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { RecentInterviewsCard } from "@/modules/interviews/components/dashboard/RecentInterviewsCard";
import { interviewListItem } from "@tests/helpers/interviews";

afterEach(cleanup);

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
