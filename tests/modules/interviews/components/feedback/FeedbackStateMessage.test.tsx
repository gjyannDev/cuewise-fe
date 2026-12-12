// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { FeedbackStateMessage } from "@/modules/interviews/components/feedback/FeedbackStateMessage";
import { SESSION_ID } from "@tests/helpers/interviews";

afterEach(cleanup);

describe("FeedbackStateMessage", () => {
  it("still offers Try again on the generic error", () => {
    render(<FeedbackStateMessage kind="unknown" interviewId={SESSION_ID} onGenerate={vi.fn()} onRetry={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "View transcript" })).toBeNull();
  });
});
