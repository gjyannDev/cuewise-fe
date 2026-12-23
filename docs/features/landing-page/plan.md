# Implementation Plan: Landing Page

## Overview
This plan adds a public landing page at `/`, in a `(marketing)` route group, and moves the signed-in dashboard to `/dashboard`. Signed-out visitors learn what Cuewise is and go to sign up. Signed-in users never see the page.

## Architecture & Design
- **Routing.** Routing changes in two places:
  - `auth-session.ts` gets the route constants: a dashboard route and a public marketing route check. The role landing becomes `/dashboard`.
  - `proxy()` serves `/` to signed-out visitors (clearing a dead cookie) and redirects signed-in users to their role landing.
- **The page.** It is a static Server Component tree:
  - `page.tsx` composes the sections.
  - Copy and placeholders live in `src/modules/marketing/constants.ts`. Product facts are imported from `@/modules/interviews/constants`.
  - The only client code is the mobile menu, built on the shadcn `Sheet`.
- **Hero loop and mocks.** The hero loop is pure CSS keyframes. The product mocks are presentational JSX with fixed demo data and no data access.

## Approaches Considered

| Approach | Trade-offs | Chosen? |
|----------|-----------|---------|
| A. Landing at `/` in `(marketing)`, dashboard moved to `/dashboard`, and the session decided in `proxy()` | One-time route churn (2 src files, 4 test files), but `/` stays static and each URL means one thing | **Yes.** Settled in spec (Routing). It's the only option that keeps `/` prerenderable (AC11) |
| B. The same `/` renders landing or dashboard depending on the session | No URL change, but `/` must read cookies, so it can't be static. Two pages behind one URL is also harder to test | No. It breaks AC11 |
| C. Landing at `/welcome`, with signed-out `/` redirecting there | The smallest change, but the public URL is worse and there's an extra redirect on every first visit | No. The spec chose A |

These choices were confirmed while planning:
- **Light only.** The app has no ThemeProvider; dark mode is out of scope. The spec is updated.
- **Section files.** Each large section gets its own file, as an approved exception (see Trade-offs).
- **The hero loop is CSS keyframes,** not a client timer.

## Spec Requirements -> Implementation
- Role landing is `/dashboard`, `resolveSafeNext` falls back to it, and there's a public marketing route check -> Step 1
- `proxy()` for `/` (signed out, signed in, dead cookie, query or trailing slash) -> Step 2
- Dashboard moves to `/dashboard`, with the sidebar brand and Dashboard item updated -> Step 3
- Placeholders in one object, final copy, FAQ, and facts from existing constants -> Step 4
- `(marketing)` route, metadata, one `h1`, nav with mobile Sheet, footer, section wrapper -> Step 5
- Sections: Hero with room mock and CSS loop, Setup with form mock, Feedback with breakdown mock, then the text sections, FAQ and final CTA -> Steps 6a (Hero, loop), 6b (Setup, Feedback), 6c (text sections, FAQ, final CTA)
- Render test: section order, links and anchors, constants driving content, no forbidden claims -> Step 7
- Static build, responsive and reduced-motion checks, `graphify update .` -> Step 8

## Implementation Steps
Checkpoint interval: Checkpoint 1 after Step 3 (routing done), Checkpoint 2 after Step 6c (UI built)

1. **Route constants and landing route.**
   - In `auth-session.ts`:
     - Export `DASHBOARD_ROUTE = "/dashboard"` and `LANDING_ROUTE = "/"`.
     - Set `ROLE_LANDING_ROUTES.user` and `DEFAULT_LANDING_ROUTE` to `DASHBOARD_ROUTE`.
     - Add `isPublicMarketingRoute(pathname)`. It is true only for `/`, after `normalizePath`, so `/?ref=x` and a trailing slash count.
   - Update the existing expectations from `/` to `/dashboard`.
   - Files: `src/modules/auth/session/auth-session.ts`, `tests/modules/auth/session/auth-session.test.ts`
   - Verify: `npm test -- tests/modules/auth/session` + gate commands
   - Test: first
     - Seam (user-confirmed): `getRoleLandingRoute`, `resolveSafeNext`, `isPublicMarketingRoute`.
     - Slices, one at a time:
       1. User and unknown role land on `/dashboard`; admin lands on `/admin` (AC5, EC7).
       2. `resolveSafeNext` with no or unsafe `next` falls back to `/dashboard` (AC5).
       3. `resolveSafeNext("/", "user")` returns `/`: it is safe, not an auth page, and the role can open it (`auth-session.ts:57-66`). The hop on to `/dashboard` is asserted in Step 2, slice 7 (EC6).
       4. `isPublicMarketingRoute`: `/` is true; `/dashboard`, `/signin` and `/interviews` are false (EC13).

2. **`proxy()` for `/`.**
   - Add a branch before the protected-route branch for `isPublicMarketingRoute(pathname)`:
     - With a session, redirect to `getRoleLandingRoute(role)`.
     - With no session, call `NextResponse.next()`, and clear the cookie when it's dead. Don't add `expired` or a sign-in redirect.
   - Every other path keeps its current behavior.
   - Update the existing expectations that used `/` as the user landing.
   - Files: `src/proxy.ts`, `tests/proxy.test.ts`
   - Verify: `npm test -- tests/proxy.test.ts` + gate commands
   - Test: first
     - Seam (user-confirmed): `proxy(request)` response (status, `Location`, `Set-Cookie` delete).
     - Slices:
       1. No cookie on `/`: passes through with no redirect (AC1, EC1).
       2. `user` on `/` redirects to `/dashboard` (AC2, EC2, EC8).
       3. `admin` on `/` redirects to `/admin` (AC2, EC3).
       4. An expired cookie and an unreadable cookie on `/`: both pass through and delete `access_token`, with no redirect (AC3, EC4).
       5. `/?ref=x` behaves like `/` (EC13).
       6. Signed out on `/dashboard` redirects to `/signin?next=%2Fdashboard` (AC4, EC5).
       7. An authenticated `/signin` with `next=/` ends on `/dashboard` across the two hops (EC6).

3. **Move the dashboard to `/dashboard`.**
   - Move `src/app/(app)/page.tsx` to `src/app/(app)/dashboard/page.tsx`:
     - Change the `requireUser` target to `DASHBOARD_ROUTE`.
     - Import `DashboardContainer` from `@/app/(app)/_components/DashboardContainer`. It stays where it is, so its tests don't move.
   - In `navigation.constants.ts`, the user brand `href` and the Dashboard item `href` use `DASHBOARD_ROUTE`.
   - Check the admin brand: if it is `/`, it becomes `/admin`. Don't change it otherwise.
   - Update the existing navigation test.
   - Files: `src/app/(app)/page.tsx` (deleted), `src/app/(app)/dashboard/page.tsx` (new), `src/modules/navigation/navigation.constants.ts`, `tests/modules/navigation/navigation.constants.test.ts`
   - Verify: `npm test -- tests/modules/navigation tests/app` + gate commands
   - Test: after (constants test update, AC6)
   - Between this step and Step 5, `/` has no page, so signed-out visitors get a 404. That is accepted while the work is in progress.

   **Checkpoint 1.** Routing is complete.

4. **Marketing constants.**
   - Create `src/modules/marketing/constants.ts` with:
     - `LANDING_PLACEHOLDERS`: hero eyebrow, headline and subhead; every section h2; the final CTA heading. Each is visibly marked, for example `[Headline]`.
     - `LANDING_SECTIONS`: id and nav label, in order. These ids drive both the anchors and the nav.
     - CTA labels and hrefs, using `SIGNUP_ROUTE` and `SIGNIN_ROUTE`.
     - The final body copy for each section, taken from the outline drafted earlier in this conversation.
     - The three how-it-works steps.
     - Join now vs Live call copy, including `LIVE_HEADPHONES_NOTE`.
     - The 4 FAQ items.
     - The fixed demo data for the room, setup and feedback mocks.
   - Import the facts rather than retyping them: `ROLE_OPTIONS`, `LEVEL_OPTIONS`, `INTERVIEW_TYPE_OPTIONS`, `DURATION_MINUTES`, `CRITERION_LABELS`, `QUESTION_TYPE_LABELS`, `FORMAT_HINTS`, `CUSTOM_QUESTIONS_MAX`.
   - Write no price, "free", testimonial or invented-number copy.
   - Files: `src/modules/marketing/constants.ts`
   - Verify: gate commands
   - Test: skip (constants only; asserted through the Step 7 render test, AC8, AC9, AC10)

5. **Route, shell and nav.**
   - Create `src/app/(marketing)/page.tsx`:
     - A static Server Component.
     - Export `metadata` (title and description).
     - Compose the nav, sections and footer inside `<main>`. Read no cookies or request APIs.
   - Create `_components/MarketingNav.tsx`:
     - A Server Component `<header>` holding the brand, section links from `LANDING_SECTIONS`, Sign in and Start practicing.
     - Sign in and Start practicing stay visible outside the Sheet, so they work without JS (EC11).
     - It earns its file because it is big enough to keep `page.tsx` thin, and it renders the client boundary below.
   - Create `_components/MarketingMenu.tsx`:
     - `"use client"`. The shadcn `Sheet` with the section links, shown below `md`.
     - It earns its file as a client boundary.
   - Create `_components/LandingSection.tsx`:
     - A `<section id aria-labelledby>` with one wrap width, an h2 slot and `scroll-mt` equal to the nav height (EC12).
     - It earns its file because more than one file uses it.
   - Put the footer inline in `page.tsx`: brand, Sign in, Sign up and the year.
   - `sheet` and `accordion` already exist in `src/components/ui`, so there's no shadcn add.
   - Files: `src/app/(marketing)/page.tsx`, `src/app/(marketing)/_components/MarketingNav.tsx`, `src/app/(marketing)/_components/MarketingMenu.tsx`, `src/app/(marketing)/_components/LandingSection.tsx`
   - Verify: gate commands, plus `npm run dev` and opening `/` signed out
   - Test: after (Step 7)

   **Shared rules for 6a–6c:**
   - Use theme tokens only, with `cn()` for merging.
   - Hover and press states use the existing `Button` variants, plus a `-translate-y-0.5` lift on linked cards. Use no scroll reveals, parallax or tilt.
   - At 390px wide, use one column and full-width CTAs. The mocks simplify (hide secondary panels) rather than overflow (EC10, AC12).

6a. **Hero and loop.**
   - Create `HeroSection.tsx`:
     - The placeholder eyebrow, h1 and subhead, Start practicing, and a "See how feedback works" link to `#feedback`.
     - The room mock:
       - The interviewer tile, with its state label cycling listening → thinking → speaking through CSS keyframes, 3 s per state.
       - A "Question 2 of 4" caption.
       - The format card for a story question, built from `FORMAT_HINTS.story`.
     - The mock is `role="img"` with an `aria-label`. Its inner parts are `aria-hidden`.
   - Put the loop's keyframes in `globals.css` as a theme animation token.
   - Under `motion-reduce`, the loop rests on "listening" and all three labels stay readable to screen readers (EC9, AC13).
   - Files: `src/app/(marketing)/_components/HeroSection.tsx`, `src/app/globals.css`, `src/app/(marketing)/page.tsx`
   - Verify: gate commands, plus a manual look at 1440 and 390 in `npm run dev`, with reduced motion emulated
   - Test: after (Step 7 + Step 8 checks)

6b. **Setup and Feedback sections.**
   - Create `SetupSection.tsx`:
     - Role and level chips from constants, the type cards, and the duration options.
     - A job posting paste-or-link line and a résumé toggle line, in a static form mock.
   - Create `FeedbackSection.tsx`:
     - The 5 question-type chips.
     - One behavioral answer's breakdown: Situation and Action present with quotes, Result missing with a tip.
     - The criteria labels, the format-card note, and the STAR/CAR/PAR/SOAR/SHARE line from `FORMAT_HINTS.story.variants`.
   - Files: `src/app/(marketing)/_components/SetupSection.tsx`, `src/app/(marketing)/_components/FeedbackSection.tsx`, `src/app/(marketing)/page.tsx`
   - Verify: gate commands, plus a manual look at 1440, 1024, 768 and 390
   - Test: after (Step 7 + Step 8 checks)

6c. **Text sections, FAQ and final CTA.**
   - In `page.tsx`, render the remaining sections with `LandingSection` and `.map` over constants, as non-exported functions in the same file:
     - How it works (3 steps).
     - Join now vs Live call (two cards).
     - Drills + Custom interviewer (two cards).
     - History (one block).
     - FAQ (shadcn Accordion, 4 items).
     - Final CTA (placeholder heading and Start practicing).
   - Files: `src/app/(marketing)/page.tsx`
   - Verify: gate commands, plus a manual look at 1440 and 390, and keyboard use of the FAQ
   - Test: after (Step 7 + Step 8 checks)

   **Checkpoint 2.** The UI is built. Review the look before tests.

7. **Landing render test.**
   - Create `tests/app/(marketing)/page.test.tsx` (happy-dom). Render the page and assert:
     - Exactly one `h1` (AC1).
     - Section ids appear in the `LANDING_SECTIONS` order (AC1).
     - Every Start practicing link has `href` `/signup` and every Sign in link has `href` `/signin` (AC7).
     - Every nav `#anchor` matches a rendered section id (AC7).
     - Every `ROLE_LABELS` and `LEVEL_LABELS` value, the duration labels, every `CRITERION_LABELS` value shown, and the custom questions max appear (AC8).
     - Each `LANDING_PLACEHOLDERS` value is rendered (AC9).
     - The text contains no `$`, "free", "pricing" or "testimonial", matched case-insensitively (AC10).
     - The FAQ has 4 triggers, each a button (AC14).
     - Sign in and Start practicing are present in the server markup outside the Sheet content (EC11).
     - The menu trigger is a button with an accessible name (AC12).
   - Files: `tests/app/(marketing)/page.test.tsx`
   - Verify: `npm test -- "tests/app/(marketing)"` + gate commands
   - Test: after
     - Seam (user-confirmed): the rendered landing page.

8. **Build and visual verification.**
   - Run `npm run build` and confirm `/` is listed as static (`○`) (AC11).
   - Confirm that `/dashboard` builds and that signed-in `/` redirects there in the browser (AC2, AC4).
   - Check visually at 1440, 1024, 768 and 390:
     - The hero fills the first screen with its CTA visible.
     - There's no sideways scroll at 390.
     - The menu sheet opens and closes by keyboard.
     - Under emulated reduced motion, the loop is still.
     - `/#feedback` lands with the heading visible below the nav.
   - Use the design-taste-frontend `check.mjs` and `shoot.mjs` against the dev URL where they accept one. Treat findings that come from the skill's standalone-HTML assumptions as noted, not failures.
   - Run `graphify update .`.
   - Files: none (fixes go back into the Step 5 and 6a–6c files)
   - Verify: `npm run build` + gate commands + `graphify update .`
   - Test: skip (verification step; existing suite + Step 7 must stay green)

## Affected Files & Patterns
- **`src/modules/auth/session/auth-session.ts`:** the new route constants and `isPublicMarketingRoute`. `AuthFormContainer` already uses `resolveSafeNext`, so a post-signin redirect follows automatically.
- **`src/proxy.ts`:** a new `/` branch. The matcher already covers `/`.
- **`src/app/(app)/page.tsx` → `src/app/(app)/dashboard/page.tsx`:** the dashboard moves. This is required: route groups must not both resolve `/` (Next 16 docs, `route-groups.md`, "Conflicting paths").
- **`src/modules/navigation/navigation.constants.ts`:** the brand and Dashboard hrefs. `isActivePath` treats `/` as exact. `/dashboard` uses prefix matching, which is correct because there are no sub-routes.
- **New:**
  - `src/modules/marketing/constants.ts`
  - `src/app/(marketing)/page.tsx`
  - `_components/{MarketingNav,MarketingMenu,LandingSection,HeroSection,SetupSection,FeedbackSection}.tsx`
  - `tests/app/(marketing)/page.test.tsx`
- **Patterns to follow:**
  - The `proxy()` branches and `clearCookieIf` already in `proxy.ts`.
  - Fixtures in `tests/proxy.test.ts` (`run`, `tokenFor`).
  - `it.each` tables in `auth-session.test.ts`.
  - Option constants (`ROLE_OPTIONS`) mapped in JSX, as `setup/` does.
- **Risks:**
  - Old tests that assert `/` as the user landing must be updated in the same step, or the gate fails.
  - The root `layout.tsx` metadata says "You're AI Interview Coach" (a typo). The landing page sets its own metadata, so leave the root alone.
  - The design skill's checkers assume a standalone `index.html`. They may not run against a Next dev URL, so the manual checks in Step 8 are the fallback.

## Testing Strategy
- **Framework & command:** Vitest, `npm test` (`npm test -- <path>` per step). Hook and component tests use `// @vitest-environment happy-dom` and `.test.tsx`.
- **Gate commands:** `npx tsc --noEmit`, `npm run lint`, `npm test`. Add `npm run build` in Step 8 for the routing change.
- **Coverage map:**

| Spec ID | Step | Test mode | Notes |
|---------|------|-----------|-------|
| AC1 | 2, 7 | first, after | proxy passes `/` through; render has one h1 and sections in order |
| AC2 | 2 | first | |
| AC3 | 2 | first | expired and unreadable cookie |
| AC4 | 2, 3, 8 | first, after | proxy redirect plus the dashboard renders at `/dashboard` |
| AC5 | 1 | first | |
| AC6 | 3 | after | navigation constants test |
| AC7 | 7 | after | CTA hrefs and anchors match ids |
| AC8 | 4, 7 | skip, after | imported constants asserted in the render |
| AC9 | 4, 7 | skip, after | |
| AC10 | 7 | after | text scan |
| AC11 | 8 | skip | `npm run build` shows `/` static |
| AC12 | 6a–6c, 7, 8 | after | trigger present in render; overflow and keyboard checked manually |
| AC13 | 6a, 8 | after | `motion-reduce` classes; emulated reduced motion checked manually |
| AC14 | 7 | after | |
| AC15 | all | — | gate commands every step |
| EC1 | 2 | first | |
| EC2 | 2 | first | |
| EC3 | 2 | first | |
| EC4 | 2 | first | |
| EC5 | 2 | first | |
| EC6 | 1, 2 | first | the two-hop result is pinned at proxy level |
| EC7 | 1 | first | |
| EC8 | 2 | first | same as EC2 |
| EC9 | 6a, 8 | after | manual |
| EC10 | 6a–6c, 8 | after | manual at 390 |
| EC11 | 7 | after | links in server markup outside the Sheet |
| EC12 | 5, 8 | after | `scroll-mt`; checked manually |
| EC13 | 1, 2 | first | |

- **Must verify, not assume:**
  - `npm run build` really marks `/` static now that `proxy.ts` handles it.
  - The Radix `Sheet` and `Accordion` render in happy-dom server markup.
  - The design skill's checkers can target a URL.
- **Open questions:** none. Every EC has an outcome.
- **Known baseline failures:** none seen. Run `npm test` before Step 1 to confirm a green baseline.

## Blockers & Resolutions
- **`/` is the dashboard today:** move it to `/dashboard`, decided in the spec.
- **The spec claimed dark mode, but there's no ThemeProvider:** go light only. The spec is corrected and dark mode is in Out of Scope.
- **There are no screenshots:** use HTML mocks with demo data (spec).
- **Copy isn't final:** use placeholders in one object (AC9).
- **"Earn its file" vs large stateless sections:** an approved exception (below).

## Trade-offs & Rationale
- **Section files exception (user-approved):**
  - Hero, Setup and Feedback each get a file. They are stateless, but each is 80–150 lines with a mock, and inlining them would make `page.tsx` over 700 lines.
  - The smaller sections stay as non-exported functions in `page.tsx`, per the rule.
  - `MarketingNav` (client boundary) and `LandingSection` (reused) earn their files under the normal rule.
- **CSS keyframes over a client timer:** no client JS, it works without JS, and `motion-reduce` handles reduced motion (user-approved).
- **Constants in `modules/marketing`, not in the route folder:** CLAUDE.md puts feature constants and copy in `modules/<feature>/constants.ts`. Importing `interviews` constants is allowed, because the rule only forbids importing another feature's services and stores.
- **Keep `DashboardContainer` in `(app)/_components`:** moving it would also move its tests for no gain.
- **No new dependency:** Sheet, Accordion, Button and Badge exist, and lucide covers the icons.

## Project Rules Applied
- **CLAUDE.md, Next 16:** use `proxy.ts` for the routing. `/` is in exactly one route group (`route-groups.md`).
- **CLAUDE.md, Components:** Server Components by default, with `"use client"` only for the Sheet. One exported component per file, the "earn its file" exception recorded above, and theme tokens with `cn()`.
- **CLAUDE.md, Security & Auth:** redirects only through `getRoleLandingRoute` and `resolveSafeNext`. The landing page reads no cookies.
- **CLAUDE.md, AI Features and Copy:** no invented data. Facts come from constants.
- **CLAUDE.md, Testing:** tests mirror `src/` under `tests/` (`tests/app/(marketing)/page.test.tsx`), and component tests use happy-dom.
- **CLAUDE.md, shadcn:** use the existing `sheet` and `accordion`; no edits to `src/components/ui/*`.

## Skills Consulted
| Skill | Contribution |
|-------|-------------|
| lean-ctx | Mapped `auth-session.ts` routes, `proxy.ts` branches, the dashboard page, navigation constants, the `/` assertions in 5 test files, installed UI primitives (sheet and accordion present), and found no ThemeProvider |
| graphify | Feature context (setup, live call, feedback, drills, history) for the copy. Done in `/feature`, so not re-run |
| Next 16 docs | `route-groups.md`: conflicting paths and the home route inside a group |
| design-taste-frontend | Layout and motion rules (one idea per screen, hover lift, no scroll reveals, equal edges) and the Step 8 checkers. Its standalone-HTML and palette parts are overridden by CLAUDE.md |
| grilling (via AskUserQuestion) | Light only, the section-file exception, test seams, CSS loop |
| security-review | Not needed as a separate pass. The only auth change is the redirect target, which goes through the existing safe-path helpers. Covered in Step 2 tests |

## Ready to Implement
- Every spec requirement maps to a step.
- Every step has a Test tag, and every AC and EC is mapped, with none uncovered.
- Gate commands are listed.
- Every step names its exact files and a verification command.
- Approaches Considered is filled, and the checkpoints are set (after Step 3 and Step 6c).
- Blockers are resolved and edge cases handled. The only deviation from the spec (light only) is user-approved, and the spec is updated.

## Plan Review
Reviewed: 2026-12-23 | Level: low | Plan hash: 07629e39 | HEAD: b92ce66
Verdict: ready
Checked against code: 24 claims (0 graphify, 6 ctx_search, 18 ctx_read/ctx_shell): 24 ok, 0 failed, 0 unverified
Findings:
- [nit] Step 3: the admin brand is already `/admin` (navigation.constants.ts:50), so the "check the admin brand" note needs no change. Left as is.
Fixed:
- Step 1 slice 3 now pins `resolveSafeNext("/", "user")` to `/` (auth-session.ts:57-66).
- Step 5 nav split: server `MarketingNav` plus client `MarketingMenu`.
- Step 6 split into 6a, 6b and 6c, with the coverage map updated.
Left open: none
