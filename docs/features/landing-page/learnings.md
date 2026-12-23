# Learn: a static landing page in front of a signed-in app

**Concepts:**
- Moving a route to free up `/`.
- Deciding the session in `proxy.ts` so the page can stay static.
- Cache Components and "synchronous IO" during prerender.
- CSS-only looping animation with negative delays.
- Copy built from the same constants the app uses.
- Testing a Server Component tree by prerendering it.

**Status:** built and checked on 2026-12-23, headless at 1440, 1024, 768 and 390. The signed-in redirect has been checked by unit tests only (**pending** a live check with a real session). Headlines are placeholders.

## 1. Why it exists
Every signed-out visitor who opened Cuewise, including at `/`, was sent straight to `/signin`. Nothing explained what the product is. `/` was also the dashboard, so there was no free URL for a public page.

## 2. What it is
The page:
- A public page at `/`, in the `(marketing)` route group: a nav, a hero with an interview-room mock, then Setup, How it works, Join now vs Live call, Feedback, Drills + Custom interviewer, History, FAQ, the final CTA and the footer.
- Its mocks are plain JSX with fixed demo data. No API calls.

The routing:
- The dashboard moved to `/dashboard`.
- `proxy.ts` decides who sees what:

```
GET /   no session or dead cookie ──► landing page (dead cookie cleared)
        session: user ──► 307 /dashboard        session: admin ──► 307 /admin
```

## 3. When to use it
| Do this | When | Why / limit |
|---|---|---|
| Decide the session in `proxy()` and keep the page static | the page looks the same for everyone who can see it | the page never reads cookies, so it prerenders (`○ /` in the build) |
| Read the session in the page (`cookies()`) | the page must show per-user content | the page becomes dynamic, and needs a Suspense boundary under Cache Components |
| Build facts from the app's constants (`ROLE_LABELS`, `CUSTOM_QUESTIONS_MAX`) | marketing copy states product facts | change a constant and the page follows; no drift |
| CSS keyframes for a small loop | the motion is decorative and the same for everyone | no client JS, it works without JS, and `motion-reduce:` stops it |

**I'd revisit this when:**
- Signed-in users should also be able to view the marketing page: `/` would then need a session-aware nav.
- Marketing grows to several pages: a `(marketing)/layout.tsx` for the shared nav and footer would earn its place.

## 4. How it works
| Option | Static `/`? | Chosen? |
|---|---|---|
| Landing at `/`, dashboard moved, session decided in `proxy()` | yes | **yes** |
| Same `/` that renders landing or dashboard by session | no (it reads cookies) | no |
| Landing at `/welcome` | yes | no: a worse URL and an extra redirect |

A signed-out visit to `/`:
1. `proxy()` reads the cookie and finds no valid session, so `hasDeadCookie` decides whether to clear it (`src/proxy.ts:35`).
2. `isPublicMarketingRoute` is true only for `/`, after the trailing slash is trimmed. The query string isn't part of `pathname` (`src/modules/auth/session/auth-session.ts:40`).
3. With no session, the proxy returns `NextResponse.next()`. With a session, it returns `redirectTo(getRoleLandingRoute(role))`. The user's landing is `DASHBOARD_ROUTE` (`auth-session.ts:18`).
4. Next serves the prerendered HTML of `src/app/(marketing)/page.tsx:31`. The footer year comes from `CopyrightYear` (`page.tsx:169`). It is a `"use cache"` scope, because `new Date()` in a prerender is a build error under Cache Components. Inside a cache scope it's allowed, and the result is baked in.
5. The hero loop has 3 labels stacked in one grid cell. They share the `room-state` keyframes (`src/app/globals.css:298-300`), which are visible for the first 30% of a 9 s cycle. Their negative delays (`HeroSection.tsx:9`) start each label 3 s apart, so exactly one shows. Under reduced motion, `motion-reduce:animate-none` falls back to the base classes: the first label is visible and the other two are `opacity-0`.
6. All placeholder copy lives in `LANDING_PLACEHOLDERS` (`src/modules/marketing/constants.ts:29`).

## 5. What can go wrong
| Failure | What the user sees | What the code does | Proof (test name) |
|---|---|---|---|
| Signed-in user opens an old `/` bookmark | the dashboard | 307 to their role landing | `sends a signed-in %s on to %s (EC2, EC3, EC8)` |
| Expired cookie on `/` | the landing page, not "session expired" | clears the cookie, no redirect | `shows the landing page with a dead cookie (%s), clearing it, with no expired=1 (EC4)` |
| Sign-in with `next=/` | ends on the dashboard | `/signin` → `/` → `/dashboard`, no loop | `ends a signed-in /signin?next=/ on the dashboard in two hops, with no loop (EC6)` |
| Someone writes "free" or a price | (caught before shipping) | the test scans the page text | `makes no price, free or testimonial claim (AC10)` |
| A nav link points at a renamed section | the link goes nowhere | every `#anchor` must match a section id | `points every in-page link at a section that exists (AC7, EC12)` |
| JS fails to load | Sign in and Start practicing still work | they're in the server HTML header, not only in the sheet | `keeps Sign in and Start practicing in the header itself, outside the menu sheet (EC11)` |

## 6. Try it yourself
1. **Predict first:** what does `npm run build` print for `/` if you replace `<CopyrightYear />` with `{new Date().getFullYear()}`? Run `NODE_ENV=production npm run build` and compare. Expect a prerender error about synchronous IO.
2. **Predict:** if you change `CUSTOM_QUESTIONS_MAX` to 12 in `interviews/constants.ts`, which landing sentence changes? Open `/` and look under Drills + Custom interviewer.
3. In DevTools, emulate `prefers-reduced-motion: reduce` and watch the hero label. Before you look, predict which label stays.

## 7. What surprised me
- `npm run build` failed on `/_global-error` with "Cannot read properties of null (reading 'useContext')". The cause was `NODE_ENV=development` in the shell and `.env`, not this code. It passes with `NODE_ENV=production npm run build` (2026-12-23).
- The first `tsc` after deleting `(app)/page.tsx` failed inside `.next/dev/types/validator.ts`, a file `next dev` had generated on Dec 20. `next typegen` refreshed `.next/types` but not `.next/dev/types`, so I deleted that generated folder.
- RTL's `render()` refused the page: "`<CopyrightYear>` is an async Client Component". Client rendering can't run async components. Prerendering with `react-dom/static` can, and it tests the real server HTML.
- The design skill's `check.mjs` crashed on the Next page (`r.sections is not iterable`), because it expects its own `.wrap` markup. A small CDP script replaced it: 19 of 19 checks passed (no sideways scroll at 4 widths, hero fills the first screen, CTA visible, reduced motion, `#feedback` offset, menu opens with Enter and closes with Escape).
- `/` builds with a 15m revalidate, set by the default cache profile of the cached year.
- The rework's screenshots came from the real app, driven by headless Edge over the Chrome DevTools Protocol (CDP). A seeded demo account kept real answers out of public images. `Page.captureScreenshot` with a `clip` region crops away the app sidebar, but a clip uses page coordinates, so the current `scrollY` has to be added to it. Without a fake-device flag, the room shows a "Camera off" tile; with `--use-fake-device-for-media-stream`, it shows a green test pattern.
- In Next 16, `<Image priority>` is deprecated; the prop is now `preload` (`node_modules/next/dist/docs/.../image.md`).

## 8. Check your understanding
1. **Why:** why does the session check live in `proxy.ts` and not in the landing page?
2. **When:** when would you move the footer year out of `"use cache"`?
3. **How:** how does the hero loop show exactly one label at a time with no JavaScript?
4. **What-if:** what happens to a signed-in admin who opens `/?ref=newsletter`?

<details>
<summary>Reference answers (write yours first)</summary>

1. Reading cookies in the page would make it dynamic, so it could no longer prerender. The proxy runs before the page, and either redirects or lets the static HTML through.
2. When the year must be exact on 1 January without a rebuild. The cache entry revalidates (15m by default), so in practice it updates quickly anyway. To make it exact at request time instead, render it in a Client Component or behind `connection()`.
3. The three labels share one grid cell and one keyframe that is visible for the first 30% of a 9 s cycle. Delays of 0 s, −6 s and −3 s put each label at a different point of the same cycle, 3 s apart.
4. `isPublicMarketingRoute` checks only the pathname `/`, so the proxy redirects them to `/admin`, with the query dropped.

</details>

## 9. Go deeper / Still open
- Spec: `docs/features/landing-page/spec.md`. Plan: `docs/features/landing-page/plan.md`. Progress: `task.md`.
- **Pending:**
  - A live check of the signed-in redirect with a real session (covered by `tests/proxy.test.ts` only).
  - The real headline and section copy.
  - Résumé privacy and pricing copy.
- **Not done (out of scope):** dark mode (the app has no ThemeProvider) and real product screenshots to replace the mocks.
