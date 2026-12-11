// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { InterviewConfigForm } from "@/modules/interviews/components/setup/InterviewConfigForm";
import type { StartInterviewRequest } from "@/modules/interviews/types/interviews.types";

// Radix's Select needs pointer APIs happy-dom lacks; a native select keeps this test on the length choice.
vi.mock("@/shared/forms/SelectField", async () => {
  const { Controller } = await import("react-hook-form");
  return {
    SelectField: ({ name, label, control, options }: Record<string, never>) => (
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <select aria-label={label} value={field.value ?? ""} onChange={(event) => field.onChange(event.target.value)}>
            <option value="" />
            {(options as { value: string; label: string }[]).map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )}
      />
    ),
  };
});

afterEach(cleanup);

const jobImport = {
  importJobUrl: vi.fn(),
  importJobText: vi.fn(),
  isImportingLink: false,
  isImportingPaste: false,
};

function renderForm(onSubmit = vi.fn()) {
  render(<InterviewConfigForm isPending={false} onSubmit={onSubmit} jobImport={jobImport} resumeStatus="missing" />);
  return onSubmit;
}

const lengthGroup = () => screen.getByRole("radiogroup", { name: "How long do you have?" });

describe("InterviewConfigForm length choice (T1 AC5)", () => {
  it("offers 5, 10 and 15 minutes with 10 chosen", () => {
    renderForm();

    const options = within(lengthGroup()).getAllByRole("radio");

    expect(options.map((option) => option.getAttribute("value"))).toEqual(["5", "10", "15"]);
    expect(options.map((option) => option.getAttribute("aria-checked"))).toEqual(["false", "true", "false"]);
    expect(within(lengthGroup()).getByText("10 min")).toBeTruthy();
  });

  it("shows the chosen minutes in the summary and follows a new choice", () => {
    renderForm();
    const summary = screen.getByRole("complementary", { name: "Interview summary" });
    expect(within(summary).getByText("about 10 min")).toBeTruthy();

    fireEvent.click(within(lengthGroup()).getByRole("radio", { name: "15 min" }));

    expect(within(summary).getByText("about 15 min")).toBeTruthy();
  });

  it("sends duration_minutes and no question_count when started", async () => {
    const onSubmit = renderForm();
    fireEvent.change(screen.getByLabelText("Role"), { target: { value: "backend" } });
    fireEvent.click(screen.getByRole("radio", { name: "Junior" }));
    fireEvent.click(within(lengthGroup()).getByRole("radio", { name: "5 min" }));

    fireEvent.click(screen.getByRole("button", { name: "Start AI Interview" }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    const request: StartInterviewRequest = onSubmit.mock.calls[0][0];
    expect(request).toMatchObject({ role: "backend", level: "junior", duration_minutes: 5 });
    expect(request).not.toHaveProperty("question_count");
  });
});
