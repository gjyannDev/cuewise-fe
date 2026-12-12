import { describe, expect, it } from "vitest";

import { CUSTOM_INTERVIEW_COPY } from "@/modules/interviews/constants";
import { cleanQuestionLines, getCustomStartErrorResult } from "@/modules/interviews/utils/custom.utils";
import { axiosErrorWith, errorBody, networkError } from "@tests/helpers/axios";

describe("cleanQuestionLines (C2 FR3)", () => {
  it("trims each line, drops blank ones and keeps the order (EC9)", () => {
    expect(cleanQuestionLines("  Tell me about yourself \n\n\t\n Why this role?  ")).toEqual([
      "Tell me about yourself",
      "Why this role?",
    ]);
  });

  it("reads Windows line endings like plain ones (EC9)", () => {
    expect(cleanQuestionLines("One\r\nTwo\r\n\r\nThree")).toEqual(["One", "Two", "Three"]);
  });

  it.each([
    ["1. Tell me about yourself", "Tell me about yourself"],
    ["12) Why this role?", "Why this role?"],
    ["- What is a closure?", "What is a closure?"],
    ["* Explain REST", "Explain REST"],
    ["• Describe a conflict", "Describe a conflict"],
    ["3.\tTabbed marker", "Tabbed marker"],
  ])("removes the leading marker of %j (EC5)", (line, expected) => {
    expect(cleanQuestionLines(line)).toEqual([expected]);
  });

  it.each(["1.5 million users: how would you shard?", "-5 degrees: how do you test it?", "2FA: how does it work?"])(
    "keeps %j: the marker is not followed by whitespace (EC6)",
    (line) => {
      expect(cleanQuestionLines(line)).toEqual([line]);
    },
  );

  it("drops a line that is only a marker (EC7)", () => {
    expect(cleanQuestionLines("3.\n-\n•\nReal question")).toEqual(["Real question"]);
  });

  it("removes only the first marker (EC8)", () => {
    expect(cleanQuestionLines("1. - tell me more")).toEqual(["- tell me more"]);
  });

  it("keeps duplicates and counts a wrapped question as two lines (EC10, EC11)", () => {
    expect(cleanQuestionLines("Same?\nSame?")).toEqual(["Same?", "Same?"]);
    expect(cleanQuestionLines("Describe a time you led\na project end to end")).toHaveLength(2);
  });

  it("returns nothing for empty text", () => {
    expect(cleanQuestionLines("")).toEqual([]);
  });
});

describe("getCustomStartErrorResult (C2 FR7)", () => {
  const validation = (...details: { field: string; issue: string }[]) =>
    axiosErrorWith(422, errorBody("VALIDATION_ERROR", "Invalid input", details));

  it.each(["body.questions", "body.questions.3", "body.questions.0"])(
    "shows one generic line under the text area for a 422 on %s, never the backend's text (EC14)",
    (field) => {
      const result = getCustomStartErrorResult(
        validation({ field, issue: "String should have at most 500 characters" }),
      );

      expect(result).toEqual({ questions: CUSTOM_INTERVIEW_COPY.rejected });
    },
  );

  it("maps a 422 on role, level or interview_type to that field", () => {
    const result = getCustomStartErrorResult(
      validation(
        { field: "body.role", issue: "Input should be 'frontend'" },
        { field: "body.interview_type", issue: "Input should be 'behavioral' or 'technical'" },
      ),
    );

    expect(result).toEqual({
      role: "Input should be 'frontend'",
      interview_type: "Input should be 'behavioral' or 'technical'",
    });
  });

  it("returns null for a 422 that names no form field (toast)", () => {
    expect(getCustomStartErrorResult(validation({ field: "body.status", issue: "Extra inputs are not permitted" }))).toBeNull();
  });

  it.each([
    ["a 500", axiosErrorWith(500, errorBody("INTERNAL_ERROR", "Something broke"))],
    ["a network error", networkError()],
    ["a non-axios error", new Error("boom")],
  ])("returns null for %s", (_, error) => {
    expect(getCustomStartErrorResult(error)).toBeNull();
  });
});
