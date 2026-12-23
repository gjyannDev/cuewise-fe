"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Seconds to wait, to stagger siblings. */
  delay?: number;
  /** Starts on load instead of when scrolled into view (the hero). */
  onLoad?: boolean;
  className?: string;
};

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/**
 * Rises and fades its children in once. The `data-reveal` hook lets the page's `<noscript>` rule show the content when
 * JavaScript never runs (motion renders the hidden start state on the server). Reduced motion gets no animation.
 */
export function Reveal({ children, delay = 0, onLoad = false, className }: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  const shown = { opacity: 1, y: 0 };

  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 24 }}
      {...(onLoad ? { animate: shown } : { whileInView: shown, viewport: { once: true, margin: "0px 0px -80px 0px" } })}
      transition={{ duration: 0.7, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}
