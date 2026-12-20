// @vitest-environment happy-dom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { HistoryContainer } from "@/app/(app)/history/_components/HistoryContainer";
import { HISTORY_DEFAULT_PARAMS } from "@/modules/interviews/constants";
import { useInterviewHistoryQuery } from "@/modules/interviews/queries/interviews.queries";
import { interviewListItem } from "@tests/helpers/interviews";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/modules/interviews/queries/interviews.queries", () => ({
  useInterviewHistoryQuery: vi.fn(),
}));

const GENERATED_ID = "11111111-1111-4111-8111-111111111111";
const CUSTOM_ID = "22222222-2222-4222-8222-222222222222";
const CUSTOM_OPEN_ID = "33333333-3333-4333-8333-333333333333";

afterEach(cleanup);

function renderHistory(items: ReturnType<typeof interviewListItem>[]) {
  vi.mocked(useInterviewHistoryQuery).mockReturnValue({
    data: { items, total: items.length },
    isPending: false,
    isError: false,
    isFetching: false,
    isPlaceholderData: false,
  } as unknown as ReturnType<typeof useInterviewHistoryQuery>);
  render(<HistoryContainer params={HISTORY_DEFAULT_PARAMS} />);
}

const rowOf = (id: string) =>
  within(
    screen
      .getAllByRole("row")
      .find((row) => row.querySelector(`a[href*="${id}"]`))!,
  );

describe("HistoryContainer rows of drills (AF4b AC14)", () => {
  it("opens a completed drill's summary and names its kind; a drill in progress continues in the room", () => {
    renderHistory([
      interviewListItem({
        id: GENERATED_ID,
        status: "completed",
        practice_style: "drill",
        drill_type: "concept",
      }),
      interviewListItem({
        id: CUSTOM_ID,
        status: "in_progress",
        practice_style: "drill",
        drill_type: "concept",
      }),
    ]);

    expect(
      rowOf(GENERATED_ID)
        .getByRole("link", { name: /^View summary for .* practice / })
        .getAttribute("href"),
    ).toBe(`/interviews?session=${GENERATED_ID}`);
    expect(
      rowOf(GENERATED_ID).queryByRole("link", { name: /feedback/i }),
    ).toBeNull();
    expect(rowOf(GENERATED_ID).getByText("Concept practice")).toBeTruthy();
    expect(
      rowOf(CUSTOM_ID)
        .getByRole("link", { name: /^Continue / })
        .getAttribute("href"),
    ).toBe(`/interviews?session=${CUSTOM_ID}`);
  });
});

describe("HistoryContainer rows of custom interviews (C3 AC8, C2 AC11)", () => {
  it("links a completed custom row to its feedback like a generated one", () => {
    renderHistory([
      interviewListItem({
        id: GENERATED_ID,
        mode: "generated",
        status: "completed",
      }),
      interviewListItem({ id: CUSTOM_ID, mode: "custom", status: "completed" }),
    ]);

    for (const id of [GENERATED_ID, CUSTOM_ID]) {
      expect(
        rowOf(id)
          .getByRole("link", { name: /^View feedback for / })
          .getAttribute("href"),
      ).toBe(`/interviews/${id}/feedback`);
    }
    expect(
      rowOf(CUSTOM_ID).queryByRole("link", { name: /transcript/i }),
    ).toBeNull();
  });

  it("marks only the custom rows with a Custom badge (AC11)", () => {
    renderHistory([
      interviewListItem({
        id: GENERATED_ID,
        mode: "generated",
        status: "completed",
      }),
      interviewListItem({ id: CUSTOM_ID, mode: "custom", status: "completed" }),
    ]);

    expect(rowOf(CUSTOM_ID).getByText("Custom")).toBeTruthy();
    expect(rowOf(GENERATED_ID).queryByText("Custom")).toBeNull();
  });

  it("still continues a custom interview in progress", () => {
    renderHistory([
      interviewListItem({
        id: CUSTOM_OPEN_ID,
        mode: "custom",
        status: "in_progress",
      }),
    ]);

    expect(
      screen.getByRole("link", { name: /^Continue / }).getAttribute("href"),
    ).toBe(`/interviews?session=${CUSTOM_OPEN_ID}`);
  });
});
