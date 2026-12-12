// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ActiveInterview } from "@/app/(app)/interviews/_components/ActiveInterview";
import { feedbackStartRoute } from "@/modules/interviews/constants";
import type { Interview } from "@/modules/interviews/types/interviews.types";
import { answerResponse, Q1, SESSION_ID } from "@tests/helpers/interviews";

// The devices, the turn and the call are tested on their own. Here they are stand-ins, so what is observed is which
// path ActiveInterview takes when an interview finishes and which closing card it picks (C2 AC6, AC7).
const mocks = vi.hoisted(() => ({
  complete: vi.fn(),
  readStatus: vi.fn(),
  phase: "lobby" as string,
  liveProps: null as null | Record<string, (...args: never[]) => unknown>,
  fallback: null as null | { onCompleted: () => void },
  completion: null as null | { onFinished: () => void },
}));

vi.mock("next/dynamic", () => ({
  default: () => (props: NonNullable<typeof mocks.liveProps>) => {
    mocks.liveProps = props;
    return <div>live call</div>;
  },
}));
vi.mock("@/hooks/media/use-camera", () => {
  const camera = { start: vi.fn(), stream: null, status: "idle", error: null, toggle: vi.fn(), release: vi.fn() };
  return { useCamera: () => camera };
});
vi.mock("@/hooks/media/use-audio-recorder", () => {
  const recorder = {
    isSupported: false,
    status: "idle",
    error: null,
    levelSupported: false,
    heard: false,
    level: 0,
    elapsed: 0,
    silent: false,
    start: vi.fn(),
    stop: vi.fn(),
    cancel: vi.fn(),
    check: vi.fn(),
    listen: vi.fn(),
    stopListening: vi.fn(),
  };
  return { useAudioRecorder: () => recorder };
});
vi.mock("@/modules/interviews/hooks/use-interview-answer", () => {
  const answer = { isBusy: false, isStreaming: false, thinkingLabel: "" };
  return { useInterviewAnswer: () => answer };
});
vi.mock("@/modules/interviews/hooks/use-interview-voice", () => {
  const voice = { replay: vi.fn() };
  return { useInterviewVoice: () => voice };
});
vi.mock("@/modules/interviews/hooks/use-interview-turn", () => {
  const turn = {
    view: { openQuestion: null },
    canAnswer: false,
    canReplay: false,
    canSend: false,
    onRecorded: vi.fn(),
    setMicAvailable: vi.fn(),
    join: vi.fn(),
  };
  return {
    useInterviewTurn: () => ({
      ...turn,
      state: { phase: mocks.phase, micAvailable: true, muted: false, hint: null, unsent: null, fieldError: null },
    }),
  };
});
vi.mock("@/modules/interviews/hooks/use-room-clock", () => ({ useRoomClock: () => 0 }));
vi.mock("@/modules/interviews/hooks/use-room-sidebar", () => ({ useRoomSidebar: () => {} }));
vi.mock("@/modules/interviews/hooks/use-seconds-until", () => ({ useSecondsUntil: () => 0 }));
vi.mock("@/modules/interviews/hooks/use-voice-fallback", () => {
  const voiceFallback = { start: vi.fn(), busy: false };
  return {
    useVoiceFallback: (options: { onCompleted: () => void }) => {
      mocks.fallback = options;
      return voiceFallback;
    },
  };
});
vi.mock("@/modules/interviews/hooks/use-interview-completion", () => ({
  useInterviewCompletion: (options: { onFinished: () => void }) => {
    mocks.completion = options;
    return { complete: mocks.complete, finishing: false };
  },
}));
vi.mock("@/modules/interviews/queries/interviews.queries", () => ({
  useReadInterviewStatus: () => mocks.readStatus,
  useRefreshInterview: () => vi.fn(),
}));
vi.mock("@/modules/interviews/components/room/InterviewLobby", () => ({
  InterviewLobby: ({ live }: { live: { onJoin: () => void } }) => <button onClick={live.onJoin}>Join live</button>,
}));
vi.mock("@/modules/interviews/components/room/InterviewRoom", () => ({
  InterviewRoom: ({ closing, footer }: { closing?: ReactNode; footer?: ReactNode }) => (
    <div>
      {closing}
      {footer}
    </div>
  ),
}));
vi.mock("@/modules/interviews/components/room/RoomControls", () => ({ RoomControls: () => null }));

const IN_PROGRESS = answerResponse({ id: Q1, position: 1 });

function interviewOf(mode: "generated" | "custom", over: "in_progress" | "completed") {
  return {
    session: { ...IN_PROGRESS.session, mode, status: over },
    current_question: over === "completed" ? null : IN_PROGRESS.current_question,
  } as unknown as Interview;
}

function renderRoom(mode: "generated" | "custom", over: "in_progress" | "completed" = "in_progress") {
  render(
    <ActiveInterview
      interview={interviewOf(mode, over)}
      transcript={[]}
      onRetryThread={vi.fn()}
      isEnded={false}
      onEnd={vi.fn()}
      onStartNew={vi.fn()}
      initials="AB"
    />,
  );
}

const onClose = (result: { refusal: null; joinDisabledUntil: null; completed: boolean }) =>
  (mocks.liveProps!.onClose as (r: typeof result) => void)(result);
const joinLive = () => fireEvent.click(screen.getByRole("button", { name: "Join live" }));

beforeEach(() => {
  mocks.complete.mockReset();
  mocks.readStatus.mockReset();
  mocks.phase = "lobby";
  mocks.liveProps = null;
});
afterEach(cleanup);

describe("ActiveInterview: the three ways a live interview finishes (C2 AC7, EC19 to EC21)", () => {
  it("completes through the shared hook when the call ends completed", () => {
    renderRoom("custom");
    joinLive();

    act(() => onClose({ refusal: null, joinDisabledUntil: null, completed: true }));

    expect(mocks.complete).toHaveBeenCalledTimes(1);
  });

  it("completes when a Leave finds the interview already completed, and only then", async () => {
    mocks.readStatus.mockResolvedValue("completed");
    renderRoom("custom");
    joinLive();

    act(() => onClose({ refusal: null, joinDisabledUntil: null, completed: false }));
    await waitFor(() => expect(mocks.complete).toHaveBeenCalledTimes(1));

    mocks.complete.mockReset();
    mocks.readStatus.mockResolvedValue("in_progress");
    act(() => onClose({ refusal: null, joinDisabledUntil: null, completed: false }));
    await waitFor(() => expect(mocks.readStatus).toHaveBeenCalledTimes(2));
    expect(mocks.complete).not.toHaveBeenCalled();
  });

  it("completes when the voice fallback finds the interview completed", () => {
    renderRoom("custom");
    joinLive();

    act(() => mocks.fallback!.onCompleted());

    expect(mocks.complete).toHaveBeenCalledTimes(1);
  });

  it("turns into the read-only room with the custom closing card once the hook says it finished", () => {
    renderRoom("custom");
    expect(screen.getByRole("button", { name: "Join live" })).toBeTruthy();

    act(() => mocks.completion!.onFinished());

    expect(screen.queryByRole("button", { name: "Join live" })).toBeNull();
    expect(screen.getByRole("heading", { name: "Interview complete" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Get feedback" })).toBeNull();
  });
});

describe("ActiveInterview: the closing card follows the interview's mode (C2 AC6, EC25)", () => {
  it.each([
    ["the live room", "in_progress", "closed"],
    ["the finished room", "completed", "lobby"],
  ] as const)("shows no feedback for a custom interview in %s", (_, over, phase) => {
    mocks.phase = phase;
    renderRoom("custom", over);

    expect(screen.getByRole("heading", { name: "Interview complete" })).toBeTruthy();
    expect(screen.getByText(/your answers are in the transcript/i)).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Get feedback" })).toBeNull();
  });

  it.each([
    ["the live room", "in_progress", "closed"],
    ["the finished room", "completed", "lobby"],
  ] as const)("still offers feedback for a generated interview in %s", (_, over, phase) => {
    mocks.phase = phase;
    renderRoom("generated", over);

    expect(screen.getByRole("link", { name: "Get feedback" }).getAttribute("href")).toBe(feedbackStartRoute(SESSION_ID));
  });
});
