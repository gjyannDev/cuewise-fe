# Feature: Landing Page

## Problem
Cuewise has no public page. Every signed-out visitor who opens the site, including at `/`, is sent straight to `/signin`. Nothing explains what Cuewise is: an AI interview coach where you set up an interview by role, level and job posting, answer out loud, and get feedback based on the format of each answer. A first-time visitor has no reason to sign up.

## Goal
A signed-out visitor who opens `/` sees a public landing page that:
- explains the product using only features that exist today;
- shows the product through static HTML mocks of the real screens;
- sends them to sign up, with sign in close by.

The signed-in app keeps working: the dashboard moves to `/dashboard`, and signed-in users never see the marketing page. The headline-level copy stays as visible placeholders, ready to be written later. All other copy is final and comes from the real system.

## Project Conventions
- Rule files consulted: `CLAUDE.md` and `AGENTS.md` (there's no `.claude/` folder in this repo). Earlier specs in `docs/features/` (`auth-session`, `dashboard-overview`, `app-sidebar`) give context.
- Constraints these rules put on this feature:
  - **Next.js 16:** route protection lives in `src/proxy.ts`, not middleware. `cacheComponents` is on. Read `node_modules/next/dist/docs/` before writing routing code.
  - **Default to Server Components.** The page is static marketing content, so only real interactivity gets `"use client"`: the mobile menu sheet, and the hero loop if CSS alone can't do it. Push `"use client"` as far down the tree as possible.
  - **Routes only in `app/`.** The page goes in a new `(marketing)` route group and stays thin. Route-private pieces go in `_components/`. Copy and section data go in constants (a `modules/marketing/constants.ts` or the route's own), never hardcoded across JSX.
  - **Components must earn their file:** reused, a real boundary, or 80+ lines with their own state. Repeated blocks use `.map` over constants.
  - **Styling:** shadcn primitives added with the CLI (`Sheet`, `Accordion`, ... if missing), never hand-written, and `src/components/ui/*` stays untouched. Tailwind with theme tokens only, `cn()` to merge classes, and `next/font` from `src/lib/font.ts`.
  - **Copy:** no invented stats, testimonials, customers or pricing. The "design-taste-frontend" skill guides the build (`kind: software`), but within this repo's rules. Where they conflict, `CLAUDE.md` wins: theme tokens over a dealt palette, Next components over `starter.html`.
  - **Mocks:** the product mocks are presentational, with fixed demo data. They make no API calls and import no services, queries, stores or `@/hooks/media`.
  - **Auth rules:** the session lives only in the httpOnly cookie. Any new redirect target goes through the existing safe-path helpers.
  - **Tests:** mirror `src/` under `tests/`. Cover the `proxy()` changes and the `auth-session` helpers that change. Hook and component tests opt into happy-dom.
- Graphify / code findings:
  - `src/app/(app)/page.tsx` is the dashboard at `/` (`requireUser("/")`, `DashboardContainer`).
  - `auth-session.ts` has `ROLE_LANDING_ROUTES = { admin: "/admin", user: "/" }` and `DEFAULT_LANDING_ROUTE = "/"`. `PUBLIC_AUTH_ROUTES = [/signin, /signup]`.
  - `proxy()` redirects every non-auth route to `/signin?next=…` when there's no session, and adds `expired=1` and clears the cookie when the cookie is dead.
  - `navigation.constants.ts` points the brand link and the Dashboard item to `/`.
  - Only these two files hardcode `/` as the dashboard.
  - The theme has `.dark` tokens in `globals.css`, but there's no ThemeProvider, so the app renders light only. `next-themes`, `motion` and `lucide-react` are installed.

## User Flow
1. A signed-out visitor opens `/` and the landing page renders. The first screen holds the nav, the hero (placeholder headline and subhead, main CTA, a static mock of the interview room) and nothing else.
2. They scroll through the sections in order:
   1. **Setup:** roles, levels, interview types and lengths, plus the job posting by paste or link and the optional résumé.
   2. **How it works:** three steps.
   3. **Join now vs Live call.**
   4. **Feedback:** question type, format parts present or missing with quotes and a tip, the criteria and the format card.
   5. **Drills + Custom interviewer.**
   6. **History.**
   7. **FAQ.**
   8. **Final CTA.**
   9. **Footer.**
3. A nav link jumps to its section on the same page.
4. **Start practicing** (in the hero, nav and final CTA) opens `/signup`. **Sign in** opens `/signin`.
5. On a phone, the section links sit in a menu sheet. Sign in and the main CTA stay reachable.
6. A signed-in user who opens `/` is redirected to their role landing: `/dashboard`, or `/admin` for admins.
7. After signing in or up, a user lands on `/dashboard` instead of `/`.

## Requirements

### Functional
- **Routing**
  - `/` serves the landing page from a `(marketing)` route group. The dashboard moves to `/dashboard`, with unchanged behavior and `requireUser("/dashboard")`.
  - `ROLE_LANDING_ROUTES.user` and `DEFAULT_LANDING_ROUTE` become `/dashboard`.
  - The sidebar brand link and Dashboard item point to `/dashboard`.
  - `proxy()` treats `/` as public when there's no session. With a valid session, `/` redirects to `getRoleLandingRoute(role)`. With a dead cookie, it serves the landing page and clears the cookie. There's no `expired=1` and no sign-in redirect.
  - Every other route keeps its current proxy behavior.
- **Sections**, in order:

  | Section | What it holds |
  |---|---|
  | Nav | Brand, section links, Sign in, Start practicing |
  | Hero | Placeholder eyebrow, headline and subhead; Start practicing; a "See how feedback works" link to `#feedback`; the room mock |
  | Setup | The 8 roles and 4 levels, rendered from the existing `ROLE_LABELS` and `LEVEL_LABELS` (not retyped); the 3 interview types with their descriptions; the 5, 10 and 15 minute lengths; the job posting by paste or link; the optional résumé; a setup form mock |
  | How it works | 3 steps: Set up → Answer out loud (voice or typed, follow-ups) → See what to fix |
  | Join now vs Live call | Two side-by-side descriptions. Live call notes that headphones are required |
  | Feedback | The 5 question types; a mock of one answer's format breakdown (present parts quoted, a missing part with a tip); the criteria labels from `CRITERION_LABELS`; the answer format card while answering; the STAR/CAR/PAR/SOAR/SHARE note |
  | Drills + Custom interviewer | Drills practise one format at a time; Custom interviewer takes up to `CUSTOM_QUESTIONS_MAX` questions of your own |
  | History | Every interview and drill is saved with its transcript and feedback. No "track progress over time" claim |
  | FAQ | Do I need a camera? · What roles are covered? · Do I have to use STAR? · Join now vs Live call? |
  | Final CTA | Placeholder heading; Start practicing |
  | Footer | Brand, Sign in, Sign up, © year |

- **Copy**
  - Placeholders cover the hero eyebrow, headline and subhead, the final CTA heading, and each section's h2. They're visibly marked (for example `[Headline]`) and kept in one constants object, so writing them later touches one file.
  - Everything else (body text, mock contents, FAQ answers, labels, buttons) is final copy grounded in the current constants and behavior.
  - Facts that already exist as constants are imported, not retyped: roles, levels, types, durations, criteria, the custom question max, and the format parts.

### Non-Functional
- **Static:** the landing page reads no cookies or request data in its render, so it can be prerendered. The session check happens only in `proxy()`.
- **Light client JS:** no client data fetching, no WebGL or shaders, no new runtime dependencies.
- **Security:** no tokens or PII touched. Redirects use the existing `getRoleLandingRoute`.
- **SEO:** a page `<title>` and meta description through the Metadata API, with one `h1`.

## UX Requirements
- **Theme:** uses the app's tokens and is light only, like the app (which has no ThemeProvider today). It looks like the same product as the app. Dark mode for the app and the landing page is a separate feature.
- **Layout:** one idea per section. The hero fills the first screen on its own at 1440×900, with the main CTA visible without scrolling. Left and right content edges are equal.
- **Motion:**
  - Hover and press feedback on every button, link and linked card.
  - One subtle loop in the hero mock: the interviewer state cycles listening → thinking → speaking every 2.5–4 s.
  - No scroll-triggered reveals, parallax or tilt.
  - Under `prefers-reduced-motion`, the loop stops on a resting state and nothing stays hidden.
- **Responsive:** checked at 1440, 1024, 768 and 390.
  - At 390: one column, full-width CTAs, and the nav collapses to a menu sheet.
  - Mocks scale or simplify so they never overflow sideways.
- **Accessibility:**
  - Semantic landmarks (`header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`).
  - The mocks are decorative or labeled as a picture of the product (`role="img"` plus `aria-label`, or `aria-hidden` on the inner parts), so screen readers don't read demo data as real content.
  - The FAQ is keyboard-usable (shadcn Accordion).
  - Focus is visible, and text contrast passes WCAG AA.
- **No captions under visuals.**

## Constraints
- Next.js 16 App Router, React 19, Tailwind v4, shadcn/ui.
- There are no real screenshots or brand photographs. The mocks are the visuals.
- The headline copy isn't written yet. The placeholders must be easy to swap.
- Résumé privacy and pricing aren't confirmed, so neither appears on the page.

## Blockers
- None blocking the build.
- **Later content:** the headline and h2 copy, résumé privacy wording, and pricing / "free" claims (these decide whether the CTA can say "free").

## Edge Cases
- **EC1:** Signed-out visitor opens `/` -> the landing page renders, with no redirect to `/signin`.
- **EC2:** Signed-in user (role `user`) opens `/` -> redirected to `/dashboard`.
- **EC3:** Signed-in admin opens `/` -> redirected to `/admin`.
- **EC4:** Visitor opens `/` with an expired or unreadable session cookie -> the landing page renders, the stale cookie is cleared, and there's no `expired=1` and no sign-in redirect.
- **EC5:** Signed-out visitor opens `/dashboard` -> redirected to `/signin?next=%2Fdashboard` (normal protected route behavior).
- **EC6:** A user signs in with `next=/` -> `/` redirects them to their role landing (`/dashboard`), with no loop.
- **EC7:** A user signs in with no `next` -> lands on `/dashboard` (user) or `/admin` (admin).
- **EC8:** Signed-in user follows an old bookmark to `/` -> ends on `/dashboard` (same as EC2).
- **EC9:** Visitor has `prefers-reduced-motion: reduce` -> the hero loop rests on one state, and all content is visible.
- **EC10:** Viewport is 390px wide -> no horizontal scroll, the section links are in a menu sheet, and the CTAs are full width.
- **EC11:** JavaScript is disabled or fails to load -> all sections, copy and links still render (server HTML). Only the menu sheet and the loop are lost, and the CTAs still work. On a phone, the nav still exposes Sign in and Start practicing without the sheet.
- **EC12:** Visitor uses `/#feedback` (or another section anchor) -> the page scrolls to that section with its heading visible below the nav.
- **EC13:** Path with a trailing slash or a query, like `/?ref=x` -> treated the same as `/`.

## Acceptance Criteria
- [ ] **AC1:** With no session cookie, `GET /` returns the landing page (200, no redirect). It has one `h1`, and every section listed in Requirements appears in order.
- [ ] **AC2:** With a valid `user` session, `GET /` redirects to `/dashboard`. With a valid `admin` session, it redirects to `/admin`.
- [ ] **AC3:** With an expired or unreadable cookie, `GET /` returns the landing page and the response deletes the `access_token` cookie. There's no redirect.
- [ ] **AC4:** `/dashboard` renders the existing dashboard for a signed-in user. Signed out, it redirects to `/signin?next=%2Fdashboard`.
- [ ] **AC5:** `getRoleLandingRoute("user")` and `getRoleLandingRoute(undefined)` return `/dashboard`. `getRoleLandingRoute("admin")` returns `/admin`. `resolveSafeNext` falls back to `/dashboard` for a user.
- [ ] **AC6:** The sidebar brand link and Dashboard item point to `/dashboard`, and the Dashboard item is active there.
- [ ] **AC7:** Every Start practicing button links to `/signup`, every Sign in link goes to `/signin`, and every nav section link targets an existing section `id` on the page.
- [ ] **AC8:** The roles, levels, interview types, durations, criteria labels and custom question max on the page come from the existing constants. Changing a constant changes the page.
- [ ] **AC9:** Every placeholder (hero eyebrow, headline and subhead, section h2s, final CTA heading) comes from one constants object and renders as a visibly marked placeholder.
- [ ] **AC10:** The page has no testimonial, customer logo, invented number, price or "free" claim.
- [ ] **AC11:** The landing route has no `cookies()` or other request-time API calls and builds as static. `npm run build` lists `/` as prerendered.
- [ ] **AC12:** At 390px wide, there's no horizontal overflow, the section links open from a menu sheet that the keyboard can open and close, and Sign in and Start practicing are reachable.
- [ ] **AC13:** Under `prefers-reduced-motion: reduce`, the hero loop doesn't animate and no content is hidden.
- [ ] **AC14:** The FAQ has the 4 agreed questions, each answer is grounded in current behavior, and it can be operated by keyboard.
- [ ] **AC15:** Typecheck, lint and tests pass. New or changed tests cover `proxy()` for `/` (signed out, user, admin, dead cookie) and the `auth-session` landing route changes.

## Out of Scope
- **Final headline and section heading copy:** placeholders for now, by your decision.
- **Pricing, a "free" claim, and résumé privacy wording:** not confirmed yet, so nothing unverified ships.
- **Real screenshots, photographs and a demo video:** none exist yet. The HTML mocks stand in, and screenshots can replace them later.
- **Testimonials, logos and usage stats:** there's no real data, and inventing them is off-limits.
- **WebGL or shader effects:** the "quiet motion" decision.
- **Its own marketing palette and fonts:** the page reuses the app theme so landing and app feel like one product.
- **Dark mode:** the app is light only today. Adding a ThemeProvider would change the whole app, so it's a separate feature.
- **Analytics, a cookie banner, a blog, a pricing page, legal pages (Privacy and Terms) and i18n:** separate work. The footer only links pages that exist.
- **Changes to signin and signup pages,** beyond where they redirect after success (through `getRoleLandingRoute`).
- **A `next.config` redirect for old paths:** the signed-in redirect on `/` covers old bookmarks.
