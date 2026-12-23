import { SIGNIN_ROUTE, SIGNUP_ROUTE } from "@/modules/auth/session/auth-session";
import {
  CRITERION_LABELS,
  CUSTOM_QUESTIONS_MAX,
  DRILL_MAX_ATTEMPTS,
  DRILL_QUESTION_COUNT,
  DURATION_MINUTES,
  FORMAT_HINTS,
  INTERVIEW_TYPE_OPTIONS,
  LEVEL_OPTIONS,
  LIVE_HEADPHONES_NOTE,
  QUESTION_TYPE_LABELS,
  QUESTION_TYPES,
  ROLE_OPTIONS,
  SCORE_MAX,
} from "@/modules/interviews/constants";

/**
 * Landing page copy. Facts about the product (roles, levels, lengths, criteria, limits) are imported from the
 * interviews constants, never retyped, so the page can't drift from what the app does.
 */

export const LANDING_TITLE = "Cuewise: AI Mock Interview";
export const LANDING_DESCRIPTION =
  "Practice interviews out loud for the role you want. Cuewise asks, follows up, and shows which parts of each answer were missing.";

/** The headline and every section heading, in one place so the voice stays consistent. */
export const LANDING_HEADINGS = {
  heroHeadline: "Practice the interview out loud, before it counts",
  heroSubhead:
    "Cuewise asks questions for the role and level you're aiming for, follows up like a real interviewer, then shows what each answer covered and what it missed, quoting your own words.",
  howItWorksHeading: "Set it up like the real one, then answer out loud",
  feedbackHeading: "Feedback that quotes what you actually said",
  practiceHeading: "Practice one thing at a time",
  historyHeading: "Every interview saved, ready to pick up again",
  faqHeading: "Common questions",
  finalHeading: "Say it out loud here first, then walk in ready",
} as const;

export const LANDING_CTA = {
  start: { label: "Start practicing", href: SIGNUP_ROUTE },
  signIn: { label: "Sign in", href: SIGNIN_ROUTE },
  signUp: { label: "Sign up", href: SIGNUP_ROUTE },
  seeFeedback: { label: "See how feedback works", href: "#feedback" },
} as const;

/** The closing panel under its heading (LANDING_HEADINGS.finalHeading). */
export const FINAL_CTA_COPY = {
  body: "Pick a role and a level, answer the first question out loud, and see what your answer covered and what it missed.",
  signInPrompt: "Already practicing?",
  meterLabel: "A voice level meter, moving as if someone is answering out loud.",
} as const;

/** Page order. `nav: true` sections are linked from the header and the mobile menu. */
export const LANDING_SECTIONS = [
  { id: "how-it-works", label: "How it works", nav: true },
  { id: "feedback", label: "Feedback", nav: true },
  { id: "practice", label: "Drills", nav: true },
  { id: "history", label: "History", nav: false },
  { id: "faq", label: "FAQ", nav: true },
] as const;

export type LandingSectionId = (typeof LANDING_SECTIONS)[number]["id"];

export const LANDING_NAV_LINKS = LANDING_SECTIONS.filter((section) => section.nav);

export const LANDING_MENU_LABEL = "Open menu";

/** The landing page's call-to-action size: larger than the app's `lg` button, so it holds its own under display type. */
export const LANDING_BUTTON_CLASS =
  "h-12 px-6 text-base font-semibold transition-transform hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

// --- Screenshots of the real app (public/landing), taken at 2x from a demo account ---

export const LANDING_SHOTS = {
  room: {
    src: "/landing/room.webp",
    width: 2774,
    height: 1352,
    alt: "The Cuewise interview room: the interviewer asks a story question, and the parts of a story answer are listed underneath.",
  },
  dashboard: {
    src: "/landing/dashboard.webp",
    width: 2354,
    height: 1618,
    alt: "The dashboard: an interview to resume, the latest feedback score, practice counts and the recent interviews.",
  },
} as const;

export type LandingShot = (typeof LANDING_SHOTS)[keyof typeof LANDING_SHOTS];

// --- How it works: set up, then answer out loud ---

export const SETUP_COPY = {
  title: "Set up",
  body: "Pick the role and level you're aiming for, choose the kind of interview, and set how long it runs.",
  extras: [
    { title: "Job posting", body: "Paste it or import it from a link, and the questions follow it." },
    { title: "Your résumé", body: "Turn it on and the interviewer asks about your own work." },
  ],
} as const;

const SETUP_GROUPS = [
  { id: "role", label: "Role", options: ROLE_OPTIONS.map(({ label }) => label) },
  { id: "level", label: "Level", options: LEVEL_OPTIONS.map(({ label }) => label) },
  { id: "type", label: "Interview type", options: INTERVIEW_TYPE_OPTIONS.map(({ label }) => label) },
  { id: "length", label: "Length", options: DURATION_MINUTES.map((minutes) => `${minutes} min`) },
] as const;

/**
 * The interactive setup panel: the real options from the setup form. It fills itself in once when scrolled into view
 * (one pick per group, in order); clicking any option hands it over to the visitor.
 */
export const SETUP_DEMO = {
  label: "Try the setup: choose a role, a level, the kind of interview and how long it runs.",
  groups: SETUP_GROUPS,
  /** The autoplay's pick in each group, by index: Frontend, Mid-level, Behavioral, 10 min. */
  autoplay: [0, 2, 1, 1],
  interview: "interview",
  empty: "Choose a role and a level",
} as const;

export const ANSWER_COPY = {
  title: "Answer out loud",
  body: "The interviewer speaks each question and you answer out loud. When your answer leaves something open, it asks a follow-up.",
  pipelineLabel:
    "What happens to an answer: it becomes a transcript, the transcript is checked for the parts its format needs, and the feedback quotes it back to you.",
  pipeline: [
    { title: "Your answer", body: "Spoken out loud" },
    { title: "Transcript", body: "Your words as text" },
    { title: "Format check", body: "Which parts are there" },
    { title: "Feedback", body: "Quotes and what to add" },
  ],
  modes: [
    {
      title: "Join now",
      body: "Take it one turn at a time. The interviewer asks, then waits while you think. Record your answer when you're ready, read the transcript, and send it. Replay a question whenever you need to.",
      note: "Nothing moves on until you send your answer.",
    },
    {
      title: "Live call",
      body: "A real-time voice conversation with the interviewer, with live captions. Closer to the pressure of the real thing.",
      note: LIVE_HEADPHONES_NOTE,
    },
  ],
} as const;

// --- Feedback ---

export const FEEDBACK_COPY = {
  body: "Cuewise works out what kind of question each one was and checks your answer for the parts it should have. When a part is there, it quotes you. When it's missing, it says so and tells you what to add.",
  typesLabel: "Question types",
  types: QUESTION_TYPES.map((type) => QUESTION_TYPE_LABELS[type]),
  criteriaLabel: `Scored 1–${SCORE_MAX} on`,
  criteria: Object.values(CRITERION_LABELS),
  formatCardTitle: "See the format while you answer",
  formatCardBody:
    "Turn on the answer format and the parts to cover stay on screen while you speak. Leave it off when you want to go without help.",
  variants: FORMAT_HINTS.story.variants,
} as const;

const [demoSituation, demoAction, demoResult] = FORMAT_HINTS.story.parts;

/**
 * The live feedback demo: one story answer arriving like captions, checked part by part. It is an example, not a real
 * user's answer; the part names and the tip are the app's own (FORMAT_HINTS), so it can't drift from the product.
 */
export const FEEDBACK_DEMO = {
  label:
    "Example: a story answer appears like live captions. The situation and the action are found and quoted; the result is missing, with a tip to add what changed.",
  question: "Tell me about a time you shipped something under a tight deadline.",
  /** Each sentence is checked as it lands; `part` is the format part it proves, if any. */
  sentences: [
    { text: "We had two weeks to launch the new checkout before a holiday sale.", part: demoSituation.label },
    { text: "I split the work into three releases and took the payment form myself.", part: demoAction.label },
    { text: "It was a lot of late nights, but the team pulled together.", part: null },
  ],
  parts: [demoSituation.label, demoAction.label, demoResult.label],
  missingPart: demoResult.label,
  tip: demoResult.line,
  present: "found",
  missing: "missing",
  listening: "checking",
  replay: "Play again",
  formatTitle: "Story format",
} as const;

/**
 * The small examples on the two practice cards. Examples, not a real user's data; the drill's parts are the app's own
 * (FORMAT_HINTS) and carry on the feedback demo's story: the second try adds the missing result.
 */
export const PRACTICE_DEMO = {
  drill: {
    label:
      "Example: one drill question tried twice. The first try covers the situation and the action; the second try adds the result.",
    title: `Story drill, question 1 of ${DRILL_QUESTION_COUNT}`,
    parts: [demoSituation.label, demoAction.label, demoResult.label],
    tries: [
      { label: "Try 1", covered: [true, true, false] },
      { label: "Try 2", covered: [true, true, true] },
    ],
  },
  custom: {
    label: "Example: three questions of your own, each one asked out loud.",
    title: `Your questions, 3 of ${CUSTOM_QUESTIONS_MAX}`,
    questions: [
      "Why do you want to work on payments?",
      "Tell me about a launch that slipped.",
      "How do you review a teammate's code?",
    ],
  },
} as const;

// --- Drills and Custom interviewer ---

export const PRACTICE_COPY = [
  {
    title: "Drills",
    fact: `${DRILL_QUESTION_COUNT} questions of one format, with up to ${DRILL_MAX_ATTEMPTS} tries each.`,
    body: "Skip the full interview and practise one format. Each try shows which parts of the format it covered, so you can see the next one improve.",
  },
  {
    title: "Custom interviewer",
    fact: `Up to ${CUSTOM_QUESTIONS_MAX} questions of your own, asked out loud.`,
    body: `Have a list of questions from a recruiter or a prep guide? Paste up to ${CUSTOM_QUESTIONS_MAX} of your own and Cuewise asks them, follows up, and gives feedback the same way.`,
  },
] as const;

// --- History ---

export const HISTORY_COPY = {
  body: "Every interview and drill is saved with its transcript and feedback. Pick up an unfinished interview where you left off, or go back to an answer before you try it again.",
  points: ["Full transcript of every interview", "Feedback kept with each interview", "Resume an interview in progress"],
} as const;

// --- FAQ ---

export const FAQ_ITEMS = [
  {
    question: "Do I need a camera?",
    answer: "No. A microphone is enough, and you can type your answers if voice isn't working.",
  },
  {
    question: "What roles are covered?",
    answer: `${ROLE_OPTIONS.map(({ label }) => label).join(", ")}, at every level from ${LEVEL_OPTIONS[0].label.toLowerCase()} to ${LEVEL_OPTIONS[LEVEL_OPTIONS.length - 1].label.toLowerCase()}.`,
  },
  {
    question: "Do I have to use STAR?",
    answer: `No. ${FORMAT_HINTS.story.variants}`,
  },
  {
    question: "What's the difference between Join now and Live call?",
    answer:
      "Join now takes turns: you hear a question, record your answer and send it when you're ready. Live call is a real-time voice conversation with captions; you need headphones so the interviewer doesn't hear your speakers.",
  },
] as const;

export const FOOTER_COPY = {
  brand: "Cuewise",
  tagline: "AI mock interview",
} as const;
