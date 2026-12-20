// @vitest-environment happy-dom
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  feedbackStartRoute,
  interviewSessionRoute,
} from "@/modules/interviews/constants";
import { useInterviewCompletion } from "@/modules/interviews/hooks/use-interview-completion";
import { SESSION_ID } from "@tests/helpers/interviews";

const push = vi.fn();

// Next gives one router object for the life of the app.
const router = { push };
vi.mock("next/navigation", () => ({ useRouter: () => router }));

const custom = { id: SESSION_ID, practice_style: "interview" } as const;
const generated = { id: SESSION_ID, practice_style: "interview" } as const;

beforeEach(() => {
  push.mockReset();
});

describe("useInterviewCompletion (C3 FR10)", () => {
  it.each([
    ["a generated", generated],
    ["a custom", custom],
  ])("opens the feedback start page when %s interview finishes (AC9, EC17)", async (_kind, session) => {
    const { result } = renderHook(() => useInterviewCompletion({ session }));

    await act(() => result.current.complete());

    expect(push).toHaveBeenCalledTimes(1);
    expect(push).toHaveBeenCalledWith(feedbackStartRoute(SESSION_ID));
  });

  it("opens a finished drill's own screen, never the feedback page that answers it with a 409 (AFP1 AC9)", async () => {
    const drill = { id: SESSION_ID, practice_style: "drill" } as const;
    const { result } = renderHook(() => useInterviewCompletion({ session: drill }));

    await act(() => result.current.complete());

    expect(push).toHaveBeenCalledTimes(1);
    expect(push).toHaveBeenCalledWith(interviewSessionRoute(SESSION_ID));
  });

  it("keeps one complete() across renders: the live call re-runs its close effect when the callback changes", () => {
    const { result, rerender } = renderHook(() => useInterviewCompletion({ session: custom }));
    const complete = result.current.complete;

    rerender();

    expect(result.current.complete).toBe(complete);
  });
});
