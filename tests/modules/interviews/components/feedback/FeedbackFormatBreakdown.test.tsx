// @vitest-environment happy-dom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { FeedbackFormatBreakdown } from "@/modules/interviews/components/feedback/FeedbackFormatBreakdown";
import { FeedbackQuestionAccordion } from "@/modules/interviews/components/feedback/FeedbackQuestionAccordion";
import { feedbackQuestion } from "@tests/helpers/interviews";

afterEach(cleanup);

type Question = ReturnType<typeof feedbackQuestion>;

/** The feedback page's use: the question's own fields. */
const Breakdown = ({ question }: { question: Question }) => (
  <FeedbackFormatBreakdown
    type={question.question_type}
    parts={question.format_parts}
    tip={question.lens_tip}
  />
);

const QUOTE = "I would first look at the error rate";
const SENTENCE = "The answer does not say how you would check it worked.";

const typed = feedbackQuestion({
  question_type: "hypothetical",
  format_parts: [
    {
      part: "approach",
      label: "Approach",
      state: "present",
      quote: QUOTE,
      note: null,
    },
    {
      part: "steps",
      label: "Steps",
      state: "not_confirmed",
      quote: null,
      note: null,
    },
    {
      part: "validation",
      label: "Validation",
      state: "missing",
      quote: null,
      note: SENTENCE,
    },
  ],
  lens_tip: null,
});

describe("FeedbackFormatBreakdown", () => {
  it("shows the type line with each part and its state in words, not by colour alone", () => {
    render(<Breakdown question={typed} />);

    const line = screen.getByTestId("format-line");
    expect(line.textContent).toContain("Hypothetical");
    expect(within(line).getByText("Approach")).toBeTruthy();
    expect(line.textContent).toMatch(/Approach.*present/i);
    expect(line.textContent).toMatch(/Steps.*not confirmed/i);
    expect(line.textContent).toMatch(/Validation.*missing/i);
  });

  it("shows the quote only under a present part", () => {
    render(<Breakdown question={typed} />);

    expect(screen.getAllByText(new RegExp(QUOTE))).toHaveLength(1);
    const item = screen.getByRole("listitem", { name: /Approach/ });
    expect(within(item).getByText(new RegExp(QUOTE))).toBeTruthy();
  });

  it("shows the fixed sentence under a missing part and a neutral line for not confirmed", () => {
    render(<Breakdown question={typed} />);

    expect(
      within(screen.getByRole("listitem", { name: /Validation/ })).getByText(
        SENTENCE,
      ),
    ).toBeTruthy();
    expect(
      within(screen.getByRole("listitem", { name: /Steps/ })).getByText(
        /not a mark against you/i,
      ),
    ).toBeTruthy();
  });

  it("shows the tip when there is one", () => {
    render(
      <Breakdown question={{ ...typed, lens_tip: "Name the obstacle you met." }} />,
    );

    expect(screen.getByText("Name the obstacle you met.")).toBeTruthy();
  });

  it("shows only the type for a typed question that has no parts (blank or failed marking)", () => {
    const { container } = render(
      <Breakdown
        question={feedbackQuestion({
          question_type: "story",
          format_parts: null,
        })}
      />,
    );

    expect(container.textContent).toContain("Story");
    expect(screen.queryByRole("list")).toBeNull();
  });

  it("renders nothing for an untyped question or feedback from before AF3 (EC16)", () => {
    const { container } = render(
      <Breakdown question={feedbackQuestion()} />,
    );

    expect(container.firstChild).toBeNull();
  });
});

describe("FeedbackFormatBreakdown before and after (AF4b AC9)", () => {
  const parts = typed.format_parts ?? [];

  it("says what each part was on the attempt before", () => {
    render(
      <FeedbackFormatBreakdown
        type="hypothetical"
        parts={parts}
        tip={null}
        previousParts={[
          { ...parts[0], state: "missing", quote: null },
          parts[1],
          parts[2],
        ]}
      />,
    );

    expect(within(screen.getByRole("listitem", { name: /Approach/ })).getByText("(was missing)")).toBeTruthy();
    expect(within(screen.getByRole("listitem", { name: /Validation/ })).getByText("(same as last time)")).toBeTruthy();
  });

  it("shows no comparison without a previous attempt", () => {
    render(<FeedbackFormatBreakdown type="hypothetical" parts={parts} tip={null} />);

    expect(screen.queryAllByTestId("part-change")).toHaveLength(0);
  });
});

describe("FeedbackQuestionAccordion with a breakdown", () => {
  it("renders the breakdown inside the first, open question", () => {
    render(<FeedbackQuestionAccordion questions={[typed]} />);

    expect(screen.getByTestId("format-line")).toBeTruthy();
  });

  it("renders a question without a breakdown as before", () => {
    render(<FeedbackQuestionAccordion questions={[feedbackQuestion()]} />);

    expect(screen.queryByTestId("format-line")).toBeNull();
    expect(
      screen.getByText("Clear story; name the result you measured."),
    ).toBeTruthy();
  });
});
