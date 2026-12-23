import {
  CheckIcon,
  FileTextIcon,
  ListChecksIcon,
  MessageSquareQuoteIcon,
  MicIcon,
  UserRoundIcon,
  Volume2Icon,
  XIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ANSWER_COPY,
  FAQ_ITEMS,
  FEEDBACK_COPY,
  FINAL_CTA_COPY,
  HISTORY_COPY,
  LANDING_BUTTON_CLASS,
  LANDING_CTA,
  LANDING_DESCRIPTION,
  LANDING_HEADINGS,
  LANDING_SHOTS,
  LANDING_TITLE,
  PRACTICE_COPY,
  PRACTICE_DEMO,
  SETUP_COPY,
} from "@/modules/marketing/constants";
import { MarketingFooter } from "@/modules/marketing/components/site/MarketingFooter";
import { MarketingNav } from "@/modules/marketing/components/site/MarketingNav";

import { FeedbackDemo } from "./_components/FeedbackDemo";
import { HeroSection } from "./_components/HeroSection";
import { LandingSection } from "./_components/LandingSection";
import { Reveal } from "./_components/Reveal";
import { ScreenshotFrame } from "./_components/ScreenshotFrame";
import { SetupDemo } from "./_components/SetupDemo";
import { VoiceMeter } from "./_components/VoiceMeter";

/** Motion renders reveals hidden until JavaScript runs; without JavaScript this shows them as they are. */
const NO_SCRIPT_REVEAL =
  "[data-reveal]{opacity:1!important;transform:none!important}";

export const metadata: Metadata = {
  title: LANDING_TITLE,
  description: LANDING_DESCRIPTION,
};

/** The public landing page. Static: it reads no cookies; proxy.ts sends signed-in users on to the app. */
export default function LandingPage() {
  return (
    <>
      <noscript>
        <style>{NO_SCRIPT_REVEAL}</style>
      </noscript>
      <MarketingNav />
      <main className="flex-1">
        <HeroSection />
        <HowItWorksSection />
        <FeedbackSection />
        <PracticeSection />
        <HistorySection />
        <FaqSection />
        <FinalCta />
      </main>
      <MarketingFooter />
    </>
  );
}

/**
 * The page's one layout for text beside a visual, so edges and tops line up from section to section: 12 columns, the
 * text in 5, the visual in 7, both starting on the same top line.
 */
const GRID = {
  row: "grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12",
  text: "lg:col-span-5",
  visual: "lg:col-span-7",
} as const;

/** One heading size for every h3 under a section's h2. */
const H3_CLASS = "text-2xl tracking-[-0.02em] md:text-3xl";

const SETUP_EXTRA_ICONS = [FileTextIcon, UserRoundIcon] as const;

/** Steps 1 and 2 of the story; step 3, the feedback, is the dark band right after it. */
function HowItWorksSection() {
  return (
    <LandingSection
      id="how-it-works"
      heading={LANDING_HEADINGS.howItWorksHeading}
    >
      <div className={GRID.row}>
        <div className={GRID.text}>
          <StepTitle step={1} title={SETUP_COPY.title} />
          <p className="mt-4 text-lg text-pretty text-muted-foreground">
            {SETUP_COPY.body}
          </p>
          <ul className="mt-8 border-b">
            {SETUP_COPY.extras.map(({ title, body }, index) => {
              const Icon = SETUP_EXTRA_ICONS[index];
              return (
                <li key={title} className="flex gap-4 border-t py-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-md border bg-card text-primary">
                    <Icon className="size-4" />
                  </span>
                  <span>
                    <span className="block font-semibold">{title}</span>
                    <span className="mt-1 block text-muted-foreground">
                      {body}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className={GRID.visual}>
          <SetupDemo />
        </div>
      </div>

      <div className="mt-20 border-t pt-20 md:mt-24 md:pt-24">
        <div className="max-w-2xl">
          <StepTitle step={2} title={ANSWER_COPY.title} />
          <p className="mt-4 text-lg text-pretty text-muted-foreground">
            {ANSWER_COPY.body}
          </p>
        </div>
        <AnswerPipeline />
        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
          {ANSWER_COPY.modes.map(({ title, body, note }) => (
            <div key={title}>
              <h4 className="text-lg font-semibold">{title}</h4>
              <p className="mt-2 text-muted-foreground">{body}</p>
              <p className="mt-4 text-sm font-medium text-primary-text">
                {note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </LandingSection>
  );
}

const PIPELINE_ICONS = [
  MicIcon,
  FileTextIcon,
  ListChecksIcon,
  MessageSquareQuoteIcon,
] as const;

/** What really happens to an answer, as a diagram in the room's navy: four steps on one track, arriving in order. */
function AnswerPipeline() {
  return (
    <div
      role="img"
      aria-label={ANSWER_COPY.pipelineLabel}
      className="dark mt-10 rounded-xl border bg-background px-6 py-10 text-foreground md:px-10 md:py-12"
    >
      <ol aria-hidden className="relative grid gap-8 md:grid-cols-4 md:gap-6">
        <span className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-px bg-border md:block" />
        {ANSWER_COPY.pipeline.map(({ title, body }, index) => {
          const Icon = PIPELINE_ICONS[index];
          return (
            <li key={title} className="relative">
              <Reveal
                delay={0.1 + index * 0.12}
                className="flex items-center gap-4 md:flex-col md:gap-5 md:text-center"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-md border bg-card text-primary">
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block font-medium">{title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {body}
                  </span>
                </span>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** The step's place in the sequence sits on the heading's own line, small, so the title stays the loud part. */
function StepTitle({ step, title }: { step: number; title: string }) {
  return (
    <h3 className={cn("flex items-baseline gap-3", H3_CLASS)}>
      <span
        aria-hidden
        className="font-body text-base font-medium text-primary-text tabular-nums"
      >
        {String(step).padStart(2, "0")}
      </span>
      {title}
    </h3>
  );
}

/**
 * The page's peak, in the room's navy, set as a stage: the live demo runs the full width, and what gets checked sits in
 * a strip of three underneath.
 */
function FeedbackSection() {
  const checks = [
    { title: FEEDBACK_COPY.typesLabel, body: FEEDBACK_COPY.types.join(", ") },
    {
      title: FEEDBACK_COPY.criteriaLabel,
      body: FEEDBACK_COPY.criteria.join(", "),
    },
    {
      title: FEEDBACK_COPY.formatCardTitle,
      body: `${FEEDBACK_COPY.formatCardBody} ${FEEDBACK_COPY.variants}`,
    },
  ];

  return (
    <LandingSection
      id="feedback"
      heading={LANDING_HEADINGS.feedbackHeading}
      intro={FEEDBACK_COPY.body}
      tone="dark"
    >
      <FeedbackDemo />
      <dl className="mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-12">
        {checks.map(({ title, body }) => (
          <div key={title} className="border-t pt-6">
            <dt className="text-lg font-semibold">{title}</dt>
            <dd className="mt-2 text-muted-foreground">{body}</dd>
          </div>
        ))}
      </dl>
    </LandingSection>
  );
}

/** Two cards side by side, each led by a small example of what that mode looks like. */
function PracticeSection() {
  const examples = [
    <DrillExample key="drill" />,
    <CustomExample key="custom" />,
  ];

  return (
    <LandingSection id="practice" heading={LANDING_HEADINGS.practiceHeading}>
      {/* Each card spans two shared rows (subgrid), so both example panels and both titles line up. */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:grid-rows-[auto_auto] md:gap-x-8 md:gap-y-0">
        {PRACTICE_COPY.map(({ title, fact, body }, index) => (
          <article
            key={title}
            className="grid min-w-0 grid-cols-1 overflow-hidden rounded-xl border bg-card md:row-span-2 md:grid-rows-subgrid"
          >
            <div className="border-b bg-muted/50 p-6 md:p-8">
              {examples[index]}
            </div>
            <div className="p-6 md:p-8">
              <h3 className={H3_CLASS}>{title}</h3>
              <p className="mt-3 font-medium text-primary-text">{fact}</p>
              <p className="mt-3 text-muted-foreground">{body}</p>
            </div>
          </article>
        ))}
      </div>
    </LandingSection>
  );
}

/** One drill question tried twice: the second try covers the part the first one missed. */
function DrillExample() {
  const { label, title, parts, tries } = PRACTICE_DEMO.drill;

  return (
    <figure className="h-full rounded-lg border bg-card p-5 shadow-xs">
      <figcaption className="sr-only">{label}</figcaption>
      <div aria-hidden>
        <p className="text-sm font-semibold">{title}</p>
        <ul className="mt-4 space-y-3">
          {tries.map((attempt) => (
            <li key={attempt.label} className="flex items-center gap-3">
              <span className="w-12 shrink-0 text-sm text-muted-foreground">
                {attempt.label}
              </span>
              <span className="flex min-w-0 flex-wrap gap-1.5">
                {parts.map((part, index) => (
                  <span
                    key={part}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium",
                      attempt.covered[index]
                        ? "border-secondary-text/30 bg-secondary-text/10 text-secondary-text"
                        : "border-dashed text-muted-foreground",
                    )}
                  >
                    {attempt.covered[index] ? (
                      <CheckIcon className="size-3" />
                    ) : (
                      <XIcon className="size-3" />
                    )}
                    {part}
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

/** A short list of the candidate's own questions, each one asked out loud. */
function CustomExample() {
  const { label, title, questions } = PRACTICE_DEMO.custom;

  return (
    <figure className="h-full rounded-lg border bg-card p-5 shadow-xs">
      <figcaption className="sr-only">{label}</figcaption>
      <div aria-hidden>
        <p className="text-sm font-semibold">{title}</p>
        <ol className="mt-4 space-y-2">
          {questions.map((question, index) => (
            <li key={question} className="flex items-center gap-3 text-sm">
              <span className="w-4 shrink-0 text-muted-foreground tabular-nums">
                {index + 1}
              </span>
              <span className="flex-1 truncate">{question}</span>
              <Volume2Icon className="size-4 shrink-0 text-primary" />
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}

/** A header row (the claim left, the detail right), then the whole dashboard, full width. */
function HistorySection() {
  return (
    <LandingSection
      id="history"
      heading={LANDING_HEADINGS.historyHeading}
      tone="muted"
      aside={
        <>
          <p className="text-lg text-pretty text-muted-foreground">
            {HISTORY_COPY.body}
          </p>
          <ul className="mt-6 border-b">
            {HISTORY_COPY.points.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 border-t py-3 font-medium"
              >
                <CheckIcon className="size-4 shrink-0 text-primary-text" />
                {point}
              </li>
            ))}
          </ul>
        </>
      }
    >
      <ScreenshotFrame
        shot={LANDING_SHOTS.dashboard}
        sizes="(min-width: 1152px) 1088px, 100vw"
      />
    </LandingSection>
  );
}

function FaqSection() {
  return (
    <LandingSection id="faq" heading={LANDING_HEADINGS.faqHeading} split>
      <Accordion type="single" collapsible className="lg:-mt-4">
        {FAQ_ITEMS.map(({ question, answer }) => (
          <AccordionItem key={question} value={question}>
            <AccordionTrigger className="text-lg">{question}</AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </LandingSection>
  );
}

/**
 * The closing panel, on the room's navy: the voice meter "speaks" as it arrives, then the closing line, what happens
 * next, and the one action (Sign in stays a quiet link for people who already practice).
 */
function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="dark bg-background py-24 text-foreground md:py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="overflow-hidden rounded-2xl border bg-card px-6 py-14 text-center sm:px-10 md:py-20">
          <VoiceMeter />
          <h2
            id="final-cta-heading"
            className="mx-auto mt-10 max-w-3xl text-4xl tracking-[-0.03em] text-balance md:mt-12 md:text-6xl"
          >
            {LANDING_HEADINGS.finalHeading}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-pretty text-muted-foreground">
            {FINAL_CTA_COPY.body}
          </p>
          <div className="mt-10 flex flex-col items-center gap-5">
            <Button
              asChild
              className={cn(LANDING_BUTTON_CLASS, "w-full sm:w-auto sm:px-8")}
            >
              <Link href={LANDING_CTA.start.href}>{LANDING_CTA.start.label}</Link>
            </Button>
            <p className="text-sm text-muted-foreground">
              {FINAL_CTA_COPY.signInPrompt}{" "}
              <Link
                href={LANDING_CTA.signIn.href}
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                {LANDING_CTA.signIn.label}
              </Link>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
