# Graph Report - cuewise-fe  (2026-12-09)

## Corpus Check
- 316 files · ~233,624 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .css 1)

## Summary
- 2388 nodes · 6603 edges · 120 communities (118 shown, 2 thin omitted)
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 1149 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fcf72856`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- compilerOptions
- package.json
- AppSidebar.tsx
- components.json
- Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)
- RoomControls.tsx
- dependencies
- Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)
- cn
- auth-session.ts
- README.md
- AGENTS.md
- Part A: Chat core
- DashboardContainer.tsx
- voice.utils.test.ts
- Implementation Steps
- InterviewHistoryStatusFilter.tsx
- interviews.types.ts
- Cuewise FE — Project Instructions
- getInterviewStep
- Feature: App Sidebar (shared shell for user and admin)
- auth.types.ts
- Implementation: Interviews Setup UI (foundation)
- Button
- use-interview-turn.ts
- Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)
- error
- GET
- devDependencies
- Feature: Interview Room (a voice interview, styled like a video call)
- Implementation: Dashboard Overview (Tier 1)
- job-import.utils.test.ts
- LiveCall.tsx
- Feature: Interview Follow-up Questions (client support)
- ResumeContainer
- Feature: Interview History Page (frontend)
- live.utils.test.ts
- history.utils.ts
- Implementation: Interview Room (frontend)
- api.helper.ts
- pickThinkingLabel
- ActiveInterview.tsx
- Implementation: App Sidebar (shared shell for user and admin)
- Implementation: Interviews Answer Flow
- interviews.queries.ts
- Implementation: Résumé profile and résumé-aware interviews
- interviews.services.test.ts
- transcript.utils.ts
- bff.server.ts
- sidebar.types.ts
- DashboardContainer.test.tsx
- [...path]/route.test.ts
- LevelMeter
- Implementation Plan: Voice Answers
- .answerStream
- interviews/constants.ts
- Feature: Voice Answers (speak an answer, review the transcript, send)
- Implementation Steps
- InterviewLobby.tsx
- Implementation: Voice Answers
- Completed Steps
- sse.test.ts
- RoleSidebar.tsx
- parseApiError
- useMutationCallbacks
- vitest
- Implementation: Auth Session (cookie-based BFF)
- InterviewTitleBar.tsx
- ResumeContainer.tsx
- Feature: Job description import (link and smart paste)
- transcript.utils.test.ts
- DataTable
- RecentInterviewsCard.tsx
- FeedbackResult.tsx
- Implementation: Interview Answer Streaming (client support for the backend's SSE turn)
- Implementation Plan: Interview Room (frontend)
- InterviewRoom
- feedback.utils.test.ts
- sidebar.tsx
- Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)
- Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)
- eslint.config.mjs
- Learn: The interview room, frontend (voice-first, transcript-style)
- Implementation: Interview Room Polish
- Implementation: Interview Feedback Screen (frontend)
- axios
- use-audio-recorder.ts
- Feature: Interview Room Polish (make the room feel like a video call)
- breadcrumb.tsx
- AppShell
- Implementation Plan: Interview History Page (frontend)
- Learn: Showing a slow, stored AI result (the interview feedback screen)
- react
- scripts
- live.services.ts
- InterviewsContainer
- profile.services.test.ts
- Implementation Steps
- RadioGroupField.tsx
- requireUser
- Feature: Interview Feedback Screen (frontend)
- Feature: Dashboard Overview (Tier 1)
- Implementation Plan: Résumé profile and résumé-aware interviews
- use-audio-recorder.test.tsx
- status
- DataTableColumnHeader.tsx
- room.utils.test.ts
- isNoResponseError
- profile.queries.ts
- Learn: a dashboard built from list endpoints
- Skeleton
- Implementation Plan: Interview Room Polish
- .transcribe
- lib/media.ts
- voice.services.ts
- Learn: Interview room polish (a call-like room, a mic you can trust)
- Completed Steps
- signin/page.tsx
- session-redirect.test.ts
- use-seconds-until.test.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 102 edges
2. `Button()` - 74 edges
3. `useMutationCallbacks()` - 62 edges
4. `vitest` - 56 edges
5. `Completed Steps` - 54 edges
6. `InterviewsContainer()` - 46 edges
7. `lucide-react` - 43 edges
8. `parseApiError()` - 43 edges
9. `requireUser()` - 41 edges
10. `Implementation Steps` - 37 edges

## Surprising Connections (you probably didn't know these)
- `Deviations from Plan` --references--> `ActiveInterview()`  [INFERRED]
  docs/features/interviews-answer-flow/task.md → src/app/(app)/interviews/_components/ActiveInterview.tsx
- `Blockers & Resolutions` --references--> `InterviewsContainer()`  [INFERRED]
  docs/features/interview-history/plan-v1.md → src/app/(app)/interviews/_components/InterviewsContainer.tsx
- `Acceptance Criteria` --references--> `GET()`  [INFERRED]
  docs/features/interviews-setup-ui/spec.md → src/app/api/auth/session-expired/route.ts
- `Edge Cases` --references--> `GET()`  [INFERRED]
  docs/features/interviews-setup-ui/spec.md → src/app/api/auth/session-expired/route.ts
- `7. What surprised me` --references--> `Avatar()`  [INFERRED]
  docs/features/interview-room/learnings.md → src/components/ui/avatar.tsx

## Import Cycles
- None detected.

## Communities (120 total, 2 thin omitted)

### Community 0 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 1 - "package.json"
Cohesion: 0.11
Nodes (18): name, private, version, happy-dom, @hookform/resolvers, next-themes, react-dom, shadcn (+10 more)

### Community 2 - "AppSidebar.tsx"
Cohesion: 0.19
Nodes (19): SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader(), SidebarMenu(), SidebarMenuButton() (+11 more)

### Community 3 - "components.json"
Cohesion: 0.09
Nodes (22): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+14 more)

### Community 4 - "Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.17
Nodes (11): Acceptance Criteria, Edge Cases, Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d), Functional, Goal, Non-Functional, Out of Scope, Problem (+3 more)

### Community 5 - "RoomControls.tsx"
Cohesion: 0.10
Nodes (27): Architecture & Design, src_app_globals, metadata, RootLayout(), viewport, KbdGroup(), Popover(), PopoverContent() (+19 more)

### Community 6 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, axios, class-variance-authority, cn, @hookform/resolvers, livekit-client, @livekit/components-react, lucide-react (+16 more)

### Community 7 - "Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)"
Cohesion: 0.13
Nodes (16): Baseline Failures, Changes Made, Completed Steps, Earlier build (v1, summarized), Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable), Known Issues, Links, Open Questions (+8 more)

### Community 8 - "cn"
Cohesion: 0.13
Nodes (28): Skills Consulted, cn, radix-ui, react-hook-form, Checkbox(), Field(), FieldDescription(), FieldError() (+20 more)

### Community 9 - "auth-session.ts"
Cohesion: 0.11
Nodes (32): Project Conventions, Deviations recorded during /implement, Step 4: The shared session redirect (`src/lib/config/session-redirect.ts`, `src/lib/config/axios.client.ts`), isSessionErrorCode(), redirectIfSessionEnded(), bypassUnloadWarning(), ACCESS_TOKEN_COOKIE, ACCESS_TOKEN_MAX_AGE_SECONDS (+24 more)

### Community 10 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 12 - "Part A: Chat core"
Cohesion: 0.12
Nodes (29): Components, Deviations from Plan, Skills Consulted During Implementation, Affected Files & Patterns, Project Conventions, Affected Files & Patterns, Architecture & Design, Blockers & Resolutions (+21 more)

### Community 13 - "DashboardContainer.tsx"
Cohesion: 0.25
Nodes (22): Layout & UX Design, AuthCard(), AuthCardProps, COPY, SignUpContent(), SignUpPage(), SignUpPageProps, Card() (+14 more)

### Community 14 - "voice.utils.test.ts"
Cohesion: 0.16
Nodes (22): 4. How it works, 5. What can go wrong, Testing Strategy, Skills Consulted During Implementation, PlaybackEnd, useAudioPlayer(), rejectApiError(), SPEECH_RATE_LIMITED_MESSAGE (+14 more)

### Community 15 - "Implementation Steps"
Cohesion: 0.15
Nodes (27): Forms, Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Deviations recorded at /implement start (project CLAUDE.md, added after planning), Implementation Plan: Auth Session (cookie-based BFF), Implementation Steps, Overview (+19 more)

### Community 16 - "InterviewHistoryStatusFilter.tsx"
Cohesion: 0.26
Nodes (15): Select(), SelectContent(), SelectGroup(), SelectItem(), SelectScrollDownButton(), SelectScrollUpButton(), SelectTrigger(), SelectValue() (+7 more)

### Community 17 - "interviews.types.ts"
Cohesion: 0.05
Nodes (58): ANSWER_MAX_LENGTH, DEFAULT_START_VALUES, FEEDBACK_CRITERIA, FEEDBACK_STATUSES, HISTORY_SORT_COLUMNS, INTERVIEW_TYPES, JOB_PASTE_FORMATS, LEVELS (+50 more)

### Community 18 - "Cuewise FE — Project Instructions"
Cohesion: 0.17
Nodes (11): AI Features (UI side), Common Commands, Cuewise FE — Project Instructions, Data Fetching (TanStack Query), Don'ts, Git Rules (STRICT), Security & Auth, Testing (+3 more)

### Community 19 - "getInterviewStep"
Cohesion: 0.13
Nodes (19): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Notes (deviations found while building), Implementation Plan: Interviews Answer Flow, Implementation Steps, Layout & UX Design, Overview (+11 more)

### Community 20 - "Feature: App Sidebar (shared shell for user and admin)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: App Sidebar (shared shell for user and admin), Functional, Goal, Non-Functional (+5 more)

### Community 21 - "auth.types.ts"
Cohesion: 0.13
Nodes (24): AuthFormProps, FORM_FIELDS, SUBMIT_LABELS, AuthFormContainerProps, ERROR_TITLES, authKeys, useSignInMutation(), useSignUpMutation() (+16 more)

### Community 22 - "Implementation: Interviews Setup UI (foundation)"
Cohesion: 0.13
Nodes (14): Baseline Failures, Changes Made, Completed Steps, Deviations from Plan, Implementation: Interviews Setup UI (foundation), Known Issues, Links, Open Questions (+6 more)

### Community 23 - "Button"
Cohesion: 0.11
Nodes (31): Implementation Steps, nextConfig, next, InterviewsContainerProps, FeedbackContainer(), FeedbackContainerProps, FeedbackContent(), FeedbackPage() (+23 more)

### Community 24 - "use-interview-turn.ts"
Cohesion: 0.12
Nodes (17): RECORDING_FAILED_MESSAGE, EffectContext, finishSpeech(), handleSent(), isTypingTarget(), questionLine(), RoomAnswer, RoomRecorder (+9 more)

### Community 25 - "Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)"
Cohesion: 0.07
Nodes (27): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator), Functional, Goal, Non-Functional (+19 more)

### Community 26 - "error"
Cohesion: 0.09
Nodes (28): Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Answer Streaming (client support for the backend's SSE turn), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+20 more)

### Community 27 - "GET"
Cohesion: 0.14
Nodes (15): Testing Strategy, Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interviews Answer Flow (submit answer, reaction, completion), Functional, Goal (+7 more)

### Community 28 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, happy-dom, tailwindcss, @tailwindcss/turbopack, @testing-library/react, @types/node (+4 more)

### Community 29 - "Feature: Interview Room (a voice interview, styled like a video call)"
Cohesion: 0.15
Nodes (12): Acceptance Criteria, API Contract (shared by both repos; the single source of truth), Blockers, Constraints, Decisions, Edge Cases, Feature: Interview Room (a voice interview, styled like a video call), Goal (+4 more)

### Community 30 - "Implementation: Dashboard Overview (Tier 1)"
Cohesion: 0.11
Nodes (17): 6. Container tests and final checks, Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log, Deviations from Plan, Implementation: Dashboard Overview (Tier 1) (+9 more)

### Community 31 - "job-import.utils.test.ts"
Cohesion: 0.13
Nodes (15): JOB_DESCRIPTION_MAX_LENGTH, JOB_IMPORT_FAILED_MESSAGE, JOB_IMPORT_REPLACED_MESSAGE, JOB_PASTE_MAX_CHARS, JOB_TEXT_ERROR_CODE, JOB_URL_ERROR_CODES, JOB_URL_MAX_LENGTH, JobImportActions (+7 more)

### Community 32 - "LiveCall.tsx"
Cohesion: 0.10
Nodes (25): @livekit/components-react, CallBody(), LiveCall(), LiveCallProps, LiveCallScreen(), LiveCallScreenProps, LIVE_AGENT_JOINED_LABEL, LIVE_AGENT_STATE_LABELS (+17 more)

### Community 33 - "Feature: Interview Follow-up Questions (client support)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Follow-up Questions (client support), Functional, Goal, Non-Functional (+6 more)

### Community 34 - "ResumeContainer"
Cohesion: 0.21
Nodes (11): Project Rules Applied, Deviations from Plan, ResumeContainer(), ResumeContent(), ResumePage(), Alert(), AlertDescription(), AlertTitle() (+3 more)

### Community 35 - "Feature: Interview History Page (frontend)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview History Page (frontend), Functional, Goal, Non-Functional (+5 more)

### Community 36 - "live.utils.test.ts"
Cohesion: 0.09
Nodes (36): livekit-client, LIVE_AGENT_WAIT_MS, LIVE_TOKEN_DEFAULT_RETRY_SECONDS, LIVE_TOKEN_MAX_RETRY_SECONDS, LIVE_TOKEN_MESSAGES, Deps, useLiveCall(), useLiveCaptions() (+28 more)

### Community 37 - "history.utils.ts"
Cohesion: 0.21
Nodes (19): Testing Strategy, Testing Strategy, Deviations from Plan, HISTORY_DEFAULT_PARAMS, HISTORY_ROUTE, InterviewHistoryTableOptions, useInterviewHistoryTable(), historyPageParamSchema (+11 more)

### Community 38 - "Implementation: Interview Room (frontend)"
Cohesion: 0.12
Nodes (15): Baseline Failures, Changes Made, Current Step, Debug Log, Done: ready for `/review-feature`, Implementation: Interview Room (frontend), Known Issues, Links (+7 more)

### Community 39 - "api.helper.ts"
Cohesion: 0.08
Nodes (36): Trade-offs & Rationale, ref_server_only, POST(), forward(), ForwardContext, isTextual(), OWNED_BY_NEXT, parseJsonOrNull() (+28 more)

### Community 40 - "pickThinkingLabel"
Cohesion: 0.12
Nodes (18): Affected Files & Patterns, Step 11: The chat hook (`modules/interviews/hooks/use-interview-chat.ts`), Step 12: Components (`ChatThread.tsx`, `ChatMessage.tsx`, `InterviewChat.tsx`, `ActiveInterview.tsx`), Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Follow-up Questions (client support), Implementation Steps (+10 more)

### Community 41 - "ActiveInterview.tsx"
Cohesion: 0.20
Nodes (16): Architecture & Design, ActiveInterview(), ActiveInterviewProps, FinishedInterview(), LiveCall, LiveInterview(), retryNotice(), CameraStatus (+8 more)

### Community 42 - "Implementation: App Sidebar (shared shell for user and admin)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made (uncommitted, for the user to review), Implementation: App Sidebar (shared shell for user and admin), Known Issues, Links, Open Questions, Skills Consulted During Implementation, Status (+4 more)

### Community 43 - "Implementation: Interviews Answer Flow"
Cohesion: 0.14
Nodes (13): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interviews Answer Flow, Known Issues, Links, Open Questions, Skills Consulted During Implementation (+5 more)

### Community 44 - "interviews.queries.ts"
Cohesion: 0.23
Nodes (11): Testing Strategy, Trade-offs & Rationale, FEEDBACK_RATE_LIMIT_MESSAGE, FEEDBACK_STALL_MS, useInterviewFeedback(), startGeneration(), AnswerStreamOptions, useGenerateFeedbackMutation() (+3 more)

### Community 45 - "Implementation: Résumé profile and résumé-aware interviews"
Cohesion: 0.13
Nodes (14): Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log, Done, Implementation: Résumé profile and résumé-aware interviews, Known Issues (+6 more)

### Community 46 - "interviews.services.test.ts"
Cohesion: 0.18
Nodes (7): Architecture: Modular, Feature-Driven, apiClient, FEEDBACK_TIMEOUT_MS, START_TIMEOUT_MS, get, interview, post

### Community 47 - "transcript.utils.ts"
Cohesion: 0.10
Nodes (23): Deviations from Plan, INTERVIEWER_SLOW_LABEL, INTERVIEWER_THINKING_LABELS, INTERVIEWER_WRAP_UP_LABEL, RESYNC_ERROR_CODES, RESYNC_MESSAGE, THINKING_SLOW_AFTER_MS, UNCONFIRMED_SEND_MESSAGE (+15 more)

### Community 48 - "bff.server.ts"
Cohesion: 0.47
Nodes (9): POST(), POST(), backendErrorToResponse(), errorResponse(), logBffError(), parseJsonBody(), validationErrorResponse(), setAccessTokenCookie() (+1 more)

### Community 49 - "sidebar.types.ts"
Cohesion: 0.26
Nodes (9): Deviations During Implementation, RoleHeaderTitle(), AppHeaderTitle(), AppHeaderTitleProps, NavItem, SidebarConfig, SidebarUser, findActiveNavItem() (+1 more)

### Community 50 - "DashboardContainer.test.tsx"
Cohesion: 0.09
Nodes (40): 4. How it works, Affected Files & Patterns, Approaches Considered, Architecture & Design, Implementation Plan: Dashboard Overview (Tier 1), Implementation Steps, Overview, Project Rules Applied (+32 more)

### Community 51 - "[...path]/route.test.ts"
Cohesion: 0.14
Nodes (10): ANSWER_TIMEOUT_MS, SPEECH_FORWARD_TIMEOUT_MS, fetchMock, cookieJar, nextHeadersMock, StoredCookie, encoder, openStream() (+2 more)

### Community 52 - "LevelMeter"
Cohesion: 0.18
Nodes (12): 3. When to use it, 8. Check your understanding, Approaches Considered, Deviations During Implementation, Trade-offs & Rationale, Deviations from Plan, LevelSource, trackSilence() (+4 more)

### Community 53 - "Implementation Plan: Voice Answers"
Cohesion: 0.14
Nodes (13): Architecture & Design, Blockers & Resolutions, Implementation Plan: Voice Answers, Implementation Steps, Overview, Phase 0: Spike (no product code), Phase 1: Backend (cuewise-be), Project Rules Applied (+5 more)

### Community 54 - ".answerStream"
Cohesion: 0.18
Nodes (16): Implementation Steps, Step 10: The mutation (`modules/interviews/queries/interviews.queries.ts`, `types/interviews.types.ts`), Step 14: Gates and the manual end-to-end run, Step 1: The event contract (`constants.ts`, `schemas/interviews.schema.ts`, `types/interviews.types.ts`, `utils/parse-answer-stream-event.ts`), Step 3: Shared fetch error types (`src/lib/config/api.helper.ts`), Step 5: The forwarder's streaming branch (`src/app/api/[...path]/route.ts`), Step 6: The service (`modules/interviews/services/interviews.services.ts`), Step 7: The outcome mapping (`modules/interviews/utils/get-answer-error-result.ts`) (+8 more)

### Community 55 - "interviews/constants.ts"
Cohesion: 0.05
Nodes (59): HistoryContainerProps, NO_ROWS, ROWS, InterviewConfigFormProps, SectionCardProps, TYPE_ICONS, TYPE_OPTIONS, DASHBOARD_COMPLETED_PARAMS (+51 more)

### Community 56 - "Feature: Voice Answers (speak an answer, review the transcript, send)"
Cohesion: 0.11
Nodes (17): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Voice Answers (speak an answer, review the transcript, send), Goal, Non-Functional (+9 more)

### Community 57 - "Implementation Steps"
Cohesion: 0.23
Nodes (10): Implementation Steps, Completed Steps, Deviations from Plan, AuthedShell(), AppLayout(), RoleSidebar(), AppShellSkeleton(), getInitials() (+2 more)

### Community 58 - "InterviewLobby.tsx"
Cohesion: 0.15
Nodes (17): Spinner(), Toggle(), toggleVariants, CameraTile(), InterviewLobby(), InterviewLobbyProps, LobbyLive, LobbyMicTest (+9 more)

### Community 59 - "Implementation: Voice Answers"
Cohesion: 0.12
Nodes (16): 15. Manual end-to-end run (user), Baseline Failures, Completed Steps, Current Step, Deviations from Plan, Implementation: Voice Answers, Known Issues, Links (+8 more)

### Community 60 - "Completed Steps"
Cohesion: 0.16
Nodes (27): Implementation Steps, Acceptance Criteria Traceability, Completed Steps, SessionSkeleton(), Kbd(), TranscriptEntry(), EMPTY_RECORDING_MESSAGE, MIC_REQUIRED_MESSAGE (+19 more)

### Community 61 - "sse.test.ts"
Cohesion: 0.13
Nodes (11): Step 2: The SSE parser (`src/lib/api/sse.ts`), Phase 2: Frontend (cuewise-fe), readSseStream(), SseFrame, AnswerErrorResult, TranscribeErrorResult, cancel(), collect() (+3 more)

### Community 62 - "RoleSidebar.tsx"
Cohesion: 0.21
Nodes (8): roleSchema, Role, RoleHeaderTitleProps, RoleSidebarProps, ADMIN_SIDEBAR, ROLE_LABELS, SIDEBAR_BY_ROLE, USER_SIDEBAR

### Community 63 - "parseApiError"
Cohesion: 0.17
Nodes (18): Completed Steps, Affected Files & Patterns, Implementation Steps, Project Rules Applied, Trade-offs & Rationale, @tanstack/react-query, AuthFormContainer(), handleSubmit() (+10 more)

### Community 64 - "useMutationCallbacks"
Cohesion: 0.15
Nodes (15): About the Project, Project Rules Applied, Project Conventions, Project Conventions, Constraints, Review, ActionMode, BuildCallbackEffects (+7 more)

### Community 65 - "vitest"
Cohesion: 0.19
Nodes (6): ref_node_url, @testing-library/react, vitest, useEndedSession(), activityWrapper(), played

### Community 66 - "Implementation: Auth Session (cookie-based BFF)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Auth Session (cookie-based BFF), Links, Not verified automatically (manual browser check by the user), Open Questions, Skills Consulted During Implementation (+4 more)

### Community 67 - "InterviewTitleBar.tsx"
Cohesion: 0.05
Nodes (57): Layout & UX Design, Baseline Failures, Changes Made, Current Step, Deviations from Plan, Follow-up: chat-assistant styling (after review), Follow-up: conversation title with a menu (after review), Follow-up: interview bar instead of the details panel (after review) (+49 more)

### Community 68 - "ResumeContainer.tsx"
Cohesion: 0.13
Nodes (23): zod, ResumeUploadCardProps, PROFILE_ERROR_CODES, RESUME_ACCEPT, RESUME_EXTENSIONS, RESUME_FILE_MESSAGES, RESUME_MAX_BYTES, RESUME_PAGE_COPY (+15 more)

### Community 69 - "Feature: Job description import (link and smart paste)"
Cohesion: 0.12
Nodes (15): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Job description import (link and smart paste), Functional, Goal (+7 more)

### Community 70 - "transcript.utils.test.ts"
Cohesion: 0.08
Nodes (28): Step 13: Removals and constants (`constants.ts`, `tests/helpers/interviews.ts`), SILENCE_HINT, FeedbackQuestion, answerResponse(), emptyFeedback(), feedback(), FEEDBACK_ID, feedbackQuestion() (+20 more)

### Community 71 - "DataTable"
Cohesion: 0.15
Nodes (21): Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview History Table Rework (TanStack Table v9, shared DataTable), Overview, Project Rules Applied, Ready to Implement, Requirements -> Implementation, Skills Consulted (+13 more)

### Community 72 - "RecentInterviewsCard.tsx"
Cohesion: 0.12
Nodes (27): Blockers & Resolutions, ContinueInterviewCardProps, DASHBOARD_LABEL_CLASS, DASHBOARD_LINK_CLASS, DASHBOARD_NUMBER_CLASS, DASHBOARD_TITLE_CLASS, DashboardSectionErrorProps, FeedbackSnapshotCardProps (+19 more)

### Community 73 - "FeedbackResult.tsx"
Cohesion: 0.10
Nodes (30): Architecture & Design, class-variance-authority, Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), Badge(), badgeVariants (+22 more)

### Community 74 - "Implementation: Interview Answer Streaming (client support for the backend's SSE turn)"
Cohesion: 0.17
Nodes (11): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interview Answer Streaming (client support for the backend's SSE turn), Known Issues, Links, Open Questions, Skills Consulted During Implementation (+3 more)

### Community 75 - "Implementation Plan: Interview Room (frontend)"
Cohesion: 0.15
Nodes (14): Approaches Considered, Blockers & Resolutions, Implementation Plan: Interview Room (frontend), Overview, Project Rules Applied, Ready to Implement, Rename map (done in Step 1, no behaviour change), Skills Consulted (+6 more)

### Community 76 - "InterviewRoom"
Cohesion: 0.14
Nodes (13): Check results, Findings, Fixes applied (2026-11-16, user selected R1, R2, R5), Open for the user, Review, Drawer(), DrawerContent(), DrawerHeader() (+5 more)

### Community 77 - "feedback.utils.test.ts"
Cohesion: 0.20
Nodes (13): Affected Files & Patterns, CREDENTIALS, get, post, PROFILE, axiosErrorWith(), errorBody(), networkError() (+5 more)

### Community 78 - "sidebar.tsx"
Cohesion: 0.13
Nodes (13): Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle(), Sidebar() (+5 more)

### Community 79 - "Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.22
Nodes (8): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 9. Go deeper / Still open, Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)

### Community 80 - "Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)"
Cohesion: 0.18
Nodes (10): Blockers, Constraints, Edge Cases, Error handling (what the user sees), Feature: Auth Session (cookie-based, Next.js as backend-for-frontend), Goal, Non-Functional, Out of Scope (+2 more)

### Community 81 - "eslint.config.mjs"
Cohesion: 0.29
Nodes (5): eslintConfig, MEDIA_KIT, mediaKitPattern, eslint, eslint-config-next

### Community 82 - "Learn: The interview room, frontend (voice-first, transcript-style)"
Cohesion: 0.22
Nodes (8): 1. Why it exists, 2. What it is (so far), 3. When to use it, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open, Learn: The interview room, frontend (voice-first, transcript-style)

### Community 83 - "Implementation: Interview Room Polish"
Cohesion: 0.13
Nodes (14): Baseline Failures, Browser Audit (2026-11-16, Chrome, desktop 1736 px and a 360 px iframe), Changes Made, Debug Log, Implementation: Interview Room Polish, Known Issues, Links, Open Questions (+6 more)

### Community 84 - "Implementation: Interview Feedback Screen (frontend)"
Cohesion: 0.12
Nodes (15): 8. Verify and close: manual run of EC1-EC30 with cuewise-be running, Baseline Failures, Changes Made, Completed Steps, Current Step, Implementation: Interview Feedback Screen (frontend), Known Issues, Links (+7 more)

### Community 85 - "axios"
Cohesion: 0.31
Nodes (4): axios, API, decodeBlobBody(), redirectIfSessionEnded

### Community 86 - "use-audio-recorder.ts"
Cohesion: 0.20
Nodes (15): 4. How it works, Affected Files & Patterns, AudioRecorderOptions, closeContext(), createLevelStore(), detectFormat(), detectLevelSupport(), noSubscription() (+7 more)

### Community 87 - "Feature: Interview Room Polish (make the room feel like a video call)"
Cohesion: 0.12
Nodes (15): Acceptance Criteria, Blockers, Constraints, Decisions (from the spec grilling), Edge Cases, Feature: Interview Room Polish (make the room feel like a video call), Functional, Goal (+7 more)

### Community 88 - "breadcrumb.tsx"
Cohesion: 0.35
Nodes (9): Breadcrumb(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator(), Breadcrumbs(), BreadcrumbsProps (+1 more)

### Community 89 - "AppShell"
Cohesion: 0.32
Nodes (9): SidebarInset(), SidebarProvider(), SidebarRail(), SidebarTrigger(), useSidebar(), useRoomSidebar(), AppShell(), AppShellProps (+1 more)

### Community 90 - "Implementation Plan: Interview History Page (frontend)"
Cohesion: 0.20
Nodes (8): Blockers & Resolutions, Implementation Plan: Interview History Page (frontend), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Trade-offs & Rationale

### Community 91 - "Learn: Showing a slow, stored AI result (the interview feedback screen)"
Cohesion: 0.12
Nodes (14): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+6 more)

### Community 92 - "react"
Cohesion: 0.09
Nodes (26): lucide-react, motion, react, use-stick-to-bottom, ConversationContentProps, ConversationEmptyStateProps, ConversationProps, ConversationScrollButtonProps (+18 more)

### Community 93 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, start, test

### Community 94 - "live.services.ts"
Cohesion: 0.31
Nodes (6): LIVE_TOKEN_TIMEOUT_MS, liveTokenResponseSchema, liveService, LiveToken, post, TOKEN

### Community 95 - "InterviewsContainer"
Cohesion: 0.18
Nodes (15): Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interview Feedback Screen (frontend), Overview, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Affected Files & Patterns (+7 more)

### Community 96 - "profile.services.test.ts"
Cohesion: 0.15
Nodes (12): 8. Check your understanding, Overview, Blockers, Project Conventions, Test Cases, RESUME_UPLOAD_TIMEOUT_MS, profileService, Profile (+4 more)

### Community 97 - "Implementation Steps"
Cohesion: 0.06
Nodes (46): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+38 more)

### Community 98 - "RadioGroupField.tsx"
Cohesion: 0.12
Nodes (19): Architecture & Design, Blockers & Resolutions, Implementation Plan: Interviews Setup UI (foundation), Overview, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Testing Strategy (+11 more)

### Community 99 - "requireUser"
Cohesion: 0.12
Nodes (20): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: App Sidebar (shared shell for user and admin), Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+12 more)

### Community 100 - "Feature: Interview Feedback Screen (frontend)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Feedback Screen (frontend), Functional, Goal, Non-Functional (+5 more)

### Community 101 - "Feature: Dashboard Overview (Tier 1)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Dashboard Overview (Tier 1), Functional, Goal, Non-Functional (+5 more)

### Community 102 - "Implementation Plan: Résumé profile and résumé-aware interviews"
Cohesion: 0.22
Nodes (8): Architecture & Design, Blockers & Resolutions, Implementation Plan: Résumé profile and résumé-aware interviews, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Testing Strategy, Trade-offs & Rationale

### Community 103 - "use-audio-recorder.test.tsx"
Cohesion: 0.33
Nodes (8): AudioLevelFake, domError(), fakeMediaRecorder(), fakeStream(), fakeTrack, installAudioLevelFake(), installMediaFakes(), MediaFakes

### Community 104 - "status"
Cohesion: 0.47
Nodes (6): Affected Files & Patterns, Implementation Steps, Implementation Steps, InterviewListParams, SessionStatus, status()

### Community 105 - "DataTableColumnHeader.tsx"
Cohesion: 0.60
Nodes (3): @tanstack/react-table, DataTableFeatures, DataTableColumnHeaderProps

### Community 106 - "room.utils.test.ts"
Cohesion: 0.29
Nodes (12): Phase 2: Frontend (cuewise-fe), initialRoomState(), CLIP, lobby(), Q1, Q2, R1, recording() (+4 more)

### Community 107 - "isNoResponseError"
Cohesion: 0.28
Nodes (11): Completed Steps, Part B: Robustness, Testing Strategy, Known Issues, Part B: Robustness, useWarnBeforeUnload(), isNoResponseError(), isUnloadWarningBypassed() (+3 more)

### Community 108 - "profile.queries.ts"
Cohesion: 0.27
Nodes (10): 4. How it works, Approaches Considered, Implementation Steps, handleUpload(), getStartErrorResult(), profileKeys, useDeleteProfileMutation(), useMarkProfileMissing() (+2 more)

### Community 109 - "Learn: a dashboard built from list endpoints"
Cohesion: 0.20
Nodes (9): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open (+1 more)

### Community 110 - "Skeleton"
Cohesion: 0.52
Nodes (4): DashboardFallback(), Home(), HomeContent(), Skeleton()

### Community 111 - "Implementation Plan: Interview Room Polish"
Cohesion: 0.20
Nodes (9): Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interview Room Polish, Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+1 more)

### Community 112 - ".transcribe"
Cohesion: 0.22
Nodes (9): Non-Functional, Phase 0: Spike (before Phase 1 is built against the real vendor), Phase 1: Backend (cuewise-be), Requirements, Changes Made (cuewise-be, uncommitted, branch `feat/voice-answer-stt`), Changes Made (cuewise-fe, uncommitted), recordingFileName(), TranscribeResult (+1 more)

### Community 113 - "lib/media.ts"
Cohesion: 0.29
Nodes (7): DEVICE_ERROR_MESSAGES, RECORDING_FORMATS, SILENCE_LEVEL, SILENCE_MS, silenceStart, SilenceState, SOUND_MS

### Community 114 - "voice.services.ts"
Cohesion: 0.31
Nodes (7): SPEECH_TIMEOUT_MS, TRANSCRIBE_TIMEOUT_MS, transcriptionResponseSchema, SPEECH_ROUTE, voiceService, downloadBlob, post

### Community 115 - "Learn: Interview room polish (a call-like room, a mic you can trust)"
Cohesion: 0.25
Nodes (7): 1. Why it exists, 2. What it is, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 9. Go deeper / Still open, Learn: Interview room polish (a call-like room, a mic you can trust)

### Community 116 - "Completed Steps"
Cohesion: 0.52
Nodes (7): Implementation Steps, Completed Steps, heardSpeech(), rmsLevel(), estimateMinutes(), formatLobbySummary(), latestInterviewerText()

### Community 117 - "signin/page.tsx"
Cohesion: 0.53
Nodes (4): SessionExpiredNotice(), SignInContent(), SignInPage(), SignInPageProps

### Community 118 - "session-redirect.test.ts"
Cohesion: 0.33
Nodes (4): body(), assign, bypass, clear

## Knowledge Gaps
- **778 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+773 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 922 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `AppSidebar.tsx`, `RoomControls.tsx`, `cn`, `DashboardContainer.tsx`, `voice.utils.test.ts`, `InterviewHistoryStatusFilter.tsx`, `Button`, `use-interview-turn.ts`, `job-import.utils.test.ts`, `LiveCall.tsx`, `ResumeContainer`, `live.utils.test.ts`, `history.utils.ts`, `api.helper.ts`, `ActiveInterview.tsx`, `interviews.queries.ts`, `transcript.utils.ts`, `LevelMeter`, `interviews/constants.ts`, `Implementation Steps`, `InterviewLobby.tsx`, `parseApiError`, `vitest`, `InterviewTitleBar.tsx`, `ResumeContainer.tsx`, `transcript.utils.test.ts`, `DataTable`, `RecentInterviewsCard.tsx`, `FeedbackResult.tsx`, `InterviewRoom`, `sidebar.tsx`, `use-audio-recorder.ts`, `breadcrumb.tsx`, `AppShell`, `InterviewsContainer`, `RadioGroupField.tsx`, `requireUser`, `use-audio-recorder.test.tsx`, `isNoResponseError`, `Skeleton`, `signin/page.tsx`, `use-seconds-until.test.tsx`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Why does `useMutationCallbacks()` connect `useMutationCallbacks` to `auth-session.ts`, `Part A: Chat core`, `voice.utils.test.ts`, `Implementation Steps`, `Cuewise FE — Project Instructions`, `getInterviewStep`, `auth.types.ts`, `Button`, `Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)`, `ResumeContainer`, `pickThinkingLabel`, `ActiveInterview.tsx`, `interviews.queries.ts`, `interviews.services.test.ts`, `transcript.utils.ts`, `Implementation Plan: Voice Answers`, `Feature: Voice Answers (speak an answer, review the transcript, send)`, `Implementation Steps`, `sse.test.ts`, `RoleSidebar.tsx`, `parseApiError`, `InterviewTitleBar.tsx`, `ResumeContainer.tsx`, `Feature: Job description import (link and smart paste)`, `feedback.utils.test.ts`, `Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)`, `use-audio-recorder.ts`, `InterviewsContainer`, `Implementation Steps`, `requireUser`, `isNoResponseError`, `profile.queries.ts`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `package.json`, `RoomControls.tsx`, `auth-session.ts`, `voice.utils.test.ts`, `interviews.types.ts`, `auth.types.ts`, `use-interview-turn.ts`, `job-import.utils.test.ts`, `LiveCall.tsx`, `live.utils.test.ts`, `history.utils.ts`, `api.helper.ts`, `interviews.services.test.ts`, `sidebar.types.ts`, `DashboardContainer.test.tsx`, `[...path]/route.test.ts`, `LevelMeter`, `.answerStream`, `interviews/constants.ts`, `Implementation Steps`, `InterviewLobby.tsx`, `sse.test.ts`, `RoleSidebar.tsx`, `ResumeContainer.tsx`, `transcript.utils.test.ts`, `feedback.utils.test.ts`, `axios`, `AppShell`, `live.services.ts`, `profile.services.test.ts`, `use-audio-recorder.test.tsx`, `room.utils.test.ts`, `lib/media.ts`, `voice.services.ts`, `session-redirect.test.ts`, `use-seconds-until.test.tsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `Button()` (e.g. with `Implementation Steps` and `Project Conventions`) actually correct?**
  _`Button()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Are the 45 inferred relationships involving `useMutationCallbacks()` (e.g. with `Architecture: Modular, Feature-Driven` and `Data Fetching (TanStack Query)`) actually correct?**
  _`useMutationCallbacks()` has 45 INFERRED edges - model-reasoned connections that need verification._
- **Are the 53 inferred relationships involving `Completed Steps` (e.g. with `ActiveInterview()` and `FinishedInterview()`) actually correct?**
  _`Completed Steps` has 53 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _778 weakly-connected nodes found - possible documentation gaps or missing edges._