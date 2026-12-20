import type {
  InterviewListParams,
  MicCheck,
  RoomPhase,
} from "./types/interviews.types";

export const INTERVIEWS_ROUTE = "/interviews";
export const HISTORY_ROUTE = "/history";

// Mirrors cuewise-be app/modules/interviews/interviews_constants.py; keep both in step.
export const ROLES = [
  "frontend",
  "backend",
  "fullstack",
  "mobile",
  "data",
  "designer",
  "qa",
  "devops",
] as const;
export const LEVELS = ["intern", "junior", "mid", "senior"] as const;
export const INTERVIEW_TYPES = ["technical", "behavioral", "mixed"] as const;
export const QUESTION_CATEGORIES = ["technical", "behavioral"] as const;
/** A main question counts toward `question_count`; a follow-up digs into the answer to its main question. */
export const QUESTION_KINDS = ["main", "follow_up"] as const;
export const SESSION_STATUSES = [
  "in_progress",
  "abandoned",
  "completed",
] as const;
/** How an interview was made: from generated questions, or from the candidate's own (cuewise-be `InterviewMode`; keep in step). */
export const INTERVIEW_MODES = ["generated", "custom"] as const;
/** What a session is for (cuewise-be `PracticeStyle`; keep in step): a realistic interview, or a one-format drill (AF4a). */
export const PRACTICE_STYLES = ["interview", "drill"] as const;
export const CUSTOM_MODE_LABEL = "Custom";
/** Who said a transcript line, and what it is (GET /interviews/{id}/messages). */
export const TRANSCRIPT_ROLES = ["interviewer", "candidate"] as const;
export const TRANSCRIPT_KINDS = ["question", "answer", "reaction"] as const;
/** What a streamed answer turn is doing (cuewise-be `TurnPhase`). */
export const TURN_PHASES = ["received", "deciding", "writing"] as const;

export const JOB_DESCRIPTION_MAX_LENGTH = 2000;
export const ANSWER_MAX_LENGTH = 2000;

/** cuewise-be's 409 codes for an answer to a question that is no longer current: the screen resyncs with GET. */
export const RESYNC_ERROR_CODES = [
  "QUESTION_NOT_CURRENT",
  "SESSION_NOT_IN_PROGRESS",
] as const;

export const RESYNC_MESSAGE =
  "This question was already answered. Showing where you are now.";

/** Shown while the interviewer replies; one is picked at random per answer. Neutral: never hints at quality. */
export const INTERVIEWER_THINKING_LABELS = [
  "Thinking…",
  "Reading your answer…",
  "Considering your answer…",
  "Taking notes…",
  "Mulling it over…",
  "Preparing the next question…",
] as const;
export const INTERVIEWER_SLOW_LABEL = "Still thinking…";
/** Used instead of a random label when answering the last question (there is no next question to prepare). */
export const INTERVIEWER_WRAP_UP_LABEL = "Wrapping up…";

export const THINKING_SLOW_AFTER_MS = 5000;

/** The caption above a follow-up, where a main question shows "Question N of M". */
export const FOLLOW_UP_CAPTION = "Follow-up";

export const TRANSCRIPT_ERROR_MESSAGE = "Couldn't load the conversation.";
export const STALE_TRANSCRIPT_MESSAGE = "Couldn't load the latest question.";

/**
 * The whole streamed answer turn, browser side and in the /api forwarder: cuewise-be may spend up to 30s
 * (llm_total_budget_seconds) on it, and the turn is only saved at its end.
 */
export const ANSWER_TIMEOUT_MS = 45_000;
/** Starting adds a job-description summary (capped at 10s) before the first question's 30s LLM budget. */
export const START_TIMEOUT_MS = 60_000;
/**
 * Transcribing a recorded answer: cuewise-be gives Deepgram up to 20s (transcription_total_budget_seconds). The
 * forwarder waits a bit longer than that, and the browser longer still, so a slow request always ends with the
 * forwarder's clean 503 instead of whichever side happens to give up first.
 */
export const TRANSCRIBE_FORWARD_TIMEOUT_MS = 25_000;
export const TRANSCRIBE_TIMEOUT_MS = 30_000;
/**
 * Speaking an interviewer line: cuewise-be gives Deepgram Aura up to 10s (speech_total_budget_seconds; keep in step).
 * Same layering as transcription: the forwarder waits a bit longer, the browser longer still.
 */
export const SPEECH_FORWARD_TIMEOUT_MS = 12_000;
export const SPEECH_TIMEOUT_MS = 15_000;

/** Interviewer voice problems (the spec's messages). The line itself is always in the transcript, so none is fatal. */
export const SPEECH_UNAVAILABLE_MESSAGE =
  "Couldn't play the interviewer's voice. The question is in the transcript.";
export const SPEECH_RATE_LIMITED_MESSAGE =
  "Too many replays. Wait a moment and try again.";
/** The browser refused automatic playback (iOS without a fresh tap): a quiet hint, never an error toast (EC24). */
export const SPEECH_BLOCKED_HINT = "Tap replay to hear the question.";
/** Answer pressed without a usable microphone (EC1): the room still works, the candidate just can't answer yet. */
export const MIC_REQUIRED_MESSAGE =
  "Microphone access is blocked. Allow it in your browser settings to answer. You can still join and hear the questions.";
/** The lobby's other microphone problems: none of them blocks joining (EC1). */
export const MIC_UNAVAILABLE_MESSAGE =
  "Couldn't start the microphone. You can still join and hear the questions.";
export const MIC_UNSUPPORTED_MESSAGE =
  "This browser can't record audio. You can still join and hear the questions.";
/** The lobby's microphone problems, and why Answer is disabled in the room (EC1). */
export const MIC_CHECK_MESSAGES: Record<
  Exclude<MicCheck, "checking" | "ready">,
  string
> = {
  denied: MIC_REQUIRED_MESSAGE,
  "no-device": MIC_UNAVAILABLE_MESSAGE,
  failed: MIC_UNAVAILABLE_MESSAGE,
  unsupported: MIC_UNSUPPORTED_MESSAGE,
};

// --- Live call (docs/features/u8f-live-call-screen in cuewise-be) ---

/** The token call is a small POST; cuewise-be answers in milliseconds, so a slow one is a failure. */
export const LIVE_TOKEN_TIMEOUT_MS = 15_000;
/** Wait shown for a 429 whose Retry-After is missing or unreadable (cuewise-be's limit window is a minute). */
export const LIVE_TOKEN_DEFAULT_RETRY_SECONDS = 60;
/** The longest wait a 429's `Retry-After` can put on "Join live" (a bad header must not lock it for hours). */
export const LIVE_TOKEN_MAX_RETRY_SECONDS = 600;
/** How long a connected call waits for the interviewer's agent before offering Retry (EC8). 45 s, not 15: on LiveKit
 * Cloud's free plan an idle agent sleeps, and waking it (container start, app load) can take longer than 15 s. */
export const LIVE_AGENT_WAIT_MS = 45_000;

/** Token refusals (EC3–EC6). Backend text is never shown; a 429 builds its message from the wait. */
export const LIVE_TOKEN_MESSAGES = {
  notFound: "We couldn't find this interview.",
  notInProgress: "This interview is no longer in progress.",
  unavailable:
    "Live voice isn't available right now. You can still join with Join now.",
} as const;
export const liveRateLimitedMessage = (seconds: number) =>
  `Too many attempts. Try again in ${seconds} s.`;

export const LIVE_JOIN_LABEL = "Join live";
export const LIVE_HEADPHONES_NOTE =
  "Headphones required: the interviewer can hear your speakers.";
export const LIVE_CAPTIONS_LABEL = "Captions";
/** The live call's microphone toggle (pressed = muted), next to `CONTROL_LABELS.mute` for the interviewer. */
export const LIVE_MIC_LABEL = "Mute microphone";
/** The transcript panel before the interviewer has said anything (EC9). */
export const LIVE_CAPTIONS_EMPTY =
  "Captions appear here once the interviewer starts.";
export const LIVE_CAPTION_SPEAKERS = {
  you: "You",
  interviewer: "Interviewer",
} as const;

/** The call screen's status line while a call is being set up or running (agent states come from LiveKit). */
export const LIVE_STATUS_LABELS = {
  "checking-mic": "Checking your microphone…",
  "fetching-token": "Getting ready…",
  connecting: "Connecting…",
  "waiting-agent": "Waiting for the interviewer…",
  reconnecting: "Reconnecting…",
} as const;
export const LIVE_AGENT_STATE_LABELS = {
  listening: "The interviewer is listening",
  thinking: "The interviewer is thinking…",
  speaking: "The interviewer is speaking",
} as const;
export const LIVE_AGENT_JOINED_LABEL = "The interviewer has joined";

/** A call that ended on its own (EC8, EC9, EC11, EC16): what happened, and the one action that starts over. */
export const LIVE_ENDED_COPY = {
  "no-agent": { title: "The interviewer didn't join.", action: "Retry" },
  "other-tab": {
    title: "You joined this interview from another tab.",
    action: "Use this tab",
  },
  dropped: { title: "The call dropped.", action: "Rejoin" },
  "mic-lost": { title: "Your microphone stopped.", action: "Rejoin" },
} as const;
export const LIVE_LEAVE_LABEL = "Leave";
/** U8c3: offered on the "interviewer didn't join" screen; opens the record-and-send room on the same interview. */
export const LIVE_FALLBACK_LABEL = "Continue with voice answers";
export const LIVE_FALLBACK_FAILED_MESSAGE =
  "We couldn't load your interview. Try again.";
export const LIVE_BACK_LABEL = "Back to interview";

/** What the room's one live region announces on each turn change (spec, Accessibility); empty means stay quiet. */
export const ROOM_STATUS_LABELS: Record<RoomPhase, string> = {
  lobby: "",
  speaking: "Interviewer speaking",
  "your-turn": "Your turn",
  recording: "Recording",
  transcribing: "Transcribing…",
  review: "Review your answer",
  thinking: "Interviewer is thinking…",
  closed: "",
};

/** A recording stops by itself here (cuewise-be rejects a reported duration over 125 s). */
export const RECORDING_MAX_SECONDS = 120;

// --- Room polish: lobby, stage and control bar copy (docs/features/interview-room-polish) ---

/** The lobby's rough length: minutes allowed per question (see `estimateMinutes`). */
export const MINUTES_PER_QUESTION = 3;
export const LOBBY_TIP = "Answer out loud, like a real interview.";
/** The lobby's mic test: how long it listens, and what it says. */
export const MIC_TEST_SECONDS = 10;
export const MIC_TEST_LABEL = "Test microphone";
export const MIC_TEST_LISTENING = "Say something…";
export const MIC_TEST_HEARD = "We heard you. Your microphone works.";
export const MIC_TEST_NOT_HEARD =
  "We couldn't hear you. Check your microphone.";
/** Said once in the room's status region after 3 s of silence while recording (spec AC4). */
export const SILENCE_HINT = "We can't hear you. Check your microphone.";
/** The control bar's names: each icon button's accessible name and its tooltip are the same text (spec AC1). */
export const CONTROL_LABELS = {
  camera: "Camera",
  mute: "Mute interviewer",
  replay: "Replay question",
  cancel: "Cancel recording",
  end: "End interview",
  transcript: "Transcript",
  shortcuts: "Keyboard shortcuts",
} as const;
/** The shortcuts help popover (spec AC13). */
export const ROOM_SHORTCUTS = [
  { keys: ["Space"], action: "Start or stop recording" },
  { keys: ["Esc"], action: "Cancel recording" },
  { keys: ["Ctrl", "Enter"], action: "Send your answer" },
] as const;

/**
 * cuewise-be's error codes for POST /interviews/{id}/transcriptions (interviews_route + core/errors.py; keep in step),
 * with what the candidate sees for each. Anything else (no response, 503, unknown) shows the unavailable message.
 */
export const TRANSCRIPTION_UNAVAILABLE_MESSAGE =
  "Voice answers aren't available right now. You can type your answer.";
export const RECORDING_FAILED_MESSAGE =
  "Couldn't process that recording. Try again.";
export const TRANSCRIPTION_ERROR_MESSAGES: Record<string, string> = {
  NO_SPEECH: "Didn't catch that. Try again.",
  AUDIO_TOO_LONG: "Recordings are limited to 2 minutes.",
  RATE_LIMITED: "Too many recordings. Wait a moment and try again.",
  AUDIO_TOO_LARGE: RECORDING_FAILED_MESSAGE,
  UNSUPPORTED_AUDIO: RECORDING_FAILED_MESSAGE,
  TRANSCRIPTION_UNAVAILABLE: TRANSCRIPTION_UNAVAILABLE_MESSAGE,
};

/** Shown for recording problems before anything is uploaded (device problems: `DEVICE_ERROR_MESSAGES` in lib/media). */
export const EMPTY_RECORDING_MESSAGE = TRANSCRIPTION_ERROR_MESSAGES.NO_SPEECH;
export const RECORDING_LIMIT_MESSAGE =
  TRANSCRIPTION_ERROR_MESSAGES.AUDIO_TOO_LONG;

/** A send with no response: the backend may still have saved it, so this never claims the answer was lost. */
export const UNCONFIRMED_SEND_MESSAGE =
  "We couldn't confirm your answer was sent. Check the conversation before sending again.";
export const START_TIMEOUT_MESSAGE =
  "Starting the interview took too long. Please try again.";
/** cuewise-be's 409 codes on POST /interviews that the form treats specially (keep in step: app/core/errors.py). */
export const START_ERROR_CODES = {
  profileRequired: "PROFILE_REQUIRED",
} as const;

// --- Job description import (setup form): cuewise-be POST /interviews/job-url and /job-text (Slice 8b) ---

/** cuewise-be limits (keep in step): `JOB_URL_MAX_LENGTH` and `JOB_PASTE_MAX_CHARS` in interviews_constants.py. */
export const JOB_URL_MAX_LENGTH = 2048;
export const JOB_PASTE_MAX_CHARS = 1_000_000;
/** cuewise-be error codes (keep in step). Their messages are written for the candidate, so they are shown as-is. */
export const JOB_URL_ERROR_CODES = [
  "JOB_URL_UNREACHABLE",
  "JOB_URL_UNREADABLE",
] as const;
export const JOB_TEXT_ERROR_CODE = "JOB_TEXT_UNREADABLE";
export const JOB_PASTE_FORMATS = ["html", "text"] as const;

export const JOB_IMPORT_FAILED_MESSAGE =
  "Couldn't import the job description. Try again or paste it.";
export const JOB_IMPORT_TRUNCATED_MESSAGE =
  "Shortened to fit. Review and edit.";
export const JOB_IMPORT_REPLACED_MESSAGE = "Job description replaced";
export const JOB_LINK_LABEL = "Posting link";
export const JOB_LINK_PLACEHOLDER = "https://…";
export const JOB_LINK_ACTION_LABEL = "Import";
export const JOB_LINK_DESCRIPTION =
  "Paste a link to a job posting. If the site doesn't allow it, open the posting, select all, copy, and paste it into the box below.";
export const JOB_DESCRIPTION_PLACEHOLDER =
  "Paste the job posting here (you can paste the whole page)";

/** The setup form's "Your résumé" card (Slice 8d): the toggle and why it may be unavailable. */
export const SETUP_RESUME_COPY = {
  toggleLabel: "Use my résumé",
  checking: "Checking for your résumé…",
  checkFailed:
    "We couldn't check for your résumé right now. You can still start without it.",
  missing: "Upload your résumé first to use this option.",
  uploadLink: "Go to Résumé",
} as const;

/** The setup screen's blocking loading overlay: what the candidate is waiting for. */
export const SETUP_LOADING_COPY = {
  start: {
    title: "Starting your interview…",
    description: "Preparing your first question. This can take a few seconds.",
  },
  importLink: {
    title: "Importing the job posting…",
    description: "Reading the posting from the link.",
  },
  importPaste: {
    title: "Cleaning up your paste…",
    description: "Keeping the job posting and dropping the rest of the page.",
  },
} as const;

export const ROLE_LABELS: Record<(typeof ROLES)[number], string> = {
  frontend: "Frontend",
  backend: "Backend",
  fullstack: "Full-stack",
  mobile: "Mobile",
  data: "Data",
  designer: "UI/UX Designer",
  qa: "QA Engineer",
  devops: "DevOps Engineer",
};

export const LEVEL_LABELS: Record<(typeof LEVELS)[number], string> = {
  intern: "Intern",
  junior: "Junior",
  mid: "Mid-level",
  senior: "Senior",
};

export const INTERVIEW_TYPE_LABELS: Record<
  (typeof INTERVIEW_TYPES)[number],
  string
> = {
  technical: "Technical",
  behavioral: "Behavioral",
  mixed: "Mixed",
};

export const ROLE_OPTIONS = ROLES.map((value) => ({
  value,
  label: ROLE_LABELS[value],
}));
export const LEVEL_OPTIONS = LEVELS.map((value) => ({
  value,
  label: LEVEL_LABELS[value],
}));

export const INTERVIEW_TYPE_OPTIONS = [
  {
    value: "technical",
    label: "Technical",
    description: "Concepts, problem solving and system design.",
  },
  {
    value: "behavioral",
    label: "Behavioral",
    description: "Teamwork, ownership and past experience.",
  },
  {
    value: "mixed",
    label: "Mixed",
    description: "A balance of both, like most real interviews.",
  },
] as const satisfies readonly {
  value: (typeof INTERVIEW_TYPES)[number];
  label: string;
  description: string;
}[];

/** The lengths the setup form offers; cuewise-be turns the minutes into a number of main questions (keep in step). */
export const DURATION_MINUTES = [5, 10, 15] as const;
export const DURATION_MINUTES_OPTIONS = DURATION_MINUTES.map((value) => ({
  value,
  label: `${value} min`,
}));

/** The setup form's "Answer format" card (AF3a): a per-interview switch for the format card shown in Join now and in the live call. */
export const SETUP_FORMAT_HINT_COPY = {
  title: "Answer format",
  description:
    "See which kind of question it is and the parts a good answer has.",
  toggleLabel: "Show the format while I answer",
  toggleDescription:
    "A small card next to each question names its type and the parts to cover, in Join now and in the live call.",
} as const;

/** Role and level start unset so the user makes a deliberate choice. The résumé is opt-in for every interview. */
export const DEFAULT_START_VALUES = {
  role: undefined,
  level: undefined,
  interview_type: "mixed",
  duration_minutes: 10,
  job_description: "",
  use_profile: false,
  show_format_hint: false,
} as const;

// --- Custom Interviewer (/custom-interviewer): the candidate's own questions, cuewise-be POST /interviews/custom (C2) ---

export const CUSTOM_INTERVIEWER_ROUTE = "/custom-interviewer";
/** cuewise-be limits (keep in step): `MAX_QUESTION_COUNT` and `CUSTOM_QUESTION_MAX_LENGTH` in interviews_constants.py. */
export const CUSTOM_QUESTIONS_MAX = 10;
export const CUSTOM_QUESTION_MAX_LENGTH = 500;

export const CUSTOM_INTERVIEW_COPY = {
  questionsLabel: "Your questions",
  questionsDescription:
    "One question per line. Numbers and bullets at the start of a line are removed.",
  questionsPlaceholder:
    "Tell me about yourself\nWhy do you want this role?\nDescribe a project you are proud of",
  start: "Start custom interview",
  starting: "Starting…",
  /** A 422 on `questions`: cuewise-be's text names a rule or an index, so the form shows one line of its own. */
  rejected: "We couldn't use these questions. Check them and try again.",
  errors: {
    none: "Add at least one question.",
    tooMany: `Add at most ${CUSTOM_QUESTIONS_MAX} questions.`,
    tooLong: (position: number) =>
      `Question ${position} is over ${CUSTOM_QUESTION_MAX_LENGTH} characters.`,
    badCharacter: (position: number) =>
      `Question ${position} has a character that can't be used.`,
  },
} as const;

// --- History (/history): the user's past interviews, from GET /interviews ---

/** Rows-per-page choices for the history (cuewise-be allows up to 100); the first is the default. */
export const HISTORY_PAGE_SIZES = [10, 20, 50] as const;
export const HISTORY_PAGE_SIZE = HISTORY_PAGE_SIZES[0];

/**
 * The columns GET /interviews can sort by (cuewise-be `HistorySortColumn`; keep in step). They are also the response's
 * field names, so they double as the TanStack column ids.
 */
export const HISTORY_SORT_COLUMNS = [
  "created_at",
  "role",
  "level",
  "interview_type",
  "status",
] as const;
export const SORT_DIRECTIONS = ["asc", "desc"] as const;

/** `/history` with no query string: page 1, 10 rows, newest first, every status. Defaults are never written to it. */
export const HISTORY_DEFAULT_PARAMS = {
  page: 1,
  size: HISTORY_PAGE_SIZE,
  sort: "created_at",
  order: "desc",
} as const satisfies {
  page: number;
  size: number;
  sort: (typeof HISTORY_SORT_COLUMNS)[number];
  order: (typeof SORT_DIRECTIONS)[number];
};

export const SESSION_STATUS_LABELS: Record<
  (typeof SESSION_STATUSES)[number],
  string
> = {
  in_progress: "In progress",
  completed: "Completed",
  abandoned: "Abandoned",
};

/** The status badge's look, shared by the history table and the dashboard. */
export const SESSION_STATUS_BADGE_VARIANTS = {
  in_progress: "default",
  completed: "secondary",
  abandoned: "outline",
} as const satisfies Record<
  (typeof SESSION_STATUSES)[number],
  "default" | "secondary" | "outline"
>;

/** The status filter: "all" sends no `status` to the backend. */
export const HISTORY_STATUS_ALL = "all";
export const HISTORY_STATUS_OPTIONS = [
  { value: HISTORY_STATUS_ALL, label: "All" },
  ...SESSION_STATUSES.map((value) => ({
    value,
    label: SESSION_STATUS_LABELS[value],
  })),
] as const;

export const HISTORY_TABLE_LABEL = "Your interviews";
export const HISTORY_EMPTY_TITLE = "No interviews yet";
export const HISTORY_EMPTY_DESCRIPTION =
  "Your interviews show up here once you start one.";
export const HISTORY_FILTER_EMPTY_DESCRIPTION =
  "None of your interviews have this status. Show all to see the rest.";
export const HISTORY_PAST_END_TITLE = "Nothing on this page";
export const HISTORY_PAST_END_DESCRIPTION =
  "This page is past the end of your interviews.";
export const HISTORY_ERROR_TITLE = "We couldn't load your interviews";
export const HISTORY_ERROR_DESCRIPTION = "Check your connection and try again.";
export const HISTORY_REFRESH_ERROR =
  "Couldn't load this page. Showing the last one loaded.";

// --- Feedback (/interviews/[id]/feedback): cuewise-be's end-of-interview scores, from GET/POST .../feedback ---

/**
 * Mirrors cuewise-be `Criterion`, `CATEGORY_CRITERIA`, `TYPE_CRITERIA` and `CRITERION_LABELS` (interviews_constants.py,
 * interviews_formats.py); keep in step. An unknown criterion makes the whole response invalid, so a new rubric
 * criterion needs this list updated first. The order is the display order; `judgment`, `reasoning` and `example` are
 * the criteria of typed questions (cuewise-be AF2, `feedback_rubric_v2`).
 */
export const FEEDBACK_CRITERIA = [
  "structure",
  "specificity",
  "ownership",
  "outcome",
  "correctness",
  "depth",
  "judgment",
  "reasoning",
  "example",
  "trade_offs",
  "clarity",
] as const;

export const CRITERION_LABELS: Record<
  (typeof FEEDBACK_CRITERIA)[number],
  string
> = {
  structure: "Structure",
  specificity: "Specific detail",
  ownership: "Your own role",
  outcome: "Outcome",
  correctness: "Correctness",
  depth: "Depth",
  judgment: "Judgment",
  reasoning: "Reasoning",
  example: "Example",
  trade_offs: "Trade-offs",
  clarity: "Clarity",
};

export const QUESTION_CATEGORY_LABELS: Record<
  (typeof QUESTION_CATEGORIES)[number],
  string
> = {
  technical: "Technical",
  behavioral: "Behavioral",
};

/** cuewise-be `QuestionType` and `FormatPart` (AF3): what the feedback's format breakdown names. */
export const QUESTION_TYPES = [
  "story",
  "hypothetical",
  "opinion",
  "concept",
  "design",
] as const;
export const FORMAT_PARTS = [
  "context",
  "action",
  "result",
  "obstacle",
  "lesson",
  "approach",
  "steps",
  "validation",
  "point",
  "reason",
  "example",
  "point_again",
  "what",
  "how",
  "why_when",
  "architecture",
  "implementation",
  "outcome",
] as const;
/** present: the quote is in the answers; missing: the answer lacks it; not_confirmed: the app could not match words. */
export const PART_STATES = ["present", "missing", "not_confirmed"] as const;

export const QUESTION_TYPE_LABELS: Record<
  (typeof QUESTION_TYPES)[number],
  string
> = {
  story: "Story",
  hypothetical: "Hypothetical",
  opinion: "Opinion",
  concept: "Concept",
  design: "Design",
};

export type QuestionTypeId = (typeof QUESTION_TYPES)[number];
export type FormatPartId = (typeof FORMAT_PARTS)[number];

/**
 * The format card shown while answering (AF3a; the drill page reuses it): per question type, its parts in order with a
 * short line each. The part ids and their order mirror cuewise-be `FORMAT_PARTS` (a test compares them); the wording is
 * written for the candidate, not the text cuewise-be sends the marking model. `optional` parts are not marked down
 * when left out.
 */
export const FORMAT_HINTS: Record<
  QuestionTypeId,
  {
    parts: {
      part: FormatPartId;
      label: string;
      line: string;
      optional?: true;
    }[];
    variants?: string;
  }
> = {
  story: {
    parts: [
      {
        part: "context",
        label: "Situation",
        line: "What was going on, and what you had to achieve.",
      },
      { part: "action", label: "Action", line: "What you did yourself." },
      {
        part: "result",
        label: "Result",
        line: "What changed because of it; add a number if you have one.",
      },
      {
        part: "obstacle",
        label: "Obstacle",
        line: "What got in the way, and how you got past it.",
        optional: true,
      },
      {
        part: "lesson",
        label: "Lesson",
        line: "What you would repeat or change now.",
        optional: true,
      },
    ],
    variants:
      "STAR, CAR, PAR, SOAR and SHARE are one structure. Any of them works; none is marked down.",
  },
  hypothetical: {
    parts: [
      {
        part: "approach",
        label: "Approach",
        line: "How you would frame the problem and what you would check first.",
      },
      {
        part: "steps",
        label: "Steps",
        line: "The order you would do things in.",
      },
      {
        part: "validation",
        label: "Validation",
        line: "How you would know it worked.",
      },
    ],
  },
  opinion: {
    parts: [
      { part: "point", label: "Position", line: "Your view, said up front." },
      { part: "reason", label: "Reason", line: "Why you hold it." },
      {
        part: "example",
        label: "Example",
        line: "One real case that shows it.",
      },
      {
        part: "point_again",
        label: "Closing position",
        line: "Say your view again to finish.",
      },
    ],
  },
  concept: {
    parts: [
      { part: "what", label: "Definition", line: "What it is, in a sentence." },
      {
        part: "how",
        label: "How it works",
        line: "The idea behind it, step by step.",
      },
      {
        part: "why_when",
        label: "Why or when",
        line: "Why it matters, or when you would use it.",
      },
    ],
  },
  design: {
    parts: [
      {
        part: "context",
        label: "Requirements",
        line: "What it must do, for whom, and at what size.",
      },
      {
        part: "architecture",
        label: "Architecture",
        line: "The main pieces and how they connect.",
      },
      {
        part: "implementation",
        label: "Implementation",
        line: "How you would build the key pieces.",
      },
      {
        part: "outcome",
        label: "Outcome",
        line: "The trade-offs, and how you would know it works.",
      },
    ],
  },
};

/** The drill's format-card choice is remembered in the browser under this prefix plus the user's id (a boolean only). */
export const FORMAT_CARD_STORAGE_PREFIX = "cuewise:drill-format-card:";

/** cuewise-be's drill limits (`DRILL_QUESTION_COUNT`, `MAX_DRILL_ATTEMPTS` in interviews_constants.py; keep in step). */
export const DRILL_QUESTION_COUNT = 3;
export const DRILL_MAX_ATTEMPTS = 3;

/** cuewise-be's 409 codes on the drill routes (`app/core/errors.py`). */
export const DRILL_ERROR_CODES = {
  attemptsUsed: "DRILL_ATTEMPTS_USED",
  notCurrent: "QUESTION_NOT_CURRENT",
  notActive: "SESSION_NOT_IN_PROGRESS",
  answerNeeded: "DRILL_ANSWER_NEEDED",
  notADrill: "NOT_A_DRILL",
  unavailable: "INTERVIEWER_UNAVAILABLE",
} as const;

/** The room's neutral wait label while an attempt is checked (never hints at quality). */
export const DRILL_CHECKING_LABEL = "Checking your answer…";

/**
 * What the drill page says when a drill call fails (spec EC1-EC7, EC13, EC14). Every message says what happened and
 * what to do; none quotes cuewise-be's text. `field` has no entry: a 422 on the answer shows the backend's message.
 */
export const DRILL_ERROR_MESSAGES = {
  "attempts-used": `You've used all ${DRILL_MAX_ATTEMPTS} attempts for this question. Move on to the next one.`,
  "not-current":
    "This question has already moved on. Showing where you are now.",
  "not-active": "This drill is no longer active. Start a new one.",
  "answer-needed": "Answer the question once before you move on.",
  "not-a-drill":
    "This is an interview, not a drill. Opening it as an interview.",
  "not-found": "We couldn't find this drill.",
  "rate-limited":
    "That's a lot of attempts in a short time. Wait a moment and try again.",
  unavailable: "The interviewer couldn't write the next question. Try again.",
  "no-response":
    "We couldn't tell whether your answer was saved. Showing where you are now.",
  failed: "Something went wrong. Try again.",
} as const;

// --- Drill setup (AF4b): practise one answer format on three questions, up to three marked tries each ---

/** The setup page's first choice: the full interview (the existing form) or one format drilled. */
export const SETUP_MODES = [
  { value: "interview", label: "Full interview" },
  { value: "drill", label: "Practice a format" },
] as const;

export const DRILL_SETUP_COPY = {
  title: "Practice a format",
  description: `Three questions of one type. Answer each up to ${DRILL_MAX_ATTEMPTS} times and see which parts of the format you covered.`,
  roleTitle: "Role & level",
  roleDescription: "The job you're practising for and your experience.",
  typeTitle: "Format",
  typeDescription: "Pick the kind of answer you want to get better at.",
  typeLabel: "Question type",
  submit: "Start practice",
  submitting: "Preparing your questions…",
  loading: {
    title: "Starting your practice…",
    description: "Preparing your first question. This can take a few seconds.",
  },
  startError: "Couldn't start the practice",
} as const;

/** The setup form's drill type cards: each type with the parts of its format, in order, from the same text the room's card shows. */
export const DRILL_TYPE_OPTIONS = QUESTION_TYPES.map((value) => ({
  value,
  label: QUESTION_TYPE_LABELS[value],
  description: FORMAT_HINTS[value].parts.map(({ label }) => label).join(" · "),
}));

/** Role and level start unset so the user makes a deliberate choice; no type is pre-picked either. */
export const DEFAULT_DRILL_VALUES = {
  role: undefined,
  level: undefined,
  drill_type: undefined,
} as const;

/** The switch that hides or shows the drill's format card (the choice is remembered per user in this browser). */
export const DRILL_FORMAT_TOGGLE_COPY = {
  hide: "Hide format",
  show: "Show format",
} as const;

/** The setup page's mode choice and the drill load error (AF4b). */
export const DRILL_PAGE_COPY = {
  modeGroup: "What to practise",
  loadErrorTitle: "We couldn't load this practice",
  loadErrorDescription: "Check your connection and try again.",
  retry: "Try again",
} as const;

/** The finished drill's summary (AF4b): each question with its best checked attempt. */
export const DRILL_SUMMARY_COPY = {
  title: "Practice complete",
  description:
    "Here is the best-checked attempt for each question. Start another practice to keep improving.",
  attempts: (count: number) => `${count} ${count === 1 ? "attempt" : "attempts"}`,
  best: (attempt: number) => `Best: attempt ${attempt}`,
  noneChecked:
    "None of your attempts on this question could be checked, so there is nothing to show.",
  startNew: "Start a new practice",
  endedTitle: "This practice has ended",
} as const;

/** The drill's result panel (AF4b): after each attempt, under the room. */
export const DRILL_RESULT_COPY = {
  heading: "Your result",
  attempt: (number: number, left: number) =>
    `Attempt ${number} of ${DRILL_MAX_ATTEMPTS} · ${left === 0 ? "none left" : `${left} left`}`,
  unmarked:
    "We couldn't check this answer, but it still counts as an attempt. You can try again or move on.",
  noneLeft: "That was your last attempt for this question.",
  previousAnswer: "Your previous answer",
  tryAgain: "Try again",
  next: "Next question",
  finish: "Finish drill",
  moving: "Moving on…",
} as const;

/** The live call (AFP1): the agent speaks the tip and asks; the screen shows the result and says what to say. */
export const DRILL_LIVE_COPY = {
  hint: "Say “try again” to answer again, or “next question” to move on.",
} as const;

/** A feedback row's life (cuewise-be `FeedbackStatus`): `generated` is final, `failed` can be posted again. */
export const FEEDBACK_STATUSES = ["generating", "generated", "failed"] as const;

export const SCORE_MIN = 1;
export const SCORE_MAX = 5;

/** cuewise-be's feedback error codes; everything else about an error is treated generically. */
export const FEEDBACK_ERROR_CODES = {
  notFound: "FEEDBACK_NOT_FOUND",
  inProgress: "FEEDBACK_IN_PROGRESS",
  notCompleted: "INTERVIEW_NOT_COMPLETED",
  failed: "FEEDBACK_FAILED",
  unavailable: "FEEDBACK_UNAVAILABLE",
} as const;

export const feedbackRoute = (id: string) =>
  `${INTERVIEWS_ROUTE}/${encodeURIComponent(id)}/feedback`;
/** The interview's own screen: the lobby and rooms while it runs, the read-only room with its transcript once over. */
export const interviewSessionRoute = (id: string) =>
  `${INTERVIEWS_ROUTE}?session=${encodeURIComponent(id)}`;
/** `?start=1`: the closing card's one-shot request to generate on arrival. The page removes it once read. */
export const FEEDBACK_START_PARAM = "start";
export const FEEDBACK_START_VALUE = "1";
/** Where the closing card's Get feedback goes: the page, told to generate on arrival. */
export const feedbackStartRoute = (id: string) =>
  `${feedbackRoute(id)}?${FEEDBACK_START_PARAM}=${FEEDBACK_START_VALUE}`;

/**
 * Generating waits on two LLM calls: cuewise-be gives them 60s (feedback_total_budget_seconds). The forwarder waits a
 * bit longer, and the browser longer still, so a slow request ends with the forwarder's clean 503, which the page then
 * recovers from by reading the stored feedback.
 */
export const FEEDBACK_FORWARD_TIMEOUT_MS = 70_000;
export const FEEDBACK_TIMEOUT_MS = 75_000;
/** How often a `generating` row is read again. */
export const FEEDBACK_POLL_MS = 3000;
/** cuewise-be takes a `generating` row over after its budget plus a 30s margin: past that, offer a new try. */
export const FEEDBACK_STALL_MS = 90_000;
export const FEEDBACK_SLOW_AFTER_MS = 15_000;

export const FEEDBACK_PAGE_TITLE = "Your feedback";
export const FEEDBACK_SECTIONS = {
  overall: "Overall score",
  strengths: "What went well",
  improvements: "What to work on",
  nextSteps: "Next steps",
  answers: "Your answers",
} as const;
export const FEEDBACK_DISCLAIMER =
  "Scores are an AI estimate to help you practise, not an official grade.";
export const FEEDBACK_GENERATING_LABEL = "Reading your answers…";
export const FEEDBACK_SLOW_LABEL = "Still working on it…";
/**
 * Relies on cuewise-be finishing a generation after the browser leaves (plan Step 0a). If the manual check fails,
 * set this to null and the line disappears.
 */
export const FEEDBACK_LEAVE_HINT: string | null =
  "You can leave this page. Your feedback will keep generating and will be under History > View.";
export const FEEDBACK_READY_ANNOUNCEMENT = "Your feedback is ready.";

/** Copy for every screen that isn't the result itself (spec UX Requirements). */
export const FEEDBACK_MESSAGES = {
  none: {
    title: "Get feedback on this interview",
    description:
      "See a score for each answer, the words that earned it, and what to practise next. It takes up to a minute.",
  },
  insufficient: {
    title: "Not enough answers to assess",
    description:
      "Answer at least half of the questions in a few sentences each, then try another practice interview.",
  },
  failed: {
    title: "We couldn't generate your feedback",
    description:
      "Something went wrong while scoring your answers. Your interview is saved, so you can try again.",
  },
  stalled: {
    title: "This is taking longer than expected",
    description: "Your feedback hasn't finished yet. Try again to restart it.",
  },
  unavailable: {
    title: "Feedback isn't available right now",
    description: "Try again later.",
  },
  notCompleted: {
    title: "This interview isn't finished yet",
    description: "Feedback is ready once you've answered every question.",
  },
  unknown: {
    title: "We couldn't load your feedback",
    description: "Check your connection and try again.",
  },
} as const;
export const FEEDBACK_RATE_LIMIT_MESSAGE =
  "Too many requests. Wait a moment and try again.";

export const INTERVIEW_NOT_FOUND_TITLE = "Interview not found";
export const INTERVIEW_NOT_FOUND_DESCRIPTION =
  "This link doesn't match an interview on your account. It may be mistyped or belong to someone else.";

// --- Dashboard (/): the user's practice at a glance, from GET /interviews, GET .../feedback and GET /profile ---

/**
 * The dashboard reads the newest interviews once, as big as the history's largest page: the hero, Total, This week and
 * the recent list all come from it. "This week" can't see past it (GET /interviews has no date filter).
 */
export const DASHBOARD_SAMPLE_SIZE =
  HISTORY_PAGE_SIZES[HISTORY_PAGE_SIZES.length - 1];
export const DASHBOARD_RECENT_COUNT = 5;

export const DASHBOARD_RECENT_PARAMS = {
  limit: DASHBOARD_SAMPLE_SIZE,
  offset: 0,
  sort_by: "created_at",
  sort_dir: "desc",
} as const satisfies InterviewListParams;

/** Only its `total` (the Completed count) and its one row (the newest completed interview, for the feedback card). */
export const DASHBOARD_COMPLETED_PARAMS = {
  limit: 1,
  offset: 0,
  status: "completed",
  sort_by: "created_at",
  sort_dir: "desc",
} as const satisfies InterviewListParams;

export const DASHBOARD_COPY = {
  hero: {
    resumeTitle: "Continue where you left off",
    resume: "Resume interview",
    startTitle: "Start practising",
    startHeadline: "Ready for your next mock interview?",
    startDescription:
      "Choose a role and level, and an AI interviewer asks you questions out loud.",
    start: "Start a mock interview",
  },
  metrics: {
    title: "Your practice",
    description: "This week counts from Monday.",
    total: "Interviews",
    completed: "Completed",
    rate: "Completion rate",
    thisWeek: "This week",
  },
  recent: { title: "Recent interviews", seeAll: "See all" },
  feedback: {
    title: "Latest feedback",
    takeaway: "Focus next",
    view: "View feedback",
    lowEvidence: "There wasn't enough to score this interview.",
    // A finished drill has no feedback to score; the card points to its summary instead (AF4b EC18).
    drill: {
      title: "Latest practice",
      description:
        "Your last practice has no score. Open it to see your best attempt on each question.",
      action: "View summary",
    },
    pending: {
      none: {
        description: "Your last interview hasn't been scored yet.",
        action: "Get feedback",
      },
      generating: {
        description: "Your feedback is being prepared.",
        action: "View progress",
      },
      failed: {
        description:
          "We couldn't score your last interview. You can try again.",
        action: "Try again",
      },
    },
  },
  resume: {
    title: "Add your résumé",
    description:
      "Upload it once and interviews can ask about your own projects and experience.",
    action: "Upload résumé",
  },
  error: "Couldn't load this section.",
  retry: "Try again",
} as const;
