# Graph Report - cuewise-fe  (2026-12-23)

## Corpus Check
- 375 files · ~292,990 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .css 1)

## Summary
- 2761 nodes · 7973 edges · 129 communities (127 shown, 2 thin omitted)
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 1218 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b92ce66a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- compilerOptions
- package.json
- Implementation: Landing Page
- components.json
- Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)
- RoomControlBar.tsx
- dependencies
- Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)
- interviews.types.ts
- auth-session.ts
- README.md
- AGENTS.md
- InterviewsContainer
- CustomInterviewForm.tsx
- voice.utils.test.ts
- drill.utils.ts
- SelectField.tsx
- interviews/constants.ts
- use-drill-answer.test.tsx
- marketing/constants.ts
- Feature: App Sidebar (shared shell for user and admin)
- (marketing)/page.tsx
- Implementation: Interviews Setup UI (foundation)
- status
- HeroSection.tsx
- Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)
- NoResponseError
- sidebar.types.ts
- devDependencies
- Feature: Interview Room (a voice interview, styled like a video call)
- Implementation: Dashboard Overview (Tier 1)
- Implementation Steps
- app/layout.tsx
- Feature: Interview Follow-up Questions (client support)
- resume/page.tsx
- TextAreaField
- live.utils.ts
- history.utils.ts
- Implementation: Interview Room (frontend)
- interviews.services.test.ts
- Implementation Steps
- interviews/page.tsx
- AppSidebar.tsx
- Implementation: Interviews Answer Flow
- DashboardContainer.test.tsx
- Implementation: Résumé profile and résumé-aware interviews
- interviewsService
- sse.test.ts
- [...path]/route.ts
- apiClient
- Learn: a static landing page in front of a signed-in app
- transcript.utils.test.ts
- Implementation Plan: Interview Room Polish
- Implementation Plan: Voice Answers
- FeedbackGenerating.tsx
- LiveCallScreen.tsx
- Feature: Voice Answers (speak an answer, review the transcript, send)
- feedback.utils.ts
- InterviewLobby.tsx
- Implementation: Voice Answers
- room.utils.ts
- lucide-react
- auth.types.ts
- LiveCall.tsx
- feedback/page.tsx
- vitest
- Implementation: Auth Session (cookie-based BFF)
- InterviewTitleBar.tsx
- profile/constants.ts
- Feature: Job description import (link and smart paste)
- interviews.ts
- DataTable
- InterviewMessageCard
- FeedbackQuestionAccordion.tsx
- requireUser
- use-interview-turn.ts
- ActiveInterview.tsx
- drill.utils.test.ts
- sidebar.tsx
- Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)
- use-interview-feedback.ts
- eslint.config.mjs
- Implementation Plan: Job description import (link and smart paste)
- Implementation: Interview Room Polish
- Implementation: Interview Feedback Screen (frontend)
- interviews.queries.ts
- CustomInterviewForm.test.tsx
- Feature: Interview Room Polish (make the room feel like a video call)
- breadcrumb.tsx
- CustomInterviewContainer.test.tsx
- Implementation Steps
- Implementation: App Sidebar (shared shell for user and admin)
- react
- scripts
- DataTableColumnHeader.tsx
- Learn: Showing a slow, stored AI result (the interview feedback screen)
- ResumeContainer.tsx
- Implementation Steps
- RadioGroupField.tsx
- Implementation Plan: Interview Room (frontend)
- useMutationCallbacks
- Feature: Dashboard Overview (Tier 1)
- Implementation Plan: Résumé profile and résumé-aware interviews
- done
- HistoryContainer.tsx
- use-seconds-until.test.tsx
- Implementation: Interview Follow-up Questions (client support)
- Implementation Plan: Interview Feedback Screen (frontend)
- session-redirect.ts
- next
- sheet.tsx
- Feature: Interviews Setup UI (foundation)
- Feature: Landing Page
- lib/media.ts
- FeedbackFormatBreakdown.tsx
- Completed Steps
- Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)
- avatar.tsx
- Learn: The interview room, frontend (voice-first, transcript-style)
- format.utils.ts
- Feature: Interview Feedback Screen (frontend)
- profile.queries.ts
- job-import.utils.test.ts
- use-interview-turn.test.tsx
- Button
- GET
- Feature: Interviews Answer Flow (submit answer, reaction, completion)
- use-live-call.test.tsx
- Functional

## God Nodes (most connected - your core abstractions)
1. `react` - 120 edges
2. `Button()` - 95 edges
3. `vitest` - 82 edges
4. `useMutationCallbacks()` - 64 edges
5. `InterviewsContainer()` - 54 edges
6. `Completed Steps` - 53 edges
7. `lucide-react` - 51 edges
8. `parseApiError()` - 47 edges
9. `requireUser()` - 44 edges
10. `@testing-library/react` - 43 edges

## Surprising Connections (you probably didn't know these)
- `Deviations from Plan` --references--> `ActiveInterview()`  [INFERRED]
  docs/features/interviews-answer-flow/task.md → src/app/(app)/interviews/_components/ActiveInterview.tsx
- `Blockers & Resolutions` --references--> `InterviewsContainer()`  [INFERRED]
  docs/features/interview-history/plan-v1.md → src/app/(app)/interviews/_components/InterviewsContainer.tsx
- `7. What surprised me` --references--> `Avatar()`  [INFERRED]
  docs/features/interview-room/learnings.md → src/components/ui/avatar.tsx
- `UX Requirements` --references--> `Progress()`  [INFERRED]
  docs/features/dashboard-overview/spec.md → src/components/ui/progress.tsx
- `Known Issues` --references--> `SidebarProvider()`  [INFERRED]
  docs/features/app-sidebar/task.md → src/components/ui/sidebar.tsx

## Import Cycles
- None detected.

## Communities (129 total, 2 thin omitted)

### Community 0 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 1 - "package.json"
Cohesion: 0.13
Nodes (14): name, private, version, happy-dom, @hookform/resolvers, shadcn, tailwindcss, @tailwindcss/turbopack (+6 more)

### Community 2 - "Implementation: Landing Page"
Cohesion: 0.12
Nodes (15): Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log, Implementation: Landing Page, Known Issues, Links (+7 more)

### Community 3 - "components.json"
Cohesion: 0.09
Nodes (22): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+14 more)

### Community 4 - "Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.13
Nodes (15): Overview, Acceptance Criteria, Blockers, Edge Cases, Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d), Functional, Goal, Non-Functional (+7 more)

### Community 5 - "RoomControlBar.tsx"
Cohesion: 0.11
Nodes (26): Test Results, Kbd(), KbdGroup(), Popover(), PopoverContent(), PopoverTitle(), PopoverTrigger(), Toggle() (+18 more)

### Community 6 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, axios, class-variance-authority, cn, @hookform/resolvers, livekit-client, @livekit/components-react, lucide-react (+16 more)

### Community 7 - "Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)"
Cohesion: 0.13
Nodes (14): Baseline Failures, Completed Steps, Earlier build (v1, summarized), Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable), Known Issues, Links, Skills Consulted During Implementation, Status (+6 more)

### Community 8 - "interviews.types.ts"
Cohesion: 0.05
Nodes (64): ANSWER_MAX_LENGTH, DEFAULT_START_VALUES, FEEDBACK_CRITERIA, FEEDBACK_ERROR_CODES, FEEDBACK_STATUSES, FORMAT_PARTS, HISTORY_SORT_COLUMNS, INTERVIEW_MODES (+56 more)

### Community 9 - "auth-session.ts"
Cohesion: 0.10
Nodes (41): Project Conventions, 4. How it works, Affected Files & Patterns, Approaches Considered, Blockers & Resolutions, Implementation Plan: Landing Page, Implementation Steps, Overview (+33 more)

### Community 10 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 12 - "InterviewsContainer"
Cohesion: 0.07
Nodes (57): Affected Files & Patterns, Skills Consulted, Deviations from Plan, Skills Consulted During Implementation, Affected Files & Patterns, Approaches Considered, Architecture & Design, Blockers & Resolutions (+49 more)

### Community 13 - "CustomInterviewForm.tsx"
Cohesion: 0.25
Nodes (21): Layout & UX Design, AuthCard(), AuthCardProps, COPY, Card(), CardContent(), CardDescription(), CardFooter() (+13 more)

### Community 14 - "voice.utils.test.ts"
Cohesion: 0.13
Nodes (21): Affected Files & Patterns, Changes Made (cuewise-fe, uncommitted), PlaybackEnd, useAudioPlayer(), RESYNC_ERROR_CODES, RESYNC_MESSAGE, SPEECH_RATE_LIMITED_MESSAGE, SPEECH_UNAVAILABLE_MESSAGE (+13 more)

### Community 15 - "drill.utils.ts"
Cohesion: 0.13
Nodes (22): DRILL_ERROR_CODES, DrillAnswerOptions, KEEP_UNSENT, messageFor(), NO_RELOAD_ON_NEXT, NO_VIEW_OPTIONS, useDrillAnswer(), next() (+14 more)

### Community 16 - "SelectField.tsx"
Cohesion: 0.21
Nodes (19): Select(), SelectContent(), SelectGroup(), SelectItem(), SelectScrollDownButton(), SelectScrollUpButton(), SelectTrigger(), SelectValue() (+11 more)

### Community 17 - "interviews/constants.ts"
Cohesion: 0.05
Nodes (50): DrillSetupForm(), DrillSetupFormProps, InterviewConfigFormProps, TYPE_ICONS, TYPE_OPTIONS, DASHBOARD_COMPLETED_PARAMS, DASHBOARD_RECENT_PARAMS, DASHBOARD_SAMPLE_SIZE (+42 more)

### Community 18 - "use-drill-answer.test.tsx"
Cohesion: 0.10
Nodes (28): LiveDrillPanel(), LiveDrillPanelProps, DrillResultPanel(), DrillResultPanelProps, DRILL_CHECKING_LABEL, DRILL_ERROR_MESSAGES, DRILL_LIVE_COPY, DRILL_RESULT_COPY (+20 more)

### Community 19 - "marketing/constants.ts"
Cohesion: 0.13
Nodes (16): react-dom, LandingSectionProps, SIGNUP_ROUTE, CRITERION_LABELS, DRILL_MAX_ATTEMPTS, DRILL_QUESTION_COUNT, DURATION_MINUTES, ANSWER_COPY (+8 more)

### Community 20 - "Feature: App Sidebar (shared shell for user and admin)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: App Sidebar (shared shell for user and admin), Functional, Goal, Non-Functional (+5 more)

### Community 21 - "(marketing)/page.tsx"
Cohesion: 0.28
Nodes (14): LandingSection(), CopyrightYear(), FaqSection(), FinalCta(), HistorySection(), HowItWorksSection(), LandingFooter(), LandingPage() (+6 more)

### Community 22 - "Implementation: Interviews Setup UI (foundation)"
Cohesion: 0.13
Nodes (14): Baseline Failures, Changes Made, Completed Steps, Deviations from Plan, Implementation: Interviews Setup UI (foundation), Known Issues, Links, Open Questions (+6 more)

### Community 23 - "status"
Cohesion: 0.17
Nodes (14): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview History Table Rework (TanStack Table v9, shared DataTable), Implementation Steps, Overview, Project Rules Applied, Ready to Implement (+6 more)

### Community 24 - "HeroSection.tsx"
Cohesion: 0.22
Nodes (11): Deviations from Plan, FeedbackSection(), TagList(), HeroSection(), ScreenshotFrame(), ScreenshotFrameProps, FEEDBACK_COPY, LANDING_CTA (+3 more)

### Community 25 - "Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator), Functional, Goal, Non-Functional (+5 more)

### Community 26 - "NoResponseError"
Cohesion: 0.09
Nodes (29): Implementation Steps, Step 10: The mutation (`modules/interviews/queries/interviews.queries.ts`, `types/interviews.types.ts`), Step 12: Components (`ChatThread.tsx`, `ChatMessage.tsx`, `InterviewChat.tsx`, `ActiveInterview.tsx`), Step 14: Gates and the manual end-to-end run, Step 1: The event contract (`constants.ts`, `schemas/interviews.schema.ts`, `types/interviews.types.ts`, `utils/parse-answer-stream-event.ts`), Step 3: Shared fetch error types (`src/lib/config/api.helper.ts`), Step 4: The shared session redirect (`src/lib/config/session-redirect.ts`, `src/lib/config/axios.client.ts`), Step 5: The forwarder's streaming branch (`src/app/api/[...path]/route.ts`) (+21 more)

### Community 27 - "sidebar.types.ts"
Cohesion: 0.29
Nodes (8): Deviations During Implementation, RoleHeaderTitle(), AppHeaderTitle(), AppHeaderTitleProps, NavItem, SidebarConfig, findActiveNavItem(), config

### Community 28 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, happy-dom, tailwindcss, @tailwindcss/turbopack, @testing-library/react, @types/node (+4 more)

### Community 29 - "Feature: Interview Room (a voice interview, styled like a video call)"
Cohesion: 0.12
Nodes (15): Acceptance Criteria, API Contract (shared by both repos; the single source of truth), Blockers, Constraints, Decisions, Feature: Interview Room (a voice interview, styled like a video call), Goal, Non-Functional (+7 more)

### Community 30 - "Implementation: Dashboard Overview (Tier 1)"
Cohesion: 0.11
Nodes (18): 6. Container tests and final checks, Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log, Deviations from Plan, Implementation: Dashboard Overview (Tier 1) (+10 more)

### Community 31 - "Implementation Steps"
Cohesion: 0.11
Nodes (34): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Deviations recorded at /implement start (project CLAUDE.md, added after planning), Deviations recorded during /implement, Implementation Plan: Auth Session (cookie-based BFF), Implementation Steps, Overview (+26 more)

### Community 32 - "app/layout.tsx"
Cohesion: 0.16
Nodes (13): next-themes, src_app_globals, metadata, RootLayout(), viewport, Providers(), ProvidersProps, inter (+5 more)

### Community 33 - "Feature: Interview Follow-up Questions (client support)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Follow-up Questions (client support), Functional, Goal, Non-Functional (+6 more)

### Community 34 - "resume/page.tsx"
Cohesion: 0.67
Nodes (3): ResumeContent(), ResumePage(), RESUME_ROUTE

### Community 35 - "TextAreaField"
Cohesion: 0.13
Nodes (31): Forms, Known Issues, Skills Consulted, Skills Consulted, Project Conventions, Skills Consulted During Implementation, react-hook-form, Checkbox() (+23 more)

### Community 36 - "live.utils.ts"
Cohesion: 0.14
Nodes (21): LIVE_TOKEN_DEFAULT_RETRY_SECONDS, LIVE_TOKEN_MAX_RETRY_SECONDS, LIVE_TOKEN_MESSAGES, Deps, LiveCallEffect, LiveCallEvent, LiveCallState, LiveTokenErrorResult (+13 more)

### Community 37 - "history.utils.ts"
Cohesion: 0.19
Nodes (20): Testing Strategy, Testing Strategy, Changes Made, HISTORY_PAGE_SIZES, InterviewHistoryTableOptions, useInterviewHistoryTable(), historyOrderParamSchema, historyPageParamSchema (+12 more)

### Community 38 - "Implementation: Interview Room (frontend)"
Cohesion: 0.10
Nodes (19): Baseline Failures, Changes Made, Check results, Current Step, Debug Log, Done: ready for `/review-feature`, Findings, Fixes applied (2026-11-16, user selected R1, R2, R5) (+11 more)

### Community 39 - "interviews.services.test.ts"
Cohesion: 0.11
Nodes (15): ANSWER_TIMEOUT_MS, FEEDBACK_TIMEOUT_MS, SPEECH_FORWARD_TIMEOUT_MS, START_TIMEOUT_MS, fetchMock, cookieJar, nextHeadersMock, StoredCookie (+7 more)

### Community 40 - "Implementation Steps"
Cohesion: 0.29
Nodes (9): Implementation Steps, Completed Steps, Deviations from Plan, AuthedShell(), AppLayout(), RoleSidebar(), AppShellSkeleton(), isActivePath() (+1 more)

### Community 41 - "interviews/page.tsx"
Cohesion: 0.29
Nodes (7): Affected Files & Patterns, Skills Consulted, InterviewsContent(), InterviewsPage(), InterviewsPageProps, parseSessionParam(), getInitials()

### Community 42 - "AppSidebar.tsx"
Cohesion: 0.19
Nodes (18): SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader(), SidebarMenu(), SidebarMenuItem() (+10 more)

### Community 43 - "Implementation: Interviews Answer Flow"
Cohesion: 0.14
Nodes (13): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interviews Answer Flow, Known Issues, Links, Open Questions, Skills Consulted During Implementation (+5 more)

### Community 44 - "DashboardContainer.test.tsx"
Cohesion: 0.10
Nodes (32): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+24 more)

### Community 45 - "Implementation: Résumé profile and résumé-aware interviews"
Cohesion: 0.11
Nodes (17): Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log, Deviations from Plan, Done, Implementation: Résumé profile and résumé-aware interviews (+9 more)

### Community 46 - "interviewsService"
Cohesion: 0.17
Nodes (6): interviewsService, DrillAttempt, Interview, StartInterviewRequest, jobImport, renderForm()

### Community 47 - "sse.test.ts"
Cohesion: 0.14
Nodes (10): Step 2: The SSE parser (`src/lib/api/sse.ts`), Phase 2: Frontend (cuewise-fe), readSseStream(), SseFrame, AnswerErrorResult, cancel(), collect(), encoder (+2 more)

### Community 48 - "[...path]/route.ts"
Cohesion: 0.08
Nodes (41): Trade-offs & Rationale, axios, ref_server_only, zod, POST(), POST(), POST(), forward() (+33 more)

### Community 49 - "apiClient"
Cohesion: 0.11
Nodes (16): Architecture: Modular, Feature-Driven, apiClient, API, LIVE_TOKEN_TIMEOUT_MS, SPEECH_TIMEOUT_MS, TRANSCRIBE_TIMEOUT_MS, liveTokenResponseSchema, transcriptionResponseSchema (+8 more)

### Community 50 - "Learn: a static landing page in front of a signed-in app"
Cohesion: 0.20
Nodes (9): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open (+1 more)

### Community 51 - "transcript.utils.test.ts"
Cohesion: 0.06
Nodes (47): Rename map (done in Step 1, no behaviour change), Affected Files & Patterns, Step 8: The live-turn reducer (`modules/interviews/utils/reduce-answer-stream.ts`), Step 9: The thread view (`utils/build-thread-view.ts`, `types/interviews.types.ts`), Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interview Follow-up Questions (client support), Overview (+39 more)

### Community 52 - "Implementation Plan: Interview Room Polish"
Cohesion: 0.08
Nodes (31): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 8. Check your understanding, 9. Go deeper / Still open, Learn: Interview room polish (a call-like room, a mic you can trust) (+23 more)

### Community 53 - "Implementation Plan: Voice Answers"
Cohesion: 0.15
Nodes (12): Blockers & Resolutions, Implementation Plan: Voice Answers, Implementation Steps, Overview, Phase 0: Spike (no product code), Phase 1: Backend (cuewise-be), Project Rules Applied, Ready to Implement (+4 more)

### Community 54 - "FeedbackGenerating.tsx"
Cohesion: 0.22
Nodes (7): motion, MOTION_ELEMENTS, TextShimmerProps, FEEDBACK_GENERATING_LABEL, FEEDBACK_LEAVE_HINT, FEEDBACK_SLOW_AFTER_MS, FEEDBACK_SLOW_LABEL

### Community 55 - "LiveCallScreen.tsx"
Cohesion: 0.13
Nodes (18): LiveCallScreen(), LiveCallScreenProps, LIVE_BACK_LABEL, LIVE_CAPTION_SPEAKERS, LIVE_CAPTIONS_EMPTY, LIVE_CAPTIONS_LABEL, LIVE_ENDED_COPY, LIVE_FALLBACK_LABEL (+10 more)

### Community 56 - "Feature: Voice Answers (speak an answer, review the transcript, send)"
Cohesion: 0.11
Nodes (17): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Voice Answers (speak an answer, review the transcript, send), Goal, Non-Functional (+9 more)

### Community 57 - "feedback.utils.ts"
Cohesion: 0.22
Nodes (12): FEEDBACK_START_VALUE, Criterion, FeedbackErrorResult, FeedbackView, FeedbackViewInput, CriterionScore, getFeedbackView(), questionScores() (+4 more)

### Community 58 - "InterviewLobby.tsx"
Cohesion: 0.18
Nodes (14): InterviewLobby(), InterviewLobbyProps, LobbyLive, LobbyMicTest, LIVE_HEADPHONES_NOTE, LIVE_JOIN_LABEL, LOBBY_TIP, MIC_CHECK_MESSAGES (+6 more)

### Community 59 - "Implementation: Voice Answers"
Cohesion: 0.12
Nodes (16): 15. Manual end-to-end run (user), Baseline Failures, Completed Steps, Current Step, Deviations from Plan, Implementation: Voice Answers, Known Issues, Links (+8 more)

### Community 60 - "room.utils.ts"
Cohesion: 0.13
Nodes (28): Edge Cases, Phase 2: Frontend (cuewise-fe), EMPTY_RECORDING_MESSAGE, INTERVIEWER_SLOW_LABEL, MIC_REQUIRED_MESSAGE, RECORDING_LIMIT_MESSAGE, ROOM_STATUS_LABELS, RoomEffect (+20 more)

### Community 61 - "lucide-react"
Cohesion: 0.13
Nodes (16): lucide-react, vaul, Drawer(), DrawerContent(), DrawerHeader(), DrawerOverlay(), DrawerPortal(), DrawerTitle() (+8 more)

### Community 62 - "auth.types.ts"
Cohesion: 0.07
Nodes (33): AuthFormProps, FORM_FIELDS, SUBMIT_LABELS, AuthFormContainerProps, ERROR_TITLES, SessionExpiredNotice(), SignInContent(), SignInPage() (+25 more)

### Community 63 - "LiveCall.tsx"
Cohesion: 0.14
Nodes (18): livekit-client, @livekit/components-react, CallBody(), CallBodyProps, LiveCall(), LiveCallProps, LIVE_AGENT_JOINED_LABEL, LIVE_AGENT_STATE_LABELS (+10 more)

### Community 64 - "feedback/page.tsx"
Cohesion: 0.24
Nodes (14): Implementation Steps, FeedbackContainer(), FeedbackContainerProps, FeedbackContent(), FeedbackPage(), FeedbackPageProps, InterviewNotFoundCard(), FeedbackGenerating() (+6 more)

### Community 65 - "vitest"
Cohesion: 0.12
Nodes (16): ref_node_url, @testing-library/react, vitest, FORMAT_CARD_STORAGE_PREFIX, useEndedSession(), useRoomClock(), activityWrapper(), AudioLevelFake (+8 more)

### Community 66 - "Implementation: Auth Session (cookie-based BFF)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Auth Session (cookie-based BFF), Links, Not verified automatically (manual browser check by the user), Open Questions, Skills Consulted During Implementation (+4 more)

### Community 67 - "InterviewTitleBar.tsx"
Cohesion: 0.06
Nodes (48): Layout & UX Design, Baseline Failures, Changes Made, Current Step, Deviations from Plan, Follow-up: chat-assistant styling (after review), Follow-up: conversation title with a menu (after review), Follow-up: interview bar instead of the details panel (after review) (+40 more)

### Community 68 - "profile/constants.ts"
Cohesion: 0.15
Nodes (14): RESUME_ACCEPT, RESUME_EXTENSIONS, RESUME_FILE_MESSAGES, RESUME_MAX_BYTES, RESUME_PAGE_COPY, RESUME_PROFILE_COPY, RESUME_PROVIDER_NOTICE, RESUME_UPLOAD_FORWARD_TIMEOUT_MS (+6 more)

### Community 69 - "Feature: Job description import (link and smart paste)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Job description import (link and smart paste), Functional, Goal (+6 more)

### Community 70 - "interviews.ts"
Cohesion: 0.09
Nodes (22): Implementation Steps, Step 13: Removals and constants (`constants.ts`, `tests/helpers/interviews.ts`), Implementation Steps, AnswerRequest, AnswerResponse, FeedbackQuestion, InterviewQuestion, Reaction (+14 more)

### Community 71 - "DataTable"
Cohesion: 0.33
Nodes (10): Table(), TableBody(), TableCaption(), TableCell(), TableHead(), TableHeader(), TableRow(), ARIA_SORT (+2 more)

### Community 72 - "InterviewMessageCard"
Cohesion: 0.17
Nodes (15): Affected Files & Patterns, Approaches Considered, Blockers & Resolutions, Implementation Plan: Dashboard Overview (Tier 1), Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+7 more)

### Community 73 - "FeedbackQuestionAccordion.tsx"
Cohesion: 0.13
Nodes (23): Architecture & Design, Badge(), badgeVariants, Progress(), FeedbackFormatBreakdown(), CriterionScore(), EvidenceQuote(), FeedbackQuestionAccordion() (+15 more)

### Community 74 - "requireUser"
Cohesion: 0.05
Nodes (48): About the Project, AI Features (UI side), Common Commands, Components, Cuewise FE — Project Instructions, Don'ts, Git Rules (STRICT), Security & Auth (+40 more)

### Community 75 - "use-interview-turn.ts"
Cohesion: 0.18
Nodes (23): 4. How it works, 5. What can go wrong, Implementation Steps, Testing Strategy, Acceptance Criteria Traceability, Skills Consulted During Implementation, RECORDING_FAILED_MESSAGE, EffectContext (+15 more)

### Community 76 - "ActiveInterview.tsx"
Cohesion: 0.07
Nodes (42): ActiveInterviewProps, DrillRoom, FinishedInterview(), LiveCall, LiveDrill(), LiveInterview(), LiveInterviewWithAnswers(), retryNotice() (+34 more)

### Community 77 - "drill.utils.test.ts"
Cohesion: 0.15
Nodes (15): CREDENTIALS, get, post, PROFILE, axiosErrorWith(), errorBody(), networkError(), ok() (+7 more)

### Community 78 - "sidebar.tsx"
Cohesion: 0.13
Nodes (15): SidebarContext, SidebarContextProps, SidebarInset(), sidebarMenuButtonVariants, SidebarMenuSkeleton(), SidebarProvider(), SidebarRail(), SidebarSeparator() (+7 more)

### Community 79 - "Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.22
Nodes (8): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 9. Go deeper / Still open, Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)

### Community 80 - "use-interview-feedback.ts"
Cohesion: 0.39
Nodes (8): FEEDBACK_RATE_LIMIT_MESSAGE, FEEDBACK_STALL_MS, feedbackRoute(), useInterviewFeedback(), startGeneration(), useGenerateFeedbackMutation(), getFeedbackErrorResult(), shouldStartOnArrival()

### Community 81 - "eslint.config.mjs"
Cohesion: 0.29
Nodes (5): eslintConfig, MEDIA_KIT, mediaKitPattern, eslint, eslint-config-next

### Community 82 - "Implementation Plan: Job description import (link and smart paste)"
Cohesion: 0.18
Nodes (10): Architecture & Design, Blockers & Resolutions, Deviations found during implementation (2026-11-13), Implementation Plan: Job description import (link and smart paste), Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation (+2 more)

### Community 83 - "Implementation: Interview Room Polish"
Cohesion: 0.14
Nodes (13): Baseline Failures, Browser Audit (2026-11-16, Chrome, desktop 1736 px and a 360 px iframe), Changes Made, Debug Log, Implementation: Interview Room Polish, Known Issues, Links, Open Questions (+5 more)

### Community 84 - "Implementation: Interview Feedback Screen (frontend)"
Cohesion: 0.12
Nodes (15): 8. Verify and close: manual run of EC1-EC30 with cuewise-be running, Baseline Failures, Changes Made, Completed Steps, Current Step, Implementation: Interview Feedback Screen (frontend), Known Issues, Links (+7 more)

### Community 85 - "interviews.queries.ts"
Cohesion: 0.13
Nodes (19): Completed Steps, Part A: Chat core (committed: c23b36f), @tanstack/react-query, interviewKeys, AnswerStreamOptions, useInterviewMessagesQuery(), useInterviewQuery(), useOnInterviewStarted() (+11 more)

### Community 86 - "CustomInterviewForm.test.tsx"
Cohesion: 0.33
Nodes (4): OnSubmit, questionsBox(), renderForm(), type()

### Community 87 - "Feature: Interview Room Polish (make the room feel like a video call)"
Cohesion: 0.12
Nodes (15): Acceptance Criteria, Blockers, Constraints, Decisions (from the spec grilling), Edge Cases, Feature: Interview Room Polish (make the room feel like a video call), Functional, Goal (+7 more)

### Community 88 - "breadcrumb.tsx"
Cohesion: 0.35
Nodes (9): Breadcrumb(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator(), Breadcrumbs(), BreadcrumbsProps (+1 more)

### Community 89 - "CustomInterviewContainer.test.tsx"
Cohesion: 0.15
Nodes (19): CustomInterviewContainer(), handleStart(), CustomInterviewerContent(), CustomInterviewerPage(), CUSTOM_INTERVIEW_COPY, CUSTOM_INTERVIEWER_ROUTE, CUSTOM_QUESTION_MAX_LENGTH, CUSTOM_QUESTIONS_MAX (+11 more)

### Community 90 - "Implementation Steps"
Cohesion: 0.18
Nodes (10): Blockers & Resolutions, Implementation Plan: Interview History Page (frontend), Implementation Steps, Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation, Trade-offs & Rationale (+2 more)

### Community 91 - "Implementation: App Sidebar (shared shell for user and admin)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made (uncommitted, for the user to review), Implementation: App Sidebar (shared shell for user and admin), Known Issues, Links, Open Questions, Skills Consulted During Implementation, Status (+4 more)

### Community 92 - "react"
Cohesion: 0.22
Nodes (7): class-variance-authority, cn, radix-ui, react, FieldSeparator(), fieldVariants, Separator()

### Community 93 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, start, test

### Community 94 - "DataTableColumnHeader.tsx"
Cohesion: 0.47
Nodes (4): Deviations from Plan, @tanstack/react-table, DataTableFeatures, DataTableColumnHeaderProps

### Community 95 - "Learn: Showing a slow, stored AI result (the interview feedback screen)"
Cohesion: 0.17
Nodes (10): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 9. Go deeper / Still open (+2 more)

### Community 96 - "ResumeContainer.tsx"
Cohesion: 0.23
Nodes (16): 4. How it works, Implementation Steps, ResumeContainer(), handleUpload(), Alert(), AlertDescription(), AlertTitle(), alertVariants (+8 more)

### Community 97 - "Implementation Steps"
Cohesion: 0.09
Nodes (35): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+27 more)

### Community 98 - "RadioGroupField.tsx"
Cohesion: 0.21
Nodes (12): Architecture & Design, FieldTitle(), RadioGroup(), RadioGroupItem(), Slider(), LAYOUT, OPTION, RadioGroupField() (+4 more)

### Community 99 - "Implementation Plan: Interview Room (frontend)"
Cohesion: 0.22
Nodes (10): Approaches Considered, Blockers & Resolutions, Implementation Plan: Interview Room (frontend), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+2 more)

### Community 100 - "useMutationCallbacks"
Cohesion: 0.08
Nodes (35): Data Fetching (TanStack Query), Completed Steps, Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interviews Setup UI (foundation), Overview, Project Rules Applied, Ready to Implement (+27 more)

### Community 101 - "Feature: Dashboard Overview (Tier 1)"
Cohesion: 0.15
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Dashboard Overview (Tier 1), Functional, Goal, Non-Functional (+6 more)

### Community 102 - "Implementation Plan: Résumé profile and résumé-aware interviews"
Cohesion: 0.18
Nodes (10): Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Résumé profile and résumé-aware interviews, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+2 more)

### Community 103 - "done"
Cohesion: 0.09
Nodes (26): Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Answer Streaming (client support for the backend's SSE turn), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+18 more)

### Community 104 - "HistoryContainer.tsx"
Cohesion: 0.11
Nodes (23): Architecture & Design, HistoryContainer(), HistoryContainerProps, NO_ROWS, HistoryContent(), HistoryPage(), HistoryPageProps, InterviewHistorySkeleton() (+15 more)

### Community 107 - "Implementation: Interview Follow-up Questions (client support)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made, Current Step, Deviations from Plan, Implementation: Interview Follow-up Questions (client support), Links, Open Questions, Skills Consulted During Implementation (+4 more)

### Community 108 - "Implementation Plan: Interview Feedback Screen (frontend)"
Cohesion: 0.16
Nodes (11): 8. Check your understanding, Blockers & Resolutions, Implementation Plan: Interview Feedback Screen (frontend), Overview, Ready to Implement, Spec Requirements -> Implementation, Testing Strategy, Trade-offs & Rationale (+3 more)

### Community 109 - "session-redirect.ts"
Cohesion: 0.22
Nodes (7): isSessionErrorCode(), decodeBlobBody(), rejectApiError(), redirectIfSessionEnded(), bypassUnloadWarning(), isUnloadWarningBypassed(), redirectIfSessionEnded

### Community 110 - "next"
Cohesion: 0.17
Nodes (25): nextConfig, next, CardAction(), Skeleton(), ContinueInterviewCardProps, DASHBOARD_LABEL_CLASS, DASHBOARD_LINK_CLASS, DASHBOARD_NUMBER_CLASS (+17 more)

### Community 111 - "sheet.tsx"
Cohesion: 0.16
Nodes (21): Architecture & Design, Plan Review, Testing Strategy, Trade-offs & Rationale, Project Conventions, MarketingMenu(), MarketingNav(), Accordion() (+13 more)

### Community 112 - "Feature: Interviews Setup UI (foundation)"
Cohesion: 0.15
Nodes (12): Blockers, Constraints, Feature: Interviews Setup UI (foundation), Functional, Goal, Non-Functional, Out of Scope, Problem (+4 more)

### Community 114 - "Feature: Landing Page"
Cohesion: 0.20
Nodes (9): Blockers, Constraints, Edge Cases, Feature: Landing Page, Goal, Out of Scope, Problem, User Flow (+1 more)

### Community 115 - "lib/media.ts"
Cohesion: 0.11
Nodes (29): 4. How it works, 7. What surprised me, Deviations from Plan, Affected Files & Patterns, AudioRecorderOptions, closeContext(), createLevelStore(), detectFormat() (+21 more)

### Community 116 - "FeedbackFormatBreakdown.tsx"
Cohesion: 0.17
Nodes (12): FormatBreakdownProps, STATE_WORDS, StateIcon(), FormatHintCard(), FORMAT_HINTS, FormatPartId, QUESTION_TYPE_LABELS, QuestionTypeId (+4 more)

### Community 117 - "Completed Steps"
Cohesion: 0.12
Nodes (22): Architecture & Design, Project Conventions, Completed Steps, Known Issues, Architecture & Design, Changes Made (cuewise-be, uncommitted, branch `feat/voice-answer-stt`), use-stick-to-bottom, ConversationContentProps (+14 more)

### Community 118 - "Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)"
Cohesion: 0.18
Nodes (10): Blockers, Constraints, Edge Cases, Error handling (what the user sees), Feature: Auth Session (cookie-based, Next.js as backend-for-frontend), Goal, Non-Functional, Out of Scope (+2 more)

### Community 119 - "avatar.tsx"
Cohesion: 0.25
Nodes (5): Avatar(), AvatarFallback(), SidebarUserCard(), SidebarUserCardProps, SidebarUser

### Community 120 - "Learn: The interview room, frontend (voice-first, transcript-style)"
Cohesion: 0.22
Nodes (8): 1. Why it exists, 2. What it is (so far), 3. When to use it, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open, Learn: The interview room, frontend (voice-first, transcript-style)

### Community 121 - "format.utils.ts"
Cohesion: 0.15
Nodes (22): ContinueInterviewCard(), column, interviewHistoryColumns, RowAction(), FOLLOW_UP_CAPTION, INTERVIEW_TYPE_LABELS, LEVEL_LABELS, ROLE_LABELS (+14 more)

### Community 123 - "Feature: Interview Feedback Screen (frontend)"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Feedback Screen (frontend), Goal, Out of Scope, Problem (+2 more)

### Community 124 - "profile.queries.ts"
Cohesion: 0.13
Nodes (14): 8. Check your understanding, Test Cases, PROFILE_ERROR_CODES, RESUME_UPLOAD_TIMEOUT_MS, profileKeys, profileService, Profile, ProfileProject (+6 more)

### Community 125 - "job-import.utils.test.ts"
Cohesion: 0.13
Nodes (16): sonner, JOB_DESCRIPTION_MAX_LENGTH, JOB_IMPORT_FAILED_MESSAGE, JOB_IMPORT_REPLACED_MESSAGE, JOB_PASTE_MAX_CHARS, JOB_TEXT_ERROR_CODE, JOB_URL_ERROR_CODES, JOB_URL_MAX_LENGTH (+8 more)

### Community 127 - "use-interview-turn.test.tsx"
Cohesion: 0.24
Nodes (8): CLIP, deferred(), fakes(), QUESTION, renderFollowing(), renderTurn(), toReview(), toYourTurn()

### Community 128 - "Button"
Cohesion: 0.17
Nodes (13): InterviewsContainerProps, Button(), buttonVariants, InterviewNotFoundCardProps, ALERTS, FeedbackMessageKind, FeedbackStateMessageProps, ICONS (+5 more)

### Community 129 - "GET"
Cohesion: 0.22
Nodes (9): Testing Strategy, Acceptance Criteria, Edge Cases, Functional, Non-Functional, Requirements, Acceptance Criteria, Edge Cases (+1 more)

### Community 130 - "Feature: Interviews Answer Flow (submit answer, reaction, completion)"
Cohesion: 0.20
Nodes (9): Blockers, Constraints, Feature: Interviews Answer Flow (submit answer, reaction, completion), Goal, Out of Scope, Problem, Project Conventions, User Flow (+1 more)

### Community 133 - "use-live-call.test.tsx"
Cohesion: 0.31
Nodes (9): LIVE_AGENT_WAIT_MS, useLiveCall(), LivePort, LivePortHandlers, GRANT, inCall(), settle(), setup() (+1 more)

### Community 135 - "Functional"
Cohesion: 0.67
Nodes (3): Functional, Non-Functional, Requirements

## Knowledge Gaps
- **863 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+858 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1024 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Button`, `package.json`, `RoomControlBar.tsx`, `use-live-call.test.tsx`, `CustomInterviewForm.tsx`, `voice.utils.test.ts`, `drill.utils.ts`, `SelectField.tsx`, `interviews/constants.ts`, `marketing/constants.ts`, `(marketing)/page.tsx`, `app/layout.tsx`, `resume/page.tsx`, `TextAreaField`, `live.utils.ts`, `history.utils.ts`, `Implementation Steps`, `interviews/page.tsx`, `AppSidebar.tsx`, `[...path]/route.ts`, `transcript.utils.test.ts`, `Implementation Plan: Interview Room Polish`, `FeedbackGenerating.tsx`, `LiveCallScreen.tsx`, `InterviewLobby.tsx`, `lucide-react`, `auth.types.ts`, `LiveCall.tsx`, `feedback/page.tsx`, `vitest`, `InterviewTitleBar.tsx`, `interviews.ts`, `DataTable`, `FeedbackQuestionAccordion.tsx`, `requireUser`, `use-interview-turn.ts`, `ActiveInterview.tsx`, `sidebar.tsx`, `use-interview-feedback.ts`, `interviews.queries.ts`, `CustomInterviewForm.test.tsx`, `breadcrumb.tsx`, `CustomInterviewContainer.test.tsx`, `ResumeContainer.tsx`, `RadioGroupField.tsx`, `HistoryContainer.tsx`, `use-seconds-until.test.tsx`, `session-redirect.ts`, `next`, `sheet.tsx`, `lib/media.ts`, `Completed Steps`, `avatar.tsx`, `job-import.utils.test.ts`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Why does `useMutationCallbacks()` connect `useMutationCallbacks` to `Button`, `Feature: Interviews Answer Flow (submit answer, reaction, completion)`, `auth-session.ts`, `InterviewsContainer`, `voice.utils.test.ts`, `Implementation Steps`, `TextAreaField`, `Implementation Steps`, `Implementation: Résumé profile and résumé-aware interviews`, `sse.test.ts`, `apiClient`, `transcript.utils.test.ts`, `Implementation Plan: Voice Answers`, `Feature: Voice Answers (speak an answer, review the transcript, send)`, `auth.types.ts`, `feedback/page.tsx`, `InterviewTitleBar.tsx`, `interviews.ts`, `requireUser`, `ActiveInterview.tsx`, `use-interview-feedback.ts`, `Implementation Plan: Job description import (link and smart paste)`, `CustomInterviewContainer.test.tsx`, `ResumeContainer.tsx`, `Implementation Steps`, `Implementation Plan: Interview Feedback Screen (frontend)`, `Feature: Interviews Setup UI (foundation)`, `lib/media.ts`, `Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Why does `Button()` connect `Button` to `RoomControlBar.tsx`, `auth-session.ts`, `InterviewsContainer`, `CustomInterviewForm.tsx`, `SelectField.tsx`, `interviews/constants.ts`, `use-drill-answer.test.tsx`, `(marketing)/page.tsx`, `status`, `HeroSection.tsx`, `Implementation Steps`, `TextAreaField`, `DashboardContainer.test.tsx`, `LiveCallScreen.tsx`, `InterviewLobby.tsx`, `auth.types.ts`, `feedback/page.tsx`, `InterviewTitleBar.tsx`, `FeedbackQuestionAccordion.tsx`, `ActiveInterview.tsx`, `sidebar.tsx`, `Implementation Steps`, `DataTableColumnHeader.tsx`, `ResumeContainer.tsx`, `Implementation Steps`, `HistoryContainer.tsx`, `next`, `sheet.tsx`, `Completed Steps`, `format.utils.ts`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `Button()` (e.g. with `Implementation Steps` and `Project Conventions`) actually correct?**
  _`Button()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **Are the 45 inferred relationships involving `useMutationCallbacks()` (e.g. with `Architecture: Modular, Feature-Driven` and `Data Fetching (TanStack Query)`) actually correct?**
  _`useMutationCallbacks()` has 45 INFERRED edges - model-reasoned connections that need verification._
- **Are the 24 inferred relationships involving `InterviewsContainer()` (e.g. with `Debug Log` and `Affected Files & Patterns`) actually correct?**
  _`InterviewsContainer()` has 24 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _863 weakly-connected nodes found - possible documentation gaps or missing edges._