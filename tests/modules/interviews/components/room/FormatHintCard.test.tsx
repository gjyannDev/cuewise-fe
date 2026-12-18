// @vitest-environment happy-dom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { FormatHintCard } from "@/modules/interviews/components/room/FormatHintCard";
import {
  FORMAT_HINTS,
  QUESTION_TYPE_LABELS,
  QUESTION_TYPES,
} from "@/modules/interviews/constants";
import { BACKEND_FORMAT_PARTS } from "@tests/helpers/format-parts.backend";

afterEach(cleanup);

describe("the format card's copy (AF3a AC9, AC10)", () => {
  it.each(QUESTION_TYPES)(
    "lists %s's parts in the backend's order, with the same required flags",
    (type) => {
      expect(
        FORMAT_HINTS[type].parts.map(({ part, optional }) => ({
          part,
          required: !optional,
        })),
      ).toEqual(BACKEND_FORMAT_PARTS[type]);
    },
  );

  it.each(QUESTION_TYPES)("gives every %s part a label and a line", (type) => {
    for (const { label, line } of FORMAT_HINTS[type].parts) {
      expect(label.trim()).not.toBe("");
      expect(line.trim()).not.toBe("");
    }
  });

  it("names STAR, CAR, PAR, SOAR and SHARE on the story card, and no other card", () => {
    const story = FORMAT_HINTS.story.variants ?? "";
    for (const name of ["STAR", "CAR", "PAR", "SOAR", "SHARE"]) {
      expect(story).toContain(name);
    }
    for (const type of QUESTION_TYPES.filter((t) => t !== "story")) {
      expect(FORMAT_HINTS[type].variants).toBeUndefined();
    }
  });
});

describe("FormatHintCard (AF3a AC7, AC9)", () => {
  it("shows the type, then the parts in order on one line", () => {
    render(<FormatHintCard type="hypothetical" />);

    const card = screen.getByRole("region", { name: "Answer format" });
    expect(within(card).getByTestId("format-line").textContent).toBe(
      "Hypothetical · Approach → Steps → Validation",
    );
  });

  it("explains each part in one line, in order", () => {
    render(<FormatHintCard type="opinion" />);

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(FORMAT_HINTS.opinion.parts.length);
    FORMAT_HINTS.opinion.parts.forEach(({ label, line }, index) => {
      expect(items[index].textContent).toContain(label);
      expect(items[index].textContent).toContain(line);
    });
  });

  it("marks optional parts in words, not colour", () => {
    render(<FormatHintCard type="story" />);

    const items = screen.getAllByRole("listitem");
    expect(items[0].textContent).not.toContain("optional");
    expect(items[3].textContent).toContain("optional");
    expect(items[4].textContent).toContain("optional");
  });

  it("names the story variants as one structure, only on the story card", () => {
    const { unmount } = render(<FormatHintCard type="story" />);
    expect(screen.getByText(/STAR, CAR, PAR, SOAR and SHARE/)).toBeTruthy();
    unmount();

    render(<FormatHintCard type="design" />);
    expect(screen.queryByText(/STAR/)).toBeNull();
  });

  it.each(QUESTION_TYPES)("renders a card for %s", (type) => {
    render(<FormatHintCard type={type} />);

    expect(screen.getByTestId("format-line").textContent).toContain(
      QUESTION_TYPE_LABELS[type],
    );
  });
});
