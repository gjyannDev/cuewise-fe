// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { FeedbackStateMessage } from "@/modules/interviews/components/feedback/FeedbackStateMessage";
import { SESSION_ID } from "@tests/helpers/interviews";

afterEach(cleanup);

describe("FeedbackStateMessage for a custom interview (C2 AC10, EC26)", () => {
  it("says there is no feedback and links to the transcript, with no retry and no alert", () => {
    render(<FeedbackStateMessage kind="customUnavailable" interviewId={SESSION_ID} onGenerate={vi.fn()} onRetry={vi.fn()} />);

    expect(screen.getByText("Feedback isn't available for this interview")).toBeTruthy();
    expect(screen.getByRole("link", { name: "View transcript" }).getAttribute("href")).toBe(`/interviews?session=${SESSION_ID}`);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("still offers Try again on the generic error", () => {
    render(<FeedbackStateMessage kind="unknown" interviewId={SESSION_ID} onGenerate={vi.fn()} onRetry={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "View transcript" })).toBeNull();
  });
});
