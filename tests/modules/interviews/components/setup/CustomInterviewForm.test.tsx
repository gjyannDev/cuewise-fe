// @vitest-environment happy-dom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import type { ComponentProps } from "react";
import { afterEach, describe, expect, it, type Mock, vi } from "vitest";

import { CustomInterviewForm } from "@/modules/interviews/components/setup/CustomInterviewForm";
import type { StartCustomInterviewRequest } from "@/modules/interviews/types/interviews.types";

// Radix's Select needs pointer APIs happy-dom lacks; a native select keeps this test on the form itself.
vi.mock("@/shared/forms/SelectField", async () => {
  const { Controller } = await import("react-hook-form");
  return {
    SelectField: ({ name, label, control, options }: Record<string, never>) => (
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <select
            aria-label={label}
            value={field.value ?? ""}
            onChange={(event) => field.onChange(event.target.value)}
          >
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

type OnSubmit = ComponentProps<typeof CustomInterviewForm>["onSubmit"];

function renderForm(
  props: { onSubmit?: Mock<OnSubmit>; isPending?: boolean } = {},
) {
  const onSubmit = props.onSubmit ?? vi.fn<OnSubmit>();
  render(
    <CustomInterviewForm
      isPending={props.isPending ?? false}
      onSubmit={onSubmit}
    />,
  );
  return onSubmit;
}

const questionsBox = () =>
  screen.getByLabelText("Your questions") as HTMLTextAreaElement;
const summary = () =>
  screen.getByRole("complementary", { name: "Interview summary" });
const type = (text: string) =>
  fireEvent.change(questionsBox(), { target: { value: text } });
const start = () =>
  fireEvent.click(
    screen.getByRole("button", { name: "Start custom interview" }),
  );

function fillChoices() {
  fireEvent.change(screen.getByLabelText("Role"), {
    target: { value: "backend" },
  });
  fireEvent.click(screen.getByRole("radio", { name: "Junior" }));
  fireEvent.click(screen.getByRole("radio", { name: /Behavioral/ }));
}

describe("CustomInterviewForm (C2 FR2 to FR5)", () => {
  it("has no duration, job description or résumé, and offers behavioral and technical only (FR2)", () => {
    renderForm();

    expect(screen.queryByText("How long do you have?")).toBeNull();
    expect(screen.queryByLabelText("Job posting")).toBeNull();
    expect(screen.queryByText(/résumé/i)).toBeNull();
    expect(
      screen
        .getAllByRole("radio", { name: /Behavioral|Technical|Mixed/ })
        .map((radio) => radio.getAttribute("value")),
    ).toEqual(["technical", "behavioral"]);
    expect(
      screen
        .getAllByRole("radio", { name: /Behavioral|Technical/ })
        .every((radio) => radio.getAttribute("aria-checked") === "false"),
    ).toBe(true);
  });

  it("counts the cleaned lines in the field and the summary, ignoring markers and blank lines (FR4, EC5, EC7)", () => {
    renderForm();
    expect(within(summary()).getByText("0 questions")).toBeTruthy();

    type("1. Tell me about yourself\n\n- Why this role?\n3.");

    expect(within(summary()).getByText("2 questions")).toBeTruthy();
    expect(screen.getByText("2 / 10")).toBeTruthy();
    type("Only one");
    expect(within(summary()).getByText("1 question")).toBeTruthy();
  });

  it("sends exactly the choices and the cleaned lines (AC2)", async () => {
    const onSubmit = renderForm();
    fillChoices();
    type("1. Tell me about yourself\n- Why this role?");

    start();

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    const request: StartCustomInterviewRequest = onSubmit.mock.calls[0][0];
    expect(request).toEqual({
      role: "backend",
      level: "junior",
      interview_type: "behavioral",
      questions: ["Tell me about yourself", "Why this role?"],
    });
  });

  it("shows a limit error under the text area, linked to it, and sends nothing (EC1, EC2)", async () => {
    const onSubmit = renderForm();
    fillChoices();

    start();
    const none = await screen.findByText("Add at least one question.");
    expect(questionsBox().getAttribute("aria-describedby")).toContain(none.id);

    type(
      Array.from({ length: 11 }, (_, index) => `Question ${index}`).join("\n"),
    );
    start();

    expect(await screen.findByText("Add at most 10 questions.")).toBeTruthy();
    expect(screen.getByText("11 / 10").className).toContain("text-destructive");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("asks for the role, level and style before sending (EC12)", async () => {
    const onSubmit = renderForm();
    type("A question");

    start();

    // The role message is drawn by SelectField, which the mock above replaces.
    expect(await screen.findByText("Choose a level")).toBeTruthy();
    expect(screen.getByText("Choose an interview style")).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("shows the errors the container hands back under their fields (AC4)", async () => {
    const onSubmit = vi
      .fn<OnSubmit>()
      .mockResolvedValue({
        questions: "We couldn't use these questions. Check them and try again.",
      });
    renderForm({ onSubmit });
    fillChoices();
    type("A question");

    start();

    expect(
      await screen.findByText(
        "We couldn't use these questions. Check them and try again.",
      ),
    ).toBeTruthy();
  });

  it("disables the fields and Start while pending, so a second press sends nothing (EC13)", () => {
    const onSubmit = renderForm({ isPending: true });

    const button = screen.getByRole("button", {
      name: "Starting…",
    }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(questionsBox().closest("fieldset")?.disabled).toBe(true);
    fireEvent.click(button);
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

describe("CustomInterviewForm format hint (AF3a AC6)", () => {
  it("has no format hint switch: pasted questions have no type", () => {
    renderForm();

    expect(
      screen.queryByRole("checkbox", {
        name: /Show the format while I answer/,
      }),
    ).toBeNull();
  });
});
