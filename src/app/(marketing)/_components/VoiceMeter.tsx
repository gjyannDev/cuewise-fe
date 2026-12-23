"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { FINAL_CTA_COPY } from "@/modules/marketing/constants";

const BAR_COUNT = 48;
/** Bars further than this from the middle only show from `sm` up, so the meter fits a phone. */
const PHONE_REACH = 15;
/** It speaks for under 5 seconds, then rests; hovering plays it again. */
const SPEAK_MS = 4200;

/** A repeatable 0-1 value per bar (no Math.random, so server and client render the same meter). */
const noise = (index: number) => {
  const value = Math.sin(index * 12.9898) * 43758.5453;
  return value - Math.floor(value);
};

/**
 * Three decimals. The server writes style values shortened ("0.892064", "scaleY(0.52617)") while the browser keeps the
 * full float, so long floats fail hydration; three-decimal values print the same on both.
 */
const round = (value: number) => Math.round(value * 1000) / 1000;

const MIDDLE = (BAR_COUNT - 1) / 2;
const BARS = Array.from({ length: BAR_COUNT }, (_, index) => {
  const envelope = Math.exp(-(((index - MIDDLE) / (BAR_COUNT * 0.28)) ** 2));
  const rest = round(Math.max(0.08, envelope * (0.3 + 0.5 * noise(index))));
  return {
    rest,
    peak: round(Math.min(1, rest * 1.7 + 0.25)),
    opacity: round(0.3 + 0.7 * envelope),
    duration: 0.7 + (index % 7) * 0.09,
    phone: Math.abs(index - MIDDLE) <= PHONE_REACH,
  };
});

/**
 * The closing panel's voice meter: the wordmark's level bars, wide. It speaks once when scrolled into view and again
 * on hover, each time for a few seconds; reduced motion leaves it at rest.
 */
export function VoiceMeter() {
  const reduce = useReducedMotion();
  const [speaking, setSpeaking] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const speak = () => {
    if (reduce) return;
    setSpeaking(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSpeaking(false), SPEAK_MS);
  };

  return (
    <motion.div
      role="img"
      aria-label={FINAL_CTA_COPY.meterLabel}
      onViewportEnter={speak}
      viewport={{ once: true, amount: 0.6 }}
      onPointerEnter={speak}
      className="flex h-24 items-center justify-center gap-1.5 md:h-28"
    >
      {BARS.map((bar, index) => (
        <motion.span
          key={index}
          // Per-bar computed values (height, fade) can't be Tailwind classes.
          style={{ opacity: bar.opacity }}
          initial={false}
          animate={{
            scaleY: speaking
              ? [bar.rest, bar.peak, bar.rest * 0.6, bar.peak * 0.8, bar.rest]
              : bar.rest,
          }}
          transition={
            speaking
              ? { duration: bar.duration, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.6, ease: "easeOut" }
          }
          className={cn(
            "h-full w-1 shrink-0 rounded-full bg-primary",
            !bar.phone && "hidden sm:block",
          )}
        />
      ))}
    </motion.div>
  );
}
