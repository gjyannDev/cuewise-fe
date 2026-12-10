// @vitest-environment happy-dom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  useInterviewMessagesQuery,
  useInterviewQuery,
  useRefreshInterview,
} from "@/modules/interviews/queries/interviews.queries";
import { interviewsService } from "@/modules/interviews/services/interviews.services";
import type { Interview, Transcript } from "@/modules/interviews/types/interviews.types";
import { Q1, Q2, SESSION_ID, transcriptItem } from "@tests/helpers/interviews";

afterEach(() => vi.restoreAllMocks());

const interview = (status: "in_progress" | "completed") => ({ session: { id: SESSION_ID, status } }) as unknown as Interview;
const transcript = (...ids: string[]): Transcript => ({
  items: ids.map((id, i) => transcriptItem("question", id, i + 1)),
}) as unknown as Transcript;

/** The interview screen's two observed queries plus the refresh under test, on one real client (retries off). */
function setup() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;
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
    vi.spyOn(interviewsService, "get").mockResolvedValue(interview("in_progress"));
    const messages = vi.spyOn(interviewsService, "messages").mockResolvedValueOnce(transcript(Q1)).mockResolvedValue(transcript(Q1, Q2));
    const hook = setup();
    await waitFor(() => expect(hook.result.current.messages.data?.items).toHaveLength(1));

    const status = await hook.result.current.refresh();

    expect(status).toBe("in-progress");
    expect(messages).toHaveBeenCalledTimes(2);
    await waitFor(() => expect(hook.result.current.messages.data?.items).toHaveLength(2));
  });

  it("says completed for a completed interview (AC5, EC9)", async () => {
    vi.spyOn(interviewsService, "get").mockResolvedValueOnce(interview("in_progress")).mockResolvedValue(interview("completed"));
    vi.spyOn(interviewsService, "messages").mockResolvedValue(transcript(Q1));
    const hook = setup();
    await waitFor(() => expect(hook.result.current.detail.data).toBeDefined());

    await expect(hook.result.current.refresh()).resolves.toBe("completed");
  });

  it("rejects when a refetch fails, so the caller can stay in the lobby (AC5, EC10)", async () => {
    vi.spyOn(interviewsService, "get").mockResolvedValueOnce(interview("in_progress")).mockRejectedValue(new Error("offline"));
    vi.spyOn(interviewsService, "messages").mockResolvedValue(transcript(Q1));
    const hook = setup();
    await waitFor(() => expect(hook.result.current.detail.data).toBeDefined());

    await expect(hook.result.current.refresh()).rejects.toThrow();
  });
});
