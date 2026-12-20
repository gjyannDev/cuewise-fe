// @vitest-environment happy-dom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { interviewKeys } from "@/modules/interviews/queries/interviews.keys";
import {
  useDrillAttemptMutation,
  useDrillNextMutation,
  useDrillQuery,
  useInterviewMessagesQuery,
  useInterviewQuery,
  useRefreshInterview,
  useStartCustomInterviewMutation,
  useStartDrillMutation,
} from "@/modules/interviews/queries/interviews.queries";
import { interviewsService } from "@/modules/interviews/services/interviews.services";
import type {
  Interview,
  StartCustomInterviewRequest,
  Transcript,
} from "@/modules/interviews/types/interviews.types";
import { Q1, Q2, SESSION_ID, transcriptItem } from "@tests/helpers/interviews";

afterEach(() => vi.restoreAllMocks());

const interview = (status: "in_progress" | "completed") =>
  ({ session: { id: SESSION_ID, status } }) as unknown as Interview;
const transcript = (...ids: string[]): Transcript =>
  ({
    items: ids.map((id, i) => transcriptItem("question", id, i + 1)),
  }) as unknown as Transcript;

/** The interview screen's two observed queries plus the refresh under test, on one real client (retries off). */
function setup() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return renderHook(
    () => ({
      detail: useInterviewQuery(SESSION_ID),
      messages: useInterviewMessagesQuery(SESSION_ID),
      refresh: useRefreshInterview(SESSION_ID),
    }),
    { wrapper },
  );
}

describe("useRefreshInterview (U8c3)", () => {
  it("refetches the interview and its messages, and resolves once the new messages are in the cache (AC4, EC7)", async () => {
    vi.spyOn(interviewsService, "get").mockResolvedValue(
      interview("in_progress"),
    );
    const messages = vi
      .spyOn(interviewsService, "messages")
      .mockResolvedValueOnce(transcript(Q1))
      .mockResolvedValue(transcript(Q1, Q2));
    const hook = setup();
    await waitFor(() =>
      expect(hook.result.current.messages.data?.items).toHaveLength(1),
    );

    const status = await hook.result.current.refresh();

    expect(status).toBe("in-progress");
    expect(messages).toHaveBeenCalledTimes(2);
    await waitFor(() =>
      expect(hook.result.current.messages.data?.items).toHaveLength(2),
    );
  });

  it("says completed for a completed interview (AC5, EC9)", async () => {
    vi.spyOn(interviewsService, "get")
      .mockResolvedValueOnce(interview("in_progress"))
      .mockResolvedValue(interview("completed"));
    vi.spyOn(interviewsService, "messages").mockResolvedValue(transcript(Q1));
    const hook = setup();
    await waitFor(() => expect(hook.result.current.detail.data).toBeDefined());

    await expect(hook.result.current.refresh()).resolves.toBe("completed");
  });

  it("rejects when a refetch fails, so the caller can stay in the lobby (AC5, EC10)", async () => {
    vi.spyOn(interviewsService, "get")
      .mockResolvedValueOnce(interview("in_progress"))
      .mockRejectedValue(new Error("offline"));
    vi.spyOn(interviewsService, "messages").mockResolvedValue(transcript(Q1));
    const hook = setup();
    await waitFor(() => expect(hook.result.current.detail.data).toBeDefined());

    await expect(hook.result.current.refresh()).rejects.toThrow();
  });
});

describe("useStartCustomInterviewMutation (C2 FR5, FR6)", () => {
  const request: StartCustomInterviewRequest = {
    role: "backend",
    level: "junior",
    interview_type: "behavioral",
    questions: ["One?", "Two?"],
  };

  it("posts the request, seeds the interview in the cache and refreshes the cached lists", async () => {
    const created = interview("in_progress");
    const start = vi
      .spyOn(interviewsService, "startCustom")
      .mockResolvedValue(created);
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const invalidate = vi.spyOn(client, "invalidateQueries");
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    );
    const { result } = renderHook(() => useStartCustomInterviewMutation(), {
      wrapper,
    });

    await result.current.mutateAsync(request);

    expect(start).toHaveBeenCalledWith(request);
    expect(client.getQueryData(interviewKeys.detail(SESSION_ID))).toBe(created);
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: interviewKeys.lists(),
    });
  });
});

describe("drill mutations (AF4b)", () => {
  function setupDrill() {
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const invalidate = vi.spyOn(client, "invalidateQueries");
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    );
    return { client, invalidate, wrapper };
  }

  it("starting a drill seeds the interview in the cache and refreshes the cached lists (AC1)", async () => {
    const created = interview("in_progress");
    const start = vi
      .spyOn(interviewsService, "startDrill")
      .mockResolvedValue(created);
    const { client, invalidate, wrapper } = setupDrill();
    const { result } = renderHook(() => useStartDrillMutation(), { wrapper });
    const request = {
      role: "backend",
      level: "junior",
      drill_type: "story",
    } as const;

    await result.current.mutateAsync(request);

    expect(start).toHaveBeenCalledWith(request);
    expect(client.getQueryData(interviewKeys.detail(SESSION_ID))).toBe(created);
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: interviewKeys.lists(),
    });
  });

  it("an attempt refreshes the drill and the history rows, and returns the reply (AC6, AC14)", async () => {
    const reply = {
      attempt_number: 1,
      attempts_left: 2,
      marked: false,
      parts: null,
      tip: null,
      previous_parts: null,
    };
    const attempt = vi
      .spyOn(interviewsService, "attemptDrill")
      .mockResolvedValue(reply);
    const { invalidate, wrapper } = setupDrill();
    const { result } = renderHook(() => useDrillAttemptMutation(SESSION_ID), {
      wrapper,
    });

    const answer = { question_id: Q1, answer: "my answer" };
    await expect(result.current.mutateAsync(answer)).resolves.toBe(reply);

    expect(attempt).toHaveBeenCalledWith(SESSION_ID, answer);
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: interviewKeys.drill(SESSION_ID),
    });
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: interviewKeys.lists(),
    });
  });

  it("next puts the moved-on interview in the cache and reloads the conversation, the drill and the history (AC12)", async () => {
    const moved = interview("in_progress");
    vi.spyOn(interviewsService, "nextDrill").mockResolvedValue(moved);
    const { client, invalidate, wrapper } = setupDrill();
    const { result } = renderHook(() => useDrillNextMutation(SESSION_ID), {
      wrapper,
    });

    await result.current.mutateAsync();

    expect(client.getQueryData(interviewKeys.detail(SESSION_ID))).toBe(moved);
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: interviewKeys.messages(SESSION_ID),
    });
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: interviewKeys.drill(SESSION_ID),
    });
    expect(invalidate).toHaveBeenCalledWith({
      queryKey: interviewKeys.lists(),
    });
  });

  it("reads the drill by id, and stays idle without one (AC13)", async () => {
    const read = vi
      .spyOn(interviewsService, "getDrill")
      .mockResolvedValue({} as never);
    const { wrapper } = setupDrill();
    const idle = renderHook(() => useDrillQuery(undefined), { wrapper });
    const active = renderHook(() => useDrillQuery(SESSION_ID), { wrapper });

    await waitFor(() => expect(active.result.current.isSuccess).toBe(true));
    expect(idle.result.current.fetchStatus).toBe("idle");
    expect(read).toHaveBeenCalledTimes(1);
    expect(read).toHaveBeenCalledWith(SESSION_ID);
  });
});
