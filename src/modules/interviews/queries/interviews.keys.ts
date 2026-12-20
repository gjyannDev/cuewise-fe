import type { InterviewListParams } from "../types/interviews.types";

export const interviewKeys = {
  all: ["interviews"] as const,
  start: () => [...interviewKeys.all, "start"] as const,
  startCustom: () => [...interviewKeys.all, "start", "custom"] as const,
  // Job description import (setup form): mutations only, nothing is cached or stored.
  importJobUrl: () => [...interviewKeys.all, "import", "url"] as const,
  importJobText: () => [...interviewKeys.all, "import", "text"] as const,
  // History pages, one per page/filter; a sibling of detail(id), so invalidating one never touches the other.
  lists: () => [...interviewKeys.all, "list"] as const,
  list: (params: InterviewListParams) =>
    [...interviewKeys.lists(), params] as const,
  detail: (id: string) => [...interviewKeys.all, "detail", id] as const,
  // Under detail(id): invalidating the interview also refetches its conversation.
  messages: (id: string) => [...interviewKeys.detail(id), "messages"] as const,
  answer: (id: string) => [...interviewKeys.detail(id), "answer"] as const,
  // Under detail(id), like the interview itself: a resync that invalidates the interview refetches the drill too.
  drill: (id: string) => [...interviewKeys.detail(id), "drill"] as const,
  startDrill: () => [...interviewKeys.all, "start", "drill"] as const,
  drillAttempt: (id: string) =>
    [...interviewKeys.drill(id), "attempt"] as const,
  drillNext: (id: string) => [...interviewKeys.drill(id), "next"] as const,
  transcribe: (id: string) =>
    [...interviewKeys.detail(id), "transcribe"] as const,
  liveToken: (id: string) =>
    [...interviewKeys.detail(id), "live-token"] as const,
  // Under detail(id): the end-of-interview feedback belongs to the interview.
  feedback: (id: string) => [...interviewKeys.detail(id), "feedback"] as const,
  generateFeedback: (id: string) =>
    [...interviewKeys.feedback(id), "generate"] as const,
  // Spoken interviewer lines. Deliberately NOT under detail(id): a resync invalidates detail(id), and a clip never
  // changes once stored, so invalidating it would only make the next replay fetch (and pay for) the same audio again.
  speech: (id: string, kind: "question" | "reaction", lineId: string) =>
    [...interviewKeys.all, "speech", id, kind, lineId] as const,
};
