"use client";

import { MenuIcon } from "lucide-react";
import {
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import {
  LANDING_CTA,
  LANDING_MENU_LABEL,
  LANDING_NAV_LINKS,
  LANDING_SECTIONS,
  type LandingSectionId,
} from "@/modules/marketing/constants";

import { BrandWordmark } from "./BrandWordmark";

/** A section counts as "being read" once its top passes this share of the viewport's height. */
const READING_LINE = 0.4;
const START_BUTTON_CLASS =
  "h-10 px-4 text-[15px] font-semibold sm:h-11 sm:px-5";
/** The header never hides over the hero; past it, it slides away while scrolling down and back on any scroll up. */
const HIDE_AFTER_PX = 640;
/** Scroll jitter (a trackpad's tiny moves) under this many pixels doesn't flip the header. */
const SCROLL_SLACK_PX = 4;

/** The nav section being read, or null over the hero or a section the nav doesn't list (history). */
function sectionBeingRead(): LandingSectionId | null {
  const line = window.innerHeight * READING_LINE;
  let current: (typeof LANDING_SECTIONS)[number] | null = null;
  for (const section of LANDING_SECTIONS) {
    const top = document
      .getElementById(section.id)
      ?.getBoundingClientRect().top;
    if (top !== undefined && top <= line) current = section;
  }
  return current?.nav ? current.id : null;
}

type MarketingNavProps = {
  /**
   * On the landing page the header carries the section links, tracks the section being read and fills a reading
   * progress line. Elsewhere (sign in, sign up) it keeps only the wordmark and one way to the other auth page, so
   * nothing pulls the visitor away from the form.
   */
  onLanding?: boolean;
};

/**
 * Sticky header: the wordmark left, the section links centered (a 1fr/auto/1fr grid keeps them truly centered),
 * actions right. Seamless with the hero at the top; a border and shadow appear once the page scrolls, an underline
 * follows the section being read, and a line along the bottom fills with reading progress. Past the hero it slides away
 * while scrolling down and comes back on scroll up or keyboard focus. Every link is a plain anchor, so it all works
 * before hydration; reduced motion drops the slide and the spring.
 */
export function MarketingNav({ onLanding = true }: MarketingNavProps) {
  // Off the landing page, the one action is the auth page you're not on.
  const otherDoor =
    usePathname() === LANDING_CTA.start.href
      ? LANDING_CTA.signIn
      : LANDING_CTA.start;
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<LandingSectionId | null>(null);

  // Motion batches scroll events per frame; reading six section tops per frame is cheap.
  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - (scrollY.getPrevious() ?? y);
    setScrolled(y > 8);
    if (onLanding) setActive(sectionBeingRead());
    if (y < HIDE_AFTER_PX || delta < -SCROLL_SLACK_PX) setHidden(false);
    else if (delta > SCROLL_SLACK_PX) setHidden(true);
  });

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "dark sticky top-0 z-40 border-b bg-background text-foreground transition-[border-color,box-shadow] duration-300",
          // The shadow only while shown: it reaches below the header, so a hidden header would leave it peeking in.
          scrolled ? "border-border" : "border-transparent",
          scrolled && !hidden && "shadow-[0_12px_32px_-16px_rgb(0_0_0/0.6)]",
        )}
      >
        {onLanding && (
          <motion.div
            aria-hidden
            style={{ scaleX: progress }}
            className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-primary"
          />
        )}
        <div
          className={cn(
            "mx-auto grid h-18 w-full max-w-6xl grid-cols-[1fr_auto] items-center gap-6 px-5 sm:px-8",
            onLanding && "md:grid-cols-[1fr_auto_1fr]",
          )}
        >
          <Link
            href="/"
            aria-label="Cuewise home"
            className="justify-self-start rounded-sm text-xl"
          >
            <BrandWordmark />
          </Link>

          {onLanding && (
            <nav
              aria-label="Sections"
              className="hidden h-full items-stretch gap-9 md:flex"
            >
              {LANDING_NAV_LINKS.map(({ id, label }) => (
                <Link
                  key={id}
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className={cn(
                    "relative flex items-center text-[15px] font-medium transition-colors",
                    active === id
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {label}
                  {active === id && (
                    <motion.span
                      layoutId="nav-reading"
                      className="absolute inset-x-0 bottom-5 h-0.5 rounded-full bg-primary"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 40,
                      }}
                    />
                  )}
                </Link>
              ))}
            </nav>
          )}

          {onLanding ? (
            <div className="flex items-center gap-2 justify-self-end sm:gap-5">
              <Link
                href={LANDING_CTA.signIn.href}
                className="hidden text-[15px] font-medium text-muted-foreground transition-colors hover:text-foreground sm:block"
              >
                {LANDING_CTA.signIn.label}
              </Link>
              <Button asChild className={START_BUTTON_CLASS}>
                <Link href={LANDING_CTA.start.href}>
                  {LANDING_CTA.start.label}
                </Link>
              </Button>
              <MobileMenu />
            </div>
          ) : (
            <Button
              asChild
              className={cn(START_BUTTON_CLASS, "justify-self-end")}
            >
              <Link href={otherDoor.href}>{otherDoor.label}</Link>
            </Button>
          )}
        </div>
      </motion.header>
    </MotionConfig>
  );
}

/** The section links and Sign in on phones; Start practicing stays in the bar. */
function MobileMenu() {
  const links = [
    ...LANDING_NAV_LINKS.map(({ id, label }) => ({ href: `#${id}`, label })),
    LANDING_CTA.signIn,
  ];

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-10 md:hidden"
          aria-label={LANDING_MENU_LABEL}
        >
          <MenuIcon className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle className="text-lg">
            <BrandWordmark />
          </SheetTitle>
        </SheetHeader>
        <nav aria-label="Sections" className="flex flex-col gap-1 px-4">
          {links.map(({ href, label }) => (
            <SheetClose key={href} asChild>
              <Link
                href={href}
                className="rounded-md px-3 py-3 text-base font-medium hover:bg-muted"
              >
                {label}
              </Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
