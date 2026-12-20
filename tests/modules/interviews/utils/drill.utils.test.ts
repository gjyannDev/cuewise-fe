import { describe, expect, it } from "vitest";

import { ApiResponseError, NoResponseError } from "@/lib/config/api.helper";
import {
  feedbackRoute,
  interviewSessionRoute,
} from "@/modules/interviews/constants";
import type {
  Drill,
  FormatPart,
} from "@/modules/interviews/types/interviews.types";
import {
  compareParts,
  drillSummaryRows,
  getCompletedLink,
  getDrillErrorResult,
  storedResult,
  toDrillResult,
} from "@/modules/interviews/utils/drill.utils";
import { axiosErrorWith, errorBody, networkError } from "@tests/helpers/axios";
import { drillAttemptReply, drillRead, formatPart } from "@tests/helpers/drill";
import { Q1, Q2, SESSION_ID } from "@tests/helpers/interviews";

const part = (
  id: FormatPart["part"],
  state: FormatPart["state"],
): FormatPart => ({
  part: id,
  label: id,
  state,
  quote: state === "present" ? "my words" : null,
  note: state === "missing" ? "It was missing." : null,
});

describe("getDrillErrorResult", () => {
  // Codes and statuses verified against cuewise-be app/core/errors.py and the drill routes' `responses`.
  it.each([
    [409, "DRILL_ATTEMPTS_USED", "attempts-used"],
    [409, "QUESTION_NOT_CURRENT", "not-current"],
    [409, "SESSION_NOT_IN_PROGRESS", "not-active"],
    [409, "DRILL_ANSWER_NEEDED", "answer-needed"],
    [409, "NOT_A_DRILL", "not-a-drill"],
    [404, "NOT_FOUND", "not-found"],
    [429, "RATE_LIMITED", "rate-limited"],
    [503, "INTERVIEWER_UNAVAILABLE", "unavailable"],
    [500, "INTERNAL_ERROR", "failed"],
  ])("maps %i %s to %s (EC1-EC4, EC7, EC13, EC14)", (status, code, kind) => {
    expect(
      getDrillErrorResult(axiosErrorWith(status, errorBody(code, "x"))),
    ).toEqual({ kind });
  });

  it("treats no answer at all as an unknown outcome (EC6)", () => {
    expect(getDrillErrorResult(networkError())).toEqual({
      kind: "no-response",
    });
    expect(getDrillErrorResult(new NoResponseError())).toEqual({
      kind: "no-response",
    });
    expect(
      getDrillErrorResult(
        axiosErrorWith(
          503,
          errorBody("SERVICE_UNAVAILABLE", "Service unavailable"),
        ),
      ),
    ).toEqual({ kind: "no-response" });
  });

  it("keeps a 422 on the answer as a field message", () => {
    const tooLong = errorBody("VALIDATION_ERROR", "Invalid", [
      { field: "body.answer", issue: "Too long" },
    ]);

    expect(getDrillErrorResult(axiosErrorWith(422, tooLong))).toEqual({
      kind: "field",
      message: "Too long",
    });
  });

  it("reads a fetch failure like an axios one, and anything else as failed", () => {
    expect(
      getDrillErrorResult(
        new ApiResponseError(409, errorBody("DRILL_ATTEMPTS_USED", "x")),
      ),
    ).toEqual({
      kind: "attempts-used",
    });
    expect(getDrillErrorResult(new Error("boom"))).toEqual({ kind: "failed" });
  });
});

describe("compareParts (AC9, EC5, EC17)", () => {
  it("lines each part up with its state on the previous attempt", () => {
    const rows = compareParts(
      [
        part("approach", "present"),
        part("steps", "missing"),
        part("validation", "missing"),
      ],
      [
        part("approach", "present"),
        part("steps", "present"),
        part("validation", "not_confirmed"),
      ],
    );

    expect(
      rows?.map(({ part: id, before, after, changed }) => [
        id,
        before,
        after,
        changed,
      ]),
    ).toEqual([
      ["approach", "present", "present", false],
      ["steps", "missing", "present", true],
      ["validation", "missing", "not_confirmed", true],
    ]);
  });

  it("is null with nothing to compare against: a first attempt, or an unmarked previous one", () => {
    expect(compareParts(null, [part("approach", "present")])).toBeNull();
  });

  it("is null when this attempt has no parts", () => {
    expect(compareParts([part("approach", "present")], null)).toBeNull();
  });

  it("gives a part the previous attempt did not have no before state", () => {
    const rows = compareParts(
      [part("approach", "present")],
      [part("approach", "present"), part("steps", "missing")],
    );

    expect(rows?.[1]).toMatchObject({
      part: "steps",
      before: null,
      after: "missing",
      changed: true,
    });
  });
});

describe("drillSummaryRows (AC12, EC16)", () => {
  const question = (id: string, number: number) => ({
    id,
    position: number,
    text: `question ${number}`,
    category: "technical" as const,
    question_type: "hypothetical" as const,
    question_kind: "main" as const,
    main_number: number,
  });
  const session = { id: SESSION_ID } as Drill["session"];

  it("gives each question its best attempt's parts and tip, and none for a question nothing was checked on", () => {
    const drill: Drill = {
      session,
      current_question: null,
      questions: [
        {
          question: question(Q1, 1),
          attempts: [
            {
              attempt_number: 1,
              marked: true,
              parts: [part("approach", "missing")],
              tip: "Add an approach.",
            },
            {
              attempt_number: 2,
              marked: true,
              parts: [part("approach", "present")],
              tip: null,
            },
          ],
          best_attempt: 2,
          attempts_left: 0,
        },
        {
          question: question(Q2, 2),
          attempts: [
            { attempt_number: 1, marked: false, parts: null, tip: null },
          ],
          best_attempt: null,
          attempts_left: 0,
        },
      ],
    };

    expect(drillSummaryRows(drill)).toEqual([
      {
        number: 1,
        text: "question 1",
        type: "hypothetical",
        attempts: 2,
        best: {
          attempt_number: 2,
          parts: [part("approach", "present")],
          tip: null,
        },
      },
      {
        number: 2,
        text: "question 2",
        type: "hypothetical",
        attempts: 1,
        best: null,
      },
    ]);
  });
});

describe("getCompletedLink (AC14)", () => {
  it("sends a completed interview to its feedback and a completed drill to its summary, never its feedback", () => {
    expect(
      getCompletedLink({ id: SESSION_ID, practice_style: "interview" }),
    ).toEqual({
      href: feedbackRoute(SESSION_ID),
      kind: "feedback",
    });
    expect(
      getCompletedLink({ id: SESSION_ID, practice_style: "drill" }),
    ).toEqual({
      href: interviewSessionRoute(SESSION_ID),
      kind: "summary",
    });
  });
});

describe("drill results (AC7, AC13, EC15)", () => {
  it("names a reply's fields the way the page reads them", () => {
    const reply = drillAttemptReply({
      attempt_number: 2,
      attempts_left: 1,
      previous_parts: [formatPart("approach", "missing")],
    });

    expect(toDrillResult(reply)).toEqual({
      attemptNumber: 2,
      attemptsLeft: 1,
      marked: true,
      parts: reply.parts,
      tip: reply.tip,
      previousParts: [formatPart("approach", "missing")],
    });
  });

  it("rebuilds the latest result of a question from the stored drill, with the comparison from the attempt before", () => {
    const drill = drillRead([
      { attempt_number: 1, marked: true, parts: [formatPart("approach", "missing")], tip: "Add an approach." },
      { attempt_number: 2, marked: true, parts: [formatPart("approach")], tip: null },
    ]);

    expect(storedResult(drill, Q1)).toEqual({
      attemptNumber: 2,
      attemptsLeft: 1,
      marked: true,
      parts: [formatPart("approach")],
      tip: null,
      previousParts: [formatPart("approach", "missing")],
    });
  });

  it("has no previous parts when the attempt before could not be checked", () => {
    const drill = drillRead([
      { attempt_number: 1, marked: false, parts: null, tip: null },
      { attempt_number: 2, marked: true, parts: [formatPart("approach")], tip: null },
    ]);

    expect(storedResult(drill, Q1)?.previousParts).toBeNull();
  });

  it("has no result before the first attempt, for another question, or without a drill read", () => {
    expect(storedResult(drillRead(), Q1)).toBeNull();
    expect(storedResult(drillRead([{ attempt_number: 1, marked: true, parts: [], tip: null }]), Q2)).toBeNull();
    expect(storedResult(undefined, Q1)).toBeNull();
  });
});
