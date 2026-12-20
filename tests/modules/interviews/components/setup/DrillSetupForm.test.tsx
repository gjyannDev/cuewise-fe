// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DrillSetupForm } from "@/modules/interviews/components/setup/DrillSetupForm";
import { DRILL_SETUP_COPY, FORMAT_HINTS, QUESTION_TYPES } from "@/modules/interviews/constants";

// Radix's Select needs pointer APIs happy-dom lacks; a native select keeps this test on the format choice.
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

function renderForm(isPending = false, onSubmit = vi.fn().mockResolvedValue(undefined)) {
  render(<DrillSetupForm isPending={isPending} onSubmit={onSubmit} />);
  return onSubmit;
}

const typeGroup = () => screen.getByRole("radiogroup", { name: DRILL_SETUP_COPY.typeLabel });

describe("DrillSetupForm (AF4b AC1, AC2)", () => {
  it("offers the five question types, each naming the parts of its format (AC2)", () => {
    renderForm();

    const options = within(typeGroup()).getAllByRole("radio");

    expect(options.map((option) => option.getAttribute("value"))).toEqual([...QUESTION_TYPES]);
    for (const type of QUESTION_TYPES) {
      const parts = FORMAT_HINTS[type].parts.map(({ label }) => label).join(" · ");
      expect(within(typeGroup()).getByText(parts)).toBeTruthy();
    }
  });

  it("sends role, level and drill_type only when started (AC1)", async () => {
    const onSubmit = renderForm();
    fireEvent.change(screen.getByLabelText("Role"), { target: { value: "backend" } });
    fireEvent.click(screen.getByRole("radio", { name: "Junior" }));
    fireEvent.click(within(typeGroup()).getByRole("radio", { name: /Hypothetical/ }));

    fireEvent.click(screen.getByRole("button", { name: DRILL_SETUP_COPY.submit }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit.mock.calls[0][0]).toEqual({ role: "backend", level: "junior", drill_type: "hypothetical" });
  });

  it("asks for a format instead of starting without one", async () => {
    const onSubmit = renderForm();
    fireEvent.change(screen.getByLabelText("Role"), { target: { value: "backend" } });
    fireEvent.click(screen.getByRole("radio", { name: "Junior" }));

    fireEvent.click(screen.getByRole("button", { name: DRILL_SETUP_COPY.submit }));

    expect(await screen.findByText("Choose a format to practise")).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("is busy while the drill starts: the button says so and cannot be pressed again", () => {
    renderForm(true);

    // The blocking overlay is a modal, so the form behind it is hidden from the accessibility tree.
    const button = screen.getByRole("button", { name: DRILL_SETUP_COPY.submitting, hidden: true }) as HTMLButtonElement;

    expect(button.disabled).toBe(true);
    expect(screen.getByText(DRILL_SETUP_COPY.loading.title)).toBeTruthy();
  });
});
