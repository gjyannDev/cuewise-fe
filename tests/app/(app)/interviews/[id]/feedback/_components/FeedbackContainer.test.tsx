// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { FeedbackContainer } from "@/app/(app)/interviews/[id]/feedback/_components/FeedbackContainer";
import { INTERVIEW_NOT_FOUND_TITLE } from "@/modules/interviews/constants";
import {
  useFeedbackQuery,
  useInterviewQuery,
} from "@/modules/interviews/queries/interviews.queries";
import { drillSession } from "@tests/helpers/drill";
import { SESSION_ID } from "@tests/helpers/interviews";

const replace = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ replace }) }));
vi.mock("@/hooks/use-mutation-callback", () => ({
  useMutationCallbacks: () => ({
    buildCallbacks: () => ({ onError: vi.fn() }),
  }),
}));
vi.mock("@/modules/interviews/queries/interviews.queries", () => ({
  useInterviewQuery: vi.fn(),
  useFeedbackQuery: vi.fn(),
  useGenerateFeedbackMutation: () => ({
    isPending: false,
    isIdle: true,
    isError: false,
    error: null,
    mutate: vi.fn(),
  }),
}));

function arrange(
  session: { data?: unknown; error?: unknown },
  feedbackData: unknown = undefined,
) {
  vi.mocked(useInterviewQuery).mockReturnValue({
    data: session.data,
    error: session.error ?? null,
    refetch: vi.fn(),
  } as unknown as ReturnType<typeof useInterviewQuery>);
  vi.mocked(useFeedbackQuery).mockReturnValue({
    data: feedbackData,
    error: null,
    refetch: vi.fn(),
  } as unknown as ReturnType<typeof useFeedbackQuery>);
  render(<FeedbackContainer interviewId={SESSION_ID} startFlag={false} />);
}

beforeEach(() => replace.mockReset());
afterEach(() => {
  cleanup();
  vi.mocked(useFeedbackQuery).mockReset();
});

describe("FeedbackContainer and drills (AF4b EC11, EC12)", () => {
  it("asks for no feedback of a drill and moves to the drill's own screen", () => {
    arrange({
      data: {
        session: drillSession({ status: "completed" }),
        current_question: null,
      },
    });

    expect(vi.mocked(useFeedbackQuery)).toHaveBeenLastCalledWith(undefined);
    expect(replace).toHaveBeenCalledWith(`/interviews?session=${SESSION_ID}`);
  });

  it("holds the feedback request until the interview read says what it is", () => {
    arrange({ data: undefined });

    expect(vi.mocked(useFeedbackQuery)).toHaveBeenLastCalledWith(undefined);
    expect(replace).not.toHaveBeenCalled();
    expect(screen.queryByText(/not found/i)).toBeNull();
  });

  it("reads the feedback of an interview as before", () => {
    arrange({
      data: {
        session: drillSession({
          practice_style: "interview",
          drill_type: null,
        }),
        current_question: null,
      },
    });

    expect(vi.mocked(useFeedbackQuery)).toHaveBeenLastCalledWith(SESSION_ID);
    expect(replace).not.toHaveBeenCalled();
  });

  it("shows the not-found card when the interview read says 404", () => {
    arrange({
      error: {
        isAxiosError: true,
        response: { status: 404, data: { error: { code: "NOT_FOUND" } } },
      },
    });

    expect(replace).not.toHaveBeenCalled();
    expect(
      screen.getByRole("heading", { name: INTERVIEW_NOT_FOUND_TITLE }),
    ).toBeTruthy();
  });
});
