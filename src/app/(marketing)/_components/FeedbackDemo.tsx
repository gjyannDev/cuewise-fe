"use client";

import { CheckIcon, LightbulbIcon, RotateCcwIcon, XIcon } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FEEDBACK_DEMO } from "@/modules/marketing/constants";

const WORD_MS = 75;

/** Every word with the sentence it belongs to, and where each sentence ends (in words). */
const WORDS = FEEDBACK_DEMO.sentences.flatMap(({ text }, sentence) =>
  text.split(" ").map((word) => ({ word, sentence })),
);
const SENTENCE_ENDS = FEEDBACK_DEMO.sentences.map((_, sentence) =>
  WORDS.reduce(
    (end, word, index) => (word.sentence === sentence ? index + 1 : end),
    0,
  ),
);

type PartState = "checking" | "found" | "missing";

/**
 * The page's one orchestrated moment: an answer arrives like live captions and each part of its format is checked as
 * the sentence proving it lands. Plays once when scrolled into view; "Play again" restarts it. Reduced motion shows the
 * finished result.
 */
export function FeedbackDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);

  // One timeout per word: the next word is scheduled only after this one shows, and the chain stops at the last word.
  useEffect(() => {
    if (!inView || reduce || shown >= WORDS.length) return;
    const timer = setTimeout(() => setShown((count) => count + 1), WORD_MS);
    return () => clearTimeout(timer);
  }, [inView, reduce, shown]);

  const visible = reduce ? WORDS.length : shown;
  const done = visible >= WORDS.length;
  const heard = (sentence: number) => visible >= SENTENCE_ENDS[sentence];

  const partState = (part: string): PartState => {
    const proof = FEEDBACK_DEMO.sentences.findIndex(
      (sentence) => sentence.part === part,
    );
    if (proof !== -1 && heard(proof)) return "found";
    return done ? "missing" : "checking";
  };

  const replay = () => {
    setShown(0);
  };

  return (
    <figure
      ref={ref}
      className="grid overflow-hidden rounded-xl border bg-card lg:grid-cols-[3fr_2fr]"
    >
      <figcaption className="sr-only">{FEEDBACK_DEMO.label}</figcaption>

      <div aria-hidden className="p-6 md:p-10">
        <p className="text-sm text-muted-foreground">
          {FEEDBACK_DEMO.question}
        </p>

        <p className="mt-5 text-xl leading-relaxed font-medium text-pretty md:text-2xl md:leading-relaxed">
          {WORDS.map(({ word, sentence }, index) => {
            const proves = FEEDBACK_DEMO.sentences[sentence].part !== null;
            return (
              <motion.span
                key={index}
                initial={false}
                animate={{
                  opacity: index < visible ? 1 : 0,
                  filter: index < visible ? "blur(0px)" : "blur(4px)",
                }}
                transition={{ duration: 0.25 }}
                className={cn(
                  "decoration-2 underline-offset-[7px] transition-[text-decoration-color] duration-500",
                  proves && "underline decoration-transparent",
                  proves && heard(sentence) && "decoration-secondary-text",
                )}
              >
                {word}{" "}
              </motion.span>
            );
          })}
        </p>
      </div>

      <div className="flex flex-col border-t bg-background/40 p-6 md:p-10 lg:border-t-0 lg:border-l">
        <p aria-hidden className="font-semibold">
          {FEEDBACK_DEMO.formatTitle}
        </p>
        <ul aria-hidden className="mt-4 border-t">
          {FEEDBACK_DEMO.parts.map((part) => {
            const state = partState(part);
            return (
              <li key={part} className="border-b py-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-6 shrink-0 place-items-center">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={state}
                        initial={{ scale: 0.4, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.4, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className={cn(
                          "grid size-6 place-items-center rounded-full",
                          state === "found" &&
                            "bg-secondary-text/15 text-secondary-text",
                          state === "missing" &&
                            "bg-destructive/15 text-destructive",
                        )}
                      >
                        {state === "found" && (
                          <CheckIcon className="size-3.5" />
                        )}
                        {state === "missing" && <XIcon className="size-3.5" />}
                        {state === "checking" && (
                          <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground motion-reduce:animate-none" />
                        )}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="font-medium">{part}</span>
                  <span
                    className={cn(
                      "ml-auto text-sm",
                      state === "found" && "text-secondary-text",
                      state === "missing" && "text-destructive",
                      state === "checking" && "text-muted-foreground",
                    )}
                  >
                    {
                      FEEDBACK_DEMO[
                        state === "checking"
                          ? "listening"
                          : state === "found"
                            ? "present"
                            : "missing"
                      ]
                    }
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {state === "missing" && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="flex gap-2 overflow-hidden pl-9 text-sm text-muted-foreground"
                    >
                      <LightbulbIcon className="mt-2.5 size-4 shrink-0 text-primary" />
                      <span className="pt-2">{FEEDBACK_DEMO.tip}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        <div className="mt-auto flex justify-end pt-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={replay}
            disabled={!done || reduce === true}
          >
            <RotateCcwIcon />
            {FEEDBACK_DEMO.replay}
          </Button>
        </div>
      </div>
    </figure>
  );
}
