// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DrillSummary } from "@/modules/interviews/components/room/DrillSummary";
import { DRILL_SUMMARY_COPY } from "@/modules/interviews/constants";
import { drillSummaryRows } from "@/modules/interviews/utils/drill.utils";
import { drillRead, formatPart } from "@tests/helpers/drill";

afterEach(cleanup);

const drill = drillRead(
  [
    { attempt_number: 1, marked: true, parts: [formatPart("approach", "missing")], tip: null },
    { attempt_number: 2, marked: true, parts: [formatPart("approach")], tip: "Name the steps in order." },
  ],
);
// Both questions' best attempt is attempt 2 for the first; the second has attempts but none checked.
const withBest = { ...drill, questions: [{ ...drill.questions[0], best_attempt: 2 }] };

describe("DrillSummary (AF4b AC12, EC16)", () => {
  it("shows each question with its attempts and best checked attempt", () => {
    render(<DrillSummary rows={drillSummaryRows(withBest)} onStartNew={vi.fn()} />);

    const item = screen.getByRole("listitem", { name: "Question 1" });
    expect(within(item).getByText(/How would you find why a page got slow\?/)).toBeTruthy();
    expect(within(item).getByText(/2 attempts · Best: attempt 2/)).toBeTruthy();
    expect(within(item).getByText("Name the steps in order.")).toBeTruthy();
    expect(within(within(item).getByRole("listitem", { name: "approach" })).getByText("present")).toBeTruthy();
  });

  it("says plainly when no attempt could be checked, instead of showing a result (EC16)", () => {
    const unchecked = {
      ...drill,
      questions: [
        {
          ...drill.questions[0],
          attempts: [{ attempt_number: 1, marked: false, parts: null, tip: null }],
          best_attempt: null,
        },
      ],
    };

    render(<DrillSummary rows={drillSummaryRows(unchecked)} onStartNew={vi.fn()} />);

    expect(screen.getByText(DRILL_SUMMARY_COPY.noneChecked)).toBeTruthy();
    expect(screen.getByText("1 attempt")).toBeTruthy();
    expect(screen.queryByTestId("format-line")).toBeNull();
  });

  it("offers a new practice", () => {
    const onStartNew = vi.fn();
    render(<DrillSummary rows={drillSummaryRows(withBest)} onStartNew={onStartNew} />);

    fireEvent.click(screen.getByRole("button", { name: DRILL_SUMMARY_COPY.startNew }));

    expect(onStartNew).toHaveBeenCalledTimes(1);
  });
});
