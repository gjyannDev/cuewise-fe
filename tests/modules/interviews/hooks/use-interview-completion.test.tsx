// @vitest-environment happy-dom
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { feedbackStartRoute } from "@/modules/interviews/constants";
import { useInterviewCompletion } from "@/modules/interviews/hooks/use-interview-completion";
import { SESSION_ID } from "@tests/helpers/interviews";

const push = vi.fn();
const refresh = vi.fn<() => Promise<"completed" | "in-progress">>();

// Next gives one router object for the life of the app.
const router = { push };
vi.mock("next/navigation", () => ({ useRouter: () => router }));
// One stable function, like the real hook's per-interview identity.
vi.mock("@/modules/interviews/queries/interviews.queries", () => ({ useRefreshInterview: () => refresh }));

const custom = { id: SESSION_ID, mode: "custom" } as const;
const generated = { id: SESSION_ID, mode: "generated" } as const;

beforeEach(() => {
  push.mockReset();
  refresh.mockReset();
});

describe("useInterviewCompletion (C2 FR9, FR10)", () => {
  it("for a custom interview refreshes it, then finishes, and never opens feedback (AC6, EC19)", async () => {
    refresh.mockResolvedValue("completed");
    const onFinished = vi.fn();
    const { result } = renderHook(() => useInterviewCompletion({ session: custom, onFinished }));

    await act(() => result.current.complete());

    expect(refresh).toHaveBeenCalledTimes(1);
    expect(onFinished).toHaveBeenCalledTimes(1);
    expect(refresh.mock.invocationCallOrder[0]).toBeLessThan(onFinished.mock.invocationCallOrder[0]);
    expect(push).not.toHaveBeenCalled();
  });

  it("for a custom interview still finishes when the refresh fails, with the cached transcript (EC20)", async () => {
    refresh.mockRejectedValue(new Error("offline"));
    const onFinished = vi.fn();
    const { result } = renderHook(() => useInterviewCompletion({ session: custom, onFinished }));

    await act(() => result.current.complete());

    expect(onFinished).toHaveBeenCalledTimes(1);
    expect(push).not.toHaveBeenCalled();
  });

  it("for a generated interview opens the feedback start page and does not refresh (AC7)", async () => {
    const onFinished = vi.fn();
    const { result } = renderHook(() => useInterviewCompletion({ session: generated, onFinished }));

    await act(() => result.current.complete());

    expect(push).toHaveBeenCalledWith(feedbackStartRoute(SESSION_ID));
    expect(refresh).not.toHaveBeenCalled();
    expect(onFinished).not.toHaveBeenCalled();
  });

  it("keeps one complete() across renders, even when a new onFinished is passed (plan review F1)", async () => {
    refresh.mockResolvedValue("completed");
    const first = vi.fn();
    const second = vi.fn();
    const { result, rerender } = renderHook(({ onFinished }) => useInterviewCompletion({ session: custom, onFinished }), {
      initialProps: { onFinished: first },
    });
    const complete = result.current.complete;

    rerender({ onFinished: second });
    expect(result.current.complete).toBe(complete);
    await act(() => result.current.complete());

    // The latest onFinished runs, not the one from the first render.
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });

  it("is finishing only while a custom interview is being refreshed", async () => {
    let settle!: (status: "completed") => void;
    refresh.mockReturnValue(new Promise((resolve) => (settle = resolve)));
    const { result } = renderHook(() => useInterviewCompletion({ session: custom, onFinished: vi.fn() }));
    expect(result.current.finishing).toBe(false);

    let done!: Promise<void>;
    act(() => {
      done = result.current.complete();
    });
    expect(result.current.finishing).toBe(true);

    await act(async () => {
      settle("completed");
      await done;
    });
    expect(result.current.finishing).toBe(false);
  });

  it("is never finishing for a generated interview", async () => {
    const { result } = renderHook(() => useInterviewCompletion({ session: generated, onFinished: vi.fn() }));

    await act(() => result.current.complete());

    expect(result.current.finishing).toBe(false);
  });
});
