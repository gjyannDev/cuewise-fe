// @vitest-environment happy-dom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useVoiceFallback } from "@/modules/interviews/hooks/use-voice-fallback";
import {
  useInterviewMessagesQuery,
  useInterviewQuery,
  useRefreshInterview,
} from "@/modules/interviews/queries/interviews.queries";
import { interviewsService } from "@/modules/interviews/services/interviews.services";
import type { Interview, Transcript } from "@/modules/interviews/types/interviews.types";
import { Q1, Q2, SESSION_ID, transcriptItem } from "@tests/helpers/interviews";

afterEach(() => vi.restoreAllMocks());

type Status = "completed" | "in-progress";

/** A refresh the test settles by hand, so "after the refresh" is observable. */
function deferred() {
  let settle!: { resolve: (status: Status) => void; reject: (error: Error) => void };
  const promise = new Promise<Status>((resolve, reject) => {
    settle = { resolve, reject };
  });
  return { promise, ...settle };
}

function setup(refresh: () => Promise<Status>) {
  const handlers = { join: vi.fn(), onCompleted: vi.fn(), onFailed: vi.fn() };
  const hook = renderHook((props: typeof handlers) => useVoiceFallback({ refresh, ...props }), { initialProps: handlers });
  return { hook, handlers };
}

describe("useVoiceFallback (U8c3)", () => {
  it("joins once, after the refresh, with the join of the latest render (AC4, FR3)", async () => {
    const refresh = deferred();
    const { hook, handlers } = setup(() => refresh.promise);
    act(() => hook.result.current.start());
    expect(hook.result.current.busy).toBe(true);
    const newerJoin = vi.fn();
    hook.rerender({ ...handlers, join: newerJoin });
    expect(newerJoin).not.toHaveBeenCalled();

    await act(async () => refresh.resolve("in-progress"));

    await waitFor(() => expect(newerJoin).toHaveBeenCalledTimes(1));
    expect(handlers.join).not.toHaveBeenCalled();
    expect(handlers.onCompleted).not.toHaveBeenCalled();
    expect(handlers.onFailed).not.toHaveBeenCalled();
  });

  it("a completed interview goes to its feedback and never joins (AC5, EC9)", async () => {
    const { hook, handlers } = setup(() => Promise.resolve("completed"));
    await act(async () => hook.result.current.start());

    await waitFor(() => expect(handlers.onCompleted).toHaveBeenCalledTimes(1));
    expect(handlers.join).not.toHaveBeenCalled();
    expect(hook.result.current.busy).toBe(false);
  });

  it("a failed refresh reports the failure, never joins, and is no longer busy (AC5, EC10)", async () => {
    const { hook, handlers } = setup(() => Promise.reject(new Error("offline")));
    await act(async () => hook.result.current.start());

    await waitFor(() => expect(handlers.onFailed).toHaveBeenCalledTimes(1));
    expect(handlers.join).not.toHaveBeenCalled();
    expect(hook.result.current.busy).toBe(false);
  });

  it("a second start while busy does nothing: one refresh, one join (AC5, EC11)", async () => {
    const refresh = deferred();
    const refreshSpy = vi.fn(() => refresh.promise);
    const { hook, handlers } = setup(refreshSpy);
    act(() => {
      hook.result.current.start();
      hook.result.current.start();
    });
    expect(refreshSpy).toHaveBeenCalledTimes(1);

    await act(async () => refresh.resolve("in-progress"));

    await waitFor(() => expect(handlers.join).toHaveBeenCalledTimes(1));
  });

  it("can start again after a failure", async () => {
    const refreshSpy = vi.fn().mockRejectedValueOnce(new Error("offline")).mockResolvedValue("in-progress");
    const { hook, handlers } = setup(refreshSpy);
    await act(async () => hook.result.current.start());
    await waitFor(() => expect(handlers.onFailed).toHaveBeenCalledTimes(1));

    await act(async () => hook.result.current.start());

    await waitFor(() => expect(handlers.join).toHaveBeenCalledTimes(1));
  });

  it("with the real refresh, the join runs on the render that already holds the refreshed messages (AC4, EC7)", async () => {
    const item = (id: string, position: number) => transcriptItem("question", id, position);
    const session = { session: { id: SESSION_ID, status: "in_progress" } } as unknown as Interview;
    vi.spyOn(interviewsService, "get").mockResolvedValue(session);
    vi.spyOn(interviewsService, "messages")
      .mockResolvedValueOnce({ items: [item(Q1, 1)] } as unknown as Transcript)
      .mockResolvedValue({ items: [item(Q1, 1), item(Q2, 2)] } as unknown as Transcript);
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;
    const seenAtJoin: number[] = [];
    const hook = renderHook(
      () => {
        useInterviewQuery(SESSION_ID);
        const messages = useInterviewMessagesQuery(SESSION_ID);
        const refresh = useRefreshInterview(SESSION_ID);
        const items = messages.data?.items.length ?? 0;
        const fallback = useVoiceFallback({ refresh, join: () => seenAtJoin.push(items), onCompleted: vi.fn(), onFailed: vi.fn() });
        return { fallback, items };
      },
      { wrapper },
    );
    await waitFor(() => expect(hook.result.current.items).toBe(1));

    await act(async () => hook.result.current.fallback.start());

    await waitFor(() => expect(seenAtJoin).toHaveLength(1));
    expect(seenAtJoin).toEqual([2]);
  });
});
