import { describe, expect, it } from "vitest";

import {
  DEFAULT_START_VALUES,
  ROLE_LABELS,
  ROLE_OPTIONS,
  ROLES,
} from "@/modules/interviews/constants";
import {
  answerRequestSchema,
  answerResponseSchema,
  customInterviewFormSchema,
  drillAttemptSchema,
  drillRequestSchema,
  drillSchema,
  feedbackSchema,
  historyOrderParamSchema,
  historySizeParamSchema,
  historySortParamSchema,
  interviewListSchema,
  interviewSchema,
  sessionParamSchema,
  startInterviewFormSchema,
  transcriptionResponseSchema,
  transcriptSchema,
} from "@/modules/interviews/schemas/interviews.schema";
import {
  emptyFeedback,
  feedback,
  feedbackQuestion,
  interviewListItem,
} from "@tests/helpers/interviews";

describe("history sort and size params", () => {
  it.each([
    ["10", 10],
    ["20", 20],
    ["50", 50],
  ])("?size=%s is %i rows (R2)", (raw, size) => {
    expect(historySizeParamSchema.parse(raw)).toBe(size);
  });

  it.each(["7", "0", "100", "abc", "", "020", "1e1"])(
    "rejects ?size=%j (R2, E1)",
    (raw) => {
      expect(historySizeParamSchema.safeParse(raw).success).toBe(false);
    },
  );

  it.each(["created_at", "role", "level", "interview_type", "status"])(
    "accepts ?sort=%s (R3)",
    (raw) => {
      expect(historySortParamSchema.parse(raw)).toBe(raw);
    },
  );

  it.each(["progress", "actions", "id", "Role", ""])(
    "rejects ?sort=%j (R3, E1)",
    (raw) => {
      expect(historySortParamSchema.safeParse(raw).success).toBe(false);
    },
  );

  it("accepts asc and desc only (R4, E1)", () => {
    expect(historyOrderParamSchema.parse("asc")).toBe("asc");
    expect(historyOrderParamSchema.parse("desc")).toBe("desc");
    expect(historyOrderParamSchema.safeParse("up").success).toBe(false);
  });
});

const issuesFor = (result: {
  success: boolean;
  error?: { issues: { path: PropertyKey[] }[] };
}) => result.error?.issues.map((issue) => issue.path.join(".")) ?? [];

/** A copy without the fields cuewise-be added for follow-ups, as an older backend would send it. */
const withoutQuestionKind = (value: object) =>
  Object.fromEntries(
    Object.entries(value).filter(
      ([key]) => key !== "question_kind" && key !== "main_number",
    ),
  );

const SESSION_ID = "0b7c2f4e-5d1a-4c3b-9e8f-1a2b3c4d5e6f";
const QUESTION_ID = "6f5e4d3c-2b1a-4f9e-8d7c-6b5a4f3e2d1c";

describe("startInterviewFormSchema", () => {
  const valid = { ...DEFAULT_START_VALUES, role: "backend", level: "junior" };

  it("accepts the defaults once a role and level are chosen", () => {
    expect(startInterviewFormSchema.safeParse(valid).success).toBe(true);
  });

  it("defaults to a mixed interview of 10 minutes with no role or level, without the résumé", () => {
    expect(DEFAULT_START_VALUES).toEqual({
      role: undefined,
      level: undefined,
      interview_type: "mixed",
      duration_minutes: 10,
      job_description: "",
      use_profile: false,
      show_format_hint: false,
    });
  });

  it("puts errors on role and level when they are missing", () => {
    const result = startInterviewFormSchema.safeParse(DEFAULT_START_VALUES);

    expect(issuesFor(result).sort()).toEqual(["level", "role"]);
  });

  it("rejects a role the backend doesn't know", () => {
    expect(
      issuesFor(startInterviewFormSchema.safeParse({ ...valid, role: "sre" })),
    ).toEqual(["role"]);
  });

  it.each(["designer", "qa", "devops"])("accepts the %s role", (role) => {
    expect(startInterviewFormSchema.safeParse({ ...valid, role }).success).toBe(
      true,
    );
  });

  it("has a label for every role the setup form offers", () => {
    expect(ROLE_OPTIONS.map((option) => option.value)).toEqual(ROLES);
    expect(ROLE_OPTIONS.every((option) => option.label.trim() !== "")).toBe(
      true,
    );
    expect(ROLE_LABELS).toMatchObject({
      designer: "UI/UX Designer",
      qa: "QA Engineer",
      devops: "DevOps Engineer",
    });
  });

  it.each([0, 7, 20, 10.5, "10", null])(
    "rejects %j minutes: only 5, 10 or 15 (T1 FR7)",
    (duration_minutes) => {
      expect(
        issuesFor(
          startInterviewFormSchema.safeParse({ ...valid, duration_minutes }),
        ),
      ).toEqual(["duration_minutes"]);
    },
  );

  it("puts an error on duration_minutes when no length is chosen (T1 FR7)", () => {
    const withoutMinutes = Object.fromEntries(
      Object.entries(valid).filter(([key]) => key !== "duration_minutes"),
    );

    expect(
      issuesFor(startInterviewFormSchema.safeParse(withoutMinutes)),
    ).toEqual(["duration_minutes"]);
  });

  it.each([5, 10, 15])("accepts %i minutes (T1 FR7)", (duration_minutes) => {
    expect(
      startInterviewFormSchema.safeParse({ ...valid, duration_minutes })
        .success,
    ).toBe(true);
  });

  it("never sends a question count: the form's output carries minutes only (T1 FR7)", () => {
    expect(
      startInterviewFormSchema.parse({ ...valid, question_count: 3 }),
    ).not.toHaveProperty("question_count");
  });

  it("rejects a job description over 2000 characters and accepts exactly 2000", () => {
    const tooLong = startInterviewFormSchema.safeParse({
      ...valid,
      job_description: "a".repeat(2001),
    });
    const atLimit = startInterviewFormSchema.safeParse({
      ...valid,
      job_description: "a".repeat(2000),
    });

    expect(issuesFor(tooLong)).toEqual(["job_description"]);
    expect(atLimit.success).toBe(true);
  });

  it("outputs exactly the request body, dropping a blank job description", () => {
    expect(
      startInterviewFormSchema.parse({ ...valid, job_description: "   " }),
    ).toEqual({
      role: "backend",
      level: "junior",
      interview_type: "mixed",
      duration_minutes: 10,
      use_profile: false,
      show_format_hint: false,
    });
  });

  it("sends use_profile as a real boolean: false by default, true when switched on (AC11, EC15, EC16)", () => {
    expect(startInterviewFormSchema.parse(valid).use_profile).toBe(false);
    expect(
      startInterviewFormSchema.parse({ ...valid, use_profile: true })
        .use_profile,
    ).toBe(true);
  });

  it.each(["true", 1, null])(
    "rejects a use_profile of %j: cuewise-be only takes a real boolean (AC11)",
    (use_profile) => {
      expect(
        issuesFor(
          startInterviewFormSchema.safeParse({ ...valid, use_profile }),
        ),
      ).toEqual(["use_profile"]);
    },
  );

  it("sends show_format_hint as a real boolean: false by default, true when switched on (AF3a AC6, EC2)", () => {
    expect(startInterviewFormSchema.parse(valid).show_format_hint).toBe(false);
    expect(
      startInterviewFormSchema.parse({ ...valid, show_format_hint: true })
        .show_format_hint,
    ).toBe(true);
  });

  it.each(["true", 1, null])(
    "rejects a show_format_hint of %j: cuewise-be only takes a real boolean (AF3a EC2)",
    (show_format_hint) => {
      expect(
        issuesFor(
          startInterviewFormSchema.safeParse({ ...valid, show_format_hint }),
        ),
      ).toEqual(["show_format_hint"]);
    },
  );

  it("trims a job description that has text", () => {
    expect(
      startInterviewFormSchema.parse({
        ...valid,
        job_description: "  Go and Postgres  ",
      }).job_description,
    ).toBe("Go and Postgres");
  });

  it("strips keys the backend would reject", () => {
    expect(
      startInterviewFormSchema.parse({ ...valid, status: "in_progress" }),
    ).not.toHaveProperty("status");
  });
});

describe("customInterviewFormSchema (C2 FR2 to FR5)", () => {
  const valid = {
    role: "backend",
    level: "junior",
    interview_type: "behavioral",
    questions:
      "1. Tell me about yourself\n- Why this role?\n\nHow do you handle conflict?",
  };
  const withQuestions = (questions: string) =>
    customInterviewFormSchema.safeParse({ ...valid, questions });
  const lines = (count: number, text = "Question") =>
    Array.from({ length: count }, () => text).join("\n");

  it("outputs exactly role, level, interview_type and the cleaned questions (AC2)", () => {
    expect(
      customInterviewFormSchema.parse({
        ...valid,
        job_description: "ignored",
        use_profile: true,
      }),
    ).toEqual({
      role: "backend",
      level: "junior",
      interview_type: "behavioral",
      questions: [
        "Tell me about yourself",
        "Why this role?",
        "How do you handle conflict?",
      ],
    });
  });

  it.each(["", "   \n\n ", "1.\n-\n•"])(
    "asks for at least one question when %j is pasted (EC1)",
    (questions) => {
      const result = withQuestions(questions);

      expect(issuesFor(result)).toEqual(["questions"]);
      expect(result.error?.issues[0].message).toBe(
        "Add at least one question.",
      );
    },
  );

  it("accepts 10 questions and refuses 11 (EC2)", () => {
    expect(withQuestions(lines(10)).success).toBe(true);
    const result = withQuestions(lines(11));

    expect(issuesFor(result)).toEqual(["questions"]);
    expect(result.error?.issues[0].message).toBe("Add at most 10 questions.");
  });

  it("accepts a 500 character line and names the position of a 501 character one (EC3)", () => {
    expect(withQuestions(`Short\n${"a".repeat(500)}`).success).toBe(true);
    const result = withQuestions(`Short\nShort\n${"a".repeat(501)}`);

    expect(result.error?.issues[0].message).toBe(
      "Question 3 is over 500 characters.",
    );
  });

  it("counts characters like the backend, so an emoji is one (EC3)", () => {
    expect(withQuestions("😀".repeat(500)).success).toBe(true);
    expect(withQuestions("😀".repeat(501)).success).toBe(false);
  });

  it("refuses a NUL character and names the position (EC4)", () => {
    const result = withQuestions("Fine\nBad \u0000 one");

    expect(result.error?.issues[0].message).toBe(
      "Question 2 has a character that can't be used.",
    );
  });

  it("never puts a question's text in an error message (privacy)", () => {
    const secret = "my secret question ".repeat(40);
    const messages =
      withQuestions(secret).error?.issues.map((issue) => issue.message) ?? [];

    expect(messages.join(" ")).not.toContain("secret");
  });

  it.each(["mixed", undefined, "other"])(
    "refuses the style %j (EC12)",
    (interview_type) => {
      expect(
        issuesFor(
          customInterviewFormSchema.safeParse({ ...valid, interview_type }),
        ),
      ).toEqual(["interview_type"]);
    },
  );

  it.each(["role", "level"])("refuses a missing %s (EC12)", (field) => {
    const body = Object.fromEntries(
      Object.entries(valid).filter(([key]) => key !== field),
    );

    expect(issuesFor(customInterviewFormSchema.safeParse(body))).toEqual([
      field,
    ]);
  });
});

describe("interviewSchema", () => {
  const response = {
    session: {
      id: SESSION_ID,
      role: "backend",
      level: "junior",
      interview_type: "mixed",
      question_count: 5,
      duration_minutes: null,
      job_description: null,
      use_profile: false,
      show_format_hint: false,
      mode: "generated",
      practice_style: "interview",
      drill_type: null,
      status: "in_progress",
      created_at: "2026-10-28T09:00:00Z",
    },
    current_question: {
      id: QUESTION_ID,
      position: 1,
      text: "Explain the difference between a process and a thread.",
      category: "technical",
      question_kind: "main",
      main_number: 1,
    },
  };

  it("parses a POST /interviews response", () => {
    expect(interviewSchema.parse(response)).toEqual(response);
  });

  it("reads the mode of a custom interview (C2 FR8)", () => {
    const custom = {
      ...response,
      session: { ...response.session, mode: "custom" },
    };

    expect(interviewSchema.parse(custom).session.mode).toBe("custom");
  });

  it("refuses a session without mode or with an unknown one (C2 FR8, EC27)", () => {
    const session = Object.fromEntries(
      Object.entries(response.session).filter(([key]) => key !== "mode"),
    );

    expect(
      issuesFor(interviewSchema.safeParse({ ...response, session })),
    ).toEqual(["session.mode"]);
    expect(
      issuesFor(
        interviewSchema.safeParse({
          ...response,
          session: { ...response.session, mode: "mixed" },
        }),
      ),
    ).toEqual(["session.mode"]);
  });

  it("keeps the minutes of a time-based interview (T1 FR6)", () => {
    const timed = {
      ...response,
      session: { ...response.session, question_count: 6, duration_minutes: 10 },
    };

    expect(interviewSchema.parse(timed).session.duration_minutes).toBe(10);
  });

  it("refuses a session that leaves duration_minutes out: null is how the backend says no minutes (T1 EC8)", () => {
    const session = Object.fromEntries(
      Object.entries(response.session).filter(
        ([key]) => key !== "duration_minutes",
      ),
    );

    expect(interviewSchema.safeParse({ ...response, session }).success).toBe(
      false,
    );
  });

  it("reads whether the interview uses the résumé (AC13, EC15)", () => {
    const resumeAware = {
      ...response,
      session: { ...response.session, use_profile: true },
    };
    expect(interviewSchema.parse(resumeAware).session.use_profile).toBe(true);
  });

  it("rejects a session without use_profile: cuewise-be always sends it", () => {
    const { use_profile: _omitted, ...session } = response.session;
    void _omitted;
    expect(interviewSchema.safeParse({ ...response, session }).success).toBe(
      false,
    );
  });

  it("reads whether the interview shows the format hint (AF3a AC6)", () => {
    const hinted = {
      ...response,
      session: { ...response.session, show_format_hint: true },
    };
    expect(interviewSchema.parse(hinted).session.show_format_hint).toBe(true);
  });

  it("rejects a session without show_format_hint: cuewise-be always sends it", () => {
    const { show_format_hint: _omitted, ...session } = response.session;
    void _omitted;
    expect(interviewSchema.safeParse({ ...response, session }).success).toBe(
      false,
    );
  });

  it("reads a question's type, and null when it is missing or null (AF3a AC7, EC6)", () => {
    const typed = (extra: object) => ({
      ...response,
      current_question: { ...response.current_question, ...extra },
    });
    expect(
      interviewSchema.parse(typed({ question_type: "hypothetical" }))
        .current_question?.question_type,
    ).toBe("hypothetical");
    expect(
      interviewSchema.parse(typed({ question_type: null })).current_question
        ?.question_type,
    ).toBeNull();
    expect(
      interviewSchema.parse(typed({})).current_question?.question_type ?? null,
    ).toBeNull();
  });

  it("turns a question type it does not know into null instead of failing the response (AF3a EC12)", () => {
    const parsed = interviewSchema.safeParse({
      ...response,
      current_question: {
        ...response.current_question,
        question_type: "riddle",
      },
    });
    expect(parsed.success).toBe(true);
    expect(parsed.data?.current_question?.question_type).toBeNull();
    expect(parsed.data?.current_question?.text).toBe(
      response.current_question.text,
    );
  });

  it("parses a follow-up as the current question", () => {
    const followUp = {
      ...response,
      current_question: {
        ...response.current_question,
        position: 2,
        question_kind: "follow_up",
        main_number: 1,
      },
    };

    expect(interviewSchema.parse(followUp)).toEqual(followUp);
  });

  it("rejects a question without question_kind or main_number (no silent defaults)", () => {
    const bare = withoutQuestionKind(response.current_question);

    expect(
      issuesFor(
        interviewSchema.safeParse({ ...response, current_question: bare }),
      ).sort(),
    ).toEqual([
      "current_question.main_number",
      "current_question.question_kind",
    ]);
  });

  it("rejects a question kind the backend doesn't send", () => {
    const result = interviewSchema.safeParse({
      ...response,
      current_question: {
        ...response.current_question,
        question_kind: "probe",
      },
    });

    expect(issuesFor(result)).toEqual(["current_question.question_kind"]);
  });

  it("rejects a non-UUID session id and an unknown role", () => {
    const result = interviewSchema.safeParse({
      ...response,
      session: { ...response.session, id: "42", role: "sre" },
    });

    expect(issuesFor(result).sort()).toEqual(["session.id", "session.role"]);
  });

  it("parses a completed interview, which has no current question", () => {
    const completed = {
      session: { ...response.session, status: "completed" },
      current_question: null,
    };

    expect(interviewSchema.parse(completed)).toEqual(completed);
  });
});

describe("answerRequestSchema", () => {
  it("outputs exactly the POST /messages body with the answer trimmed", () => {
    expect(
      answerRequestSchema.parse({
        question_id: QUESTION_ID,
        answer: "  I would use a queue.  ",
        extra: 1,
      }),
    ).toEqual({
      question_id: QUESTION_ID,
      answer: "I would use a queue.",
    });
  });

  it.each(["", "   ", "a".repeat(2001)])(
    "rejects an answer the backend would reject (%#)",
    (answer) => {
      expect(
        issuesFor(
          answerRequestSchema.safeParse({ question_id: QUESTION_ID, answer }),
        ),
      ).toEqual(["answer"]);
    },
  );

  it("says why an empty or too-long answer can't be sent", () => {
    const messages = (answer: string) =>
      answerRequestSchema
        .safeParse({ question_id: QUESTION_ID, answer })
        .error?.issues.map((issue) => issue.message);

    expect(messages("   ")).toEqual(["Record an answer first"]);
    expect(messages("a".repeat(2001))).toEqual([
      "Keep it under 2000 characters",
    ]);
  });

  it("accepts a 2000-character answer and rejects a non-UUID question id", () => {
    expect(
      answerRequestSchema.safeParse({
        question_id: QUESTION_ID,
        answer: "a".repeat(2000),
      }).success,
    ).toBe(true);
    expect(
      issuesFor(
        answerRequestSchema.safeParse({ question_id: "q1", answer: "Yes" }),
      ),
    ).toEqual(["question_id"]);
  });
});

describe("answerResponseSchema", () => {
  const session = {
    id: SESSION_ID,
    role: "frontend",
    level: "senior",
    interview_type: "technical",
    question_count: 2,
    duration_minutes: null,
    job_description: null,
    use_profile: false,
    show_format_hint: false,
    mode: "generated",
    practice_style: "interview",
    drill_type: null,
    status: "in_progress",
    created_at: "2026-10-28T09:00:00Z",
  };
  const reaction = {
    id: "019a2b3c-4d5e-7f60-8a9b-0c1d2e3f4a5b",
    text: "Thanks, that gives me a clear picture.",
  };

  it("parses a mid-interview answer with the next question", () => {
    const response = {
      session,
      reaction,
      current_question: {
        id: QUESTION_ID,
        position: 2,
        text: "How would you cache this?",
        category: "technical",
        question_kind: "main",
        main_number: 2,
      },
    };

    expect(answerResponseSchema.parse(response)).toEqual(response);
  });

  it("parses the final answer: completed session and no next question", () => {
    const response = {
      session: { ...session, status: "completed" },
      reaction,
      current_question: null,
    };

    expect(answerResponseSchema.parse(response)).toEqual(response);
  });

  it("rejects a response without a reaction", () => {
    expect(
      issuesFor(
        answerResponseSchema.safeParse({ session, current_question: null }),
      ),
    ).toEqual(["reaction"]);
  });

  it("accepts a null reaction (cuewise-be sends none when the next question is a follow-up)", () => {
    expect(
      answerResponseSchema.safeParse({
        session,
        reaction: null,
        current_question: null,
      }).success,
    ).toBe(true);
  });

  it("parses a follow-up turn: no reaction, a follow-up of the same main question next", () => {
    const response = {
      session,
      reaction: null,
      current_question: {
        id: QUESTION_ID,
        position: 2,
        text: "Which cache would you pick, and why?",
        category: "technical",
        question_kind: "follow_up",
        main_number: 1,
      },
    };

    expect(answerResponseSchema.parse(response)).toEqual(response);
  });
});

describe("sessionParamSchema", () => {
  it("accepts a UUID and rejects anything else", () => {
    expect(sessionParamSchema.safeParse(SESSION_ID).success).toBe(true);
    expect(sessionParamSchema.safeParse("abc").success).toBe(false);
  });
});

describe("transcriptSchema", () => {
  const answerId = "019a2b3c-4d5e-7f60-8a9b-0c1d2e3f4a5b";
  const reactionId = "019a2b3c-4d5e-7f60-8a9b-0c1d2e3f4a5c";
  const question = {
    id: QUESTION_ID,
    question_id: QUESTION_ID,
    position: 1,
    role: "interviewer",
    kind: "question",
    text: "Tell me about a time you disagreed with a teammate.",
    created_at: "2026-10-30T09:00:00Z",
    question_kind: "main",
    main_number: 1,
  };
  const answer = {
    id: answerId,
    question_id: QUESTION_ID,
    position: 1,
    role: "candidate",
    kind: "answer",
    text: "We talked it through.",
    created_at: "2026-10-30T09:01:00Z",
    question_kind: "main",
    main_number: 1,
  };
  const reaction = {
    ...answer,
    id: reactionId,
    role: "interviewer",
    kind: "reaction",
    text: "Thanks for sharing that.",
  };

  it("parses GET /interviews/{id}/messages: a question, its answer and the reaction", () => {
    const payload = { items: [question, answer, reaction] };

    expect(transcriptSchema.parse(payload)).toEqual(payload);
  });

  it("parses a question with no created_at (cuewise-be stores questions when the interview starts)", () => {
    expect(
      transcriptSchema.safeParse({ items: [{ ...question, created_at: null }] })
        .success,
    ).toBe(true);
  });

  it("rejects a kind or role the backend doesn't send", () => {
    expect(
      issuesFor(
        transcriptSchema.safeParse({
          items: [{ ...answer, kind: "feedback" }],
        }),
      ),
    ).toEqual(["items.0.kind"]);
    expect(
      issuesFor(
        transcriptSchema.safeParse({ items: [{ ...answer, role: "system" }] }),
      ),
    ).toEqual(["items.0.role"]);
  });

  it("parses a follow-up thread: main question and answer with no reaction, then the follow-up", () => {
    const followUp = {
      ...question,
      id: answerId,
      question_id: answerId,
      position: 2,
      question_kind: "follow_up",
    };
    const payload = { items: [question, answer, followUp] };

    expect(transcriptSchema.parse(payload)).toEqual(payload);
  });

  it("rejects an item without question_kind or main_number, or with an unknown question kind", () => {
    const bare = withoutQuestionKind(answer);

    expect(
      issuesFor(transcriptSchema.safeParse({ items: [bare] })).sort(),
    ).toEqual(["items.0.main_number", "items.0.question_kind"]);
    expect(
      issuesFor(
        transcriptSchema.safeParse({
          items: [{ ...answer, question_kind: "probe" }],
        }),
      ),
    ).toEqual(["items.0.question_kind"]);
  });

  it("rejects a response without items", () => {
    expect(issuesFor(transcriptSchema.safeParse({}))).toEqual(["items"]);
  });
});

describe("transcriptionResponseSchema", () => {
  it("accepts the transcript text (voice AC14)", () => {
    expect(
      transcriptionResponseSchema.parse({ text: "I would add an index." }),
    ).toEqual({
      text: "I would add an index.",
    });
  });

  it.each([[{}], [{ text: null }], [{ text: 42 }]])("rejects %j", (body) => {
    expect(issuesFor(transcriptionResponseSchema.safeParse(body))).toEqual([
      "text",
    ]);
  });

  it("drops unknown keys", () => {
    expect(
      transcriptionResponseSchema.parse({ text: "ok", model: "nova-3" }),
    ).toEqual({ text: "ok" });
  });
});

describe("interviewListSchema", () => {
  const page = {
    items: [interviewListItem(), interviewListItem({ status: "abandoned" })],
    total: 12,
    limit: 10,
    offset: 0,
  };

  it("accepts a page of GET /interviews (history AC2)", () => {
    expect(interviewListSchema.parse(page)).toEqual(page);
  });

  it("accepts an empty page", () => {
    expect(
      interviewListSchema.parse({ items: [], total: 0, limit: 10, offset: 0 })
        .items,
    ).toEqual([]);
  });

  it("rejects an unknown status rather than rendering it (history EC10)", () => {
    const body = {
      ...page,
      items: [interviewListItem({ status: "paused" as never })],
    };

    expect(issuesFor(interviewListSchema.safeParse(body))).toEqual([
      "items.0.status",
    ]);
  });

  it.each(["total", "items"])(
    "rejects a page without %s (history EC10)",
    (field) => {
      const body = Object.fromEntries(
        Object.entries(page).filter(([key]) => key !== field),
      );

      expect(issuesFor(interviewListSchema.safeParse(body))).toEqual([field]);
    },
  );

  it("reads the mode of each row and refuses a row without it (C2 FR8, EC27)", () => {
    const row = Object.fromEntries(
      Object.entries(interviewListItem()).filter(([key]) => key !== "mode"),
    );

    expect(
      interviewListSchema.parse({
        ...page,
        items: [interviewListItem({ mode: "custom" })],
      }).items[0].mode,
    ).toBe("custom");
    expect(
      issuesFor(interviewListSchema.safeParse({ ...page, items: [row] })),
    ).toEqual(["items.0.mode"]);
  });

  it("rejects a row without answered_count", () => {
    const row = Object.fromEntries(
      Object.entries(interviewListItem()).filter(
        ([key]) => key !== "answered_count",
      ),
    );

    expect(
      issuesFor(interviewListSchema.safeParse({ ...page, items: [row] })),
    ).toEqual(["items.0.answered_count"]);
  });

  it("accepts the timestamps cuewise-be sends and rejects one that isn't a date (history EC10)", () => {
    const at = (created_at: string) =>
      interviewListSchema.safeParse({
        ...page,
        items: [interviewListItem({ created_at })],
      });

    expect(at("2026-11-04T18:39:33.167367Z").success).toBe(true);
    expect(at("2026-11-04T18:39:33.167367+00:00").success).toBe(true);
    expect(issuesFor(at("yesterday"))).toEqual(["items.0.created_at"]);
  });
});

describe("feedbackSchema (GET and POST /interviews/{id}/feedback)", () => {
  const withQuestion = (overrides: Parameters<typeof feedbackQuestion>[0]) =>
    feedback({ questions: [feedbackQuestion(overrides)] });

  it("parses a generated feedback with scores, notes and evidence (AC4, AC5)", () => {
    expect(feedbackSchema.parse(feedback())).toEqual(feedback());
  });

  it("parses the not-enough-answers result: no overall, no questions (EC19)", () => {
    const insufficient = feedback({
      enough_evidence: false,
      overall: null,
      questions: [],
      strengths: [],
      improvements: [],
      next_steps: [],
    });

    expect(feedbackSchema.safeParse(insufficient).success).toBe(true);
  });

  it.each(["generating", "failed"] as const)(
    "parses a %s row with nothing in it yet",
    (status) => {
      expect(feedbackSchema.safeParse(emptyFeedback(status)).success).toBe(
        true,
      );
    },
  );

  it("accepts a question that only has its own category's four criteria (EC23)", () => {
    const technical = withQuestion({
      category: "technical",
      scores: { correctness: 5, depth: 1, trade_offs: 2, clarity: 3 },
    });

    expect(feedbackSchema.safeParse(technical).success).toBe(true);
  });

  it("accepts a question with no note and no evidence (EC21, EC22)", () => {
    expect(
      feedbackSchema.safeParse(withQuestion({ note: null, evidence: [] }))
        .success,
    ).toBe(true);
  });

  it("accepts the criteria of typed questions in scores and evidence (AF2, EC14)", () => {
    const hypothetical = withQuestion({
      scores: { structure: 4, judgment: 5, trade_offs: 3, clarity: 4 },
      evidence: [
        {
          criterion: "judgment",
          quote: "I would roll back first",
          reason: "Safe first step",
        },
      ],
    });
    const opinion = withQuestion({
      scores: { structure: 3, reasoning: 4, example: 2, clarity: 4 },
    });

    expect(feedbackSchema.safeParse(hypothetical).success).toBe(true);
    expect(feedbackSchema.safeParse(opinion).success).toBe(true);
  });

  it("rejects an unknown criterion in the scores or the evidence (EC20)", () => {
    const inScores = withQuestion({
      scores: { structure: 3, charisma: 4 } as never,
    });
    const inEvidence = withQuestion({
      evidence: [
        {
          criterion: "charisma" as never,
          quote: "I set up the meeting myself",
          reason: "x",
        },
      ],
    });

    expect(feedbackSchema.safeParse(inScores).success).toBe(false);
    expect(feedbackSchema.safeParse(inEvidence).success).toBe(false);
  });

  it.each([0, 6, 3.5])("rejects the score %s (EC20)", (score) => {
    expect(
      feedbackSchema.safeParse(withQuestion({ scores: { structure: score } }))
        .success,
    ).toBe(false);
  });

  it("rejects an unknown status or category (EC20)", () => {
    expect(
      feedbackSchema.safeParse(feedback({ status: "queued" as never })).success,
    ).toBe(false);
    expect(
      feedbackSchema.safeParse(withQuestion({ category: "design" as never }))
        .success,
    ).toBe(false);
  });
});

describe("feedbackSchema format breakdown (AF3, AC15)", () => {
  const typed = {
    question_type: "hypothetical",
    format_parts: [
      {
        part: "approach",
        label: "Approach",
        state: "present",
        quote: "I would first look at the error rate",
        note: null,
      },
      {
        part: "validation",
        label: "Validation",
        state: "missing",
        quote: null,
        note: "The answer does not say how you would check it worked.",
      },
      {
        part: "steps",
        label: "Steps",
        state: "not_confirmed",
        quote: null,
        note: null,
      },
    ],
    lens_tip: null,
  } as const;
  const parse = (extra: Record<string, unknown>) =>
    feedbackSchema.safeParse(
      feedback({ questions: [{ ...feedbackQuestion(), ...extra } as never] }),
    );

  it("parses a question with the type, its parts and the tip", () => {
    const result = parse({ ...typed, lens_tip: "Name the obstacle you met." });

    expect(result.success).toBe(true);
    expect(
      result.data?.questions[0]?.format_parts?.map((p) => p.state),
    ).toEqual(["present", "missing", "not_confirmed"]);
    expect(result.data?.questions[0]?.lens_tip).toBe(
      "Name the obstacle you met.",
    );
  });

  it("parses a question without the new fields (feedback from before AF3)", () => {
    expect(feedbackSchema.safeParse(feedback()).success).toBe(true);
  });

  it("parses nulls for an untyped question", () => {
    expect(
      parse({ question_type: null, format_parts: null, lens_tip: null })
        .success,
    ).toBe(true);
  });

  it("rejects an unknown part state, part or question type", () => {
    const badState = {
      ...typed,
      format_parts: [{ ...typed.format_parts[0], state: "maybe" }],
    };
    const badPart = {
      ...typed,
      format_parts: [{ ...typed.format_parts[0], part: "banana" }],
    };

    expect(parse(badState).success).toBe(false);
    expect(parse(badPart).success).toBe(false);
    expect(parse({ ...typed, question_type: "riddle" }).success).toBe(false);
  });
});

describe("drill schemas (AF4b)", () => {
  const session = (overrides: Record<string, unknown> = {}) => ({
    id: SESSION_ID,
    role: "backend",
    level: "junior",
    interview_type: "technical",
    question_count: 3,
    duration_minutes: null,
    job_description: null,
    use_profile: false,
    show_format_hint: false,
    mode: "generated",
    practice_style: "drill",
    drill_type: "hypothetical",
    status: "in_progress",
    created_at: "2026-12-20T09:00:00Z",
    ...overrides,
  });
  const question = {
    id: QUESTION_ID,
    position: 1,
    text: "How would you find why a page got slow?",
    category: "technical",
    question_type: "hypothetical",
    question_kind: "main",
    main_number: 1,
  };
  const present = {
    part: "approach",
    label: "Approach",
    state: "present",
    quote: "I would look at the slowest request first",
    note: null,
  };
  const missing = {
    part: "validation",
    label: "Validation",
    state: "missing",
    quote: null,
    note: "The answer does not say how you would check it worked.",
  };

  it("reads the practice style and drill type of a session (AC1)", () => {
    const drill = interviewSchema.parse({
      session: session(),
      current_question: question,
    });
    const interview = interviewSchema.parse({
      session: session({ practice_style: "interview", drill_type: null }),
      current_question: question,
    });

    expect([drill.session.practice_style, drill.session.drill_type]).toEqual([
      "drill",
      "hypothetical",
    ]);
    expect([
      interview.session.practice_style,
      interview.session.drill_type,
    ]).toEqual(["interview", null]);
  });

  it("refuses a session without a practice style or with an unknown one", () => {
    const without = Object.fromEntries(
      Object.entries(session()).filter(([key]) => key !== "practice_style"),
    );

    expect(
      issuesFor(
        interviewSchema.safeParse({
          session: without,
          current_question: question,
        }),
      ),
    ).toEqual(["session.practice_style"]);
    expect(
      issuesFor(
        interviewSchema.safeParse({
          session: session({ practice_style: "quiz" }),
          current_question: question,
        }),
      ),
    ).toEqual(["session.practice_style"]);
  });

  it("reads the practice style and drill type of a history row (AC14)", () => {
    const page = {
      items: [
        interviewListItem({ practice_style: "drill", drill_type: "story" }),
      ],
      total: 1,
      limit: 10,
      offset: 0,
    };
    const row = interviewListSchema.parse(page).items[0];

    expect([row.practice_style, row.drill_type]).toEqual(["drill", "story"]);
  });

  it("parses a marked attempt with the previous parts (AC7, AC9)", () => {
    const reply = drillAttemptSchema.parse({
      attempt_number: 2,
      attempts_left: 1,
      marked: true,
      parts: [present, missing],
      tip: "The answer does not say how you would check it worked.",
      previous_parts: [
        { ...present, state: "missing", quote: null, note: "x" },
      ],
    });

    expect(reply.parts?.map((p) => p.state)).toEqual(["present", "missing"]);
    expect(reply.previous_parts?.[0].state).toBe("missing");
  });

  it("parses an unmarked attempt with no parts, tip or previous parts (AC8, EC5)", () => {
    const reply = drillAttemptSchema.parse({
      attempt_number: 1,
      attempts_left: 2,
      marked: false,
      parts: null,
      tip: null,
      previous_parts: null,
    });

    expect([reply.marked, reply.parts, reply.tip]).toEqual([false, null, null]);
  });

  it("keeps a part that could not be confirmed as its own state (EC17)", () => {
    const reply = drillAttemptSchema.parse({
      attempt_number: 1,
      attempts_left: 2,
      marked: true,
      parts: [{ ...present, state: "not_confirmed", quote: null }],
      tip: null,
      previous_parts: null,
    });

    expect(reply.parts?.[0].state).toBe("not_confirmed");
  });

  it("parses a drill in progress with its attempts (AC13)", () => {
    const read = drillSchema.parse({
      session: session(),
      current_question: question,
      questions: [
        {
          question,
          attempts: [
            { attempt_number: 1, marked: true, parts: [present], tip: null },
          ],
          best_attempt: 1,
          attempts_left: 2,
        },
      ],
    });

    expect(read.questions[0].attempts[0].parts?.[0].part).toBe("approach");
    expect(read.questions[0].attempts_left).toBe(2);
  });

  it("parses a completed drill whose question has no checked attempt (AC12, EC16)", () => {
    const read = drillSchema.parse({
      session: session({ status: "completed" }),
      current_question: null,
      questions: [
        {
          question,
          attempts: [
            { attempt_number: 1, marked: false, parts: null, tip: null },
          ],
          best_attempt: null,
          attempts_left: 0,
        },
      ],
    });

    expect(read.current_question).toBeNull();
    expect(read.questions[0].best_attempt).toBeNull();
  });

  it("builds the start body from role, level and type only (AC1)", () => {
    expect(
      drillRequestSchema.parse({
        role: "backend",
        level: "junior",
        drill_type: "story",
        job_description: "ignored",
      }),
    ).toEqual({ role: "backend", level: "junior", drill_type: "story" });
    expect(
      drillRequestSchema.safeParse({
        role: "backend",
        level: "junior",
        drill_type: "riddle",
      }).success,
    ).toBe(false);
  });
});
