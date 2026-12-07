# Graph Report - cuewise-fe  (2026-12-07)

## Corpus Check
- 316 files · ~231,006 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .css 1)

## Summary
- 2378 nodes · 6571 edges · 108 communities (106 shown, 2 thin omitted)
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 1149 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `072b9896`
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
- TextAreaField
- Implementation Steps
- README.md
- AGENTS.md
- Part A: Chat core
- Card
- use-interview-voice.ts
- AuthForm
- SelectField.tsx
- interviews.types.ts
- Cuewise FE — Project Instructions
- useMutationCallbacks
- Feature: App Sidebar (shared shell for user and admin)
- auth.types.ts
- Implementation: Interviews Setup UI (foundation)
- FeedbackStateMessage.tsx
- Functional
- Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)
- error
- GET
- devDependencies
- Feature: Interview Room (a voice interview, styled like a video call)
- Implementation: Dashboard Overview (Tier 1)
- Button
- LiveCall.tsx
- Feature: Interview Follow-up Questions (client support)
- ResumeContainer
- Feature: Interview History Page (frontend)
- live.utils.test.ts
- history.utils.ts
- Implementation: Interview Room (frontend)
- [...path]/route.ts
- Implementation: Interview Follow-up Questions (client support)
- ActiveInterview.tsx
- Implementation: App Sidebar (shared shell for user and admin)
- Implementation: Interviews Answer Flow
- feedback.utils.ts
- Implementation: Résumé profile and résumé-aware interviews
- interviews.services.ts
- interviews.queries.ts
- backend.client.server.ts
- sidebar.types.ts
- DashboardContainer.test.tsx
- [...path]/route.test.ts
- lib/media.ts
- Implementation Plan: Voice Answers
- parseApiError
- interviews/constants.ts
- Feature: Voice Answers (speak an answer, review the transcript, send)
- current-user.server.ts
- InterviewLobby.tsx
- Implementation: Voice Answers
- use-interview-turn.ts
- Implementation Plan: Dashboard Overview (Tier 1)
- RoleSidebar.tsx
- session-redirect.ts
- LiveCallScreen.tsx
- vitest
- Implementation: Auth Session (cookie-based BFF)
- InterviewTitleBar.tsx
- ResumeUploadCard.tsx
- Feature: Job description import (link and smart paste)
- transcript.utils.test.ts
- DataTable
- RecentInterviewsCard.tsx
- FeedbackResult.tsx
- Implementation: Interview Answer Streaming (client support for the backend's SSE turn)
- use-interview-turn.test.tsx
- InterviewRoom.tsx
- job-import.utils.test.ts
- sidebar.tsx
- Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)
- Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)
- eslint.config.mjs
- avatar.tsx
- Implementation: Interview Room Polish
- Feature: Interview Answer Streaming (client support for the backend's SSE turn)
- apiClient
- FeedbackSnapshotCard.tsx
- Feature: Interview Room Polish (make the room feel like a video call)
- breadcrumb.tsx
- AppShell
- Implementation Plan: Interview History Page (frontend)
- Learn: Showing a slow, stored AI result (the interview feedback screen)
- react
- scripts
- zod
- interviews/page.tsx
- profile.queries.ts
- Implementation Steps
- cn
- requireUser
- app/layout.tsx
- Feature: Dashboard Overview (Tier 1)
- Implementation Plan: Résumé profile and résumé-aware interviews
- interview.utils.ts
- Affected Files & Patterns
- DataTableColumnHeader.tsx
- HistoryContainer.tsx
- Skeleton

## God Nodes (most connected - your core abstractions)
1. `react` - 101 edges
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
- `UX Requirements` --references--> `Progress()`  [INFERRED]
  docs/features/dashboard-overview/spec.md → src/components/ui/progress.tsx
- `Known Issues` --references--> `SidebarProvider()`  [INFERRED]
  docs/features/app-sidebar/task.md → src/components/ui/sidebar.tsx
- `Skills Consulted` --references--> `useMutationCallbacks()`  [INFERRED]
  docs/features/app-sidebar/plan.md → src/hooks/use-mutation-callback.ts

## Import Cycles
- None detected.

## Communities (108 total, 2 thin omitted)

### Community 0 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 1 - "package.json"
Cohesion: 0.12
Nodes (16): name, private, version, happy-dom, @hookform/resolvers, react-dom, shadcn, tailwindcss (+8 more)

### Community 2 - "AppSidebar.tsx"
Cohesion: 0.17
Nodes (22): Implementation Steps, SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader(), SidebarMenu() (+14 more)

### Community 3 - "components.json"
Cohesion: 0.09
Nodes (22): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+14 more)

### Community 4 - "Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.13
Nodes (15): Overview, Acceptance Criteria, Blockers, Edge Cases, Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d), Functional, Goal, Non-Functional (+7 more)

### Community 5 - "RoomControls.tsx"
Cohesion: 0.17
Nodes (10): KbdGroup(), Popover(), PopoverContent(), PopoverTitle(), PopoverTrigger(), ReviewAnswer, RoomControlsProps, TooltipControl (+2 more)

### Community 6 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, axios, class-variance-authority, cn, @hookform/resolvers, livekit-client, @livekit/components-react, lucide-react (+16 more)

### Community 7 - "Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)"
Cohesion: 0.12
Nodes (15): Baseline Failures, Completed Steps, Earlier build (v1, summarized), Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable), Known Issues, Links, Open Questions, Skills Consulted During Implementation (+7 more)

### Community 8 - "TextAreaField"
Cohesion: 0.16
Nodes (22): Project Rules Applied, Deviations from Plan, Skills Consulted During Implementation, react-hook-form, Checkbox(), Field(), FieldDescription(), FieldError() (+14 more)

### Community 9 - "Implementation Steps"
Cohesion: 0.16
Nodes (26): Project Conventions, Implementation Steps, normalizeError(), ACCESS_TOKEN_COOKIE, canRoleAccessRoute(), getRoleLandingRoute(), isPublicAuthRoute(), isTokenExpired() (+18 more)

### Community 10 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 12 - "Part A: Chat core"
Cohesion: 0.11
Nodes (35): Skills Consulted, Step 10: The mutation (`modules/interviews/queries/interviews.queries.ts`, `types/interviews.types.ts`), Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interviews Chat Layout, Implementation Steps, Overview (+27 more)

### Community 13 - "Card"
Cohesion: 0.18
Nodes (23): Layout & UX Design, AuthCard(), AuthCardProps, COPY, SessionExpiredNotice(), SignInContent(), SignInPage(), SignInPageProps (+15 more)

### Community 14 - "use-interview-voice.ts"
Cohesion: 0.15
Nodes (20): 5. What can go wrong, Testing Strategy, Skills Consulted During Implementation, PlaybackEnd, useAudioPlayer(), rejectApiError(), RESYNC_ERROR_CODES, SPEECH_RATE_LIMITED_MESSAGE (+12 more)

### Community 15 - "AuthForm"
Cohesion: 0.14
Nodes (22): Forms, Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Deviations recorded at /implement start (project CLAUDE.md, added after planning), Deviations recorded during /implement, Implementation Plan: Auth Session (cookie-based BFF), Overview (+14 more)

### Community 16 - "SelectField.tsx"
Cohesion: 0.17
Nodes (23): Label(), Select(), SelectContent(), SelectGroup(), SelectItem(), SelectScrollDownButton(), SelectScrollUpButton(), SelectTrigger() (+15 more)

### Community 17 - "interviews.types.ts"
Cohesion: 0.06
Nodes (49): ANSWER_MAX_LENGTH, DEFAULT_START_VALUES, FEEDBACK_CRITERIA, FEEDBACK_STATUSES, HISTORY_SORT_COLUMNS, INTERVIEW_TYPES, JOB_PASTE_FORMATS, LEVELS (+41 more)

### Community 18 - "Cuewise FE — Project Instructions"
Cohesion: 0.17
Nodes (11): AI Features (UI side), Common Commands, Components, Cuewise FE — Project Instructions, Don'ts, Git Rules (STRICT), Security & Auth, Testing (+3 more)

### Community 19 - "useMutationCallbacks"
Cohesion: 0.08
Nodes (41): Affected Files & Patterns, Skills Consulted, Affected Files & Patterns, Affected Files & Patterns, Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Notes (deviations found while building) (+33 more)

### Community 20 - "Feature: App Sidebar (shared shell for user and admin)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: App Sidebar (shared shell for user and admin), Functional, Goal, Non-Functional (+5 more)

### Community 21 - "auth.types.ts"
Cohesion: 0.15
Nodes (19): AuthFormProps, FORM_FIELDS, SUBMIT_LABELS, AuthFormContainerProps, ERROR_TITLES, FieldGroup(), authCredentialsSchema, authFormSchemas (+11 more)

### Community 22 - "Implementation: Interviews Setup UI (foundation)"
Cohesion: 0.13
Nodes (14): Baseline Failures, Changes Made, Completed Steps, Deviations from Plan, Implementation: Interviews Setup UI (foundation), Known Issues, Links, Open Questions (+6 more)

### Community 23 - "FeedbackStateMessage.tsx"
Cohesion: 0.06
Nodes (40): 8. Verify and close: manual run of EC1-EC30 with cuewise-be running, Baseline Failures, Changes Made, Completed Steps, Current Step, Deviations from Plan, Implementation: Interview Feedback Screen (frontend), Known Issues (+32 more)

### Community 24 - "Functional"
Cohesion: 0.25
Nodes (12): Acceptance Criteria, Functional, Project Conventions, FieldSet(), authKeys, useCurrentProfileQuery(), useLogoutMutation(), useSignInMutation() (+4 more)

### Community 25 - "Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator), Functional, Goal, Non-Functional (+5 more)

### Community 26 - "error"
Cohesion: 0.14
Nodes (19): Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interview Answer Streaming (client support for the backend's SSE turn), Implementation Steps, Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation (+11 more)

### Community 27 - "GET"
Cohesion: 0.05
Nodes (42): Testing Strategy, Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Feedback Screen (frontend), Functional, Goal (+34 more)

### Community 28 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, happy-dom, tailwindcss, @tailwindcss/turbopack, @testing-library/react, @types/node (+4 more)

### Community 29 - "Feature: Interview Room (a voice interview, styled like a video call)"
Cohesion: 0.12
Nodes (16): Acceptance Criteria, API Contract (shared by both repos; the single source of truth), Blockers, Constraints, Decisions, Edge Cases, Feature: Interview Room (a voice interview, styled like a video call), Goal (+8 more)

### Community 30 - "Implementation: Dashboard Overview (Tier 1)"
Cohesion: 0.12
Nodes (16): 6. Container tests and final checks, Baseline Failures, Changes Made, Completed Steps, Current Step, Deviations from Plan, Implementation: Dashboard Overview (Tier 1), Known Issues (+8 more)

### Community 31 - "Button"
Cohesion: 0.22
Nodes (22): Deviations from Plan, Button(), buttonVariants, Dialog(), DialogClose(), DialogContent(), DialogDescription(), DialogFooter() (+14 more)

### Community 32 - "LiveCall.tsx"
Cohesion: 0.15
Nodes (15): livekit-client, @livekit/components-react, @tanstack/react-query, CallBody(), LiveCall(), LiveCallProps, LIVE_AGENT_JOINED_LABEL, LIVE_AGENT_STATE_LABELS (+7 more)

### Community 33 - "Feature: Interview Follow-up Questions (client support)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Follow-up Questions (client support), Functional, Goal, Non-Functional (+6 more)

### Community 34 - "ResumeContainer"
Cohesion: 0.24
Nodes (8): ResumeContainer(), ResumeContent(), ResumePage(), Alert(), AlertDescription(), AlertTitle(), alertVariants, RESUME_ROUTE

### Community 35 - "Feature: Interview History Page (frontend)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview History Page (frontend), Functional, Goal, Non-Functional (+5 more)

### Community 36 - "live.utils.test.ts"
Cohesion: 0.12
Nodes (25): Debug Log, LIVE_TOKEN_DEFAULT_RETRY_SECONDS, LIVE_TOKEN_MAX_RETRY_SECONDS, LIVE_TOKEN_MESSAGES, Deps, useLiveCall(), LiveCallEffect, LiveCallEvent (+17 more)

### Community 37 - "history.utils.ts"
Cohesion: 0.23
Nodes (20): Implementation Steps, Testing Strategy, Testing Strategy, Changes Made, HISTORY_DEFAULT_PARAMS, HISTORY_ROUTE, InterviewHistoryTableOptions, useInterviewHistoryTable() (+12 more)

### Community 38 - "Implementation: Interview Room (frontend)"
Cohesion: 0.10
Nodes (20): Baseline Failures, Changes Made, Check results, Current Step, Debug Log, Deviations from Plan, Done: ready for `/review-feature`, Findings (+12 more)

### Community 39 - "[...path]/route.ts"
Cohesion: 0.14
Nodes (17): Step 12: Components (`ChatThread.tsx`, `ChatMessage.tsx`, `InterviewChat.tsx`, `ActiveInterview.tsx`), Trade-offs & Rationale, POST(), forward(), ForwardContext, isStreaming(), isTextual(), OWNED_BY_NEXT (+9 more)

### Community 40 - "Implementation: Interview Follow-up Questions (client support)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made, Current Step, Deviations from Plan, Implementation: Interview Follow-up Questions (client support), Links, Open Questions, Skills Consulted During Implementation (+4 more)

### Community 41 - "ActiveInterview.tsx"
Cohesion: 0.09
Nodes (34): Architecture & Design, Rename map (done in Step 1, no behaviour change), Project Conventions, Completed Steps, Known Issues, Changes Made (cuewise-be, uncommitted, branch `feat/voice-answer-stt`), Changes Made (cuewise-fe, uncommitted), ActiveInterviewProps (+26 more)

### Community 42 - "Implementation: App Sidebar (shared shell for user and admin)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made (uncommitted, for the user to review), Implementation: App Sidebar (shared shell for user and admin), Known Issues, Links, Open Questions, Skills Consulted During Implementation, Status (+4 more)

### Community 43 - "Implementation: Interviews Answer Flow"
Cohesion: 0.14
Nodes (13): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interviews Answer Flow, Known Issues, Links, Open Questions, Skills Consulted During Implementation (+5 more)

### Community 44 - "feedback.utils.ts"
Cohesion: 0.09
Nodes (30): About the Project, Blockers & Resolutions, Implementation Plan: Interview Feedback Screen (frontend), Implementation Steps, Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation (+22 more)

### Community 45 - "Implementation: Résumé profile and résumé-aware interviews"
Cohesion: 0.13
Nodes (14): Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log, Done, Implementation: Résumé profile and résumé-aware interviews, Known Issues (+6 more)

### Community 46 - "interviews.services.ts"
Cohesion: 0.15
Nodes (13): Implementation Steps, Implementation Steps, FEEDBACK_TIMEOUT_MS, START_TIMEOUT_MS, interviewsService, TERMINAL_EVENTS, Interview, InterviewList (+5 more)

### Community 47 - "interviews.queries.ts"
Cohesion: 0.10
Nodes (29): Architecture & Design, Step 1: The event contract (`constants.ts`, `schemas/interviews.schema.ts`, `types/interviews.types.ts`, `utils/parse-answer-stream-event.ts`), Step 6: The service (`modules/interviews/services/interviews.services.ts`), Step 8: The live-turn reducer (`modules/interviews/utils/reduce-answer-stream.ts`), Completed Steps, readSseStream(), SseFrame, reduceTurn() (+21 more)

### Community 48 - "backend.client.server.ts"
Cohesion: 0.17
Nodes (18): ref_server_only, POST(), POST(), ApiErrorBody, apiErrorBodySchema, axios, AxiosRequestConfig, backendApi (+10 more)

### Community 49 - "sidebar.types.ts"
Cohesion: 0.23
Nodes (10): Deviations During Implementation, RoleHeaderTitle(), AppHeaderTitle(), AppHeaderTitleProps, NavItem, SidebarConfig, findActiveNavItem(), isActivePath() (+2 more)

### Community 50 - "DashboardContainer.test.tsx"
Cohesion: 0.10
Nodes (26): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+18 more)

### Community 51 - "[...path]/route.test.ts"
Cohesion: 0.10
Nodes (14): ANSWER_TIMEOUT_MS, SPEECH_FORWARD_TIMEOUT_MS, fetchMock, cookieJar, nextHeadersMock, StoredCookie, encoder, openStream() (+6 more)

### Community 52 - "lib/media.ts"
Cohesion: 0.06
Nodes (53): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+45 more)

### Community 53 - "Implementation Plan: Voice Answers"
Cohesion: 0.13
Nodes (14): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: Voice Answers, Implementation Steps, Overview, Phase 0: Spike (no product code), Phase 1: Backend (cuewise-be) (+6 more)

### Community 54 - "parseApiError"
Cohesion: 0.09
Nodes (30): Architecture: Modular, Feature-Driven, Project Conventions, Step 3: Shared fetch error types (`src/lib/config/api.helper.ts`), Step 7: The outcome mapping (`modules/interviews/utils/get-answer-error-result.ts`), Test Cases, 4. How it works, Approaches Considered, handleStart() (+22 more)

### Community 55 - "interviews/constants.ts"
Cohesion: 0.05
Nodes (50): InterviewConfigFormProps, SectionCardProps, TYPE_ICONS, TYPE_OPTIONS, DASHBOARD_COMPLETED_PARAMS, DASHBOARD_RECENT_PARAMS, DASHBOARD_SAMPLE_SIZE, FEEDBACK_POLL_MS (+42 more)

### Community 56 - "Feature: Voice Answers (speak an answer, review the transcript, send)"
Cohesion: 0.11
Nodes (17): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Voice Answers (speak an answer, review the transcript, send), Goal, Non-Functional (+9 more)

### Community 57 - "current-user.server.ts"
Cohesion: 0.23
Nodes (12): Completed Steps, Deviations from Plan, Test Results, AuthedShell(), AuthedShellProps, getSessionUser(), AppLayout(), SessionExpiredError (+4 more)

### Community 58 - "InterviewLobby.tsx"
Cohesion: 0.16
Nodes (16): DEVICE_ERROR_MESSAGES, CameraTile(), InterviewLobby(), InterviewLobbyProps, LobbyLive, LobbyMicTest, LIVE_JOIN_LABEL, LOBBY_TIP (+8 more)

### Community 59 - "Implementation: Voice Answers"
Cohesion: 0.12
Nodes (16): 15. Manual end-to-end run (user), Baseline Failures, Completed Steps, Current Step, Deviations from Plan, Implementation: Voice Answers, Known Issues, Links (+8 more)

### Community 60 - "use-interview-turn.ts"
Cohesion: 0.10
Nodes (47): 4. How it works, Implementation Steps, Phase 2: Frontend (cuewise-fe), Acceptance Criteria Traceability, sonner, EMPTY_RECORDING_MESSAGE, INTERVIEWER_SLOW_LABEL, MIC_REQUIRED_MESSAGE (+39 more)

### Community 61 - "Implementation Plan: Dashboard Overview (Tier 1)"
Cohesion: 0.17
Nodes (15): Affected Files & Patterns, Approaches Considered, Blockers & Resolutions, Implementation Plan: Dashboard Overview (Tier 1), Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+7 more)

### Community 62 - "RoleSidebar.tsx"
Cohesion: 0.21
Nodes (8): roleSchema, Role, RoleHeaderTitleProps, RoleSidebarProps, ADMIN_SIDEBAR, ROLE_LABELS, SIDEBAR_BY_ROLE, USER_SIDEBAR

### Community 63 - "session-redirect.ts"
Cohesion: 0.11
Nodes (20): Data Fetching (TanStack Query), Step 4: The shared session redirect (`src/lib/config/session-redirect.ts`, `src/lib/config/axios.client.ts`), Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interviews Setup UI (foundation), Overview, Project Rules Applied, Ready to Implement (+12 more)

### Community 64 - "LiveCallScreen.tsx"
Cohesion: 0.19
Nodes (12): LiveCallScreen(), LiveCallScreenProps, LIVE_BACK_LABEL, LIVE_CAPTION_LINES, LIVE_CAPTION_SPEAKERS, LIVE_CAPTIONS_LABEL, LIVE_ENDED_COPY, LIVE_LEAVE_LABEL (+4 more)

### Community 65 - "vitest"
Cohesion: 0.15
Nodes (13): ref_node_url, @testing-library/react, vitest, activityWrapper(), AudioLevelFake, domError(), fakeMediaRecorder(), fakeStream() (+5 more)

### Community 66 - "Implementation: Auth Session (cookie-based BFF)"
Cohesion: 0.17
Nodes (11): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Auth Session (cookie-based BFF), Links, Not verified automatically (manual browser check by the user), Open Questions, Skills Consulted During Implementation (+3 more)

### Community 67 - "InterviewTitleBar.tsx"
Cohesion: 0.05
Nodes (37): Layout & UX Design, Baseline Failures, Changes Made, Current Step, Deviations from Plan, Follow-up: chat-assistant styling (after review), Follow-up: conversation title with a menu (after review), Follow-up: interview bar instead of the details panel (after review) (+29 more)

### Community 68 - "ResumeUploadCard.tsx"
Cohesion: 0.15
Nodes (17): ResumeUploadCardProps, PROFILE_ERROR_CODES, RESUME_ACCEPT, RESUME_EXTENSIONS, RESUME_FILE_MESSAGES, RESUME_MAX_BYTES, RESUME_PAGE_COPY, RESUME_PROVIDER_NOTICE (+9 more)

### Community 69 - "Feature: Job description import (link and smart paste)"
Cohesion: 0.12
Nodes (15): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Job description import (link and smart paste), Functional, Goal (+7 more)

### Community 70 - "transcript.utils.test.ts"
Cohesion: 0.11
Nodes (26): Step 13: Removals and constants (`constants.ts`, `tests/helpers/interviews.ts`), Step 2: The SSE parser (`src/lib/api/sse.ts`), Implementation Steps, INTERVIEWER_THINKING_LABELS, INTERVIEWER_WRAP_UP_LABEL, Reaction, answerResponse(), emptyFeedback() (+18 more)

### Community 71 - "DataTable"
Cohesion: 0.15
Nodes (21): Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview History Table Rework (TanStack Table v9, shared DataTable), Overview, Project Rules Applied, Ready to Implement, Requirements -> Implementation, Skills Consulted (+13 more)

### Community 72 - "RecentInterviewsCard.tsx"
Cohesion: 0.15
Nodes (22): RecentInterviewsCardProps, RowAction(), ROWS, column, interviewHistoryColumns, RowAction(), feedbackRoute(), FOLLOW_UP_CAPTION (+14 more)

### Community 73 - "FeedbackResult.tsx"
Cohesion: 0.11
Nodes (29): Architecture & Design, Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), Badge(), badgeVariants, Progress() (+21 more)

### Community 74 - "Implementation: Interview Answer Streaming (client support for the backend's SSE turn)"
Cohesion: 0.17
Nodes (11): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interview Answer Streaming (client support for the backend's SSE turn), Known Issues, Links, Open Questions, Skills Consulted During Implementation (+3 more)

### Community 75 - "use-interview-turn.test.tsx"
Cohesion: 0.10
Nodes (19): Approaches Considered, Blockers & Resolutions, Implementation Plan: Interview Room (frontend), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+11 more)

### Community 76 - "InterviewRoom.tsx"
Cohesion: 0.11
Nodes (19): Drawer(), DrawerContent(), DrawerHeader(), DrawerOverlay(), DrawerPortal(), DrawerTitle(), subscribe(), useIsMobile() (+11 more)

### Community 77 - "job-import.utils.test.ts"
Cohesion: 0.10
Nodes (24): Affected Files & Patterns, GENERIC_ERROR_MESSAGE, JOB_URL_MAX_LENGTH, LIVE_AGENT_WAIT_MS, LivePortHandlers, CREDENTIALS, get, post (+16 more)

### Community 78 - "sidebar.tsx"
Cohesion: 0.13
Nodes (13): Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle(), Sidebar() (+5 more)

### Community 79 - "Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.22
Nodes (8): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 9. Go deeper / Still open, Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)

### Community 80 - "Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)"
Cohesion: 0.17
Nodes (11): Blockers, Constraints, Edge Cases, Error handling (what the user sees), Feature: Auth Session (cookie-based, Next.js as backend-for-frontend), Goal, Non-Functional, Out of Scope (+3 more)

### Community 81 - "eslint.config.mjs"
Cohesion: 0.29
Nodes (5): eslintConfig, MEDIA_KIT, mediaKitPattern, eslint, eslint-config-next

### Community 82 - "avatar.tsx"
Cohesion: 0.12
Nodes (12): 1. Why it exists, 2. What it is (so far), 3. When to use it, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open, Learn: The interview room, frontend (voice-first, transcript-style) (+4 more)

### Community 83 - "Implementation: Interview Room Polish"
Cohesion: 0.14
Nodes (13): Baseline Failures, Browser Audit (2026-11-16, Chrome, desktop 1736 px and a 360 px iframe), Changes Made, Debug Log, Implementation: Interview Room Polish, Known Issues, Links, Open Questions (+5 more)

### Community 84 - "Feature: Interview Answer Streaming (client support for the backend's SSE turn)"
Cohesion: 0.17
Nodes (11): Blockers, Constraints, Feature: Interview Answer Streaming (client support for the backend's SSE turn), Goal, Non-Functional, Out of Scope, Problem, Project Conventions (+3 more)

### Community 85 - "apiClient"
Cohesion: 0.13
Nodes (11): axios, apiClient, API, decodeBlobBody(), SPEECH_TIMEOUT_MS, TRANSCRIBE_TIMEOUT_MS, SPEECH_ROUTE, voiceService (+3 more)

### Community 86 - "FeedbackSnapshotCard.tsx"
Cohesion: 0.23
Nodes (13): nextConfig, next, ContinueInterviewCardProps, DASHBOARD_LABEL_CLASS, DASHBOARD_LINK_CLASS, DASHBOARD_NUMBER_CLASS, DASHBOARD_TITLE_CLASS, DashboardMetricsProps (+5 more)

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
Cohesion: 0.18
Nodes (9): Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview History Page (frontend), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+1 more)

### Community 91 - "Learn: Showing a slow, stored AI result (the interview feedback screen)"
Cohesion: 0.18
Nodes (10): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+2 more)

### Community 92 - "react"
Cohesion: 0.11
Nodes (19): lucide-react, react, use-stick-to-bottom, ConversationContentProps, ConversationEmptyStateProps, ConversationProps, ConversationScrollButtonProps, PasswordInput() (+11 more)

### Community 93 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, start, test

### Community 94 - "zod"
Cohesion: 0.27
Nodes (7): zod, LIVE_TOKEN_TIMEOUT_MS, liveTokenResponseSchema, liveService, LiveToken, post, TOKEN

### Community 95 - "interviews/page.tsx"
Cohesion: 0.43
Nodes (5): InterviewsContent(), InterviewsPage(), InterviewsPageProps, parseSessionParam(), getInitials()

### Community 96 - "profile.queries.ts"
Cohesion: 0.15
Nodes (11): 8. Check your understanding, Test Cases, profileKeys, useDeleteProfileMutation(), profileService, Profile, ProfileProject, ProfileRole (+3 more)

### Community 97 - "Implementation Steps"
Cohesion: 0.06
Nodes (44): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+36 more)

### Community 98 - "cn"
Cohesion: 0.13
Nodes (18): Architecture & Design, class-variance-authority, cn, radix-ui, FieldSeparator(), FieldTitle(), fieldVariants, RadioGroup() (+10 more)

### Community 99 - "requireUser"
Cohesion: 0.15
Nodes (15): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: App Sidebar (shared shell for user and admin), Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+7 more)

### Community 100 - "app/layout.tsx"
Cohesion: 0.13
Nodes (17): Architecture & Design, Test Results, next-themes, src_app_globals, metadata, RootLayout(), viewport, Providers() (+9 more)

### Community 101 - "Feature: Dashboard Overview (Tier 1)"
Cohesion: 0.15
Nodes (12): Acceptance Criteria, Blockers, Edge Cases, Feature: Dashboard Overview (Tier 1), Functional, Goal, Non-Functional, Out of Scope (+4 more)

### Community 102 - "Implementation Plan: Résumé profile and résumé-aware interviews"
Cohesion: 0.22
Nodes (8): Architecture & Design, Blockers & Resolutions, Implementation Plan: Résumé profile and résumé-aware interviews, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Testing Strategy, Trade-offs & Rationale

### Community 103 - "interview.utils.ts"
Cohesion: 0.25
Nodes (7): START_ERROR_CODES, sessionParamSchema, InterviewStep, SessionParam, StartInterviewFieldErrors, StartInterviewFormValues, FORM_FIELDS

### Community 105 - "DataTableColumnHeader.tsx"
Cohesion: 0.47
Nodes (4): Deviations from Plan, @tanstack/react-table, DataTableFeatures, DataTableColumnHeaderProps

### Community 108 - "HistoryContainer.tsx"
Cohesion: 0.13
Nodes (19): HistoryContainer(), HistoryContainerProps, NO_ROWS, HistoryContent(), HistoryPage(), HistoryPageProps, InterviewHistorySkeleton(), ROWS (+11 more)

### Community 110 - "Skeleton"
Cohesion: 0.26
Nodes (17): Architecture & Design, Implementation Steps, Project Conventions, Implementation Steps, DashboardContainer(), DashboardFallback(), Home(), HomeContent() (+9 more)

## Knowledge Gaps
- **777 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+772 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 920 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `AppSidebar.tsx`, `RoomControls.tsx`, `TextAreaField`, `Card`, `use-interview-voice.ts`, `SelectField.tsx`, `useMutationCallbacks`, `FeedbackStateMessage.tsx`, `Button`, `LiveCall.tsx`, `ResumeContainer`, `live.utils.test.ts`, `history.utils.ts`, `ActiveInterview.tsx`, `feedback.utils.ts`, `interviews.queries.ts`, `DashboardContainer.test.tsx`, `lib/media.ts`, `interviews/constants.ts`, `current-user.server.ts`, `InterviewLobby.tsx`, `use-interview-turn.ts`, `session-redirect.ts`, `LiveCallScreen.tsx`, `vitest`, `InterviewTitleBar.tsx`, `DataTable`, `FeedbackResult.tsx`, `InterviewRoom.tsx`, `sidebar.tsx`, `avatar.tsx`, `breadcrumb.tsx`, `AppShell`, `interviews/page.tsx`, `cn`, `requireUser`, `app/layout.tsx`, `HistoryContainer.tsx`, `Skeleton`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Why does `useMutationCallbacks()` connect `useMutationCallbacks` to `AppSidebar.tsx`, `Implementation Steps`, `Part A: Chat core`, `use-interview-voice.ts`, `AuthForm`, `auth.types.ts`, `Functional`, `error`, `GET`, `Button`, `ResumeContainer`, `ActiveInterview.tsx`, `feedback.utils.ts`, `interviews.services.ts`, `interviews.queries.ts`, `Implementation Plan: Voice Answers`, `parseApiError`, `Feature: Voice Answers (speak an answer, review the transcript, send)`, `current-user.server.ts`, `RoleSidebar.tsx`, `session-redirect.ts`, `Feature: Job description import (link and smart paste)`, `job-import.utils.test.ts`, `Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)`, `Implementation Steps`, `requireUser`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `package.json`, `RoomControls.tsx`, `Implementation Steps`, `interviews.types.ts`, `auth.types.ts`, `live.utils.test.ts`, `history.utils.ts`, `interviews.services.ts`, `interviews.queries.ts`, `backend.client.server.ts`, `sidebar.types.ts`, `DashboardContainer.test.tsx`, `[...path]/route.test.ts`, `lib/media.ts`, `parseApiError`, `InterviewLobby.tsx`, `use-interview-turn.ts`, `RoleSidebar.tsx`, `LiveCallScreen.tsx`, `ResumeUploadCard.tsx`, `transcript.utils.test.ts`, `RecentInterviewsCard.tsx`, `use-interview-turn.test.tsx`, `InterviewRoom.tsx`, `job-import.utils.test.ts`, `apiClient`, `AppShell`, `zod`, `interviews/page.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `Button()` (e.g. with `Implementation Steps` and `Project Conventions`) actually correct?**
  _`Button()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Are the 45 inferred relationships involving `useMutationCallbacks()` (e.g. with `Architecture: Modular, Feature-Driven` and `Data Fetching (TanStack Query)`) actually correct?**
  _`useMutationCallbacks()` has 45 INFERRED edges - model-reasoned connections that need verification._
- **Are the 53 inferred relationships involving `Completed Steps` (e.g. with `ActiveInterview()` and `FinishedInterview()`) actually correct?**
  _`Completed Steps` has 53 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _777 weakly-connected nodes found - possible documentation gaps or missing edges._