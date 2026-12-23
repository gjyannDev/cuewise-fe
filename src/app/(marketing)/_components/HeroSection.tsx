import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LANDING_BUTTON_CLASS, LANDING_CTA, LANDING_HEADINGS, LANDING_SHOTS } from "@/modules/marketing/constants";

import { Reveal } from "./Reveal";
import { ScreenshotFrame } from "./ScreenshotFrame";

/**
 * First screen, in the interview room's flat navy: the promise and the two actions centered, arriving in one short
 * load sequence. The real room below crosses the seam into the light page.
 */
export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="relative">
      <div aria-hidden className="dark absolute inset-x-0 top-0 bottom-24 bg-background md:bottom-56" />
      <div className="dark relative mx-auto w-full max-w-6xl px-5 pt-16 text-foreground sm:px-8 md:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal onLoad>
            <h1 id="hero-heading" className="text-5xl leading-[1.04] tracking-[-0.03em] text-balance sm:text-6xl lg:text-7xl">
              {LANDING_HEADINGS.heroHeadline}
            </h1>
          </Reveal>
          <Reveal onLoad delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-pretty text-muted-foreground md:text-xl">
              {LANDING_HEADINGS.heroSubhead}
            </p>
          </Reveal>
          <Reveal onLoad delay={0.2}>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild className={LANDING_BUTTON_CLASS}>
                <Link href={LANDING_CTA.start.href}>{LANDING_CTA.start.label}</Link>
              </Button>
              <Button asChild variant="outline" className={cn(LANDING_BUTTON_CLASS, "font-medium")}>
                <Link href={LANDING_CTA.seeFeedback.href}>{LANDING_CTA.seeFeedback.label}</Link>
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal onLoad delay={0.35} className="mt-14 md:mt-20">
          <ScreenshotFrame shot={LANDING_SHOTS.room} sizes="(min-width: 1152px) 1088px, 100vw" preload />
        </Reveal>
      </div>
    </section>
  );
}
