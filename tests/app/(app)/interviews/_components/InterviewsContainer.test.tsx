// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { InterviewsContainer } from "@/app/(app)/interviews/_components/InterviewsContainer";
import { DRILL_SUMMARY_COPY } from "@/modules/interviews/constants";
import type { Interview } from "@/modules/interviews/types/interviews.types";
import {
  drillQuestion,
  drillRead,
  drillSession,
  formatPart,
} from "@tests/helpers/drill";
import { SESSION_ID } from "@tests/helpers/interviews";

const mocks = vi.hoisted(() => ({
  interview: null as unknown,
  drill: { data: undefined, isError: false, isPending: true } as Record<
    string,
    unknown
  >,
  drillArg: undefined as string | undefined,
}));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/hooks/use-mutation-callback", () => ({
  useMutationCallbacks: () => ({
    buildCallbacks: () => ({ onError: vi.fn() }),
  }),
}));
vi.mock("@/modules/interviews/hooks/use-ended-session", () => ({
  useEndedSession: () => ({ isEnded: false, end: vi.fn() }),
}));
vi.mock("@/modules/profile/queries/profile.queries", () => ({
  useProfileQuery: () => ({ isPending: false, data: null }),
  useMarkProfileMissing: () => vi.fn(),
}));
vi.mock("@/modules/interviews/queries/interviews.queries", () => ({
  useStartInterviewMutation: () => ({ isPending: false }),
  useStartDrillMutation: () => ({ isPending: false }),
  useImportJobUrlMutation: () => ({ isPending: false, mutateAsync: vi.fn() }),
  useImportJobTextMutation: () => ({ isPending: false, mutateAsync: vi.fn() }),
  useInterviewQuery: () => ({
    isPending: false,
    isError: false,
    data: mocks.interview,
  }),
  useInterviewMessagesQuery: () => ({
    isPending: false,
    isError: false,
    data: { items: [] },
  }),
  useDrillQuery: (id: string | undefined) => {
    mocks.drillArg = id;
    return mocks.drill;
  },
}));
vi.mock("@/app/(app)/interviews/_components/ActiveInterview", () => ({
  ActiveInterview: () => <div>the room</div>,
}));

const interviewOf = (session: ReturnType<typeof drillSession>) =>
  ({
    session,
    current_question: session.status === "in_progress" ? drillQuestion() : null,
  }) as unknown as Interview;

function renderContainer() {
  render(
    <InterviewsContainer
      sessionParam={{ kind: "valid", id: SESSION_ID }}
      initials="AB"
      userId="user-1"
    />,
  );
}

beforeEach(() => {
  mocks.drill = { data: undefined, isError: false, isPending: true };
  mocks.drillArg = undefined;
});
afterEach(cleanup);

describe("InterviewsContainer: a drill session (AF4b AC12, AC15, EC3, EC11)", () => {
  it("opens the room for a drill in progress and does not read the summary", () => {
    mocks.interview = interviewOf(drillSession());

    renderContainer();

    expect(screen.getByText("the room")).toBeTruthy();
    expect(mocks.drillArg).toBeUndefined();
  });

  it("shows the summary for a completed drill, from the drill read", () => {
    mocks.interview = interviewOf(drillSession({ status: "completed" }));
    mocks.drill = {
      data: drillRead(
        [
          {
            attempt_number: 1,
            marked: true,
            parts: [formatPart("approach")],
            tip: null,
          },
        ],
        {
          current_question: null,
        },
      ),
      isError: false,
      isPending: false,
    };

    renderContainer();

    expect(screen.getByText(DRILL_SUMMARY_COPY.title)).toBeTruthy();
    expect(mocks.drillArg).toBe(SESSION_ID);
    expect(screen.queryByText("the room")).toBeNull();
  });

  it("says a drill that was abandoned is no longer active and offers a new one (EC3)", () => {
    mocks.interview = interviewOf(drillSession({ status: "abandoned" }));

    renderContainer();

    expect(screen.getByText(DRILL_SUMMARY_COPY.endedTitle)).toBeTruthy();
    expect(
      screen.getByRole("button", { name: DRILL_SUMMARY_COPY.startNew }),
    ).toBeTruthy();
  });

  it("keeps an interview on the room without reading a drill", () => {
    mocks.interview = interviewOf(
      drillSession({
        practice_style: "interview",
        drill_type: null,
        status: "completed",
      }),
    );

    renderContainer();

    expect(screen.getByText("the room")).toBeTruthy();
    expect(mocks.drillArg).toBeUndefined();
  });
});
