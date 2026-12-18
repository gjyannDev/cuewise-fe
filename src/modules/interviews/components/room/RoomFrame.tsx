"use client";

import type { ReactNode } from "react";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

import { InterviewerAvatar } from "@/modules/interviews/components/common/InterviewerAvatar";
import type {
  InterviewSession,
  RoomCameraTile,
} from "@/modules/interviews/types/interviews.types";
import { CameraTile } from "./CameraTile";
import { InterviewTitleBar } from "./InterviewTitleBar";

type RoomFrameProps = {
  session: InterviewSession;
  mainNumber: number;
  stage: {
    /** The interviewer is speaking: the avatar's ring shows. */
    speaking: boolean;
    /** The room's one live region. */
    status: ReactNode;
    /** More lines in the live region (hints). */
    statusExtra?: ReactNode;
    /** What the interviewer said last; not a live region. */
    captions?: string;
    /** Under the avatar (the live call's visualizer). */
    avatarExtra?: ReactNode;
    /** On the stage's top edge (the recording chip, the closed room's transcript toggle). */
    overlay?: ReactNode;
  };
  /** The candidate's own tile; omit it on a finished interview (no camera). */
  camera?: RoomCameraTile;
  /** The transcript beside the stage (desktop) or in a bottom drawer (phone); the control bar's toggle drives it. */
  transcript: {
    panel: ReactNode;
    open: boolean;
    onOpenChange: (open: boolean) => void;
  };
  /** The question's format card (AF3a), under the stage; Join now only. */
  formatHint?: ReactNode;
  /** Under the stage: the control bar, or a retry notice. */
  footer?: ReactNode;
  /** Shown in the middle of the stage in place of the avatar, captions and tiles (a "you left the call" screen). */
  closing?: ReactNode;
};

/**
 * The room's look, shared by Join now and Join live: the title bar with the progress on top; the stage (a dark call
 * surface with the interviewer's tile, its captions and status, and the candidate's picture-in-picture tile) with the
 * footer under it; the transcript beside it when open. The room is exactly as tall as the viewport below the app
 * header, so the window never scrolls, and it fades in from the lobby. Plain props: it knows neither LiveKit nor turns.
 */
export function RoomFrame({
  session,
  mainNumber,
  stage,
  camera,
  transcript,
  formatHint,
  footer,
  closing,
}: RoomFrameProps) {
  const isMobile = useIsMobile();
  const sidePanel = transcript.open && !isMobile;

  return (
    // Sized from AppShell's variables so the window never scrolls; dvh follows the mobile browser UI.
    <div className="flex h-[calc(100dvh-var(--app-header-height)-2*var(--app-content-py))] min-h-0 w-full flex-col motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300">
      <InterviewTitleBar session={session} mainNumber={mainNumber} />

      <div
        className={cn(
          "grid min-h-0 flex-1 gap-4",
          sidePanel && "md:grid-cols-[minmax(0,1fr)_minmax(320px,400px)]",
        )}
      >
        <section aria-label="Stage" className="flex min-h-0 flex-col">
          {/* Always the dark call surface: the `dark` class scopes the dark theme tokens to the stage (AC18). */}
          <div className="dark relative flex min-h-0 flex-1 flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl bg-linear-to-b from-card to-background p-4 text-foreground">
            {stage.overlay}

            {closing ?? (
              <>
                <div className="relative rounded-full p-2">
                  {stage.speaking && (
                    <>
                      {/* The static ring stays for reduced motion; the second one pulses outward otherwise (EC16). */}
                      <span
                        aria-hidden
                        className="absolute inset-0 rounded-full ring-4 ring-primary/60"
                      />
                      <span
                        aria-hidden
                        className="absolute inset-0 rounded-full ring-2 ring-primary/40 motion-safe:animate-ping"
                      />
                    </>
                  )}
                  <InterviewerAvatar
                    size="default"
                    className="relative size-24 sm:size-32 [&_svg]:size-10 sm:[&_svg]:size-14"
                  />
                </div>
                {stage.avatarExtra}

                {/* Captions: what the interviewer said last, also when it is muted (EC18). Not a live region (AC10). */}
                {stage.captions && (
                  <p className="line-clamp-3 max-w-2xl text-center text-base leading-relaxed text-pretty wrap-anywhere sm:text-lg">
                    {stage.captions}
                  </p>
                )}
              </>
            )}

            {/* The room's one live region: every change is announced here, once (spec, Accessibility; AC20). */}
            <div
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="flex min-h-10 flex-col items-center text-center"
            >
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                {stage.status}
              </p>
              {stage.statusExtra}
            </div>

            {!closing && (
              <span className="absolute bottom-3 left-3 rounded-md bg-background/70 px-2 py-0.5 text-xs font-medium backdrop-blur-sm">
                Interviewer
              </span>
            )}

            {camera && !closing && (
              <CameraTile
                stream={camera.stream}
                initials={camera.initials}
                label="You"
                className="absolute right-3 bottom-3 aspect-video w-28 shadow-lg ring-1 ring-border sm:w-44"
              />
            )}
          </div>
          {/* Scrolls on its own, so a tall card never pushes the stage or the controls off a short screen. */}
          {formatHint && (
            <div className="mt-3 max-h-40 overflow-y-auto">{formatHint}</div>
          )}
          {footer}
        </section>

        {sidePanel && (
          // Not a landmark of its own: the panel inside is already the "Transcript" region.
          <div className="hidden min-h-0 flex-col rounded-2xl border px-2 md:flex">
            {transcript.panel}
          </div>
        )}
      </div>

      {isMobile && (
        <Drawer open={transcript.open} onOpenChange={transcript.onOpenChange}>
          <DrawerContent className="h-[85dvh] data-[vaul-drawer-direction=bottom]:max-h-[85dvh]">
            <DrawerHeader className="pb-0">
              <DrawerTitle>Transcript</DrawerTitle>
            </DrawerHeader>
            <div className="flex min-h-0 flex-1 flex-col px-4">
              {transcript.panel}
            </div>
          </DrawerContent>
        </Drawer>
      )}
    </div>
  );
}
