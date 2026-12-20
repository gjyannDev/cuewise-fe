import { describe, expect, it } from "vitest";

import { FOLLOW_UP_CAPTION } from "@/modules/interviews/constants";
import {
  estimateMinutes,
  formatClock,
  formatInterviewCount,
  formatInterviewDate,
  formatInterviewKind,
  formatInterviewLength,
  formatInterviewTitle,
  formatLobbySummary,
  formatProgress,
  formatQuestionCaption,
} from "@/modules/interviews/utils/format.utils";
import { Q2, transcriptItem } from "@tests/helpers/interviews";

describe("formatInterviewTitle", () => {
  it("names the interview the way you'd say it out loud", () => {
    expect(formatInterviewTitle({ level: "junior", role: "backend" })).toBe("Junior Backend interview");
    expect(formatInterviewTitle({ level: "mid", role: "fullstack" })).toBe("Mid-level Full-stack interview");
  });
});

describe("a drill's title and kind (AF4b AC14)", () => {
  it("names a drill by its format instead of calling it an interview", () => {
    const drill = { level: "junior", role: "backend", practice_style: "drill", drill_type: "hypothetical" } as const;

    expect(formatInterviewTitle(drill)).toBe("Junior Backend Hypothetical practice");
    expect(formatInterviewKind({ interview_type: "technical", ...drill })).toBe("Hypothetical practice");
  });

  it("keeps the interview wording for an interview", () => {
    const interview = { level: "mid", role: "frontend", practice_style: "interview", drill_type: null } as const;

    expect(formatInterviewTitle(interview)).toBe("Mid-level Frontend interview");
    expect(formatInterviewKind({ interview_type: "mixed", ...interview })).toBe("Mixed");
  });
});

describe("formatClock", () => {
  it.each([
    [0, "0:00"],
    [9, "0:09"],
    [75, "1:15"],
    [120, "2:00"],
  ])("%i s → %s", (seconds, clock) => {
    expect(formatClock(seconds)).toBe(clock);
  });
});

// Intl may put a narrow no-break space before AM/PM; compare with plain spaces.
const plain = (text: string) => text.replace(/\s/g, " ");

describe("formatInterviewDate", () => {
  it("shows the date and the time (history AC3)", () => {
    expect(plain(formatInterviewDate("2026-11-04T09:30:00Z", "en-US", "UTC"))).toBe("Nov 4, 2026, 9:30 AM");
  });

  it("uses the given time zone, so the day can change", () => {
    expect(plain(formatInterviewDate("2026-11-04T23:30:00Z", "en-US", "Asia/Manila"))).toBe("Nov 5, 2026, 7:30 AM");
  });

  it("reads the timestamps cuewise-be sends (microseconds and an offset)", () => {
    expect(plain(formatInterviewDate("2026-11-04T18:39:33.167367+00:00", "en-US", "UTC"))).toBe(
      "Nov 4, 2026, 6:39 PM",
    );
  });
});

describe("formatInterviewCount", () => {
  it.each([
    [0, "0 interviews"],
    [1, "1 interview"],
    [12, "12 interviews"],
  ])("shows %i as %j (history AC8)", (total, text) => {
    expect(formatInterviewCount(total)).toBe(text);
  });
});

describe("formatProgress", () => {
  it.each([
    [0, 5, "0 of 5"],
    [2, 5, "2 of 5"],
    [5, 5, "5 of 5"],
  ])("shows %i answered of %i as %j (history AC3, EC13)", (answered, total, text) => {
    expect(formatProgress(answered, total)).toBe(text);
  });
});

describe("formatQuestionCaption", () => {
  it("numbers a main question by its main number, not its position (which counts follow-ups too)", () => {
    const question = transcriptItem("question", Q2, 4, { main_number: 2 });

    expect(formatQuestionCaption(question, 5)).toBe("Question 2 of 5");
  });

  it("captions a follow-up as a follow-up, with no number", () => {
    const followUp = transcriptItem("question", Q2, 2, { question_kind: "follow_up", main_number: 1 });

    expect(formatQuestionCaption(followUp, 5)).toBe(FOLLOW_UP_CAPTION);
    expect(FOLLOW_UP_CAPTION).toBe("Follow-up");
  });
});

describe("estimateMinutes", () => {
  it("allows 3 minutes a question, rounded up to the next 5 (spec, Lobby)", () => {
    expect(estimateMinutes(1)).toBe(5);
    expect(estimateMinutes(3)).toBe(10);
    expect(estimateMinutes(5)).toBe(15);
    expect(estimateMinutes(10)).toBe(30);
  });
});

describe("formatInterviewLength", () => {
  it("shows the minutes the candidate chose when there are some (T1 AC6, EC9)", () => {
    expect(formatInterviewLength({ duration_minutes: 10, question_count: 6 })).toBe("about 10 min");
  });

  it("falls back to the question count for an interview made before minutes (T1 AC6, EC8)", () => {
    expect(formatInterviewLength({ duration_minutes: null, question_count: 4 })).toBe("4 questions");
    expect(formatInterviewLength({ duration_minutes: null, question_count: 1 })).toBe("1 question");
  });
});

describe("formatLobbySummary", () => {
  it("names the level, role, question count and rough length (AC17)", () => {
    expect(formatLobbySummary({ level: "junior", role: "backend", question_count: 3, duration_minutes: null })).toBe(
      "Junior Backend · 3 questions · about 10 min",
    );
  });

  it("says question in the singular for one", () => {
    expect(formatLobbySummary({ level: "senior", role: "frontend", question_count: 1, duration_minutes: null })).toBe(
      "Senior Frontend · 1 question · about 5 min",
    );
  });

  it("uses the chosen minutes instead of the estimate when there are some (T1 AC6, EC9)", () => {
    expect(formatLobbySummary({ level: "mid", role: "data", question_count: 6, duration_minutes: 10 })).toBe(
      "Mid-level Data · 6 questions · about 10 min",
    );
  });
});
