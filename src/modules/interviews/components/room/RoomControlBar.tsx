"use client";

import {
  KeyboardIcon,
  MessageSquareTextIcon,
  PhoneOffIcon,
  VideoIcon,
  VideoOffIcon,
  Volume2Icon,
  VolumeOffIcon,
} from "lucide-react";
import { Fragment, type ReactNode, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { Toggle } from "@/components/ui/toggle";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

import { CONTROL_LABELS, ROOM_SHORTCUTS } from "@/modules/interviews/constants";
import type { RoomCameraControl } from "@/modules/interviews/types/interviews.types";
import { formatClock } from "@/modules/interviews/utils/format.utils";
import { EndInterviewDialog } from "./EndInterviewDialog";

/**
 * A round control only one room has (Cancel and Replay for Join now, the microphone for the live call). With
 * `pressed` it is a toggle that turns red while pressed (the "off" look of the interviewer mute); without it, a button.
 */
type RoomBarButton = {
  label: string;
  icon: ReactNode;
  onClick: () => void;
  pressed?: boolean;
  disabled?: boolean;
  /** Announced as `aria-keyshortcuts`. */
  shortcut?: string;
  /** Before the camera toggle, or between the interviewer mute and the end button. */
  position: "start" | "beforeEnd";
};

type RoomControlBarProps = {
  /** Seconds on the clock at the bar's left (desktop only). */
  clock: number;
  camera: RoomCameraControl;
  /** The interviewer mute. */
  speaker: { muted: boolean; onToggle: () => void };
  transcript: { open: boolean; onToggle: () => void };
  /** The red phone button. `confirm` asks first (End interview); without it, `onEnd` runs on the click (Leave). */
  end: { label: string; disabled?: boolean; confirm: boolean; onEnd: () => void };
  /** The one big control before the round ones (Join now's Answer pill). */
  main?: ReactNode;
  buttons?: RoomBarButton[];
  /** Show the keyboard shortcuts popover (Join now has keyboard shortcuts; a live call doesn't). */
  shortcuts?: boolean;
  /** Above the bar, in the same column (Join now's review card and microphone message). */
  children?: ReactNode;
};

/** Meet-style round controls: 44 px on a phone (the minimum touch size), 48 px from `sm`. */
const ROUND = "size-11 shrink-0 rounded-full sm:size-12";
/** A quiet filled circle (no outline), like Meet's. */
const QUIET = "border-transparent bg-muted shadow-none hover:bg-muted/70 aria-pressed:bg-muted";

type TooltipControl = { open?: boolean; onOpenChange?: (open: boolean) => void };

/** An icon-only control's name, shown on hover and keyboard focus (AC1); the button keeps its own `aria-label`. */
function withTooltip(label: string, control: ReactNode, tooltip?: TooltipControl) {
  return (
    <Tooltip open={tooltip?.open} onOpenChange={tooltip?.onOpenChange}>
      <TooltipTrigger asChild>{control}</TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

function roundButton({ label, icon, onClick, pressed, disabled, shortcut }: RoomBarButton) {
  return withTooltip(
    label,
    pressed === undefined ? (
      <Button
        type="button"
        variant="ghost"
        className={cn(ROUND, QUIET)}
        aria-label={label}
        aria-keyshortcuts={shortcut}
        disabled={disabled}
        onClick={onClick}
      >
        {icon}
      </Button>
    ) : (
      <Toggle
        className={cn(ROUND, QUIET, "aria-pressed:bg-destructive/15 aria-pressed:text-destructive")}
        pressed={pressed}
        onPressedChange={onClick}
        disabled={disabled}
        aria-label={label}
      >
        {icon}
      </Toggle>
    ),
  );
}

/**
 * The room's floating control bar, like a call app's: the clock on the left (desktop); a pill with the optional `main`
 * control, the room's own round buttons, the camera and interviewer-mute toggles, the red phone button, the transcript
 * toggle and (Join now) the shortcuts help. Plain props: each room decides what its buttons do.
 */
export function RoomControlBar({
  clock,
  camera,
  speaker,
  transcript,
  end,
  main,
  buttons = [],
  shortcuts = false,
  children,
}: RoomControlBarProps) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [endTooltip, setEndTooltip] = useState(false);
  // The dialog gives focus back to End when it closes; that focus must not pop End's tooltip open (EC13).
  const [skipEndTooltip, setSkipEndTooltip] = useState(false);
  const endButton = useRef<HTMLButtonElement>(null);
  const buttonsAt = (position: RoomBarButton["position"]) =>
    buttons
      .filter((button) => button.position === position)
      .map((button) => <Fragment key={button.label}>{roundButton(button)}</Fragment>);

  return (
    <div className="flex shrink-0 flex-col items-center gap-3 pt-3">
      {children}

      <div className="relative flex w-full items-center justify-center">
        <span className="absolute left-0 hidden text-sm text-muted-foreground tabular-nums md:block">
          <span className="sr-only">Interview time </span>
          {formatClock(clock)}
        </span>

        <div
          role="group"
          aria-label="Interview controls"
          className="flex max-w-full items-center justify-center gap-1 rounded-full border bg-card p-1 shadow-md sm:gap-2 sm:p-2"
        >
          {main}
          {buttonsAt("start")}
          {withTooltip(
            CONTROL_LABELS.camera,
            <Toggle
              className={cn(ROUND, QUIET, "aria-[pressed=false]:bg-destructive/15 aria-[pressed=false]:text-destructive")}
              pressed={camera.on}
              onPressedChange={camera.onToggle}
              disabled={camera.starting}
              aria-label={CONTROL_LABELS.camera}
            >
              {camera.on ? <VideoIcon aria-hidden /> : <VideoOffIcon aria-hidden />}
            </Toggle>,
          )}
          {withTooltip(
            CONTROL_LABELS.mute,
            <Toggle
              className={cn(ROUND, QUIET, "aria-pressed:bg-destructive/15 aria-pressed:text-destructive")}
              pressed={speaker.muted}
              onPressedChange={speaker.onToggle}
              aria-label={CONTROL_LABELS.mute}
            >
              {speaker.muted ? <VolumeOffIcon aria-hidden /> : <Volume2Icon aria-hidden />}
            </Toggle>,
          )}
          {buttonsAt("beforeEnd")}
          {withTooltip(
            end.label,
            <Button
              ref={endButton}
              type="button"
              variant="destructive"
              className="h-11 w-11 shrink-0 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/80 sm:h-12 sm:w-16"
              aria-label={end.label}
              disabled={end.disabled}
              onClick={end.confirm ? () => setIsConfirmOpen(true) : end.onEnd}
            >
              <PhoneOffIcon aria-hidden />
            </Button>,
            {
              open: endTooltip && !isConfirmOpen,
              onOpenChange: (open) => {
                if (open && skipEndTooltip) {
                  setSkipEndTooltip(false);
                  return;
                }
                setEndTooltip(open);
              },
            },
          )}

          <span aria-hidden className="mx-0.5 hidden h-6 w-px bg-border sm:block" />

          {withTooltip(
            CONTROL_LABELS.transcript,
            <Toggle
              className={cn(ROUND, QUIET, "aria-pressed:bg-primary/15 aria-pressed:text-primary-text")}
              pressed={transcript.open}
              onPressedChange={transcript.onToggle}
              aria-label={CONTROL_LABELS.transcript}
            >
              <MessageSquareTextIcon aria-hidden />
            </Toggle>,
          )}
          {shortcuts && (
            <Popover>
              {withTooltip(
                CONTROL_LABELS.shortcuts,
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    className={cn(ROUND, QUIET, "hidden md:inline-flex")}
                    aria-label={CONTROL_LABELS.shortcuts}
                  >
                    <KeyboardIcon aria-hidden />
                  </Button>
                </PopoverTrigger>,
              )}
              <PopoverContent side="top" className="w-72">
                <PopoverTitle>{CONTROL_LABELS.shortcuts}</PopoverTitle>
                <dl className="mt-3 flex flex-col gap-2 text-sm">
                  {ROOM_SHORTCUTS.map(({ keys, action }) => (
                    <div key={action} className="flex items-center justify-between gap-3">
                      <dt className="text-muted-foreground">{action}</dt>
                      <dd>
                        <KbdGroup>
                          {keys.map((key) => (
                            <Kbd key={key}>{key}</Kbd>
                          ))}
                        </KbdGroup>
                      </dd>
                    </div>
                  ))}
                </dl>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>

      {end.confirm && (
        <EndInterviewDialog
          open={isConfirmOpen}
          onOpenChange={(open) => {
            if (!open) setSkipEndTooltip(true);
            setIsConfirmOpen(open);
          }}
          onConfirm={end.onEnd}
          returnFocusTo={endButton}
        />
      )}
    </div>
  );
}
