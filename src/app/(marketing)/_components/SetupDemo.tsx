"use client";

import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LANDING_CTA, SETUP_DEMO } from "@/modules/marketing/constants";

const { groups, autoplay } = SETUP_DEMO;
const LAST_STEP = groups.length * 2;
const STEP_MS = 450;
const FIRST_STEP_MS = 600;

/** The chosen option's index in each group, or null while a group has no choice. */
type Picks = readonly (number | null)[];

/**
 * The autoplay at a given step: each group takes two steps, an odd step presses the option (it dips like a click) and
 * the next even step selects it.
 */
function autoplayAt(step: number): { picks: Picks; pressing: readonly [number, number] | null } {
  const picks = groups.map((_, group) => (step >= 2 * group + 2 ? autoplay[group] : null));
  const group = (step - 1) / 2;
  return { picks, pressing: step % 2 === 1 ? [group, autoplay[group]] : null };
}

/**
 * The setup form as a live panel: it fills itself in once when scrolled into view, and any click hands it over to the
 * visitor. Reduced motion shows it filled in, still clickable.
 */
export function SetupDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [manual, setManual] = useState<Picks | null>(null);

  // One timeout per step, like the feedback demo: the chain stops at the last step or as soon as the visitor clicks.
  useEffect(() => {
    if (!inView || reduce || manual || step >= LAST_STEP) return;
    const timer = setTimeout(() => setStep((current) => current + 1), step === 0 ? FIRST_STEP_MS : STEP_MS);
    return () => clearTimeout(timer);
  }, [inView, reduce, manual, step]);

  const auto = autoplayAt(reduce ? LAST_STEP : step);
  const picks = manual ?? auto.picks;
  const pressing = manual ? null : auto.pressing;

  // Functional update: quick clicks each build on the latest choices, not on this render's snapshot.
  const choose = (group: number, option: number) =>
    setManual((current) => (current ?? auto.picks).map((pick, index) => (index === group ? option : pick)));

  const [role, level, type, length] = groups.map((group, index) => {
    const pick = picks[index];
    return pick === null ? null : group.options[pick];
  });
  const named = [level, role].filter(Boolean).join(" ");
  const title = named ? `${named} ${SETUP_DEMO.interview}` : SETUP_DEMO.empty;
  const meta = [type, length].filter(Boolean).join(", ");

  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref} role="group" aria-label={SETUP_DEMO.label} className="overflow-hidden rounded-xl border bg-card">
        <div className="space-y-6 p-6 md:p-8">
          {groups.map((group, groupIndex) => (
            <fieldset key={group.id}>
              <legend className="text-sm font-semibold">{group.label}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.options.map((option, optionIndex) => {
                  const selected = picks[groupIndex] === optionIndex;
                  const pressed = pressing?.[0] === groupIndex && pressing[1] === optionIndex;
                  return (
                    <motion.button
                      key={option}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => choose(groupIndex, optionIndex)}
                      animate={{ scale: pressed ? 0.93 : 1 }}
                      whileTap={{ scale: 0.93 }}
                      transition={{ duration: 0.15 }}
                      className={cn(
                        "relative rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                        selected ? "border-primary text-primary-foreground" : "hover:bg-muted",
                        pressed && "border-primary bg-primary/10",
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId={`setup-${group.id}`}
                          className="absolute inset-0 rounded-full bg-primary"
                          transition={{ type: "spring", stiffness: 500, damping: 38 }}
                        />
                      )}
                      <span className="relative">{option}</span>
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t bg-muted/50 p-6 sm:flex-row sm:items-center md:px-8">
          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={title}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className={cn("font-semibold", !named && "text-muted-foreground")}
              >
                {title}
              </motion.p>
            </AnimatePresence>
            <p className="mt-0.5 min-h-5 text-sm text-muted-foreground">{meta}</p>
          </div>
          <Button asChild className="shrink-0">
            <Link href={LANDING_CTA.start.href}>{LANDING_CTA.start.label}</Link>
          </Button>
        </div>
      </div>
    </MotionConfig>
  );
}
