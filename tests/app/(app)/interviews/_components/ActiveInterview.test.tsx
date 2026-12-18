// @vitest-environment happy-dom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ActiveInterview } from "@/app/(app)/interviews/_components/ActiveInterview";
import { feedbackStartRoute } from "@/modules/interviews/constants";
import type { Interview } from "@/modules/interviews/types/interviews.types";
import { answerResponse, Q1, SESSION_ID } from "@tests/helpers/interviews";

// The devices, the turn and the call are tested on their own. Here they are stand-ins, so what is observed is which
// path ActiveInterview takes when an interview finishes and which closing card it picks. A custom interview takes
// the same path as a generated one (C3 AC1, AC9).
const mocks = vi.hoisted(() => ({
  complete: vi.fn(),
  readStatus: vi.fn(),
  phase: "lobby" as string,
  liveProps: null as null | Record<string, (...args: never[]) => unknown>,
  fallback: null as null | { onCompleted: () => void },
  streaming: false,
}));

vi.mock("next/dynamic", () => ({
  default: () => (props: NonNullable<typeof mocks.liveProps>) => {
    mocks.liveProps = props;
    return (
      <div>
        live call
        {(props as { formatHint?: ReactNode }).formatHint}
      </div>
    );
  },
}));
vi.mock("@/hooks/media/use-camera", () => {
  const camera = {
    start: vi.fn(),
    stream: null,
    status: "idle",
    error: null,
    toggle: vi.fn(),
    release: vi.fn(),
  };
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
  const answer = {
    isBusy: false,
    get isStreaming() {
      return mocks.streaming;
    },
    thinkingLabel: "",
  };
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
      state: {
        phase: mocks.phase,
        micAvailable: true,
        muted: false,
        hint: null,
        unsent: null,
        fieldError: null,
      },
    }),
  };
});
vi.mock("@/modules/interviews/hooks/use-room-clock", () => ({
  useRoomClock: () => 0,
}));
vi.mock("@/modules/interviews/hooks/use-room-sidebar", () => ({
  useRoomSidebar: () => {},
}));
vi.mock("@/modules/interviews/hooks/use-seconds-until", () => ({
  useSecondsUntil: () => 0,
}));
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
  useInterviewCompletion: () => ({ complete: mocks.complete }),
}));
vi.mock("@/modules/interviews/queries/interviews.queries", () => ({
  useReadInterviewStatus: () => mocks.readStatus,
  useRefreshInterview: () => vi.fn(),
}));
vi.mock("@/modules/interviews/components/room/InterviewLobby", () => ({
  InterviewLobby: ({ live }: { live: { onJoin: () => void } }) => (
    <button onClick={live.onJoin}>Join live</button>
  ),
}));
vi.mock("@/modules/interviews/components/room/InterviewRoom", () => ({
  InterviewRoom: ({
    closing,
    footer,
    formatHint,
  }: {
    closing?: ReactNode;
    footer?: ReactNode;
    formatHint?: ReactNode;
  }) => (
    <div>
      {closing}
      {footer}
      {formatHint}
    </div>
  ),
}));
vi.mock("@/modules/interviews/components/room/RoomControls", () => ({
  RoomControls: () => null,
}));

const IN_PROGRESS = answerResponse({ id: Q1, position: 1 });

function interviewOf(
  mode: "generated" | "custom",
  over: "in_progress" | "completed",
) {
  return {
    session: { ...IN_PROGRESS.session, mode, status: over },
    current_question:
      over === "completed" ? null : IN_PROGRESS.current_question,
  } as unknown as Interview;
}

function renderRoom(
  mode: "generated" | "custom",
  over: "in_progress" | "completed" = "in_progress",
) {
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

const onClose = (result: {
  refusal: null;
  joinDisabledUntil: null;
  completed: boolean;
}) => (mocks.liveProps!.onClose as (r: typeof result) => void)(result);
const joinLive = () =>
  fireEvent.click(screen.getByRole("button", { name: "Join live" }));

beforeEach(() => {
  mocks.complete.mockReset();
  mocks.readStatus.mockReset();
  mocks.phase = "lobby";
  mocks.liveProps = null;
  mocks.streaming = false;
});
afterEach(cleanup);

describe("ActiveInterview: the three ways a live interview finishes (C2 AC7, EC19 to EC21)", () => {
  it("completes through the shared hook when the call ends completed", () => {
    renderRoom("custom");
    joinLive();

    act(() =>
      onClose({ refusal: null, joinDisabledUntil: null, completed: true }),
    );

    expect(mocks.complete).toHaveBeenCalledTimes(1);
  });

  it("completes when a Leave finds the interview already completed, and only then", async () => {
    mocks.readStatus.mockResolvedValue("completed");
    renderRoom("custom");
    joinLive();

    act(() =>
      onClose({ refusal: null, joinDisabledUntil: null, completed: false }),
    );
    await waitFor(() => expect(mocks.complete).toHaveBeenCalledTimes(1));

    mocks.complete.mockReset();
    mocks.readStatus.mockResolvedValue("in_progress");
    act(() =>
      onClose({ refusal: null, joinDisabledUntil: null, completed: false }),
    );
    await waitFor(() => expect(mocks.readStatus).toHaveBeenCalledTimes(2));
    expect(mocks.complete).not.toHaveBeenCalled();
  });

  it("completes when the voice fallback finds the interview completed", () => {
    renderRoom("custom");
    joinLive();

    act(() => mocks.fallback!.onCompleted());

    expect(mocks.complete).toHaveBeenCalledTimes(1);
  });
});

describe("ActiveInterview: the closing card is the same for every mode (C3 AC1, AC9)", () => {
  it.each([
    ["generated", "the live room", "in_progress", "closed"],
    ["generated", "the finished room", "completed", "lobby"],
    ["custom", "the live room", "in_progress", "closed"],
    ["custom", "the finished room", "completed", "lobby"],
  ] as const)(
    "offers feedback for a %s interview in %s",
    (mode, _, over, phase) => {
      mocks.phase = phase;
      renderRoom(mode, over);

      expect(
        screen.getByRole("heading", { name: "Interview complete" }),
      ).toBeTruthy();
      expect(
        screen.getByRole("link", { name: "Get feedback" }).getAttribute("href"),
      ).toBe(feedbackStartRoute(SESSION_ID));
    },
  );

  it("keeps the lobby of a custom interview that is still in progress", () => {
    renderRoom("custom");

    expect(screen.getByRole("button", { name: "Join live" })).toBeTruthy();
  });
});

describe("ActiveInterview: the format hint in Join now and the live call (AF3a AC7, AC8)", () => {
  function renderHinted({
    hint = true,
    type = "hypothetical",
    kind = "main",
    mode = "generated",
    phase = "your-turn",
  }: {
    hint?: boolean;
    type?: string | null;
    kind?: string;
    mode?: string;
    phase?: string;
  } = {}) {
    mocks.phase = phase;
    const interview = {
      session: { ...IN_PROGRESS.session, mode, show_format_hint: hint },
      current_question: {
        ...IN_PROGRESS.current_question,
        question_type: type,
        question_kind: kind,
      },
    } as unknown as Interview;
    render(
      <ActiveInterview
        interview={interview}
        transcript={[]}
        onRetryThread={vi.fn()}
        isEnded={false}
        onEnd={vi.fn()}
        onStartNew={vi.fn()}
        initials="AB"
      />,
    );
  }
  const card = () => screen.queryByRole("region", { name: "Answer format" });

  it("shows the card for a typed question when the hint is on", () => {
    renderHinted();

    expect(card()).toBeTruthy();
    expect(screen.getByTestId("format-line").textContent).toBe(
      "Hypothetical · Approach → Steps → Validation",
    );
  });

  it("shows no card when the hint is off", () => {
    renderHinted({ hint: false });

    expect(card()).toBeNull();
  });

  it("shows no card, and no error, for a question with no type", () => {
    renderHinted({ type: null });

    expect(card()).toBeNull();
  });

  it("shows a follow-up its main question's card", () => {
    renderHinted({ kind: "follow_up", type: "story" });

    expect(screen.getByTestId("format-line").textContent).toContain("Story");
  });

  it("hides the card while the next question streams and shows it again after", () => {
    mocks.streaming = true;
    renderHinted();
    expect(card()).toBeNull();

    cleanup();
    mocks.streaming = false;
    renderHinted();
    expect(card()).toBeTruthy();
  });

  it("follows the interview it is given: a refetched question brings its own card (EC9, EC10)", () => {
    const withType = (question_type: string) =>
      ({
        session: { ...IN_PROGRESS.session, show_format_hint: true },
        current_question: { ...IN_PROGRESS.current_question, question_type },
      }) as unknown as Interview;
    mocks.phase = "your-turn";
    const props = {
      transcript: [],
      onRetryThread: vi.fn(),
      isEnded: false,
      onEnd: vi.fn(),
      onStartNew: vi.fn(),
      initials: "AB",
    };
    const { rerender } = render(
      <ActiveInterview interview={withType("hypothetical")} {...props} />,
    );
    expect(screen.getByTestId("format-line").textContent).toContain(
      "Hypothetical",
    );

    rerender(<ActiveInterview interview={withType("opinion")} {...props} />);

    expect(screen.getByTestId("format-line").textContent).toContain("Opinion");
  });

  it("shows the card in the live call, with the same question's type", () => {
    renderHinted({ phase: "lobby" });
    joinLive();

    expect(screen.getByText("live call")).toBeTruthy();
    expect(screen.getByTestId("format-line").textContent).toContain(
      "Hypothetical",
    );
  });

  it("shows no card in the live call with the switch off, or for an untyped question", () => {
    renderHinted({ phase: "lobby", hint: false });
    joinLive();
    expect(card()).toBeNull();

    cleanup();
    renderHinted({ phase: "lobby", type: null });
    joinLive();
    expect(card()).toBeNull();
  });
});
