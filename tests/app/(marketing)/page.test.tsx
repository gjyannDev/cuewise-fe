// @vitest-environment happy-dom
import { screen, within } from "@testing-library/react";
import { prerender } from "react-dom/static";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import LandingPage from "@/app/(marketing)/page";
import { SIGNIN_ROUTE, SIGNUP_ROUTE } from "@/modules/auth/session/auth-session";
import {
  CRITERION_LABELS,
  CUSTOM_QUESTIONS_MAX,
  DURATION_MINUTES,
  LEVEL_LABELS,
  ROLE_LABELS,
} from "@/modules/interviews/constants";
import { FAQ_ITEMS, LANDING_HEADINGS, LANDING_SECTIONS, LANDING_MENU_LABEL } from "@/modules/marketing/constants";

let container: HTMLElement;

// The page is a Server Component tree with an async part (the cached footer year), so it is rendered to HTML the way
// Next prerenders it. That is also what a visitor without JavaScript gets (EC11).
beforeEach(async () => {
  const { prelude } = await prerender(<LandingPage />);
  document.body.innerHTML = await new Response(prelude).text();
  container = document.body;
});

afterEach(() => {
  document.body.innerHTML = "";
});

const linksNamed = (name: string) => screen.getAllByRole("link", { name });

describe("LandingPage", () => {
  it("has exactly one h1 (AC1)", () => {
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("renders the sections in the agreed order (AC1)", () => {
    const ids = [...container.querySelectorAll("main section[id]")].map((section) => section.id);

    expect(ids).toEqual(LANDING_SECTIONS.map(({ id }) => id));
  });

  it("sends every Start practicing to sign up and every Sign in to sign in (AC7)", () => {
    const start = linksNamed("Start practicing");
    const signIn = linksNamed("Sign in");

    expect(start.length).toBeGreaterThanOrEqual(3);
    expect(start.every((link) => link.getAttribute("href") === SIGNUP_ROUTE)).toBe(true);
    expect(signIn.length).toBeGreaterThanOrEqual(2);
    expect(signIn.every((link) => link.getAttribute("href") === SIGNIN_ROUTE)).toBe(true);
  });

  it("points every in-page link at a section that exists (AC7, EC12)", () => {
    const anchors = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];

    expect(anchors.length).toBeGreaterThan(0);
    for (const anchor of anchors) {
      expect(container.querySelector(anchor.getAttribute("href") ?? "#missing")).not.toBeNull();
    }
  });

  it("shows the product facts from the interviews constants (AC8)", () => {
    const text = document.body.textContent ?? "";

    for (const label of [...Object.values(ROLE_LABELS), ...Object.values(LEVEL_LABELS), ...Object.values(CRITERION_LABELS)]) {
      expect(text).toContain(label);
    }
    for (const minutes of DURATION_MINUTES) {
      expect(text).toContain(`${minutes} min`);
    }
    expect(text).toContain(`up to ${CUSTOM_QUESTIONS_MAX} of your own`);
  });

  it("renders the headline and every section heading (AC9)", () => {
    const text = document.body.textContent ?? "";

    for (const heading of Object.values(LANDING_HEADINGS)) {
      expect(text).toContain(heading);
    }
  });

  it("makes no price, free or testimonial claim (AC10)", () => {
    expect(document.body.textContent).not.toMatch(/\$|\bfree\b|pricing|testimonial/i);
  });

  it("has the 4 FAQ questions as keyboard-operable buttons (AC14)", () => {
    const faq = within(container.querySelector<HTMLElement>("#faq") ?? container);

    for (const { question } of FAQ_ITEMS) {
      expect(faq.getByRole("button", { name: question })).toBeTruthy();
    }
    expect(faq.getAllByRole("button")).toHaveLength(FAQ_ITEMS.length);
  });

  it("keeps Sign in and Start practicing in the header itself, outside the menu sheet (EC11)", () => {
    const header = within(screen.getByRole("banner"));

    expect(header.getByRole("link", { name: "Sign in" }).getAttribute("href")).toBe(SIGNIN_ROUTE);
    expect(header.getByRole("link", { name: "Start practicing" }).getAttribute("href")).toBe(SIGNUP_ROUTE);
  });

  it("has a named button that opens the phone menu (AC12)", () => {
    expect(screen.getByRole("button", { name: LANDING_MENU_LABEL })).toBeTruthy();
  });
});
