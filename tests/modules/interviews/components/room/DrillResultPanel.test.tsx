// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DrillResultPanel } from "@/modules/interviews/components/room/DrillResultPanel";
import { DRILL_CHECKING_LABEL, DRILL_RESULT_COPY } from "@/modules/interviews/constants";
import type { DrillResult } from "@/modules/interviews/types/interviews.types";
import { drillAttemptReply, formatPart } from "@tests/helpers/drill";

afterEach(cleanup);

const result = (overrides: Partial<DrillResult> = {}): DrillResult => ({
  attemptNumber: 1,
  attemptsLeft: 2,
  marked: true,
  parts: [formatPart("approach"), formatPart("steps", "missing"), formatPart("validation", "missing")],
  tip: "Next time, say the order you would work in.",
  previousParts: null,
  ...overrides,
});

function renderPanel(props: Partial<React.ComponentProps<typeof DrillResultPanel>> = {}) {
  const onTryAgain = vi.fn();
  const onNext = vi.fn();
  render(
    <DrillResultPanel
      type="hypothetical"
      result={result()}
      previousAnswer={null}
      isChecking={false}
      isMoving={false}
      isLastQuestion={false}
      canRetry
      canNext
      onTryAgain={onTryAgain}
      onNext={onNext}
      {...props}
    />,
  );
  return { onTryAgain, onNext };
}

describe("DrillResultPanel", () => {
  it("shows the attempt, each part with its state in words, the tip and the attempts left (AC7)", () => {
    renderPanel();

    expect(screen.getByText(DRILL_RESULT_COPY.attempt(1, 2))).toBeTruthy();
    expect(within(screen.getByRole("listitem", { name: "approach" })).getByText("present")).toBeTruthy();
    expect(within(screen.getByRole("listitem", { name: "steps" })).getByText("missing")).toBeTruthy();
    expect(screen.getByText("Next time, say the order you would work in.")).toBeTruthy();
  });

  it("an unmarked attempt says so, shows no parts, and still offers the next step (AC8, EC5)", () => {
    renderPanel({ result: result({ marked: false, parts: null, tip: null }) });

    expect(screen.getByText(DRILL_RESULT_COPY.unmarked)).toBeTruthy();
    expect(screen.queryByTestId("format-line")).toBeNull();
    expect((screen.getByRole("button", { name: DRILL_RESULT_COPY.tryAgain }) as HTMLButtonElement).disabled).toBe(false);
  });

  it("a retry shows what changed since the attempt before and keeps the previous answer collapsed (AC9, AC10)", () => {
    const reply = drillAttemptReply({
      attempt_number: 2,
      attempts_left: 1,
      parts: [formatPart("approach"), formatPart("steps"), formatPart("validation", "missing")],
      previous_parts: [formatPart("approach"), formatPart("steps", "missing"), formatPart("validation", "missing")],
    });
    renderPanel({
      result: result({
        attemptNumber: 2,
        attemptsLeft: 1,
        parts: reply.parts,
        previousParts: reply.previous_parts,
      }),
      previousAnswer: "My first try <b>not bold</b>",
    });

    expect(within(screen.getByRole("listitem", { name: "steps" })).getByText("(was missing)")).toBeTruthy();
    const details = screen.getByText(DRILL_RESULT_COPY.previousAnswer).closest("details") as HTMLDetailsElement;
    expect(details.open).toBe(false);
    // The answer is plain text: the tag is shown, not rendered.
    expect(within(details).getByText("My first try <b>not bold</b>")).toBeTruthy();
  });

  it("no attempts left disables Try again but keeps Next question (AC11)", () => {
    renderPanel({ result: result({ attemptNumber: 3, attemptsLeft: 0 }), canRetry: false });

    expect((screen.getByRole("button", { name: DRILL_RESULT_COPY.tryAgain }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole("button", { name: DRILL_RESULT_COPY.next }) as HTMLButtonElement).disabled).toBe(false);
    expect(screen.getByText(DRILL_RESULT_COPY.noneLeft)).toBeTruthy();
  });

  it("the last question's button says Finish drill", () => {
    renderPanel({ isLastQuestion: true });

    expect(screen.getByRole("button", { name: DRILL_RESULT_COPY.finish })).toBeTruthy();
    expect(screen.queryByRole("button", { name: DRILL_RESULT_COPY.next })).toBeNull();
  });

  it("the buttons call back", () => {
    const { onTryAgain, onNext } = renderPanel();

    fireEvent.click(screen.getByRole("button", { name: DRILL_RESULT_COPY.tryAgain }));
    fireEvent.click(screen.getByRole("button", { name: DRILL_RESULT_COPY.next }));

    expect(onTryAgain).toHaveBeenCalledTimes(1);
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("announces the check in a polite live region and hides the old result meanwhile (AC6)", () => {
    renderPanel({ isChecking: true });

    const status = screen.getByRole("status");
    expect(status.getAttribute("aria-live")).toBe("polite");
    expect(status.textContent).toBe(DRILL_CHECKING_LABEL);
    expect(screen.queryByRole("button", { name: DRILL_RESULT_COPY.next })).toBeNull();
  });

  it("shows the result and the tip but no buttons when it is given no actions (the live call: the candidate says what comes next)", () => {
    render(
      <DrillResultPanel type="hypothetical" result={result()} previousAnswer={null} isChecking={false} isMoving={false} />,
    );

    expect(screen.getByText("Next time, say the order you would work in.")).toBeTruthy();
    expect(screen.getByText(DRILL_RESULT_COPY.attempt(1, 2))).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("with no result yet it shows only the live region", () => {
    renderPanel({ result: null });

    expect(screen.queryByRole("button")).toBeNull();
  });
});
