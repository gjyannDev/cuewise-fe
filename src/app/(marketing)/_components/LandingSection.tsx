import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { LandingSectionId } from "@/modules/marketing/constants";

import { Reveal } from "./Reveal";

type LandingSectionProps = {
  id: LandingSectionId;
  heading: string;
  intro?: string;
  /** Text beside the heading on wide screens (a header row); the content then runs full width below. */
  aside?: ReactNode;
  /** light: the page ground; muted: the soft band; dark: the interview room's navy. */
  tone?: "light" | "muted" | "dark";
  /** Heading in its own column on wide screens, content beside it (the FAQ). */
  split?: boolean;
  children: ReactNode;
};

const TONE_CLASS = {
  light: "",
  muted: "bg-hero-secondary",
  dark: "dark bg-background text-foreground",
} as const;

/**
 * One landing section: the same width, edges and rhythm everywhere (the h2 on top, content 64px below), with a few
 * deliberate variations so neighbouring sections don't share one composition. The heading rises in as it scrolls into
 * view and the content just after. An anchor target, offset below the sticky nav.
 */
export function LandingSection({
  id,
  heading,
  intro,
  aside,
  tone = "light",
  split = false,
  children,
}: LandingSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("scroll-mt-18 py-24 md:py-32", TONE_CLASS[tone])}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-6xl px-5 sm:px-8",
          split && "grid gap-10 lg:grid-cols-12 lg:gap-12",
        )}
      >
        <div
          className={cn(
            (split || aside) && "grid gap-6 lg:grid-cols-12 lg:gap-12",
            split && "lg:col-span-5",
          )}
        >
          <Reveal
            className={cn(
              "max-w-2xl",
              aside && "lg:col-span-7",
              split && "lg:col-span-12 lg:max-w-xs",
            )}
          >
            <h2
              id={headingId}
              className="text-4xl tracking-[-0.03em] text-balance md:text-5xl"
            >
              {heading}
            </h2>
            {intro && (
              <p className="mt-5 text-lg text-pretty text-muted-foreground">
                {intro}
              </p>
            )}
          </Reveal>
          {aside && (
            <Reveal
              delay={0.1}
              className="lg:col-span-5 lg:col-start-8 lg:pt-2"
            >
              {aside}
            </Reveal>
          )}
        </div>
        <Reveal
          delay={0.15}
          className={cn(split ? "lg:col-span-7" : "mt-12 md:mt-16")}
        >
          {children}
        </Reveal>
      </div>
    </section>
  );
}
