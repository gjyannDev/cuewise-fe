# Graph Report - cuewise-fe  (2026-12-23)

## Corpus Check
- 374 files · ~273,456 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .css 1)

## Summary
- 2757 nodes · 7983 edges · 136 communities (135 shown, 1 thin omitted)
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 1213 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b92ce66a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- compilerOptions
- package.json
- drill.utils.ts
- components.json
- Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)
- RoomControlBar.tsx
- dependencies
- Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)
- interviews.schema.ts
- auth-session.ts
- README.md
- AGENTS.md
- ActiveInterview
- Card
- Implementation Steps
- use-drill-answer.ts
- InterviewHistoryStatusFilter.tsx
- interviews/constants.ts
- ActiveInterview.test.tsx
- marketing/constants.ts
- Feature: App Sidebar (shared shell for user and admin)
- AuthCard.tsx
- Implementation: Interviews Setup UI (foundation)
- Learn: Interview room polish (a call-like room, a mic you can trust)
- Implementation Plan: Interview Follow-up Questions (client support)
- Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)
- stream.utils.ts
- sidebar.types.ts
- devDependencies
- Feature: Interview Room (a voice interview, styled like a video call)
- Implementation: Dashboard Overview (Tier 1)
- Implementation Steps
- Implementation Steps
- Feature: Interview Follow-up Questions (client support)
- Skeleton
- field.tsx
- live.utils.ts
- history.utils.ts
- Implementation: Interview Room (frontend)
- interviews.services.test.ts
- Implementation: Interview Answer Streaming (client support for the backend's SSE turn)
- Implementation Plan: Interviews Answer Flow
- AppSidebar.tsx
- Implementation: Interviews Answer Flow
- DashboardContainer.tsx
- Implementation: Résumé profile and résumé-aware interviews
- interviews.services.ts
- sse.test.ts
- [...path]/route.ts
- apiClient
- Learn: a dashboard built from list endpoints
- transcript.utils.ts
- Implementation Plan: Interview Room Polish
- Implementation Plan: Voice Answers
- useWarnBeforeUnload
- LiveCallScreen.tsx
- Feature: Voice Answers (speak an answer, review the transcript, send)
- interviews.types.ts
- InterviewLobby.tsx
- Implementation: Voice Answers
- room.utils.test.ts
- RoomFrame.tsx
- auth.types.ts
- LiveCall.tsx
- feedback/page.tsx
- @testing-library/react
- Implementation: Auth Session (cookie-based BFF)
- Button
- ResumeUploadCard.tsx
- Feature: Job description import (link and smart paste)
- interviews.ts
- DataTable
- Implementation Plan: Dashboard Overview (Tier 1)
- FeedbackQuestionAccordion.tsx
- requireUser
- Completed Steps
- ActiveInterview.tsx
- vitest
- sidebar.tsx
- Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)
- InterviewTitleBar.tsx
- eslint.config.mjs
- Implementation Plan: Job description import (link and smart paste)
- Implementation: Interview Room Polish
- Implementation: Interview Feedback Screen (frontend)
- interviews.queries.ts
- Implementation: Job description import (link and smart paste)
- Feature: Interview Room Polish (make the room feel like a video call)
- breadcrumb.tsx
- CustomInterviewContainer.test.tsx
- Implementation Plan: Interview History Page (frontend)
- Implementation: App Sidebar (shared shell for user and admin)
- react
- scripts
- Implementation: Interviews Chat Layout
- Learn: Showing a slow, stored AI result (the interview feedback screen)
- InterviewsContainer.tsx
- InterviewConfigForm
- CustomInterviewForm.tsx
- Implementation Plan: Interview Room (frontend)
- useMutationCallbacks
- Feature: Dashboard Overview (Tier 1)
- Implementation Plan: Résumé profile and résumé-aware interviews
- error
- HistoryContainer.tsx
- current-user.server.ts
- next
- Implementation: Interview Follow-up Questions (client support)
- Implementation Plan: Interview Feedback Screen (frontend)
- api.helper.ts
- RecentInterviewsCard.tsx
- sheet.tsx
- Feature: Interviews Setup UI (foundation)
- Cuewise FE — Project Instructions
- Feature: Landing Page
- lib/media.ts
- FormatHintCard.test.tsx
- lucide-react
- Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)
- avatar.tsx
- 4. How it works
- format.utils.ts
- use-format-card-preference.ts
- Feature: Interview Feedback Screen (frontend)
- profile.services.test.ts
- use-job-description-import.ts
- InterviewRoom.tsx
- use-interview-turn.test.tsx
- FeedbackStateMessage.tsx
- GET
- Feature: Interviews Answer Flow (submit answer, reaction, completion)
- feedbackStartRoute
- custom.utils.ts
- use-live-call.test.tsx
- custom-interviewer/page.tsx
- Functional

## God Nodes (most connected - your core abstractions)
1. `react` - 120 edges
2. `Button()` - 95 edges
3. `vitest` - 82 edges
4. `useMutationCallbacks()` - 64 edges
5. `InterviewsContainer()` - 54 edges
6. `lucide-react` - 53 edges
7. `Completed Steps` - 53 edges
8. `parseApiError()` - 47 edges
9. `requireUser()` - 44 edges
10. `@testing-library/react` - 43 edges

## Surprising Connections (you probably didn't know these)
- `Deviations from Plan` --references--> `ActiveInterview()`  [INFERRED]
  docs/features/interviews-answer-flow/task.md → src/app/(app)/interviews/_components/ActiveInterview.tsx
- `Blockers & Resolutions` --references--> `InterviewsContainer()`  [INFERRED]
  docs/features/interview-history/plan-v1.md → src/app/(app)/interviews/_components/InterviewsContainer.tsx
- `Trade-offs & Rationale` --references--> `forward()`  [INFERRED]
  docs/features/interviews-answer-streaming/plan.md → src/app/api/[...path]/route.ts
- `7. What surprised me` --references--> `Avatar()`  [INFERRED]
  docs/features/interview-room/learnings.md → src/components/ui/avatar.tsx
- `UX Requirements` --references--> `Progress()`  [INFERRED]
  docs/features/dashboard-overview/spec.md → src/components/ui/progress.tsx

## Import Cycles
- None detected.

## Communities (136 total, 1 thin omitted)

### Community 0 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 1 - "package.json"
Cohesion: 0.12
Nodes (16): name, private, version, happy-dom, next-themes, react-dom, shadcn, sonner (+8 more)

### Community 2 - "drill.utils.ts"
Cohesion: 0.13
Nodes (17): FeedbackFormatBreakdown(), FormatBreakdownProps, STATE_WORDS, StateIcon(), DRILL_ERROR_CODES, CompletedLink, DrillSummaryRow, FormatPart (+9 more)

### Community 3 - "components.json"
Cohesion: 0.09
Nodes (22): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+14 more)

### Community 4 - "Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.13
Nodes (15): Overview, Acceptance Criteria, Blockers, Edge Cases, Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d), Functional, Goal, Non-Functional (+7 more)

### Community 5 - "RoomControlBar.tsx"
Cohesion: 0.12
Nodes (24): Kbd(), KbdGroup(), Popover(), PopoverContent(), PopoverTitle(), PopoverTrigger(), Toggle(), toggleVariants (+16 more)

### Community 6 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, axios, class-variance-authority, cn, @hookform/resolvers, livekit-client, @livekit/components-react, lucide-react (+16 more)

### Community 7 - "Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)"
Cohesion: 0.12
Nodes (15): Baseline Failures, Completed Steps, Earlier build (v1, summarized), Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable), Known Issues, Links, Open Questions, Skills Consulted During Implementation (+7 more)

### Community 8 - "interviews.schema.ts"
Cohesion: 0.07
Nodes (32): ANSWER_MAX_LENGTH, DEFAULT_START_VALUES, FEEDBACK_STATUSES, FORMAT_PARTS, INTERVIEW_MODES, INTERVIEW_TYPES, JOB_PASTE_FORMATS, JOB_URL_MAX_LENGTH (+24 more)

### Community 9 - "auth-session.ts"
Cohesion: 0.10
Nodes (39): Project Conventions, Affected Files & Patterns, Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Landing Page, Implementation Steps, Overview (+31 more)

### Community 10 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 12 - "ActiveInterview"
Cohesion: 0.10
Nodes (45): Affected Files & Patterns, Deviations from Plan, Affected Files & Patterns, Implementation Steps, Testing Strategy, Completed Steps, Skills Consulted, Step 11: The chat hook (`modules/interviews/hooks/use-interview-chat.ts`) (+37 more)

### Community 13 - "Card"
Cohesion: 0.19
Nodes (25): Skills Consulted, Visual design (aligned with the current app), Card(), CardContent(), CardDescription(), CardHeader(), CardTitle(), InterviewMessageCard() (+17 more)

### Community 14 - "Implementation Steps"
Cohesion: 0.13
Nodes (23): Implementation Steps, Affected Files & Patterns, Changes Made (cuewise-fe, uncommitted), Drawer(), PlaybackEnd, useAudioPlayer(), RESYNC_ERROR_CODES, SPEECH_RATE_LIMITED_MESSAGE (+15 more)

### Community 15 - "use-drill-answer.ts"
Cohesion: 0.19
Nodes (16): LiveDrill(), DRILL_ERROR_MESSAGES, DrillAnswerOptions, KEEP_UNSENT, messageFor(), NO_RELOAD_ON_NEXT, NO_VIEW_OPTIONS, useDrillAnswer() (+8 more)

### Community 16 - "InterviewHistoryStatusFilter.tsx"
Cohesion: 0.19
Nodes (19): Architecture & Design, Requirements -> Implementation, Label(), Select(), SelectContent(), SelectGroup(), SelectItem(), SelectScrollDownButton() (+11 more)

### Community 17 - "interviews/constants.ts"
Cohesion: 0.06
Nodes (46): InterviewConfigFormProps, TYPE_ICONS, TYPE_OPTIONS, DASHBOARD_COMPLETED_PARAMS, DASHBOARD_RECENT_PARAMS, DASHBOARD_SAMPLE_SIZE, DEFAULT_DRILL_VALUES, DRILL_PAGE_COPY (+38 more)

### Community 18 - "ActiveInterview.test.tsx"
Cohesion: 0.07
Nodes (30): DRILL_CHECKING_LABEL, DRILL_LIVE_COPY, DRILL_RESULT_COPY, DRILL_SUMMARY_COPY, INTERVIEW_NOT_FOUND_TITLE, DrillQuestion, drillAnswer(), IN_PROGRESS (+22 more)

### Community 19 - "marketing/constants.ts"
Cohesion: 0.05
Nodes (63): Plan Review, Trade-offs & Rationale, 7. Landing render test, Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log (+55 more)

### Community 20 - "Feature: App Sidebar (shared shell for user and admin)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: App Sidebar (shared shell for user and admin), Functional, Goal, Non-Functional (+5 more)

### Community 21 - "AuthCard.tsx"
Cohesion: 0.17
Nodes (18): Completed Steps, AuthCard(), AuthCardProps, COPY, AuthFormContainer(), handleSubmit(), AuthFormContainerProps, ERROR_TITLES (+10 more)

### Community 22 - "Implementation: Interviews Setup UI (foundation)"
Cohesion: 0.13
Nodes (14): Baseline Failures, Changes Made, Completed Steps, Deviations from Plan, Implementation: Interviews Setup UI (foundation), Known Issues, Links, Open Questions (+6 more)

### Community 23 - "Learn: Interview room polish (a call-like room, a mic you can trust)"
Cohesion: 0.22
Nodes (8): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 9. Go deeper / Still open, Learn: Interview room polish (a call-like room, a mic you can trust)

### Community 24 - "Implementation Plan: Interview Follow-up Questions (client support)"
Cohesion: 0.18
Nodes (10): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Follow-up Questions (client support), Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation (+2 more)

### Community 25 - "Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator), Functional, Goal, Non-Functional (+5 more)

### Community 26 - "stream.utils.ts"
Cohesion: 0.07
Nodes (43): Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Answer Streaming (client support for the backend's SSE turn), Implementation Steps, Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation (+35 more)

### Community 27 - "sidebar.types.ts"
Cohesion: 0.23
Nodes (10): Deviations During Implementation, RoleHeaderTitle(), AppHeaderTitle(), AppHeaderTitleProps, NavItem, SidebarConfig, findActiveNavItem(), isActivePath() (+2 more)

### Community 28 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, happy-dom, tailwindcss, @tailwindcss/turbopack, @testing-library/react, @types/node (+4 more)

### Community 29 - "Feature: Interview Room (a voice interview, styled like a video call)"
Cohesion: 0.10
Nodes (19): Acceptance Criteria, API Contract (shared by both repos; the single source of truth), Blockers, Constraints, Decisions, Feature: Interview Room (a voice interview, styled like a video call), Goal, Non-Functional (+11 more)

### Community 30 - "Implementation: Dashboard Overview (Tier 1)"
Cohesion: 0.12
Nodes (16): 6. Container tests and final checks, Baseline Failures, Changes Made, Completed Steps, Current Step, Deviations from Plan, Implementation: Dashboard Overview (Tier 1), Known Issues (+8 more)

### Community 31 - "Implementation Steps"
Cohesion: 0.09
Nodes (42): Forms, Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Deviations recorded at /implement start (project CLAUDE.md, added after planning), Deviations recorded during /implement, Implementation Plan: Auth Session (cookie-based BFF), Implementation Steps (+34 more)

### Community 32 - "Implementation Steps"
Cohesion: 0.09
Nodes (25): Data Fetching (TanStack Query), Blockers & Resolutions, Implementation Plan: Interviews Setup UI (foundation), Implementation Steps, Layout & UX Design, Overview, Project Rules Applied, Ready to Implement (+17 more)

### Community 33 - "Feature: Interview Follow-up Questions (client support)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Follow-up Questions (client support), Functional, Goal, Non-Functional (+6 more)

### Community 34 - "Skeleton"
Cohesion: 0.31
Nodes (8): DashboardContent(), DashboardFallback(), DashboardPage(), ResumeContent(), ResumePage(), Skeleton(), DASHBOARD_ROUTE, RESUME_ROUTE

### Community 35 - "field.tsx"
Cohesion: 0.13
Nodes (27): Skills Consulted, react-hook-form, Checkbox(), Field(), FieldDescription(), FieldError(), FieldLabel(), FieldTitle() (+19 more)

### Community 36 - "live.utils.ts"
Cohesion: 0.11
Nodes (26): Debug Log, LIVE_AGENT_WAIT_MS, LIVE_TOKEN_DEFAULT_RETRY_SECONDS, LIVE_TOKEN_MAX_RETRY_SECONDS, LIVE_TOKEN_MESSAGES, Deps, LiveCallEffect, LiveCallEvent (+18 more)

### Community 37 - "history.utils.ts"
Cohesion: 0.19
Nodes (24): Implementation Steps, Testing Strategy, Implementation Steps, Testing Strategy, Changes Made, Deviations from Plan, @tanstack/react-table, HISTORY_DEFAULT_PARAMS (+16 more)

### Community 38 - "Implementation: Interview Room (frontend)"
Cohesion: 0.09
Nodes (21): Baseline Failures, Changes Made, Check results, Current Step, Debug Log, Done: ready for `/review-feature`, Findings, Fixes applied (2026-11-16, user selected R1, R2, R5) (+13 more)

### Community 39 - "interviews.services.test.ts"
Cohesion: 0.12
Nodes (13): ANSWER_TIMEOUT_MS, SPEECH_FORWARD_TIMEOUT_MS, fetchMock, cookieJar, nextHeadersMock, StoredCookie, encoder, openStream() (+5 more)

### Community 40 - "Implementation: Interview Answer Streaming (client support for the backend's SSE turn)"
Cohesion: 0.17
Nodes (11): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interview Answer Streaming (client support for the backend's SSE turn), Known Issues, Links, Open Questions, Skills Consulted During Implementation (+3 more)

### Community 41 - "Implementation Plan: Interviews Answer Flow"
Cohesion: 0.14
Nodes (13): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Notes (deviations found while building), Implementation Plan: Interviews Answer Flow, Layout & UX Design, Overview, Project Rules Applied (+5 more)

### Community 42 - "AppSidebar.tsx"
Cohesion: 0.19
Nodes (19): SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader(), SidebarMenu(), SidebarMenuButton() (+11 more)

### Community 43 - "Implementation: Interviews Answer Flow"
Cohesion: 0.14
Nodes (13): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interviews Answer Flow, Known Issues, Links, Open Questions, Skills Consulted During Implementation (+5 more)

### Community 44 - "DashboardContainer.tsx"
Cohesion: 0.16
Nodes (24): 4. How it works, Architecture & Design, Implementation Steps, DashboardContainer(), ContinueInterviewCard(), DASHBOARD_RECENT_COUNT, useDashboardOverview(), useFeedbackQuery() (+16 more)

### Community 45 - "Implementation: Résumé profile and résumé-aware interviews"
Cohesion: 0.12
Nodes (15): Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log, Deviations from Plan, Done, Implementation: Résumé profile and résumé-aware interviews (+7 more)

### Community 46 - "interviews.services.ts"
Cohesion: 0.11
Nodes (17): FEEDBACK_TIMEOUT_MS, answerRequestSchema, drillAttemptSchema, feedbackSchema, interviewSchema, jobImportResponseSchema, transcriptSchema, interviewsService (+9 more)

### Community 47 - "sse.test.ts"
Cohesion: 0.21
Nodes (6): Step 2: The SSE parser (`src/lib/api/sse.ts`), readSseStream(), SseFrame, collect(), encoder, EXPECTED

### Community 48 - "[...path]/route.ts"
Cohesion: 0.12
Nodes (19): zod, POST(), forward(), ForwardContext, isStreaming(), isTextual(), OWNED_BY_NEXT, parseJsonOrNull() (+11 more)

### Community 49 - "apiClient"
Cohesion: 0.12
Nodes (15): Architecture: Modular, Feature-Driven, apiClient, LIVE_TOKEN_TIMEOUT_MS, SPEECH_TIMEOUT_MS, TRANSCRIBE_TIMEOUT_MS, liveTokenResponseSchema, transcriptionResponseSchema, liveService (+7 more)

### Community 50 - "Learn: a dashboard built from list endpoints"
Cohesion: 0.20
Nodes (9): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open (+1 more)

### Community 51 - "transcript.utils.ts"
Cohesion: 0.11
Nodes (17): Rename map (done in Step 1, no behaviour change), Phase 2: Frontend (cuewise-fe), INTERVIEWER_THINKING_LABELS, INTERVIEWER_WRAP_UP_LABEL, RESYNC_MESSAGE, THINKING_SLOW_AFTER_MS, UNCONFIRMED_SEND_MESSAGE, reduceTurn() (+9 more)

### Community 52 - "Implementation Plan: Interview Room Polish"
Cohesion: 0.11
Nodes (16): Affected Files & Patterns, Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Room Polish, Overview, Project Rules Applied, Ready to Implement (+8 more)

### Community 53 - "Implementation Plan: Voice Answers"
Cohesion: 0.14
Nodes (13): Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Voice Answers, Implementation Steps, Overview, Phase 0: Spike (no product code), Phase 1: Backend (cuewise-be), Project Rules Applied (+5 more)

### Community 54 - "useWarnBeforeUnload"
Cohesion: 0.38
Nodes (5): Completed Steps, Part B: Robustness, useWarnBeforeUnload(), isUnloadWarningBypassed(), AnswerOutcome

### Community 55 - "LiveCallScreen.tsx"
Cohesion: 0.20
Nodes (13): LiveCallScreen(), LiveCallScreenProps, CONTROL_LABELS, LIVE_CAPTIONS_EMPTY, LIVE_ENDED_COPY, LIVE_FALLBACK_LABEL, LIVE_MIC_LABEL, LIVE_STATUS_LABELS (+5 more)

### Community 56 - "Feature: Voice Answers (speak an answer, review the transcript, send)"
Cohesion: 0.11
Nodes (17): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Voice Answers (speak an answer, review the transcript, send), Goal, Non-Functional (+9 more)

### Community 57 - "interviews.types.ts"
Cohesion: 0.06
Nodes (37): FEEDBACK_CRITERIA, FEEDBACK_ERROR_CODES, FEEDBACK_START_VALUE, HISTORY_SORT_COLUMNS, SESSION_STATUSES, SORT_DIRECTIONS, START_ERROR_CODES, answerStreamEventSchemas (+29 more)

### Community 58 - "InterviewLobby.tsx"
Cohesion: 0.17
Nodes (15): InterviewLobby(), InterviewLobbyProps, LobbyLive, LobbyMicTest, LIVE_HEADPHONES_NOTE, LIVE_JOIN_LABEL, LOBBY_TIP, MIC_CHECK_MESSAGES (+7 more)

### Community 59 - "Implementation: Voice Answers"
Cohesion: 0.12
Nodes (16): 15. Manual end-to-end run (user), Baseline Failures, Completed Steps, Current Step, Deviations from Plan, Implementation: Voice Answers, Known Issues, Links (+8 more)

### Community 60 - "room.utils.test.ts"
Cohesion: 0.25
Nodes (13): Edge Cases, Phase 2: Frontend (cuewise-fe), INTERVIEWER_SLOW_LABEL, CLIP, lobby(), Q1, Q2, R1 (+5 more)

### Community 61 - "RoomFrame.tsx"
Cohesion: 0.20
Nodes (10): vaul, DrawerContent(), DrawerHeader(), DrawerOverlay(), DrawerPortal(), DrawerTitle(), subscribe(), useIsMobile() (+2 more)

### Community 62 - "auth.types.ts"
Cohesion: 0.12
Nodes (21): authCredentialsSchema, authFormSchemas, authSearchParamsSchema, backendTokenSchema, currentProfileSchema, email, roleSchema, signInFormSchema (+13 more)

### Community 63 - "LiveCall.tsx"
Cohesion: 0.11
Nodes (21): livekit-client, @livekit/components-react, CallBody(), CallBodyProps, LiveCall(), LiveCallProps, LIVE_AGENT_JOINED_LABEL, LIVE_AGENT_STATE_LABELS (+13 more)

### Community 64 - "feedback/page.tsx"
Cohesion: 0.21
Nodes (15): FeedbackContainer(), FeedbackContainerProps, FeedbackContent(), FeedbackPage(), FeedbackPageProps, Shimmer, InterviewNotFoundCard(), FeedbackGenerating() (+7 more)

### Community 65 - "@testing-library/react"
Cohesion: 0.21
Nodes (11): @testing-library/react, activityWrapper(), AudioLevelFake, domError(), fakeMediaRecorder(), fakeStream(), fakeTrack, installAudioLevelFake() (+3 more)

### Community 66 - "Implementation: Auth Session (cookie-based BFF)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Auth Session (cookie-based BFF), Links, Not verified automatically (manual browser check by the user), Open Questions, Skills Consulted During Implementation (+4 more)

### Community 67 - "Button"
Cohesion: 0.26
Nodes (20): Deviations from Plan, Button(), Dialog(), DialogClose(), DialogContent(), DialogDescription(), DialogFooter(), DialogHeader() (+12 more)

### Community 68 - "ResumeUploadCard.tsx"
Cohesion: 0.14
Nodes (19): ResumeUploadCardProps, RESUME_ACCEPT, RESUME_EXTENSIONS, RESUME_FILE_MESSAGES, RESUME_MAX_BYTES, RESUME_PAGE_COPY, RESUME_PROVIDER_NOTICE, RESUME_UPLOAD_COPY (+11 more)

### Community 69 - "Feature: Job description import (link and smart paste)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Job description import (link and smart paste), Functional, Goal (+6 more)

### Community 70 - "interviews.ts"
Cohesion: 0.13
Nodes (17): emptyFeedback(), feedback(), FEEDBACK_ID, feedbackQuestion(), NextQuestion, Q1, Q3, transcriptItem() (+9 more)

### Community 71 - "DataTable"
Cohesion: 0.15
Nodes (19): Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interview History Table Rework (TanStack Table v9, shared DataTable), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Trade-offs & Rationale (+11 more)

### Community 72 - "Implementation Plan: Dashboard Overview (Tier 1)"
Cohesion: 0.18
Nodes (10): Affected Files & Patterns, Approaches Considered, Blockers & Resolutions, Implementation Plan: Dashboard Overview (Tier 1), Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation (+2 more)

### Community 73 - "FeedbackQuestionAccordion.tsx"
Cohesion: 0.18
Nodes (20): Project Conventions, Architecture & Design, Project Conventions, FaqSection(), Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger() (+12 more)

### Community 74 - "requireUser"
Cohesion: 0.08
Nodes (28): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: App Sidebar (shared shell for user and admin), Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+20 more)

### Community 75 - "Completed Steps"
Cohesion: 0.14
Nodes (32): Acceptance Criteria Traceability, Completed Steps, CameraTile(), MIC_REQUIRED_MESSAGE, EffectContext, finishSpeech(), handleSent(), isTypingTarget() (+24 more)

### Community 76 - "ActiveInterview.tsx"
Cohesion: 0.10
Nodes (26): ActiveInterviewProps, DrillRoom, FinishedInterview(), LiveCall, LiveInterview(), LiveInterviewWithAnswers(), retryNotice(), RoomAnswerPort (+18 more)

### Community 77 - "vitest"
Cohesion: 0.14
Nodes (22): ref_node_url, vitest, GENERIC_ERROR_MESSAGE, CREDENTIALS, get, post, PROFILE, axiosErrorWith() (+14 more)

### Community 78 - "sidebar.tsx"
Cohesion: 0.12
Nodes (16): FieldSeparator(), Separator(), SidebarContext, SidebarContextProps, SidebarInput(), SidebarInset(), sidebarMenuButtonVariants, SidebarMenuSkeleton() (+8 more)

### Community 79 - "Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.22
Nodes (8): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 9. Go deeper / Still open, Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)

### Community 80 - "InterviewTitleBar.tsx"
Cohesion: 0.14
Nodes (13): Layout & UX Design, Deviations from Plan, Follow-up: conversation title with a menu (after review), Skills Consulted, DropdownMenu(), DropdownMenuContent(), DropdownMenuItem(), DropdownMenuLabel() (+5 more)

### Community 81 - "eslint.config.mjs"
Cohesion: 0.29
Nodes (5): eslintConfig, MEDIA_KIT, mediaKitPattern, eslint, eslint-config-next

### Community 82 - "Implementation Plan: Job description import (link and smart paste)"
Cohesion: 0.18
Nodes (10): Architecture & Design, Blockers & Resolutions, Deviations found during implementation (2026-11-13), Implementation Plan: Job description import (link and smart paste), Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation (+2 more)

### Community 83 - "Implementation: Interview Room Polish"
Cohesion: 0.13
Nodes (14): Baseline Failures, Browser Audit (2026-11-16, Chrome, desktop 1736 px and a 360 px iframe), Changes Made, Debug Log, Implementation: Interview Room Polish, Known Issues, Links, Open Questions (+6 more)

### Community 84 - "Implementation: Interview Feedback Screen (frontend)"
Cohesion: 0.12
Nodes (15): 8. Verify and close: manual run of EC1-EC30 with cuewise-be running, Baseline Failures, Changes Made, Completed Steps, Current Step, Implementation: Interview Feedback Screen (frontend), Known Issues, Links (+7 more)

### Community 85 - "interviews.queries.ts"
Cohesion: 0.20
Nodes (13): @tanstack/react-query, interviewKeys, AnswerStreamOptions, useDrillAttemptMutation(), useDrillNextMutation(), useInterviewMessagesQuery(), useInterviewQuery(), useOnInterviewStarted() (+5 more)

### Community 86 - "Implementation: Job description import (link and smart paste)"
Cohesion: 0.17
Nodes (11): Baseline Failures, Changes Made, Implementation: Job description import (link and smart paste), Known Issues, Links, Open Questions, Status, Test Cases (+3 more)

### Community 87 - "Feature: Interview Room Polish (make the room feel like a video call)"
Cohesion: 0.12
Nodes (15): Acceptance Criteria, Blockers, Constraints, Decisions (from the spec grilling), Edge Cases, Feature: Interview Room Polish (make the room feel like a video call), Functional, Goal (+7 more)

### Community 88 - "breadcrumb.tsx"
Cohesion: 0.35
Nodes (9): Breadcrumb(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator(), Breadcrumbs(), BreadcrumbsProps (+1 more)

### Community 89 - "CustomInterviewContainer.test.tsx"
Cohesion: 0.26
Nodes (12): CustomInterviewContainer(), handleStart(), interviewSessionRoute(), START_TIMEOUT_MESSAGE, useStartCustomInterviewMutation(), StartCustomInterviewRequest, getCustomStartErrorResult(), mutateAsync (+4 more)

### Community 90 - "Implementation Plan: Interview History Page (frontend)"
Cohesion: 0.20
Nodes (8): Blockers & Resolutions, Implementation Plan: Interview History Page (frontend), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Trade-offs & Rationale

### Community 91 - "Implementation: App Sidebar (shared shell for user and admin)"
Cohesion: 0.13
Nodes (19): Implementation Steps, Baseline Failures, Changes Made (uncommitted, for the user to review), Completed Steps, Deviations from Plan, Implementation: App Sidebar (shared shell for user and admin), Known Issues, Links (+11 more)

### Community 92 - "react"
Cohesion: 0.13
Nodes (13): class-variance-authority, cn, radix-ui, react, Alert(), AlertDescription(), AlertTitle(), alertVariants (+5 more)

### Community 93 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, start, test

### Community 94 - "Implementation: Interviews Chat Layout"
Cohesion: 0.13
Nodes (14): Baseline Failures, Changes Made, Current Step, Follow-up: chat-assistant styling (after review), Follow-up: interview bar instead of the details panel (after review), Implementation: Interviews Chat Layout, Links, Open Questions (+6 more)

### Community 95 - "Learn: Showing a slow, stored AI result (the interview feedback screen)"
Cohesion: 0.12
Nodes (14): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open (+6 more)

### Community 96 - "InterviewsContainer.tsx"
Cohesion: 0.12
Nodes (32): Skills Consulted, Project Conventions, Affected Files & Patterns, 4. How it works, Implementation Steps, Review, InterviewsContainer(), handleStart() (+24 more)

### Community 97 - "InterviewConfigForm"
Cohesion: 0.14
Nodes (25): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+17 more)

### Community 98 - "CustomInterviewForm.tsx"
Cohesion: 0.08
Nodes (28): Architecture & Design, Trade-offs & Rationale, Skills Consulted During Implementation, CardFooter(), Input(), RadioGroup(), RadioGroupItem(), CustomInterviewForm() (+20 more)

### Community 99 - "Implementation Plan: Interview Room (frontend)"
Cohesion: 0.21
Nodes (11): Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Room (frontend), Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+3 more)

### Community 100 - "useMutationCallbacks"
Cohesion: 0.12
Nodes (20): 5. What can go wrong, Project Conventions, Affected Files & Patterns, Known Issues, ActionMode, BuildCallbackEffects, getErrorMessage(), runEffects() (+12 more)

### Community 101 - "Feature: Dashboard Overview (Tier 1)"
Cohesion: 0.15
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Dashboard Overview (Tier 1), Functional, Goal, Non-Functional (+6 more)

### Community 102 - "Implementation Plan: Résumé profile and résumé-aware interviews"
Cohesion: 0.18
Nodes (10): Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Résumé profile and résumé-aware interviews, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+2 more)

### Community 103 - "error"
Cohesion: 0.14
Nodes (15): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Answer Streaming (client support for the backend's SSE turn), Functional, Goal, Non-Functional (+7 more)

### Community 104 - "HistoryContainer.tsx"
Cohesion: 0.11
Nodes (22): Architecture & Design, HistoryContainer(), HistoryContainerProps, NO_ROWS, HistoryContent(), HistoryPage(), HistoryPageProps, InterviewHistorySkeleton() (+14 more)

### Community 105 - "current-user.server.ts"
Cohesion: 0.23
Nodes (11): ref_server_only, AuthedShellProps, getSessionUser(), ApiErrorBody, axios, AxiosRequestConfig, backendApi, SessionExpiredError (+3 more)

### Community 106 - "next"
Cohesion: 0.34
Nodes (11): nextConfig, next, POST(), POST(), backendErrorToResponse(), errorResponse(), logBffError(), parseJsonBody() (+3 more)

### Community 107 - "Implementation: Interview Follow-up Questions (client support)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made, Current Step, Deviations from Plan, Implementation: Interview Follow-up Questions (client support), Links, Open Questions, Skills Consulted During Implementation (+4 more)

### Community 108 - "Implementation Plan: Interview Feedback Screen (frontend)"
Cohesion: 0.17
Nodes (11): About the Project, Blockers & Resolutions, Implementation Plan: Interview Feedback Screen (frontend), Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation, Trade-offs & Rationale (+3 more)

### Community 109 - "api.helper.ts"
Cohesion: 0.09
Nodes (19): Step 4: The shared session redirect (`src/lib/config/session-redirect.ts`, `src/lib/config/axios.client.ts`), axios, ApiError, apiErrorBodySchema, conflictDetailsSchema, isSessionErrorCode(), NormalizedError, SESSION_ERROR_CODES (+11 more)

### Community 110 - "RecentInterviewsCard.tsx"
Cohesion: 0.20
Nodes (17): CardAction(), ContinueInterviewCardProps, DASHBOARD_LABEL_CLASS, DASHBOARD_LINK_CLASS, DASHBOARD_NUMBER_CLASS, DASHBOARD_TITLE_CLASS, DashboardMetricsProps, DashboardSectionError() (+9 more)

### Community 111 - "sheet.tsx"
Cohesion: 0.34
Nodes (11): MarketingMenu(), Sheet(), SheetClose(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal() (+3 more)

### Community 112 - "Feature: Interviews Setup UI (foundation)"
Cohesion: 0.15
Nodes (12): Blockers, Constraints, Feature: Interviews Setup UI (foundation), Functional, Goal, Non-Functional, Out of Scope, Problem (+4 more)

### Community 113 - "Cuewise FE — Project Instructions"
Cohesion: 0.17
Nodes (11): AI Features (UI side), Common Commands, Components, Cuewise FE — Project Instructions, Don'ts, Git Rules (STRICT), Security & Auth, Testing (+3 more)

### Community 114 - "Feature: Landing Page"
Cohesion: 0.17
Nodes (11): Blockers, Constraints, Edge Cases, Feature: Landing Page, Functional, Goal, Out of Scope, Problem (+3 more)

### Community 115 - "lib/media.ts"
Cohesion: 0.13
Nodes (24): 4. How it works, AudioRecorderOptions, closeContext(), createLevelStore(), detectFormat(), detectLevelSupport(), noSubscription(), openContext() (+16 more)

### Community 116 - "FormatHintCard.test.tsx"
Cohesion: 0.29
Nodes (7): FormatHintCard(), FORMAT_HINTS, FormatPartId, QUESTION_TYPE_LABELS, BACKEND_FORMAT_PARTS, line(), part()

### Community 117 - "lucide-react"
Cohesion: 0.09
Nodes (24): Project Conventions, lucide-react, motion, use-stick-to-bottom, HeroSection(), RoomMock(), STATE_OFFSETS, LandingSectionProps (+16 more)

### Community 118 - "Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)"
Cohesion: 0.18
Nodes (10): Blockers, Constraints, Edge Cases, Error handling (what the user sees), Feature: Auth Session (cookie-based, Next.js as backend-for-frontend), Goal, Non-Functional, Out of Scope (+2 more)

### Community 119 - "avatar.tsx"
Cohesion: 0.22
Nodes (6): Avatar(), AvatarFallback(), SidebarUserCard(), SidebarUserCardProps, SidebarUser, getInitials()

### Community 120 - "4. How it works"
Cohesion: 0.14
Nodes (16): 1. Why it exists, 2. What it is (so far), 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+8 more)

### Community 121 - "format.utils.ts"
Cohesion: 0.15
Nodes (24): RecentInterviewsCard(), RowAction(), column, interviewHistoryColumns, RowAction(), FOLLOW_UP_CAPTION, INTERVIEW_TYPE_LABELS, MINUTES_PER_QUESTION (+16 more)

### Community 122 - "use-format-card-preference.ts"
Cohesion: 0.33
Nodes (6): FORMAT_CARD_STORAGE_PREFIX, listeners, memory, read(), subscribe(), useFormatCardPreference()

### Community 123 - "Feature: Interview Feedback Screen (frontend)"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Feedback Screen (frontend), Goal, Out of Scope, Problem (+2 more)

### Community 124 - "profile.services.test.ts"
Cohesion: 0.19
Nodes (9): 8. Check your understanding, Test Cases, PROFILE_ERROR_CODES, RESUME_UPLOAD_TIMEOUT_MS, profileService, Profile, get, post (+1 more)

### Community 125 - "use-job-description-import.ts"
Cohesion: 0.29
Nodes (6): JOB_IMPORT_REPLACED_MESSAGE, JobImportActions, UseJobDescriptionImportOptions, jobUrlSchema, JobImport, JobTextRequest

### Community 126 - "InterviewRoom.tsx"
Cohesion: 0.16
Nodes (18): 8. Check your understanding, Deviations During Implementation, Implementation Steps, Completed Steps, Deviations from Plan, heardSpeech(), LevelSource, trackSilence() (+10 more)

### Community 127 - "use-interview-turn.test.tsx"
Cohesion: 0.22
Nodes (9): SpeechOutcome, CLIP, deferred(), fakes(), QUESTION, renderFollowing(), renderTurn(), toReview() (+1 more)

### Community 128 - "FeedbackStateMessage.tsx"
Cohesion: 0.24
Nodes (9): Implementation Steps, ALERTS, FeedbackMessageKind, FeedbackStateMessage(), FeedbackStateMessageProps, ICONS, linkButton(), FEEDBACK_MESSAGES (+1 more)

### Community 129 - "GET"
Cohesion: 0.22
Nodes (9): Testing Strategy, Acceptance Criteria, Edge Cases, Functional, Non-Functional, Requirements, Acceptance Criteria, Edge Cases (+1 more)

### Community 130 - "Feature: Interviews Answer Flow (submit answer, reaction, completion)"
Cohesion: 0.22
Nodes (8): Blockers, Constraints, Feature: Interviews Answer Flow (submit answer, reaction, completion), Goal, Out of Scope, Problem, User Flow, UX Requirements

### Community 131 - "feedbackStartRoute"
Cohesion: 0.31
Nodes (7): feedbackStartRoute(), InterviewCompletionOptions, useInterviewCompletion(), custom, generated, push, router

### Community 132 - "custom.utils.ts"
Cohesion: 0.29
Nodes (7): CUSTOM_INTERVIEW_COPY, CUSTOM_QUESTION_MAX_LENGTH, customInterviewFormSchema, CustomInterviewFieldErrors, CHOICE_FIELDS, cleanQuestionLines(), getQuestionsError()

### Community 133 - "use-live-call.test.tsx"
Cohesion: 0.43
Nodes (7): useLiveCall(), LivePortHandlers, GRANT, inCall(), settle(), setup(), strictSetup()

### Community 134 - "custom-interviewer/page.tsx"
Cohesion: 0.67
Nodes (3): CustomInterviewerContent(), CustomInterviewerPage(), CUSTOM_INTERVIEWER_ROUTE

### Community 135 - "Functional"
Cohesion: 0.67
Nodes (3): Functional, Non-Functional, Requirements

## Knowledge Gaps
- **856 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+851 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1016 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `FeedbackStateMessage.tsx`, `package.json`, `feedbackStartRoute`, `RoomControlBar.tsx`, `custom-interviewer/page.tsx`, `use-live-call.test.tsx`, `Card`, `Implementation Steps`, `use-drill-answer.ts`, `InterviewHistoryStatusFilter.tsx`, `interviews/constants.ts`, `ActiveInterview.test.tsx`, `AuthCard.tsx`, `Implementation Steps`, `Skeleton`, `field.tsx`, `live.utils.ts`, `history.utils.ts`, `AppSidebar.tsx`, `DashboardContainer.tsx`, `transcript.utils.ts`, `Implementation Plan: Interview Room Polish`, `useWarnBeforeUnload`, `LiveCallScreen.tsx`, `InterviewLobby.tsx`, `RoomFrame.tsx`, `LiveCall.tsx`, `feedback/page.tsx`, `@testing-library/react`, `Button`, `DataTable`, `FeedbackQuestionAccordion.tsx`, `requireUser`, `Completed Steps`, `ActiveInterview.tsx`, `sidebar.tsx`, `InterviewTitleBar.tsx`, `interviews.queries.ts`, `breadcrumb.tsx`, `CustomInterviewContainer.test.tsx`, `Implementation: App Sidebar (shared shell for user and admin)`, `InterviewsContainer.tsx`, `CustomInterviewForm.tsx`, `useMutationCallbacks`, `HistoryContainer.tsx`, `current-user.server.ts`, `sheet.tsx`, `lib/media.ts`, `lucide-react`, `avatar.tsx`, `use-format-card-preference.ts`, `use-job-description-import.ts`, `InterviewRoom.tsx`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Why does `useMutationCallbacks()` connect `useMutationCallbacks` to `FeedbackStateMessage.tsx`, `auth-session.ts`, `ActiveInterview`, `Implementation Steps`, `AuthCard.tsx`, `Implementation Steps`, `Implementation Steps`, `Implementation Plan: Interviews Answer Flow`, `apiClient`, `transcript.utils.ts`, `Implementation Plan: Voice Answers`, `Feature: Voice Answers (speak an answer, review the transcript, send)`, `auth.types.ts`, `Button`, `requireUser`, `Implementation Plan: Job description import (link and smart paste)`, `CustomInterviewContainer.test.tsx`, `Implementation: App Sidebar (shared shell for user and admin)`, `react`, `Learn: Showing a slow, stored AI result (the interview feedback screen)`, `InterviewsContainer.tsx`, `InterviewConfigForm`, `Implementation Plan: Interview Feedback Screen (frontend)`, `Feature: Interviews Setup UI (foundation)`, `Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Why does `Button()` connect `Button` to `FeedbackStateMessage.tsx`, `RoomControlBar.tsx`, `auth-session.ts`, `ActiveInterview`, `Card`, `InterviewHistoryStatusFilter.tsx`, `interviews/constants.ts`, `marketing/constants.ts`, `AuthCard.tsx`, `Implementation Steps`, `history.utils.ts`, `DashboardContainer.tsx`, `LiveCallScreen.tsx`, `InterviewLobby.tsx`, `feedback/page.tsx`, `DataTable`, `FeedbackQuestionAccordion.tsx`, `ActiveInterview.tsx`, `sidebar.tsx`, `InterviewTitleBar.tsx`, `react`, `InterviewsContainer.tsx`, `InterviewConfigForm`, `CustomInterviewForm.tsx`, `HistoryContainer.tsx`, `RecentInterviewsCard.tsx`, `sheet.tsx`, `lucide-react`, `format.utils.ts`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `Button()` (e.g. with `Implementation Steps` and `Project Conventions`) actually correct?**
  _`Button()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **Are the 45 inferred relationships involving `useMutationCallbacks()` (e.g. with `Architecture: Modular, Feature-Driven` and `Data Fetching (TanStack Query)`) actually correct?**
  _`useMutationCallbacks()` has 45 INFERRED edges - model-reasoned connections that need verification._
- **Are the 24 inferred relationships involving `InterviewsContainer()` (e.g. with `Debug Log` and `Affected Files & Patterns`) actually correct?**
  _`InterviewsContainer()` has 24 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _856 weakly-connected nodes found - possible documentation gaps or missing edges._