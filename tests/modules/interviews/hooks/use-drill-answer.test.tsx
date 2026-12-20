// @vitest-environment happy-dom
import { act, renderHook } from "@testing-library/react";
import { toast } from "sonner";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DRILL_ERROR_MESSAGES } from "@/modules/interviews/constants";
import { useDrillAnswer } from "@/modules/interviews/hooks/use-drill-answer";
import type { Drill } from "@/modules/interviews/types/interviews.types";
import { axiosErrorWith, errorBody, networkError } from "@tests/helpers/axios";
import { drillAttemptReply, drillRead, formatPart } from "@tests/helpers/drill";
import { answerResponse, Q1, Q2, SESSION_ID, transcriptItem } from "@tests/helpers/interviews";

vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));

const attempt = vi.fn();
const next = vi.fn();
const refetch = vi.fn();
let attemptPending = false;
vi.mock("@/modules/interviews/queries/interviews.queries", () => ({
  useDrillAttemptMutation: () => ({ mutateAsync: attempt, isPending: attemptPending }),
  useDrillNextMutation: () => ({ mutateAsync: next, isPending: false }),
  useRefetchInterview: () => refetch,
}));

const QUESTION = transcriptItem("question", Q1, 1);
const failure = (status: number, code: string) => axiosErrorWith(status, errorBody(code, "backend text"));

function setup(drill?: Drill, questionId: string | undefined = Q1) {
  return renderHook(
    (props: { drill: Drill | undefined; questionId: string | undefined }) =>
      useDrillAnswer({ sessionId: SESSION_ID, ...props }),
    { initialProps: { drill, questionId } },
  );
}

beforeEach(() => {
  attemptPending = false;
});
afterEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  sessionStorage.clear();
});

describe("useDrillAnswer: an attempt (AC6-AC11)", () => {
  it("keeps the turn on the question and shows the marked parts, the tip and the attempts left (AC7)", async () => {
    const reply = drillAttemptReply();
    attempt.mockResolvedValue(reply);
    const { result } = setup();

    let sent;
    await act(async () => {
      sent = await result.current.send(QUESTION, "My answer.");
    });

    expect(attempt).toHaveBeenCalledWith({ question_id: Q1, answer: "My answer." });
    expect(sent).toEqual({ kind: "kept" });
    expect(result.current.result).toMatchObject({ attemptNumber: 1, attemptsLeft: 2, marked: true, tip: reply.tip });
    expect(result.current.result?.parts?.map((part) => part.state)).toEqual(["present", "missing", "missing"]);
    expect(result.current.canRetry).toBe(true);
    expect(result.current.canNext).toBe(true);
  });

  it("an unmarked attempt shows no parts but still counts (AC8, EC5)", async () => {
    attempt.mockResolvedValue(drillAttemptReply({ marked: false, parts: null, tip: null, attempts_left: 1 }));
    const { result } = setup();

    await act(async () => void (await result.current.send(QUESTION, "My answer.")));

    expect(result.current.result).toMatchObject({ marked: false, parts: null, attemptsLeft: 1 });
    expect(result.current.canRetry).toBe(true);
  });

  it("a retry keeps the previous answer's text and parts for the before/after view, in memory only (AC9, AC10)", async () => {
    attempt
      .mockResolvedValueOnce(drillAttemptReply())
      .mockResolvedValueOnce(
        drillAttemptReply({
          attempt_number: 2,
          attempts_left: 1,
          parts: [formatPart("approach"), formatPart("steps"), formatPart("validation", "missing")],
          previous_parts: [formatPart("approach"), formatPart("steps", "missing"), formatPart("validation", "missing")],
        }),
      );
    const { result } = setup();

    await act(async () => void (await result.current.send(QUESTION, "First try.")));
    expect(result.current.previousAnswer).toBeNull();
    await act(async () => void (await result.current.send(QUESTION, "Second try.")));

    expect(result.current.result?.attemptNumber).toBe(2);
    expect(result.current.result?.previousParts?.[1].state).toBe("missing");
    expect(result.current.previousAnswer).toBe("First try.");
    expect(localStorage.length + sessionStorage.length).toBe(0);
  });

  it("no attempts left disables Try again but not Next (AC11)", async () => {
    attempt.mockResolvedValue(drillAttemptReply({ attempt_number: 3, attempts_left: 0 }));
    const { result } = setup();

    await act(async () => void (await result.current.send(QUESTION, "Third.")));

    expect(result.current.canRetry).toBe(false);
    expect(result.current.canNext).toBe(true);
  });

  it("Next is not offered before the first attempt (AC11, EC7)", () => {
    const { result } = setup();

    expect(result.current.result).toBeNull();
    expect(result.current.canNext).toBe(false);
  });

  it("is busy while an attempt is checked, with a neutral label (AC6)", () => {
    attemptPending = true;
    const { result } = setup();

    expect(result.current.isBusy).toBe(true);
    expect(result.current.thinkingLabel).toBeTruthy();
    expect(result.current.isStreaming).toBe(false);
  });
});

describe("useDrillAnswer: failures (EC1-EC4, EC6, EC13, EC14)", () => {
  it("keeps the unsent answer and shows the backend's message for a 422 on the answer", async () => {
    const tooLong = errorBody("VALIDATION_ERROR", "Invalid", [{ field: "body.answer", issue: "Too long" }]);
    attempt.mockRejectedValue(axiosErrorWith(422, tooLong));
    const { result } = setup();

    let sent;
    await act(async () => {
      sent = await result.current.send(QUESTION, "x");
    });

    expect(sent).toEqual({ kind: "failed", fieldError: "Too long" });
    expect(refetch).not.toHaveBeenCalled();
  });

  it.each([
    [429, "RATE_LIMITED", "rate-limited"],
    [500, "INTERNAL_ERROR", "failed"],
  ] as const)("keeps the unsent answer on a %i so it can be sent again (EC4)", async (status, code, kind) => {
    attempt.mockRejectedValue(failure(status, code));
    const { result } = setup();

    let sent;
    await act(async () => {
      sent = await result.current.send(QUESTION, "x");
    });

    expect(sent).toEqual({ kind: "failed" });
    expect(toast.error).toHaveBeenCalledWith(DRILL_ERROR_MESSAGES[kind]);
    expect(refetch).not.toHaveBeenCalled();
  });

  it.each([
    [409, "DRILL_ATTEMPTS_USED", "attempts-used"],
    [409, "QUESTION_NOT_CURRENT", "not-current"],
    [409, "SESSION_NOT_IN_PROGRESS", "not-active"],
    [409, "NOT_A_DRILL", "not-a-drill"],
    [404, "NOT_FOUND", "not-found"],
  ] as const)(
    "a %i %s drops the unsent answer, says so and reloads where the drill is (EC1-EC3, EC13, EC14)",
    async (status, code, kind) => {
      attempt.mockRejectedValue(failure(status, code));
      const { result } = setup();

      let sent;
      await act(async () => {
        sent = await result.current.send(QUESTION, "x");
      });

      expect(sent).toEqual({ kind: "kept" });
      expect(toast.error).toHaveBeenCalledWith(DRILL_ERROR_MESSAGES[kind]);
      expect(refetch).toHaveBeenCalledTimes(1);
    },
  );

  it("when no reply came back it does not resend: it reloads to see whether the attempt was saved (EC6)", async () => {
    attempt.mockRejectedValue(networkError());
    const { result } = setup();

    let sent;
    await act(async () => {
      sent = await result.current.send(QUESTION, "x");
    });

    expect(sent).toEqual({ kind: "kept" });
    expect(attempt).toHaveBeenCalledTimes(1);
    expect(toast.error).toHaveBeenCalledWith(DRILL_ERROR_MESSAGES["no-response"]);
    expect(refetch).toHaveBeenCalledTimes(1);
  });
});

describe("useDrillAnswer: resume (AC13, EC15)", () => {
  it("shows the last stored attempt compared with the one before, and no previous answer text", () => {
    const drill = drillRead([
      { attempt_number: 1, marked: true, parts: [formatPart("approach", "missing")], tip: "Add an approach." },
      { attempt_number: 2, marked: true, parts: [formatPart("approach")], tip: null },
    ]);

    const { result } = setup(drill);

    expect(result.current.result).toMatchObject({ attemptNumber: 2, attemptsLeft: 1 });
    expect(result.current.result?.previousParts?.[0].state).toBe("missing");
    expect(result.current.previousAnswer).toBeNull();
    expect(result.current.canNext).toBe(true);
  });

  it("prefers a newer reply to the stored drill, which is still reloading", async () => {
    const drill = drillRead([{ attempt_number: 1, marked: true, parts: [formatPart("approach", "missing")], tip: null }]);
    attempt.mockResolvedValue(drillAttemptReply({ attempt_number: 2, attempts_left: 1 }));
    const { result } = setup(drill);

    await act(async () => void (await result.current.send(QUESTION, "again")));

    expect(result.current.result?.attemptNumber).toBe(2);
  });

  it("shows nothing for a question the drill moved to, until it has an attempt", () => {
    const drill = drillRead([{ attempt_number: 1, marked: true, parts: [], tip: null }]);

    const { result } = setup(drill, Q2);

    expect(result.current.result).toBeNull();
  });
});

describe("useDrillAnswer: next (AC12, EC7)", () => {
  it("moves on, clearing the result and the previous answer of the question left behind", async () => {
    attempt.mockResolvedValue(drillAttemptReply());
    next.mockResolvedValue(answerResponse({ id: Q2, position: 2 }));
    const { result, rerender } = setup();
    await act(async () => void (await result.current.send(QUESTION, "First.")));

    let outcome;
    await act(async () => {
      outcome = await result.current.next();
    });
    rerender({ drill: undefined, questionId: Q2 });

    expect(outcome).toBe("moved");
    expect(result.current.result).toBeNull();
    expect(result.current.canNext).toBe(false);

    // Back on the first question (as a reload would show it, with no stored attempts): nothing of it is still held.
    rerender({ drill: undefined, questionId: Q1 });
    expect(result.current.result).toBeNull();
    expect(result.current.previousAnswer).toBeNull();
  });

  it("says completed when the last question was done", async () => {
    next.mockResolvedValue({ ...answerResponse(), current_question: null });
    const { result } = setup(drillRead([{ attempt_number: 1, marked: true, parts: [], tip: null }]));

    let outcome;
    await act(async () => {
      outcome = await result.current.next();
    });

    expect(outcome).toBe("completed");
  });

  it("a refused next says why and stays on the question (EC7)", async () => {
    next.mockRejectedValue(failure(409, "DRILL_ANSWER_NEEDED"));
    const { result } = setup(drillRead([{ attempt_number: 1, marked: true, parts: [], tip: null }]));

    let outcome;
    await act(async () => {
      outcome = await result.current.next();
    });

    expect(outcome).toBe("failed");
    expect(toast.error).toHaveBeenCalledWith(DRILL_ERROR_MESSAGES["answer-needed"]);
  });

  it("a failed next says the interviewer was unavailable and keeps the result", async () => {
    attempt.mockResolvedValue(drillAttemptReply());
    next.mockRejectedValue(failure(503, "INTERVIEWER_UNAVAILABLE"));
    const { result } = setup();
    await act(async () => void (await result.current.send(QUESTION, "First.")));

    await act(async () => void (await result.current.next()));

    expect(toast.error).toHaveBeenCalledWith(DRILL_ERROR_MESSAGES.unavailable);
    expect(result.current.result).not.toBeNull();
  });
});
