# Implementation: Landing Page

## Status
Ready for PR (all 10 steps complete)
Health Check: all present
Plan review: ready (hash 07629e39 matches, HEAD b92ce66)

## Completed Steps
- [x] 1. Route constants and landing route
- [x] 2. `proxy()` for `/`
- [x] 3. Move the dashboard to `/dashboard`
- [x] 4. Marketing constants
- [x] 5. Route, shell and nav
- [x] 6a. Hero and loop
- [x] 6b. Setup and Feedback sections
- [x] 6c. Text sections, FAQ and final CTA
- [x] 7. Landing render test
- [x] 8. Build and visual verification

## Current Step
- None. Next: `/review-feature`.

## Changes Made
- (uncommitted; user commits)
- Suggested commit after Step 3: `feat(routing): move the dashboard to /dashboard and make / a public landing route`
- Suggested commit after Step 8: `feat(marketing): add the public landing page with product mocks and placeholder headlines`

## Test Results
- Baseline: 78 files, 1321 tests passing.
- After Step 3: 78 files, 1335 tests passing. `npx tsc --noEmit` and `npm run lint` are clean.
- Steps 4–6c: `tsc` and `lint` clean after each step.
- Final: 79 files, 1345 tests passing. `tsc` and `lint` are clean.
- `NODE_ENV=production npm run build` exits 0: `○ /` is static (revalidate 15m), `◐ /dashboard` is a partial prerender (AC11).
- Headless check (`landing-check.mjs`, Edge over CDP, against `next dev`): 19/19 passed.
  - No sideways scroll, hero fills the first screen and CTA visible, at 1440, 1024, 768 and 390.
  - Reduced motion stops the loop on the first state; normal motion runs it.
  - `/#feedback` heading lands below the nav.
  - The phone menu opens with Enter, moves focus inside, and closes with Escape, returning focus.
- Live HTTP against `next dev`:
  - `/` and `/?ref=x` return 200.
  - `/dashboard` (signed out) returns 307 to `/signin?next=%2Fdashboard`.
  - `/` with a garbage cookie returns 200 and the response clears `access_token`.
- The design-taste `check.mjs` can't run on a Next page (`r.sections is not iterable`; it expects the skill's own markup). The plan expected this, and `landing-check.mjs` replaced it.

## Tests Pending
- Live signed-in redirect on `/` with a real session (needs cuewise-be running). Covered by the `tests/proxy.test.ts` unit tests only.

## Test Cases
| ID | Step | Case | Tag | Source | Status |
|----|------|------|-----|--------|--------|
| T1 | 1 | user, null and unknown role land on /dashboard; admin on /admin | spec | AC5, EC7 | pass |
| T2 | 1 | resolveSafeNext falls back to /dashboard (unsafe, auth page, forbidden route) | spec | AC5 | pass |
| T3 | 1 | resolveSafeNext("/", "user") returns "/" (pins existing behavior; passed on first run) | spec | EC6 | pass |
| T4 | 1 | isPublicMarketingRoute: only / is true | spec | EC13 | pass |
| T5 | 2 | signed out on / and /?ref=x passes through, no cookie cleared | spec | AC1, EC1, EC13 | pass |
| T6 | 2 | user on / goes to /dashboard; admin goes to /admin (with or without a query) | spec | AC2, EC2, EC3, EC8 | pass |
| T7 | 2 | expired or undecodable cookie on / shows the landing page and clears the cookie | spec | AC3, EC4 | pass |
| T8 | 2 | signed out on /dashboard goes to /signin?next=/dashboard | spec | AC4, EC5 | pass |
| T9 | 2 | signed-in /signin?next=/ goes to / and then /dashboard, with no third hop | spec | EC6 | pass |
| T10 | 3 | sidebar brand and Dashboard item point to /dashboard | spec | AC6 | pass |
| T11 | 7 | exactly one h1 | spec | AC1 | pass |
| T12 | 7 | sections render in `LANDING_SECTIONS` order | spec | AC1 | pass |
| T13 | 7 | every Start practicing goes to /signup, every Sign in to /signin | spec | AC7 | pass |
| T14 | 7 | every in-page `#anchor` matches a section | spec | AC7, EC12 | pass |
| T15 | 7 | roles, levels, criteria, durations and the custom max come from constants | spec | AC8 | pass |
| T16 | 7 | every placeholder renders | spec | AC9 | pass |
| T17 | 7 | no `$`, "free", "pricing" or "testimonial" | spec | AC10 | pass |
| T18 | 7 | 4 FAQ triggers are buttons | spec | AC14 | pass |
| T19 | 7 | Sign in and Start practicing are in the server-rendered header | spec | EC11 | pass |
| T20 | 7 | the menu trigger is a named button | spec | AC12 | pass |
| T21 | 8 | no overflow, hero and CTA on the first screen at 4 widths | spec | AC12, EC10 | pass (headless) |
| T22 | 8 | reduced motion stops the loop; normal motion runs it | spec | AC13, EC9 | pass (headless) |
| T23 | 8 | menu keyboard open and close with focus return | spec | AC12 | pass (headless) |
| T24 | 8 | `/` is static in the build | spec | AC11 | pass |

## Open Questions
- none

## Baseline Failures
- none

## Known Issues
- `next dev` generated `.next/dev/types/` on Dec 20, and it still validated the deleted `(app)/page.tsx`, which broke `tsc`. I removed that generated folder; `next dev` rebuilds it.
- Environment: the shell and `.env` set `NODE_ENV=development`, so `npm run build` fails on `/_global-error` ("Cannot read properties of null (reading 'useContext')"). This was already the case before this work. The build passes with `NODE_ENV=production npm run build`.
- The Next CLI reports that this Next.js version has a known security vulnerability and suggests `next upgrade --agent=security`. Not acted on; it's for the user to decide.
- `globals.css` sets `--display-family: var(--font-poppins)`. Poppins was never loaded before, so headings fell back to the body font. Fixed in the rework: `font.ts` loads Poppins (500/600/700) and `layout.tsx` adds its variable app-wide, so app headings change face too.

## Deviations from Plan
- **Visual rework (after Ready for PR, user-approved, guided by the impeccable critique):**
  - Real app screenshots replace the HTML mocks. They were taken at 2x from a seeded demo account (no real user data) and stored in `public/landing/*.webp`: room, setup, feedback and dashboard. They render through `next/image` in a shared `ScreenshotFrame`.
  - The eyebrow is gone, along with the `heroEyebrow` placeholder. The hero is now centered text with the real room screenshot under it.
  - Setup, How it works and Modes are merged into one `how-it-works` section: step 1 (setup facts plus a screenshot) and step 2 (Join now and Live call). `SetupSection.tsx` was deleted.
  - Feedback is now a dark band (`bg-footer`) with the real feedback screenshot. Practice uses big numbers instead of a card pair. History shows the dashboard screenshot. The FAQ uses a two-column split.
  - `LANDING_SECTIONS` is now how-it-works, feedback, practice, history, faq.
  - The hero state loop and its `room-state` keyframes were removed, because the real screenshot already shows "Interviewer speaking", so a cycling label would contradict it. The spec's "one loop" is now **not met**; motion is hover only.
- **Headlines written (user request):** the bracketed placeholders are replaced by real copy, and `LANDING_PLACEHOLDERS` is renamed to `LANDING_HEADINGS`. AC9 (visible placeholders) is now replaced by "the headline and every section heading render" in `page.test.tsx`.
- **Techy pass (user request; design-taste-frontend and impeccable used as guidance only):**
  - The nav, hero, feedback band and closing call to action use the app's existing `.dark` tokens (navy #0B1020, the interview room's own color). No new colors or fonts were added.
  - A soft brand-violet glow lights the hero top and the closing section's bottom. The hero screenshot crosses the seam from dark to light.
  - Step 2 has an "answer pipeline" diagram: your answer → transcript → format check → feedback. A light streak runs along its track (`--animate-pipeline`, 3.2 s), which restores the spec's one loop. It is hidden under reduced motion, and on phones, where the track isn't shown.
  - `ScreenshotFrame` is border-only (elevation declared once).
  - Design-taste bans violet, but the brand's violet stays, because the app theme was the user's choice.
- **"Precise product" pass (user found the techy pass AI-generic):**
  - All radial glows are removed; the dark sections are flat navy.
  - The hero is left-aligned on a 12-column grid: headline left, subhead and actions right.
  - The fake browser dots are gone (screenshots sit behind one hairline border, `rounded-lg`).
  - The giant step numerals became small "01"/"02" indexes on the heading line, and the giant 3/10 stats became one fact line each. The tag pills became a hairline definition list, and the closing call to action is a left-aligned row.
  - Buttons are now 48 px (`LANDING_BUTTON_CLASS`) and the nav buttons 40 px.
  - **Open:** the user chose to keep the #818CF8 buttons, and white text on them is about 2.9:1, below the WCAG AA 4.5:1 minimum.
- **Layout and motion pass (user request):**
  - The hero is centered again. The header is a 1fr/auto/1fr grid: logo left, links centered, buttons right.
  - Framer Motion (`motion` ^14.8, already a dependency) drives the animation:
    - `Reveal` (a client boundary) fades and rises the hero in on load (staggered), and each section's heading, content, screenshots and pipeline steps as they scroll into view, once each.
    - `RoleMarquee` drifts the 8 roles under the hero.
  - Both components render statically under reduced motion. A `<noscript>` rule shows `[data-reveal]` content without JavaScript, because motion server-renders the hidden start state.
  - Buttons lift 2 px on hover.
  - The scroll reveals go against design-taste's "no reveal on scroll" rule; the user explicitly asked for them.
- **frontend-design pass (`anthropics/skills@frontend-design` installed at the user's request; scans: Gen Safe, Socket 0 alerts, Snyk Low):**
  - Removed the tells the skill names: per-section fade-ups, "→" on buttons, middle-dot meta strings, the role marquee and the pipeline streak (plus its keyframes; `RoleMarquee.tsx` was deleted).
  - Motion is now one orchestrated moment, `FeedbackDemo` (client). An example story answer types out like captions, each format part flips to found as its sentence lands, and Result ends missing with the app's own tip (`FEEDBACK_DEMO`, built from `FORMAT_HINTS`). It plays once in view and has a "Play again" button; reduced motion shows the final state.
  - The hero load sequence stays.
  - The feedback screenshot moved to Drills.
  - Color now carries meaning: teal = found, red = missing, violet = actions.
- **Alignment and rhythm pass (user: Feedback and Drills didn't line up):**
  - Causes:
    - Feedback built its own layout, with the heading inside the left column and that column about 250px taller than the demo.
    - Drills, step 1 and History used `items-center`, so their text floated beside the screenshot.
  - Fix, one section anatomy:
    - `LandingSection` gets `tone` (light, muted, dark): the h2 sits alone on top, and the content sits 64px below it.
    - Text beside a visual uses one 5/7 grid (`GRID` in page.tsx), with tops aligned.
    - One h3 size (`H3_CLASS`); minor headings are `text-lg font-semibold`.
    - One radius (`rounded-xl`) for screenshots, the demo and the pipeline.
  - `FeedbackSection.tsx` was folded into page.tsx as a `LandingSection tone="dark"`; it no longer earned its own file.
- **Composition pass (user: too many sections shared one layout):** each section now has its own composition, on the same edges and rhythm.
  - Set up: the only 5/7 split left.
  - Feedback: a full-width stage. `FeedbackDemo` is two panes (the answer, and the "Story format" check), with a 3-column strip below.
  - Practice: two cards on a CSS subgrid, so the example panels and the titles line up. Each card is led by a small live-HTML example (`PRACTICE_DEMO`): a drill tried twice, where try 2 adds the Result and carries on the demo's story; and a list of your own questions.
  - History: a header row (`aside` prop), then the dashboard full width, cropped and running off the band's lower edge (`bleed` prop).
  - The feedback screenshot (`public/landing/feedback.webp`, `LANDING_SHOTS.feedback`) was removed as unused.
- **Interactive setup (user request):**
  - `SetupDemo` (client) replaces the setup screenshot. It shows the setup form's real options (`SETUP_DEMO`, from `ROLE_OPTIONS`, `LEVEL_OPTIONS`, `INTERVIEW_TYPE_OPTIONS` and `DURATION_MINUTES`).
  - Once in view, it presses and selects one option per group (Frontend, Mid-level, Behavioral, 10 min). The selected pill slides between options, and the summary bar names the interview the way the app does.
  - Any click hands it over to the visitor: the autoplay stops, the buttons expose `aria-pressed`, and the Start button links to sign up. Reduced motion shows it filled in and still clickable.
  - The step 1 facts list was replaced by the two extras the panel doesn't show, the job posting and the résumé. `setup.webp` and `LANDING_SHOTS.setup` were removed as unused.
  - A headless click test caught quick clicks overwriting each other (a stale closure). Fixed with a functional `setManual` update and verified again.
- **Header pass (user: small, tight, templated):**
  - Size: 72px tall (`h-18`; sections use `scroll-mt-18`), 15px medium links with wide gaps, `h-11` Start button, and Sign in as a plain text link.
  - Scroll behaviour: no border over the hero, so it is seamless with it; a border and shadow appear once scrolled. A violet bar (`layoutId`) follows the section being read, with `aria-current="location"`, and replaces the grey pill hovers.
  - Wordmark: `BrandWordmark` (header, footer and menu) puts four voice-level bars before the name, and they move like a meter on hover.
  - `MarketingNav` is now a client component, because it reads the scroll position. `MarketingMenu.tsx` was folded into it, and the phone menu now holds Sign in.
- **Screenshot recrop (user: double border, History image cut):**
  - The feedback screenshot was already gone (removed in the composition pass).
  - The double edge came from the app sidebar's 1–2px border, captured on the left of `dashboard.webp` and `room.webp`. Both were recropped with sharp to even margins: dashboard 2354x1618, room 2774x1352, with `LANDING_SHOTS` updated. The originals are kept in the session scratchpad.
  - History: the 600px crop that ran off the band edge read as cut. The dashboard is now shown whole, and the unused `bleed` prop was removed.
  - Side effect: running `npx prettier` (not a project dependency) re-wrapped page.tsx and LandingSection.tsx at 80 columns. These are new files from this feature; lint and types are unchanged.
- **Final CTA and scroll motion (user request):**
  - Final CTA is now a closing panel (`rounded-2xl`, the card on navy).
    - `VoiceMeter` (client) is a 48-bar level meter drawn from the wordmark. It speaks once in view and again on hover, for 4.2s each time (under 5s, so it needs no pause button), and rests under reduced motion.
    - Below it: the heading, `FINAL_CTA_COPY.body`, Start practicing, and "Already practicing? Sign in".
  - Header:
    - Past 640px it slides away while scrolling down and returns on scroll up or keyboard focus (`onFocusCapture`). The shadow is dropped while it is hidden.
    - A spring-smoothed reading-progress line runs along its bottom edge.
    - The section marker moved up to an underline under the label.
  - Scroll reveals: `LandingSection` reveals its heading, aside and content once in view, and the four pipeline steps stagger. These follow the user's explicit request over the skills' "no scroll reveal" rule. The `<noscript>` fallback covers them.
  - A headless check confirmed:
    - The header moves from top 0 to −73 on scroll down and back to 0 on scroll up.
    - The progress line goes 0 → 0.36 → 0.97 down the page.
    - All 20 reveals end visible.
    - The meter moves, then rests.
  - Prettier was run on the marketing files again, so their formatting stays consistent.
- **Auth pages and a hydration fix (user request):**
  - Hydration mismatch in `VoiceMeter`: the server serialised the computed style values shortened ("0.892064", `scaleY(0.52617)`) while the client kept the full float. Values are now rounded to 3 decimals. A headless check of /, /signin and /signup shows no console errors.
  - Shared site chrome moved to `src/modules/marketing/components/site/` (`MarketingNav`, `MarketingFooter`, `BrandWordmark`) and `components/demo/FeedbackDemo`, because two route groups use them now. `LandingFooter` moved out of page.tsx into `MarketingFooter`.
  - `MarketingNav` gains `onLanding` (default true). Off the landing page the section links go to `/#id`, and the section tracking and progress line are off. Sign in shows `aria-current="page"` on /signin.
  - The `(auth)` layout now has the header, then `main` (the soft band, holding the form on 5 columns and, from `lg`, a navy aside with `AUTH_SHOWCASE` and `FeedbackDemo stacked`), then the footer.
  - `AuthCard` is wider (`max-w-md`), with a display-font title.
  - The pages no longer render their own `<main>`, and the unused `main-container` wrapper was removed from the layout.
  - Follow-up (user: the demo panel put the form out of place):
    - The aside is gone. Auth pages are now the header, a centered form on the soft band, and the footer.
    - `AUTH_SHOWCASE` and the `stacked` prop were removed, and `FeedbackDemo` moved back to `(marketing)/_components` because only the landing page uses it.
  - Follow-up (user: the form still looked out of place; do the quiet header and the other ideas):
    - `AuthCard`: the heading and description moved out of the card into a navy band that continues the header. The card hangs off the band's lower edge, like the hero screenshot does. New copy: "Welcome back" / "Sign in to pick up where you left off." and "Create your account" / "Pick a role, answer out loud, and get feedback on every answer."
    - `MarketingNav onLanding={false}` keeps only the wordmark and one button that leads to the other auth page. The section links, mobile menu and progress line are gone there.
    - Sign up shows an "At least 8 characters" hint under the password, with a check that turns teal once met. This adds an optional `description` prop to the shared `PasswordField`, which the error replaces when there is one. `PASSWORD_MIN` is exported from the auth schema.
    - Not done: Google sign-in and "Forgot password?". cuewise-be has only `/register`, `/login` and `/me`, so both would need backend work first.
- **Favicon (user request):**
  - The site had none.
  - `src/app/icon.svg` holds the wordmark's four level bars in violet on a navy rounded square. Each edge sits on an even unit, so at 16px every bar and gap is a whole 2px.
  - `favicon.ico` (16/32/48) and `apple-icon.png` (180, full square, since iOS rounds the corners itself) are rendered from that SVG with sharp, by a scratchpad script that is not part of the repo.
  - Next's file convention emits all three link tags, and the proxy matcher already skips these extensions.
  - Follow-up (user: no background): `icon.svg` and `favicon.ico` are now just the violet bars on a transparent ground, made taller to fill the icon. `apple-icon.png` keeps the navy, because iOS turns a transparent home-screen icon's background black.
- **Naming (user request):** the product is described as an "AI mock interview", not an "AI interview coach". The changes:
  - `LANDING_TITLE` is now "Cuewise: AI Mock Interview" (the tab title).
  - The footer tagline is now "AI mock interview".
  - The root layout's placeholder description ("You're AI Interview Coach") now reads "AI mock interviews with feedback on every answer."
- **App sidebar matches the site header (user request):**
  - In `AppSidebar`, the sidebar's content sits in a `dark` wrapper with `bg-background`, the header's exact navy (`#0B1020`). The dark `--color-sidebar` (`#0E1426`) is a shade off, so it isn't used.
  - The wrapper sits on the content because `ui/sidebar.tsx` (generated, not edited) doesn't pass `className` to the mobile sheet.
  - The container's light right border is dropped. `AppShellSkeleton` uses the same navy, so loading doesn't flash white.
  - Verified signed in (demo account, local backend) on desktop and in the phone sheet.
- **Sidebar logo (user request):**
  - The four level bars moved to `src/shared/ui/BrandMark.tsx`, because the app shell can't import from a feature module. `BrandWordmark` (marketing) is now that mark plus the name.
  - `AppSidebar`'s brand row shows the mark in place of the letter "C", with the name in the display font. The bars stay as the icon when the sidebar collapses.
  - The hover animation uses a named group (`group/brand`), because the desktop sidebar root is itself a `group` and would otherwise set the bars off on any hover in the sidebar.
- Step 1 also updated 3 existing `/` landing assertions in `tests/proxy.test.ts`, which the plan listed under Step 2. Without them, Step 1's gate fails, and the plan's Risks note already asks for same-step updates. No change to `plan.md`.
- Step 5 footer year: `new Date()` fails the static prerender under Cache Components (`migrating-to-cache-components.md`), so it moved into a `"use cache"` `CopyrightYear`. `/` stays static (revalidate 15m from the default profile). Implementation detail only; no change to `plan.md`.
- Step 6a: the plan's "lift on linked cards" has nothing to apply to, since there are no linked cards on the page. Buttons and links keep their hover and press states.
- Step 7: the render test prerenders the page with `react-dom/static` instead of RTL `render()`, because client rendering can't run the async cached `CopyrightYear`. It still targets the confirmed seam (the rendered landing page), and it tests the real server HTML (EC11).
- Step 8: the design-taste `check.mjs` can't read a Next page, so a scratchpad CDP script (`landing-check.mjs`, not in the repo) ran the same checks. The plan's Risks section anticipated this.

## Debug Log

## Skills Consulted During Implementation
| Step | Skill | Why |
|------|-------|-----|
| 1, 2 | tdd / test | red before green at the confirmed seams |
| 1–3 | ponytail | smallest change: one constant, one helper, one proxy branch |
| 2 | security-review (inline) | the redirect target comes only from `getRoleLandingRoute`; no user-controlled input added |
| 4–6c | design-taste-frontend | one idea per section, equal edges, one chip style, one loop, no scroll reveals; `shoot.mjs` screenshots |
| 6a–6c | ponytail | one shared `LandingSection` and one `CardPair` instead of a file per small section |
| 7 | test | the render test at the confirmed seam, one `it` per AC |
| 8 | verification-before-completion | every claim backed by a command run this session |

## Links
- Spec: docs/features/landing-page/spec.md
- Plan: docs/features/landing-page/plan.md
- Learnings: docs/features/landing-page/learnings.md

---

## Validation Checklist (before PR)
- [x] All plan.md steps complete
- [x] Full test suite + build green (not just per-step tests)
- [x] Gate commands green on every step
- [x] Every `/debug` invocation logged in Debug Log (none needed); no step left `blocked`
- [x] Every spec.md acceptance criterion met by actual code and covered by a passing spec test, or verified headless (AC11 build, AC12/AC13 headless)
- [x] Open Questions resolved or explicitly surfaced to the user (live signed-in redirect pending)
- [x] No skipped, deleted, or loosened tests; baseline failures listed separately (none)
- [x] task.md fully updated
- [x] learnings.md written; pending items match Tests Pending
- [x] Commits documented (suggestions only; the user commits)
- [x] No open blockers
- [x] Code follows CLAUDE.md (no `.claude/rules`)
- [x] No unresolved plan deviations
