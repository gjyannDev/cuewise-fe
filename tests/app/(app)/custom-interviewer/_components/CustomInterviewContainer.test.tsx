// @vitest-environment happy-dom
import { act, cleanup, render } from "@testing-library/react";
import { toast } from "sonner";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CustomInterviewContainer } from "@/app/(app)/custom-interviewer/_components/CustomInterviewContainer";
import { CustomInterviewForm } from "@/modules/interviews/components/setup/CustomInterviewForm";
import { CUSTOM_INTERVIEW_COPY, START_TIMEOUT_MESSAGE } from "@/modules/interviews/constants";
import { useStartCustomInterviewMutation } from "@/modules/interviews/queries/interviews.queries";
import type { StartCustomInterviewRequest } from "@/modules/interviews/types/interviews.types";
import { axiosErrorWith, errorBody, networkError } from "@tests/helpers/axios";
import { SESSION_ID } from "@tests/helpers/interviews";

const push = vi.fn();
const router = { push };
const mutateAsync = vi.fn();

vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("sonner", () => ({ toast: { error: vi.fn(), success: vi.fn() } }));
vi.mock("@/modules/interviews/queries/interviews.queries", () => ({ useStartCustomInterviewMutation: vi.fn() }));
// The form is tested on its own; here it only hands its props over, so the container's behaviour is what is observed.
let form: Parameters<typeof CustomInterviewForm>[0];
vi.mock("@/modules/interviews/components/setup/CustomInterviewForm", () => ({
  CustomInterviewForm: (props: typeof form) => {
    form = props;
    return null;
  },
}));

const request: StartCustomInterviewRequest = {
  role: "backend",
  level: "junior",
  interview_type: "behavioral",
  questions: ["One?", "Two?"],
};

function renderContainer(isPending = false) {
  vi.mocked(useStartCustomInterviewMutation).mockReturnValue({ mutateAsync, isPending } as unknown as ReturnType<
    typeof useStartCustomInterviewMutation
  >);
  render(<CustomInterviewContainer />);
}

const submit = () => act(() => form.onSubmit(request));

beforeEach(() => {
  push.mockReset();
  mutateAsync.mockReset();
  vi.mocked(toast.error).mockReset();
});
afterEach(cleanup);

describe("CustomInterviewContainer (C2 AC3, AC4)", () => {
  it("opens the new interview's lobby after a 201 and shows no errors (FR5)", async () => {
    mutateAsync.mockResolvedValue({ session: { id: SESSION_ID } });
    renderContainer();

    const result = await submit();

    expect(mutateAsync).toHaveBeenCalledWith(request);
    expect(push).toHaveBeenCalledWith(`/interviews?session=${SESSION_ID}`);
    expect(result).toBeUndefined();
    expect(toast.error).not.toHaveBeenCalled();
  });

  it("hands a 422 on a question back to the form as its one generic line, with no toast (EC14)", async () => {
    mutateAsync.mockRejectedValue(
      axiosErrorWith(422, errorBody("VALIDATION_ERROR", "Invalid input", [{ field: "body.questions.1", issue: "too long" }])),
    );
    renderContainer();

    const result = await submit();

    expect(result).toEqual({ questions: CUSTOM_INTERVIEW_COPY.rejected });
    expect(push).not.toHaveBeenCalled();
    expect(toast.error).not.toHaveBeenCalled();
  });

  it("toasts the start-timeout message when nothing answers, and keeps the form (EC16)", async () => {
    mutateAsync.mockRejectedValue(networkError());
    renderContainer();

    const result = await submit();

    expect(result).toBeUndefined();
    expect(push).not.toHaveBeenCalled();
    expect(vi.mocked(toast.error).mock.calls[0][0]).toBe(START_TIMEOUT_MESSAGE);
  });

  it("toasts the start failure for any other error", async () => {
    mutateAsync.mockRejectedValue(axiosErrorWith(500, errorBody("INTERNAL_ERROR", "Something broke")));
    renderContainer();

    await submit();

    expect(push).not.toHaveBeenCalled();
    expect(vi.mocked(toast.error).mock.calls[0][0]).toBe("Couldn't start the interview");
  });

  it("keeps the form busy while the request is pending, so a second press sends nothing (EC13)", () => {
    renderContainer(true);

    expect(form.isPending).toBe(true);
  });
});
