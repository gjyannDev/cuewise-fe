# Graph Report - cuewise-fe  (2026-12-20)

## Corpus Check
- 362 files · ~263,116 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .css 1)

## Summary
- 2653 nodes · 7667 edges · 128 communities (126 shown, 2 thin omitted)
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 1166 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3591e46d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- compilerOptions
- package.json
- FeedbackFormatBreakdown.tsx
- components.json
- Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)
- RoomControlBar.tsx
- dependencies
- Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)
- interviews.types.ts
- auth-session.ts
- README.md
- AGENTS.md
- Part A: Chat core
- CustomInterviewForm.tsx
- Completed Steps
- use-drill-answer.ts
- SelectField.tsx
- interviews/constants.ts
- drill.utils.ts
- useAudioRecorder
- Feature: App Sidebar (shared shell for user and admin)
- signin/page.tsx
- Implementation: Interviews Setup UI (foundation)
- LevelSource
- pickThinkingLabel
- Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)
- error
- sidebar.types.ts
- devDependencies
- Feature: Interview Room (a voice interview, styled like a video call)
- Implementation: Dashboard Overview (Tier 1)
- Implementation Steps
- Cuewise FE — Project Instructions
- Feature: Interview Follow-up Questions (client support)
- ResumeContainer.tsx
- TextAreaField
- live.utils.ts
- history.utils.ts
- Implementation: Interview Room (frontend)
- [...path]/route.test.ts
- Implementation: Interview Answer Streaming (client support for the backend's SSE turn)
- Implementation Plan: Interviews Answer Flow
- AppSidebar.tsx
- Implementation: Interviews Answer Flow
- DashboardContainer.test.tsx
- Implementation: Résumé profile and résumé-aware interviews
- interviews.queries.ts
- sse.test.ts
- api.helper.ts
- live.services.ts
- Learn: a dashboard built from list endpoints
- transcript.utils.ts
- Implementation Plan: Interview Room Polish
- Implementation Plan: Voice Answers
- Part B: Robustness
- LiveCallScreen.tsx
- Feature: Voice Answers (speak an answer, review the transcript, send)
- auth.routes.test.ts
- InterviewLobby.tsx
- Implementation: Voice Answers
- room.utils.ts
- RoomFrame.tsx
- auth.types.ts
- app/layout.tsx
- feedback.utils.ts
- use-audio-recorder.test.tsx
- Implementation: Auth Session (cookie-based BFF)
- Button
- profile/constants.ts
- Feature: Job description import (link and smart paste)
- interviews.ts
- DataTable
- InterviewsContainer.tsx
- FeedbackQuestionAccordion.tsx
- requireUser
- use-interview-turn.ts
- ActiveInterview.tsx
- axios.ts
- sidebar.tsx
- Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)
- InterviewTitleBar.tsx
- eslint.config.mjs
- Implementation Plan: Job description import (link and smart paste)
- Implementation: Interview Room Polish
- Implementation: Interview Feedback Screen (frontend)
- isNoResponseError
- Implementation: Job description import (link and smart paste)
- Feature: Interview Room Polish (make the room feel like a video call)
- breadcrumb.tsx
- CustomInterviewContainer.test.tsx
- interviews/page.tsx
- Implementation: App Sidebar (shared shell for user and admin)
- react
- scripts
- Implementation: Interviews Chat Layout
- AppShell
- profile.queries.ts
- use-job-description-import.ts
- DrillSetupForm.tsx
- Implementation Plan: Interview Room (frontend)
- useMutationCallbacks
- CustomInterviewForm.test.tsx
- Implementation Plan: Résumé profile and résumé-aware interviews
- navigation.constants.ts
- HistoryContainer
- AuthForm.tsx
- ActiveInterview.test.tsx
- Implementation: Interview Follow-up Questions (client support)
- Implementation Plan: Interview Feedback Screen (frontend)
- axios
- RecentInterviewsCard.tsx
- vitest
- GET
- InterviewRoom.tsx
- lib/media.ts
- FormatHintCard.test.tsx
- lucide-react
- voice.utils.test.ts
- avatar.tsx
- Learn: The interview room, frontend (voice-first, transcript-style)
- format.utils.ts
- use-format-card-preference.ts
- Learn: Job description import in the setup form
- profile.services.test.ts
- InterviewsContainer
- InterviewRoom.test.tsx
- session-redirect.test.ts

## God Nodes (most connected - your core abstractions)
1. `react` - 119 edges
2. `Button()` - 86 edges
3. `vitest` - 81 edges
4. `useMutationCallbacks()` - 64 edges
5. `InterviewsContainer()` - 54 edges
6. `Completed Steps` - 53 edges
7. `lucide-react` - 49 edges
8. `parseApiError()` - 47 edges
9. `requireUser()` - 43 edges
10. `@testing-library/react` - 42 edges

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

## Communities (128 total, 2 thin omitted)

### Community 0 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 1 - "package.json"
Cohesion: 0.12
Nodes (16): name, private, version, happy-dom, next-themes, react-dom, shadcn, sonner (+8 more)

### Community 2 - "FeedbackFormatBreakdown.tsx"
Cohesion: 0.15
Nodes (18): FeedbackFormatBreakdown(), FormatBreakdownProps, STATE_WORDS, StateIcon(), LiveDrillPanel(), LiveDrillPanelProps, DrillResultPanel(), DrillResultPanelProps (+10 more)

### Community 3 - "components.json"
Cohesion: 0.09
Nodes (22): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+14 more)

### Community 4 - "Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.17
Nodes (11): Acceptance Criteria, Edge Cases, Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d), Functional, Goal, Non-Functional, Out of Scope, Problem (+3 more)

### Community 5 - "RoomControlBar.tsx"
Cohesion: 0.12
Nodes (25): Test Results, Kbd(), KbdGroup(), Popover(), PopoverContent(), PopoverTitle(), PopoverTrigger(), SidebarMenuButton() (+17 more)

### Community 6 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, axios, class-variance-authority, cn, @hookform/resolvers, livekit-client, @livekit/components-react, lucide-react (+16 more)

### Community 7 - "Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)"
Cohesion: 0.13
Nodes (14): Baseline Failures, Completed Steps, Earlier build (v1, summarized), Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable), Known Issues, Links, Skills Consulted During Implementation, Status (+6 more)

### Community 8 - "interviews.types.ts"
Cohesion: 0.04
Nodes (67): ANSWER_MAX_LENGTH, CUSTOM_QUESTION_MAX_LENGTH, CUSTOM_QUESTIONS_MAX, DURATION_MINUTES, FEEDBACK_CRITERIA, FEEDBACK_STATUSES, FORMAT_PARTS, HISTORY_SORT_COLUMNS (+59 more)

### Community 9 - "auth-session.ts"
Cohesion: 0.15
Nodes (25): Project Conventions, ACCESS_TOKEN_COOKIE, canRoleAccessRoute(), getRoleLandingRoute(), isPublicAuthRoute(), isTokenExpired(), isUnder(), normalizePath() (+17 more)

### Community 10 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 12 - "Part A: Chat core"
Cohesion: 0.15
Nodes (26): Affected Files & Patterns, Deviations from Plan, Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interviews Chat Layout, Overview, Part A: Chat core (+18 more)

### Community 13 - "CustomInterviewForm.tsx"
Cohesion: 0.18
Nodes (28): Layout & UX Design, AuthCard(), AuthCardProps, COPY, SignUpContent(), SignUpPage(), SignUpPageProps, Card() (+20 more)

### Community 14 - "Completed Steps"
Cohesion: 0.13
Nodes (31): 5. What can go wrong, Architecture & Design, Implementation Steps, Testing Strategy, Completed Steps, Skills Consulted During Implementation, Affected Files & Patterns, Changes Made (cuewise-fe, uncommitted) (+23 more)

### Community 15 - "use-drill-answer.ts"
Cohesion: 0.19
Nodes (16): DRILL_ERROR_MESSAGES, DrillAnswerOptions, KEEP_UNSENT, messageFor(), NO_RELOAD_ON_NEXT, NO_VIEW_OPTIONS, useDrillAnswer(), next() (+8 more)

### Community 16 - "SelectField.tsx"
Cohesion: 0.27
Nodes (15): Select(), SelectContent(), SelectGroup(), SelectItem(), SelectScrollDownButton(), SelectScrollUpButton(), SelectTrigger(), SelectValue() (+7 more)

### Community 17 - "interviews/constants.ts"
Cohesion: 0.04
Nodes (63): HistoryContainerProps, NO_ROWS, InterviewConfigFormProps, TYPE_ICONS, TYPE_OPTIONS, DASHBOARD_COMPLETED_PARAMS, DASHBOARD_RECENT_PARAMS, DASHBOARD_SAMPLE_SIZE (+55 more)

### Community 18 - "drill.utils.ts"
Cohesion: 0.11
Nodes (27): DRILL_ERROR_CODES, CompletedLink, Drill, DrillErrorResult, DrillQuestion, DrillSummaryRow, FormatPart, PartChange (+19 more)

### Community 19 - "useAudioRecorder"
Cohesion: 0.18
Nodes (17): Affected Files & Patterns, Rename map (done in Step 1, no behaviour change), 4. How it works, Project Conventions, Deviations from Plan, Known Issues, Affected Files & Patterns, createLevelStore() (+9 more)

### Community 20 - "Feature: App Sidebar (shared shell for user and admin)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: App Sidebar (shared shell for user and admin), Functional, Goal, Non-Functional (+5 more)

### Community 21 - "signin/page.tsx"
Cohesion: 0.53
Nodes (4): SessionExpiredNotice(), SignInContent(), SignInPage(), SignInPageProps

### Community 22 - "Implementation: Interviews Setup UI (foundation)"
Cohesion: 0.13
Nodes (14): Baseline Failures, Changes Made, Completed Steps, Deviations from Plan, Implementation: Interviews Setup UI (foundation), Known Issues, Links, Open Questions (+6 more)

### Community 23 - "LevelSource"
Cohesion: 0.16
Nodes (19): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open (+11 more)

### Community 24 - "pickThinkingLabel"
Cohesion: 0.15
Nodes (13): Affected Files & Patterns, Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Follow-up Questions (client support), Overview, Project Rules Applied, Ready to Implement (+5 more)

### Community 25 - "Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator), Functional, Goal, Non-Functional (+5 more)

### Community 26 - "error"
Cohesion: 0.08
Nodes (38): Blockers & Resolutions, Implementation Plan: Interview Answer Streaming (client support for the backend's SSE turn), Implementation Steps, Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+30 more)

### Community 27 - "sidebar.types.ts"
Cohesion: 0.18
Nodes (13): Deviations During Implementation, RoleHeaderTitle(), RoleHeaderTitleProps, AppHeaderTitle(), AppHeaderTitleProps, NavItem, NavSection, SidebarConfig (+5 more)

### Community 28 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, happy-dom, tailwindcss, @tailwindcss/turbopack, @testing-library/react, @types/node (+4 more)

### Community 29 - "Feature: Interview Room (a voice interview, styled like a video call)"
Cohesion: 0.12
Nodes (16): Acceptance Criteria, API Contract (shared by both repos; the single source of truth), Blockers, Constraints, Decisions, Edge Cases, Feature: Interview Room (a voice interview, styled like a video call), Goal (+8 more)

### Community 30 - "Implementation: Dashboard Overview (Tier 1)"
Cohesion: 0.12
Nodes (16): 6. Container tests and final checks, Baseline Failures, Changes Made, Completed Steps, Current Step, Deviations from Plan, Implementation: Dashboard Overview (Tier 1), Known Issues (+8 more)

### Community 31 - "Implementation Steps"
Cohesion: 0.12
Nodes (28): Implementation Steps, Acceptance Criteria, Blockers, Constraints, Edge Cases, Error handling (what the user sees), Feature: Auth Session (cookie-based, Next.js as backend-for-frontend), Functional (+20 more)

### Community 32 - "Cuewise FE — Project Instructions"
Cohesion: 0.11
Nodes (20): AI Features (UI side), Common Commands, Components, Cuewise FE — Project Instructions, Data Fetching (TanStack Query), Don'ts, Git Rules (STRICT), Security & Auth (+12 more)

### Community 33 - "Feature: Interview Follow-up Questions (client support)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Follow-up Questions (client support), Functional, Goal, Non-Functional (+6 more)

### Community 34 - "ResumeContainer.tsx"
Cohesion: 0.26
Nodes (9): ResumeContainer(), ResumeContent(), ResumePage(), Alert(), AlertDescription(), AlertTitle(), alertVariants, RESUME_ROUTE (+1 more)

### Community 35 - "TextAreaField"
Cohesion: 0.18
Nodes (18): Forms, Skills Consulted, Skills Consulted, Project Conventions, Skills Consulted During Implementation, Field(), FieldDescription(), FieldLabel() (+10 more)

### Community 36 - "live.utils.ts"
Cohesion: 0.07
Nodes (50): Debug Log, livekit-client, @livekit/components-react, CallBody(), CallBodyProps, LiveCall(), LiveCallProps, LIVE_AGENT_JOINED_LABEL (+42 more)

### Community 37 - "history.utils.ts"
Cohesion: 0.13
Nodes (32): Affected Files & Patterns, Blockers & Resolutions, Implementation Steps, Testing Strategy, Implementation Steps, Testing Strategy, Changes Made, Deviations from Plan (+24 more)

### Community 38 - "Implementation: Interview Room (frontend)"
Cohesion: 0.11
Nodes (18): Baseline Failures, Changes Made, Check results, Current Step, Debug Log, Done: ready for `/review-feature`, Fixes applied (2026-11-16, user selected R1, R2, R5), Implementation: Interview Room (frontend) (+10 more)

### Community 39 - "[...path]/route.test.ts"
Cohesion: 0.24
Nodes (6): SPEECH_FORWARD_TIMEOUT_MS, fetchMock, encoder, openStream(), sseFrame(), streamOf()

### Community 40 - "Implementation: Interview Answer Streaming (client support for the backend's SSE turn)"
Cohesion: 0.17
Nodes (11): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interview Answer Streaming (client support for the backend's SSE turn), Known Issues, Links, Open Questions, Skills Consulted During Implementation (+3 more)

### Community 41 - "Implementation Plan: Interviews Answer Flow"
Cohesion: 0.15
Nodes (12): Architecture & Design, Blockers & Resolutions, Implementation Notes (deviations found while building), Implementation Plan: Interviews Answer Flow, Layout & UX Design, Overview, Project Rules Applied, Ready to Implement (+4 more)

### Community 42 - "AppSidebar.tsx"
Cohesion: 0.21
Nodes (17): SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader(), SidebarMenu(), SidebarMenuItem() (+9 more)

### Community 43 - "Implementation: Interviews Answer Flow"
Cohesion: 0.14
Nodes (13): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interviews Answer Flow, Known Issues, Links, Open Questions, Skills Consulted During Implementation (+5 more)

### Community 44 - "DashboardContainer.test.tsx"
Cohesion: 0.15
Nodes (24): 4. How it works, Architecture & Design, Implementation Steps, DashboardContainer(), ContinueInterviewCard(), DASHBOARD_RECENT_COUNT, useDashboardOverview(), useFeedbackQuery() (+16 more)

### Community 45 - "Implementation: Résumé profile and résumé-aware interviews"
Cohesion: 0.13
Nodes (14): Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log, Done, Implementation: Résumé profile and résumé-aware interviews, Known Issues (+6 more)

### Community 46 - "interviews.queries.ts"
Cohesion: 0.09
Nodes (26): Testing Strategy, @tanstack/react-query, ANSWER_TIMEOUT_MS, FEEDBACK_TIMEOUT_MS, START_TIMEOUT_MS, AnswerStreamOptions, useDrillQuery(), useOnInterviewStarted() (+18 more)

### Community 47 - "sse.test.ts"
Cohesion: 0.18
Nodes (8): Step 2: The SSE parser (`src/lib/api/sse.ts`), readSseStream(), SseFrame, cancel(), collect(), encoder, EXPECTED, message()

### Community 48 - "api.helper.ts"
Cohesion: 0.07
Nodes (45): Deviations recorded during /implement, Trade-offs & Rationale, ref_server_only, POST(), POST(), POST(), forward(), ForwardContext (+37 more)

### Community 49 - "live.services.ts"
Cohesion: 0.24
Nodes (7): LIVE_TOKEN_TIMEOUT_MS, interviewKeys, liveTokenResponseSchema, liveService, LiveToken, post, TOKEN

### Community 50 - "Learn: a dashboard built from list endpoints"
Cohesion: 0.20
Nodes (9): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open (+1 more)

### Community 51 - "transcript.utils.ts"
Cohesion: 0.09
Nodes (29): Affected Files & Patterns, Implementation Steps, Completed Steps, INTERVIEWER_THINKING_LABELS, INTERVIEWER_WRAP_UP_LABEL, RESYNC_ERROR_CODES, THINKING_SLOW_AFTER_MS, UNCONFIRMED_SEND_MESSAGE (+21 more)

### Community 52 - "Implementation Plan: Interview Room Polish"
Cohesion: 0.11
Nodes (16): Affected Files & Patterns, Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Room Polish, Overview, Project Rules Applied, Ready to Implement (+8 more)

### Community 53 - "Implementation Plan: Voice Answers"
Cohesion: 0.11
Nodes (16): Architecture & Design, Blockers & Resolutions, Implementation Plan: Voice Answers, Implementation Steps, Overview, Phase 0: Spike (no product code), Phase 1: Backend (cuewise-be), Phase 2: Frontend (cuewise-fe) (+8 more)

### Community 54 - "Part B: Robustness"
Cohesion: 0.29
Nodes (8): Implementation Steps, Part B: Robustness, Completed Steps, Part B: Robustness, useWarnBeforeUnload(), bypassUnloadWarning(), isUnloadWarningBypassed(), AnswerOutcome

### Community 55 - "LiveCallScreen.tsx"
Cohesion: 0.13
Nodes (19): LiveCallScreen(), LiveCallScreenProps, LIVE_BACK_LABEL, LIVE_CAPTION_SPEAKERS, LIVE_CAPTIONS_EMPTY, LIVE_CAPTIONS_LABEL, LIVE_ENDED_COPY, LIVE_FALLBACK_LABEL (+11 more)

### Community 56 - "Feature: Voice Answers (speak an answer, review the transcript, send)"
Cohesion: 0.11
Nodes (17): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Voice Answers (speak an answer, review the transcript, send), Goal, Non-Functional (+9 more)

### Community 57 - "auth.routes.test.ts"
Cohesion: 0.18
Nodes (8): CREDENTIALS, get, post, PROFILE, ok(), cookieJar, nextHeadersMock, StoredCookie

### Community 58 - "InterviewLobby.tsx"
Cohesion: 0.17
Nodes (15): Spinner(), InterviewLobby(), InterviewLobbyProps, LobbyLive, LobbyMicTest, LIVE_HEADPHONES_NOTE, LIVE_JOIN_LABEL, LOBBY_TIP (+7 more)

### Community 59 - "Implementation: Voice Answers"
Cohesion: 0.11
Nodes (17): 15. Manual end-to-end run (user), Baseline Failures, Changes Made (cuewise-be, uncommitted, branch `feat/voice-answer-stt`), Completed Steps, Current Step, Deviations from Plan, Implementation: Voice Answers, Known Issues (+9 more)

### Community 60 - "room.utils.ts"
Cohesion: 0.14
Nodes (26): Phase 2: Frontend (cuewise-fe), Findings, INTERVIEWER_SLOW_LABEL, MIC_REQUIRED_MESSAGE, RoomEffect, RoomEvent, RoomState, afterSpeech() (+18 more)

### Community 61 - "RoomFrame.tsx"
Cohesion: 0.18
Nodes (12): vaul, Drawer(), DrawerContent(), DrawerHeader(), DrawerOverlay(), DrawerPortal(), DrawerTitle(), subscribe() (+4 more)

### Community 62 - "auth.types.ts"
Cohesion: 0.16
Nodes (17): zod, AuthFormContainerProps, ERROR_TITLES, authCredentialsSchema, authFormSchemas, authSearchParamsSchema, currentProfileSchema, email (+9 more)

### Community 63 - "app/layout.tsx"
Cohesion: 0.32
Nodes (6): src_app_globals, metadata, RootLayout(), viewport, inter, roboto_slab

### Community 64 - "feedback.utils.ts"
Cohesion: 0.05
Nodes (60): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+52 more)

### Community 65 - "use-audio-recorder.test.tsx"
Cohesion: 0.20
Nodes (11): activityWrapper(), AudioLevelFake, domError(), fakeMediaRecorder(), fakeStream(), fakeTrack, installAudioLevelFake(), installMediaFakes() (+3 more)

### Community 66 - "Implementation: Auth Session (cookie-based BFF)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Auth Session (cookie-based BFF), Links, Not verified automatically (manual browser check by the user), Open Questions, Skills Consulted During Implementation (+4 more)

### Community 67 - "Button"
Cohesion: 0.20
Nodes (24): Deviations from Plan, Project Rules Applied, Deviations from Plan, Button(), buttonVariants, Dialog(), DialogClose(), DialogContent() (+16 more)

### Community 68 - "profile/constants.ts"
Cohesion: 0.13
Nodes (19): PROFILE_ERROR_CODES, RESUME_ACCEPT, RESUME_EXTENSIONS, RESUME_FILE_MESSAGES, RESUME_MAX_BYTES, RESUME_PAGE_COPY, RESUME_PROFILE_COPY, RESUME_UPLOAD_COPY (+11 more)

### Community 69 - "Feature: Job description import (link and smart paste)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Job description import (link and smart paste), Functional, Goal (+6 more)

### Community 70 - "interviews.ts"
Cohesion: 0.09
Nodes (26): Implementation Steps, Reaction, answerResponse(), FEEDBACK_ID, NextQuestion, Q3, REACTION, transcriptItem() (+18 more)

### Community 71 - "DataTable"
Cohesion: 0.08
Nodes (35): Architecture & Design, Implementation Plan: Interview History Table Rework (TanStack Table v9, shared DataTable), Overview, Project Rules Applied, Ready to Implement, Requirements -> Implementation, Skills Consulted, Trade-offs & Rationale (+27 more)

### Community 72 - "InterviewsContainer.tsx"
Cohesion: 0.11
Nodes (21): Affected Files & Patterns, Approaches Considered, Blockers & Resolutions, Implementation Plan: Dashboard Overview (Tier 1), Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+13 more)

### Community 73 - "FeedbackQuestionAccordion.tsx"
Cohesion: 0.13
Nodes (26): Project Conventions, Architecture & Design, class-variance-authority, Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), Badge() (+18 more)

### Community 74 - "requireUser"
Cohesion: 0.11
Nodes (26): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: App Sidebar (shared shell for user and admin), Implementation Steps, Overview, Project Rules Applied, Ready to Implement (+18 more)

### Community 75 - "use-interview-turn.ts"
Cohesion: 0.22
Nodes (17): 4. How it works, Acceptance Criteria Traceability, EffectContext, finishSpeech(), handleSent(), isTypingTarget(), questionLine(), RoomAnswer (+9 more)

### Community 76 - "ActiveInterview.tsx"
Cohesion: 0.08
Nodes (30): ActiveInterviewProps, DrillRoom, LiveCall, LiveDrill(), LiveInterview(), LiveInterviewWithAnswers(), RoomAnswerPort, DRILL_FORMAT_TOGGLE_COPY (+22 more)

### Community 77 - "axios.ts"
Cohesion: 0.21
Nodes (12): SPEECH_TIMEOUT_MS, TRANSCRIBE_TIMEOUT_MS, axiosErrorWith(), errorBody(), networkError(), line(), failure(), downloadBlob (+4 more)

### Community 78 - "sidebar.tsx"
Cohesion: 0.13
Nodes (13): Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle(), Sidebar() (+5 more)

### Community 79 - "Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.22
Nodes (8): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 9. Go deeper / Still open, Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)

### Community 80 - "InterviewTitleBar.tsx"
Cohesion: 0.20
Nodes (15): Layout & UX Design, Deviations from Plan, Follow-up: conversation title with a menu (after review), Skills Consulted, Completed Steps, DropdownMenu(), DropdownMenuContent(), DropdownMenuItem() (+7 more)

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

### Community 85 - "isNoResponseError"
Cohesion: 0.13
Nodes (19): Architecture: Modular, Feature-Driven, Architecture & Design, Step 3: Shared fetch error types (`src/lib/config/api.helper.ts`), Step 6: The service (`modules/interviews/services/interviews.services.ts`), Step 7: The outcome mapping (`modules/interviews/utils/get-answer-error-result.ts`), Completed Steps, Test Cases, handleStart() (+11 more)

### Community 86 - "Implementation: Job description import (link and smart paste)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made, Implementation: Job description import (link and smart paste), Known Issues, Links, Open Questions, Skills Consulted During Implementation, Status (+4 more)

### Community 87 - "Feature: Interview Room Polish (make the room feel like a video call)"
Cohesion: 0.12
Nodes (15): Acceptance Criteria, Blockers, Constraints, Decisions (from the spec grilling), Edge Cases, Feature: Interview Room Polish (make the room feel like a video call), Functional, Goal (+7 more)

### Community 88 - "breadcrumb.tsx"
Cohesion: 0.35
Nodes (9): Breadcrumb(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator(), Breadcrumbs(), BreadcrumbsProps (+1 more)

### Community 89 - "CustomInterviewContainer.test.tsx"
Cohesion: 0.20
Nodes (14): CustomInterviewContainer(), handleStart(), CustomInterviewerContent(), CustomInterviewerPage(), CUSTOM_INTERVIEW_COPY, CUSTOM_INTERVIEWER_ROUTE, START_TIMEOUT_MESSAGE, useStartCustomInterviewMutation() (+6 more)

### Community 90 - "interviews/page.tsx"
Cohesion: 0.16
Nodes (13): Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interview History Page (frontend), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+5 more)

### Community 91 - "Implementation: App Sidebar (shared shell for user and admin)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made (uncommitted, for the user to review), Implementation: App Sidebar (shared shell for user and admin), Known Issues, Links, Open Questions, Skills Consulted During Implementation, Status (+4 more)

### Community 92 - "react"
Cohesion: 0.17
Nodes (14): cn, radix-ui, react, Checkbox(), FieldError(), FieldSeparator(), fieldVariants, Label() (+6 more)

### Community 93 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, start, test

### Community 94 - "Implementation: Interviews Chat Layout"
Cohesion: 0.12
Nodes (15): Baseline Failures, Changes Made, Current Step, Follow-up: chat-assistant styling (after review), Follow-up: interview bar instead of the details panel (after review), Implementation: Interviews Chat Layout, Known Issues, Links (+7 more)

### Community 95 - "AppShell"
Cohesion: 0.32
Nodes (9): SidebarInset(), SidebarProvider(), SidebarRail(), SidebarTrigger(), useSidebar(), useRoomSidebar(), AppShell(), AppShellProps (+1 more)

### Community 96 - "profile.queries.ts"
Cohesion: 0.29
Nodes (9): 4. How it works, Implementation Steps, Review, handleUpload(), getStartErrorResult(), profileKeys, useMarkProfileMissing(), useUploadResumeMutation() (+1 more)

### Community 97 - "use-job-description-import.ts"
Cohesion: 0.33
Nodes (13): 4. How it works, 5. What can go wrong, JOB_IMPORT_REPLACED_MESSAGE, useJobDescriptionImport(), apply(), fail(), handlePaste(), importFromLink() (+5 more)

### Community 98 - "DrillSetupForm.tsx"
Cohesion: 0.15
Nodes (17): Architecture & Design, react-hook-form, FieldTitle(), RadioGroup(), RadioGroupItem(), Slider(), DrillSetupForm(), DrillSetupFormProps (+9 more)

### Community 99 - "Implementation Plan: Interview Room (frontend)"
Cohesion: 0.22
Nodes (10): Approaches Considered, Blockers & Resolutions, Implementation Plan: Interview Room (frontend), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+2 more)

### Community 100 - "useMutationCallbacks"
Cohesion: 0.07
Nodes (43): About the Project, Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Deviations recorded at /implement start (project CLAUDE.md, added after planning), Implementation Plan: Auth Session (cookie-based BFF), Overview, Project Rules Applied (+35 more)

### Community 101 - "CustomInterviewForm.test.tsx"
Cohesion: 0.06
Nodes (31): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Dashboard Overview (Tier 1), Functional, Goal, Non-Functional (+23 more)

### Community 102 - "Implementation Plan: Résumé profile and résumé-aware interviews"
Cohesion: 0.20
Nodes (9): Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Résumé profile and résumé-aware interviews, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Testing Strategy (+1 more)

### Community 103 - "navigation.constants.ts"
Cohesion: 0.25
Nodes (5): Role, ADMIN_SIDEBAR, ROLE_LABELS, SIDEBAR_BY_ROLE, USER_SIDEBAR

### Community 104 - "HistoryContainer"
Cohesion: 0.20
Nodes (12): Architecture & Design, HistoryContainer(), HistoryContent(), HistoryPage(), HistoryPageProps, InterviewHistorySkeleton(), ROWS, HISTORY_DEFAULT_PARAMS (+4 more)

### Community 105 - "AuthForm.tsx"
Cohesion: 0.24
Nodes (8): Known Issues, @hookform/resolvers, AuthFormProps, FORM_FIELDS, SUBMIT_LABELS, PasswordInput(), PasswordField(), PasswordFieldProps

### Community 106 - "ActiveInterview.test.tsx"
Cohesion: 0.20
Nodes (7): drillAnswer(), IN_PROGRESS, interviewOf(), mocks, renderDrill(), renderHinted(), renderRoom()

### Community 107 - "Implementation: Interview Follow-up Questions (client support)"
Cohesion: 0.17
Nodes (11): Baseline Failures, Changes Made, Current Step, Implementation: Interview Follow-up Questions (client support), Links, Open Questions, Skills Consulted During Implementation, Status (+3 more)

### Community 108 - "Implementation Plan: Interview Feedback Screen (frontend)"
Cohesion: 0.25
Nodes (7): Blockers & Resolutions, Implementation Plan: Interview Feedback Screen (frontend), Overview, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Trade-offs & Rationale

### Community 109 - "axios"
Cohesion: 0.31
Nodes (4): axios, API, decodeBlobBody(), redirectIfSessionEnded

### Community 110 - "RecentInterviewsCard.tsx"
Cohesion: 0.15
Nodes (28): nextConfig, next, DashboardFallback(), Home(), HomeContent(), CardAction(), Skeleton(), ContinueInterviewCardProps (+20 more)

### Community 111 - "vitest"
Cohesion: 0.11
Nodes (10): ref_node_url, @testing-library/react, vitest, useEndedSession(), renderBar(), session, renderFrame(), session (+2 more)

### Community 112 - "GET"
Cohesion: 0.07
Nodes (30): Testing Strategy, Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interviews Answer Flow (submit answer, reaction, completion), Functional, Goal (+22 more)

### Community 114 - "InterviewRoom.tsx"
Cohesion: 0.31
Nodes (8): Toggle(), toggleVariants, InterviewRoom(), InterviewRoomProps, SPEECH_BLOCKED_HINT, RoomPhase, formatClock(), latestInterviewerText()

### Community 115 - "lib/media.ts"
Cohesion: 0.12
Nodes (18): AudioRecorderOptions, closeContext(), detectLevelSupport(), noSubscription(), openContext(), RecorderError, RecorderStatus, RecordingEnd (+10 more)

### Community 116 - "FormatHintCard.test.tsx"
Cohesion: 0.31
Nodes (7): FormatHintCard(), FORMAT_HINTS, FormatPartId, QUESTION_TYPE_LABELS, QuestionTypeId, BACKEND_FORMAT_PARTS, part()

### Community 117 - "lucide-react"
Cohesion: 0.14
Nodes (15): lucide-react, motion, use-stick-to-bottom, ConversationContentProps, ConversationEmptyStateProps, ConversationProps, ConversationScrollButtonProps, MOTION_ELEMENTS (+7 more)

### Community 118 - "voice.utils.test.ts"
Cohesion: 0.31
Nodes (8): RECORDING_FAILED_MESSAGE, SPEECH_RATE_LIMITED_MESSAGE, SPEECH_UNAVAILABLE_MESSAGE, TRANSCRIPTION_ERROR_MESSAGES, TRANSCRIPTION_UNAVAILABLE_MESSAGE, SpeechErrorResult, planSpokenLines(), resyncCodes

### Community 119 - "avatar.tsx"
Cohesion: 0.24
Nodes (5): Avatar(), AvatarFallback(), SidebarUserCard(), SidebarUserCardProps, getInitials()

### Community 120 - "Learn: The interview room, frontend (voice-first, transcript-style)"
Cohesion: 0.22
Nodes (8): 1. Why it exists, 2. What it is (so far), 3. When to use it, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open, Learn: The interview room, frontend (voice-first, transcript-style)

### Community 121 - "format.utils.ts"
Cohesion: 0.19
Nodes (16): column, interviewHistoryColumns, RowAction(), FOLLOW_UP_CAPTION, LEVEL_LABELS, MINUTES_PER_QUESTION, ROLE_LABELS, SESSION_STATUS_BADGE_VARIANTS (+8 more)

### Community 122 - "use-format-card-preference.ts"
Cohesion: 0.33
Nodes (6): FORMAT_CARD_STORAGE_PREFIX, listeners, memory, read(), subscribe(), useFormatCardPreference()

### Community 123 - "Learn: Job description import in the setup form"
Cohesion: 0.22
Nodes (8): 1. Why it exists, 2. What it is, 3. When to use it, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open, Learn: Job description import in the setup form

### Community 124 - "profile.services.test.ts"
Cohesion: 0.15
Nodes (12): 8. Check your understanding, Overview, Blockers, Project Conventions, Test Cases, RESUME_UPLOAD_TIMEOUT_MS, profileService, Profile (+4 more)

### Community 125 - "InterviewsContainer"
Cohesion: 0.36
Nodes (7): Implementation Steps, Completed Steps, InterviewsContainer(), useImportJobTextMutation(), useImportJobUrlMutation(), JobImport, JobTextRequest

### Community 126 - "InterviewRoom.test.tsx"
Cohesion: 0.29
Nodes (5): SILENCE_HINT, items, level, renderRoom(), session

### Community 127 - "session-redirect.test.ts"
Cohesion: 0.40
Nodes (3): assign, bypass, clear

## Knowledge Gaps
- **832 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+827 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 991 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `RoomControlBar.tsx`, `CustomInterviewForm.tsx`, `Completed Steps`, `use-drill-answer.ts`, `SelectField.tsx`, `interviews/constants.ts`, `signin/page.tsx`, `Cuewise FE — Project Instructions`, `ResumeContainer.tsx`, `TextAreaField`, `live.utils.ts`, `history.utils.ts`, `AppSidebar.tsx`, `DashboardContainer.test.tsx`, `interviews.queries.ts`, `transcript.utils.ts`, `Implementation Plan: Interview Room Polish`, `Part B: Robustness`, `LiveCallScreen.tsx`, `InterviewLobby.tsx`, `RoomFrame.tsx`, `feedback.utils.ts`, `use-audio-recorder.test.tsx`, `Button`, `DataTable`, `InterviewsContainer.tsx`, `FeedbackQuestionAccordion.tsx`, `requireUser`, `use-interview-turn.ts`, `ActiveInterview.tsx`, `sidebar.tsx`, `InterviewTitleBar.tsx`, `breadcrumb.tsx`, `CustomInterviewContainer.test.tsx`, `interviews/page.tsx`, `AppShell`, `use-job-description-import.ts`, `CustomInterviewForm.test.tsx`, `HistoryContainer`, `ActiveInterview.test.tsx`, `RecentInterviewsCard.tsx`, `vitest`, `dropdown-menu.tsx`, `InterviewRoom.tsx`, `lib/media.ts`, `lucide-react`, `avatar.tsx`, `use-format-card-preference.ts`, `InterviewRoom.test.tsx`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Why does `useMutationCallbacks()` connect `useMutationCallbacks` to `auth-session.ts`, `Part A: Chat core`, `Completed Steps`, `useAudioRecorder`, `pickThinkingLabel`, `Implementation Steps`, `Cuewise FE — Project Instructions`, `ResumeContainer.tsx`, `TextAreaField`, `Implementation Plan: Interviews Answer Flow`, `transcript.utils.ts`, `Implementation Plan: Voice Answers`, `Feature: Voice Answers (speak an answer, review the transcript, send)`, `auth.types.ts`, `feedback.utils.ts`, `Button`, `InterviewsContainer.tsx`, `requireUser`, `Implementation Plan: Job description import (link and smart paste)`, `isNoResponseError`, `Implementation: Job description import (link and smart paste)`, `CustomInterviewContainer.test.tsx`, `Implementation: Interviews Chat Layout`, `profile.queries.ts`, `GET`, `InterviewsContainer`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `package.json`, `FeedbackFormatBreakdown.tsx`, `RoomControlBar.tsx`, `interviews.types.ts`, `auth-session.ts`, `interviews/constants.ts`, `drill.utils.ts`, `sidebar.types.ts`, `live.utils.ts`, `history.utils.ts`, `[...path]/route.test.ts`, `DashboardContainer.test.tsx`, `interviews.queries.ts`, `sse.test.ts`, `api.helper.ts`, `live.services.ts`, `Implementation Plan: Interview Room Polish`, `LiveCallScreen.tsx`, `auth.routes.test.ts`, `InterviewLobby.tsx`, `room.utils.ts`, `auth.types.ts`, `feedback.utils.ts`, `use-audio-recorder.test.tsx`, `profile/constants.ts`, `interviews.ts`, `ActiveInterview.tsx`, `axios.ts`, `isNoResponseError`, `CustomInterviewContainer.test.tsx`, `AppShell`, `DrillSetupForm.tsx`, `CustomInterviewForm.test.tsx`, `navigation.constants.ts`, `HistoryContainer`, `ActiveInterview.test.tsx`, `axios`, `lib/media.ts`, `FormatHintCard.test.tsx`, `voice.utils.test.ts`, `avatar.tsx`, `format.utils.ts`, `use-format-card-preference.ts`, `profile.services.test.ts`, `InterviewRoom.test.tsx`, `session-redirect.test.ts`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `Button()` (e.g. with `Implementation Steps` and `Project Conventions`) actually correct?**
  _`Button()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Are the 45 inferred relationships involving `useMutationCallbacks()` (e.g. with `Architecture: Modular, Feature-Driven` and `Data Fetching (TanStack Query)`) actually correct?**
  _`useMutationCallbacks()` has 45 INFERRED edges - model-reasoned connections that need verification._
- **Are the 24 inferred relationships involving `InterviewsContainer()` (e.g. with `Debug Log` and `Affected Files & Patterns`) actually correct?**
  _`InterviewsContainer()` has 24 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _832 weakly-connected nodes found - possible documentation gaps or missing edges._