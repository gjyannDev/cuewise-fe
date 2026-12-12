# Graph Report - cuewise-fe  (2026-12-12)

## Corpus Check
- 335 files · ~241,954 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .css 1)

## Summary
- 2472 nodes · 6984 edges · 127 communities (125 shown, 2 thin omitted)
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 1157 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fb344946`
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
- react
- auth-session.ts
- README.md
- AGENTS.md
- Part A: Chat core
- CustomInterviewForm.tsx
- Implementation Steps
- AuthForm
- SelectField.tsx
- interviews.types.ts
- Cuewise FE — Project Instructions
- Implementation Plan: Interviews Answer Flow
- Feature: App Sidebar (shared shell for user and admin)
- auth.schema.ts
- Implementation: Interviews Setup UI (foundation)
- feedback/page.tsx
- use-interview-turn.test.tsx
- Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)
- error
- Feature: Interviews Answer Flow (submit answer, reaction, completion)
- devDependencies
- 4. How it works
- Implementation: Dashboard Overview (Tier 1)
- Implementation Steps
- LiveCallScreen.tsx
- Feature: Interview Follow-up Questions (client support)
- ResumeContainer.tsx
- status
- live.utils.test.ts
- history.utils.ts
- Implementation: Interview Room (frontend)
- [...path]/route.ts
- pickThinkingLabel
- ActiveInterview.tsx
- Implementation: App Sidebar (shared shell for user and admin)
- Implementation: Interviews Answer Flow
- use-interview-feedback.ts
- Implementation: Résumé profile and résumé-aware interviews
- interviews.queries.ts
- use-interview-answer.ts
- bff.server.ts
- sidebar.types.ts
- DashboardContainer.test.tsx
- [...path]/route.test.ts
- LevelMeter
- Implementation Plan: Voice Answers
- interviews.services.ts
- interviews/constants.ts
- Feature: Voice Answers (speak an answer, review the transcript, send)
- AuthedShell.tsx
- InterviewLobby.tsx
- Implementation: Voice Answers
- use-interview-turn.ts
- sse.test.ts
- useMutationCallbacks
- getQueryClient
- feedback.utils.ts
- vitest
- Implementation: Auth Session (cookie-based BFF)
- Button
- profile/constants.ts
- Feature: Job description import (link and smart paste)
- interviews.ts
- DataTable
- RecentInterviewsCard.tsx
- FeedbackResult.tsx
- done
- Completed Steps
- InterviewRoom.tsx
- job-import.utils.test.ts
- sidebar.tsx
- Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)
- Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)
- eslint.config.mjs
- Learn: The interview room, frontend (voice-first, transcript-style)
- Implementation: Interview Room Polish
- Implementation: Interview Feedback Screen (frontend)
- apiClient
- use-audio-recorder.ts
- Feature: Interview Room Polish (make the room feel like a video call)
- breadcrumb.tsx
- CustomInterviewContainer.tsx
- Implementation Steps
- Learn: Showing a slow, stored AI result (the interview feedback screen)
- lucide-react
- scripts
- InterviewTitleBar.tsx
- Implementation Plan: Interview Feedback Screen (frontend)
- profileService
- Implementation Steps
- FieldError
- requireUser
- Feature: Interview Feedback Screen (frontend)
- Feature: Dashboard Overview (Tier 1)
- Implementation Plan: Résumé profile and résumé-aware interviews
- InterviewMessageCard
- HistoryContainer.tsx
- Implementation: Interviews Chat Layout
- current-user.server.ts
- Implementation: Interview Follow-up Questions (client support)
- InterviewsContainer
- Implementation Steps
- FeedbackSnapshotCard.tsx
- Implementation Plan: Interview Room Polish
- Feature: Interviews Setup UI (foundation)
- lib/media.ts
- auth.routes.test.ts
- trackSilence
- app/layout.tsx
- FeedbackStateMessage.tsx
- interviews/page.tsx
- avatar.tsx
- FeedbackGenerating.tsx
- InterviewsContainer.tsx
- profile.queries.ts
- GET
- auth-cookie.server.ts
- Functional

## God Nodes (most connected - your core abstractions)
1. `react` - 112 edges
2. `Button()` - 76 edges
3. `vitest` - 67 edges
4. `useMutationCallbacks()` - 64 edges
5. `Completed Steps` - 54 edges
6. `InterviewsContainer()` - 46 edges
7. `lucide-react` - 45 edges
8. `parseApiError()` - 45 edges
9. `requireUser()` - 43 edges
10. `Implementation Steps` - 37 edges

## Surprising Connections (you probably didn't know these)
- `Deviations from Plan` --references--> `ActiveInterview()`  [INFERRED]
  docs/features/interviews-answer-flow/task.md → src/app/(app)/interviews/_components/ActiveInterview.tsx
- `Blockers & Resolutions` --references--> `InterviewsContainer()`  [INFERRED]
  docs/features/interview-history/plan-v1.md → src/app/(app)/interviews/_components/InterviewsContainer.tsx
- `UX Requirements` --references--> `Progress()`  [INFERRED]
  docs/features/dashboard-overview/spec.md → src/components/ui/progress.tsx
- `Skills Consulted` --references--> `useMutationCallbacks()`  [INFERRED]
  docs/features/app-sidebar/plan.md → src/hooks/use-mutation-callback.ts
- `Edge Cases` --references--> `useMutationCallbacks()`  [INFERRED]
  docs/features/auth-session/spec.md → src/hooks/use-mutation-callback.ts

## Import Cycles
- None detected.

## Communities (127 total, 2 thin omitted)

### Community 0 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 1 - "package.json"
Cohesion: 0.12
Nodes (15): name, private, version, happy-dom, react-dom, shadcn, tailwindcss, @tailwindcss/turbopack (+7 more)

### Community 2 - "AppSidebar.tsx"
Cohesion: 0.18
Nodes (19): SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader(), SidebarMenu(), SidebarMenuItem() (+11 more)

### Community 3 - "components.json"
Cohesion: 0.09
Nodes (22): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+14 more)

### Community 4 - "Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.13
Nodes (15): Overview, Acceptance Criteria, Blockers, Edge Cases, Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d), Functional, Goal, Non-Functional (+7 more)

### Community 5 - "RoomControls.tsx"
Cohesion: 0.18
Nodes (12): KbdGroup(), Popover(), PopoverContent(), PopoverTitle(), PopoverTrigger(), ReviewAnswer, RoomControls(), RoomControlsProps (+4 more)

### Community 6 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, axios, class-variance-authority, cn, @hookform/resolvers, livekit-client, @livekit/components-react, lucide-react (+16 more)

### Community 7 - "Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)"
Cohesion: 0.13
Nodes (14): Baseline Failures, Completed Steps, Earlier build (v1, summarized), Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable), Known Issues, Links, Skills Consulted During Implementation, Status (+6 more)

### Community 8 - "react"
Cohesion: 0.17
Nodes (10): class-variance-authority, cn, radix-ui, react, buttonVariants, FieldSeparator(), fieldVariants, Separator() (+2 more)

### Community 9 - "auth-session.ts"
Cohesion: 0.15
Nodes (24): Project Conventions, ACCESS_TOKEN_COOKIE, canRoleAccessRoute(), getRoleLandingRoute(), isPublicAuthRoute(), isTokenExpired(), isUnder(), normalizePath() (+16 more)

### Community 10 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 12 - "Part A: Chat core"
Cohesion: 0.10
Nodes (36): Components, Testing Strategy, Deviations from Plan, Testing Strategy, Completed Steps, Skills Consulted, Affected Files & Patterns, Architecture & Design (+28 more)

### Community 13 - "CustomInterviewForm.tsx"
Cohesion: 0.20
Nodes (24): Layout & UX Design, AuthCard(), AuthCardProps, COPY, SignUpContent(), SignUpPage(), SignUpPageProps, Card() (+16 more)

### Community 14 - "Implementation Steps"
Cohesion: 0.12
Nodes (28): 5. What can go wrong, Implementation Steps, Testing Strategy, Skills Consulted During Implementation, Affected Files & Patterns, Changes Made (cuewise-fe, uncommitted), Kbd(), PlaybackEnd (+20 more)

### Community 15 - "AuthForm"
Cohesion: 0.11
Nodes (26): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Deviations recorded at /implement start (project CLAUDE.md, added after planning), Deviations recorded during /implement, Implementation Plan: Auth Session (cookie-based BFF), Overview, Project Rules Applied (+18 more)

### Community 16 - "SelectField.tsx"
Cohesion: 0.17
Nodes (23): Select(), SelectContent(), SelectGroup(), SelectItem(), SelectScrollDownButton(), SelectScrollUpButton(), SelectTrigger(), SelectValue() (+15 more)

### Community 17 - "interviews.types.ts"
Cohesion: 0.05
Nodes (54): ANSWER_MAX_LENGTH, DURATION_MINUTES, FEEDBACK_CRITERIA, FEEDBACK_STATUSES, HISTORY_PAGE_SIZES, HISTORY_SORT_COLUMNS, INTERVIEW_MODES, INTERVIEW_TYPES (+46 more)

### Community 18 - "Cuewise FE — Project Instructions"
Cohesion: 0.12
Nodes (15): About the Project, AI Features (UI side), Common Commands, Cuewise FE — Project Instructions, Don'ts, Git Rules (STRICT), Security & Auth, Testing (+7 more)

### Community 19 - "Implementation Plan: Interviews Answer Flow"
Cohesion: 0.17
Nodes (11): Architecture & Design, Blockers & Resolutions, Implementation Notes (deviations found while building), Implementation Plan: Interviews Answer Flow, Layout & UX Design, Overview, Project Rules Applied, Ready to Implement (+3 more)

### Community 20 - "Feature: App Sidebar (shared shell for user and admin)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: App Sidebar (shared shell for user and admin), Functional, Goal, Non-Functional (+5 more)

### Community 21 - "auth.schema.ts"
Cohesion: 0.21
Nodes (11): SessionExpiredNotice(), SignInContent(), SignInPage(), SignInPageProps, authCredentialsSchema, authFormSchemas, authSearchParamsSchema, currentProfileSchema (+3 more)

### Community 22 - "Implementation: Interviews Setup UI (foundation)"
Cohesion: 0.13
Nodes (14): Baseline Failures, Changes Made, Completed Steps, Deviations from Plan, Implementation: Interviews Setup UI (foundation), Known Issues, Links, Open Questions (+6 more)

### Community 23 - "feedback/page.tsx"
Cohesion: 0.33
Nodes (10): FeedbackContainer(), FeedbackContainerProps, FeedbackContent(), FeedbackPage(), FeedbackPageProps, InterviewNotFoundCard(), FeedbackGenerating(), FeedbackSkeleton() (+2 more)

### Community 24 - "use-interview-turn.test.tsx"
Cohesion: 0.22
Nodes (7): SendResult, SpeechOutcome, CLIP, deferred(), fakes(), QUESTION, renderTurn()

### Community 25 - "Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator), Functional, Goal, Non-Functional (+5 more)

### Community 26 - "error"
Cohesion: 0.14
Nodes (15): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Answer Streaming (client support for the backend's SSE turn), Functional, Goal, Non-Functional (+7 more)

### Community 27 - "Feature: Interviews Answer Flow (submit answer, reaction, completion)"
Cohesion: 0.20
Nodes (9): Blockers, Constraints, Feature: Interviews Answer Flow (submit answer, reaction, completion), Goal, Out of Scope, Problem, Project Conventions, User Flow (+1 more)

### Community 28 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, happy-dom, tailwindcss, @tailwindcss/turbopack, @testing-library/react, @types/node (+4 more)

### Community 29 - "4. How it works"
Cohesion: 0.10
Nodes (24): 4. How it works, Acceptance Criteria, API Contract (shared by both repos; the single source of truth), Blockers, Constraints, Decisions, Edge Cases, Feature: Interview Room (a voice interview, styled like a video call) (+16 more)

### Community 30 - "Implementation: Dashboard Overview (Tier 1)"
Cohesion: 0.12
Nodes (16): 6. Container tests and final checks, Baseline Failures, Changes Made, Completed Steps, Current Step, Deviations from Plan, Implementation: Dashboard Overview (Tier 1), Known Issues (+8 more)

### Community 31 - "Implementation Steps"
Cohesion: 0.23
Nodes (17): Forms, Implementation Steps, Acceptance Criteria, Functional, Project Conventions, FieldGroup(), FieldSet(), Toaster() (+9 more)

### Community 32 - "LiveCallScreen.tsx"
Cohesion: 0.17
Nodes (14): LiveCallScreen(), LiveCallScreenProps, LIVE_BACK_LABEL, LIVE_CAPTION_LINES, LIVE_CAPTION_SPEAKERS, LIVE_CAPTIONS_LABEL, LIVE_ENDED_COPY, LIVE_FALLBACK_LABEL (+6 more)

### Community 33 - "Feature: Interview Follow-up Questions (client support)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Follow-up Questions (client support), Functional, Goal, Non-Functional (+6 more)

### Community 34 - "ResumeContainer.tsx"
Cohesion: 0.21
Nodes (16): Implementation Steps, Project Rules Applied, Deviations from Plan, ResumeContainer(), Alert(), AlertDescription(), AlertTitle(), alertVariants (+8 more)

### Community 35 - "status"
Cohesion: 0.11
Nodes (18): Affected Files & Patterns, Blockers & Resolutions, Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview History Page (frontend), Functional (+10 more)

### Community 36 - "live.utils.test.ts"
Cohesion: 0.07
Nodes (49): Debug Log, livekit-client, @livekit/components-react, CallBody(), LiveCall(), LiveCallProps, LIVE_AGENT_JOINED_LABEL, LIVE_AGENT_STATE_LABELS (+41 more)

### Community 37 - "history.utils.ts"
Cohesion: 0.21
Nodes (18): Testing Strategy, Changes Made, Deviations from Plan, @tanstack/react-table, HISTORY_DEFAULT_PARAMS, HISTORY_ROUTE, InterviewHistoryTableOptions, useInterviewHistoryTable() (+10 more)

### Community 38 - "Implementation: Interview Room (frontend)"
Cohesion: 0.10
Nodes (19): Baseline Failures, Changes Made, Check results, Current Step, Debug Log, Done: ready for `/review-feature`, Findings, Fixes applied (2026-11-16, user selected R1, R2, R5) (+11 more)

### Community 39 - "[...path]/route.ts"
Cohesion: 0.15
Nodes (16): Step 12: Components (`ChatThread.tsx`, `ChatMessage.tsx`, `InterviewChat.tsx`, `ActiveInterview.tsx`), Trade-offs & Rationale, forward(), ForwardContext, isStreaming(), isTextual(), OWNED_BY_NEXT, parseJsonOrNull() (+8 more)

### Community 40 - "pickThinkingLabel"
Cohesion: 0.18
Nodes (11): Affected Files & Patterns, Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interview Follow-up Questions (client support), Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation (+3 more)

### Community 41 - "ActiveInterview.tsx"
Cohesion: 0.13
Nodes (23): ActiveInterviewProps, closingVariant(), FinishedInterview(), LiveCall, LiveInterview(), retryNotice(), useCamera(), InterviewClosingCard() (+15 more)

### Community 42 - "Implementation: App Sidebar (shared shell for user and admin)"
Cohesion: 0.17
Nodes (11): Baseline Failures, Changes Made (uncommitted, for the user to review), Implementation: App Sidebar (shared shell for user and admin), Links, Open Questions, Skills Consulted During Implementation, Status, Test Cases (+3 more)

### Community 43 - "Implementation: Interviews Answer Flow"
Cohesion: 0.14
Nodes (13): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interviews Answer Flow, Known Issues, Links, Open Questions, Skills Consulted During Implementation (+5 more)

### Community 44 - "use-interview-feedback.ts"
Cohesion: 0.43
Nodes (7): FEEDBACK_RATE_LIMIT_MESSAGE, FEEDBACK_STALL_MS, useInterviewFeedback(), startGeneration(), useGenerateFeedbackMutation(), getFeedbackErrorResult(), shouldStartOnArrival()

### Community 45 - "Implementation: Résumé profile and résumé-aware interviews"
Cohesion: 0.12
Nodes (15): Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log, Done, Implementation: Résumé profile and résumé-aware interviews, Known Issues (+7 more)

### Community 46 - "interviews.queries.ts"
Cohesion: 0.19
Nodes (12): @tanstack/react-query, interviewKeys, AnswerStreamOptions, useInterviewMessagesQuery(), useInterviewQuery(), interviewsService, Interview, StartInterviewRequest (+4 more)

### Community 47 - "use-interview-answer.ts"
Cohesion: 0.11
Nodes (20): Step 8: The live-turn reducer (`modules/interviews/utils/reduce-answer-stream.ts`), Step 9: The thread view (`utils/build-thread-view.ts`, `types/interviews.types.ts`), SseFrame, INTERVIEWER_SLOW_LABEL, RESYNC_MESSAGE, THINKING_SLOW_AFTER_MS, UNCONFIRMED_SEND_MESSAGE, reduceTurn() (+12 more)

### Community 48 - "bff.server.ts"
Cohesion: 0.47
Nodes (9): POST(), POST(), backendErrorToResponse(), errorResponse(), logBffError(), parseJsonBody(), validationErrorResponse(), setAccessTokenCookie() (+1 more)

### Community 49 - "sidebar.types.ts"
Cohesion: 0.23
Nodes (10): Deviations During Implementation, RoleHeaderTitle(), AppHeaderTitle(), AppHeaderTitleProps, NavItem, SidebarConfig, findActiveNavItem(), isActivePath() (+2 more)

### Community 50 - "DashboardContainer.test.tsx"
Cohesion: 0.10
Nodes (34): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+26 more)

### Community 51 - "[...path]/route.test.ts"
Cohesion: 0.21
Nodes (7): ANSWER_TIMEOUT_MS, SPEECH_FORWARD_TIMEOUT_MS, fetchMock, encoder, openStream(), sseFrame(), streamOf()

### Community 52 - "LevelMeter"
Cohesion: 0.18
Nodes (11): 3. When to use it, 8. Check your understanding, Approaches Considered, Deviations During Implementation, Trade-offs & Rationale, Deviations from Plan, LevelSource, BAR_STEPS (+3 more)

### Community 53 - "Implementation Plan: Voice Answers"
Cohesion: 0.15
Nodes (12): Blockers & Resolutions, Implementation Plan: Voice Answers, Implementation Steps, Overview, Phase 0: Spike (no product code), Phase 1: Backend (cuewise-be), Project Rules Applied, Ready to Implement (+4 more)

### Community 54 - "interviews.services.ts"
Cohesion: 0.14
Nodes (24): Architecture: Modular, Feature-Driven, Implementation Steps, Step 10: The mutation (`modules/interviews/queries/interviews.queries.ts`, `types/interviews.types.ts`), Step 14: Gates and the manual end-to-end run, Step 1: The event contract (`constants.ts`, `schemas/interviews.schema.ts`, `types/interviews.types.ts`, `utils/parse-answer-stream-event.ts`), Step 4: The shared session redirect (`src/lib/config/session-redirect.ts`, `src/lib/config/axios.client.ts`), Step 5: The forwarder's streaming branch (`src/app/api/[...path]/route.ts`), Step 6: The service (`modules/interviews/services/interviews.services.ts`) (+16 more)

### Community 55 - "interviews/constants.ts"
Cohesion: 0.07
Nodes (40): InterviewConfigFormProps, TYPE_ICONS, TYPE_OPTIONS, DASHBOARD_SAMPLE_SIZE, DEFAULT_START_VALUES, DURATION_MINUTES_OPTIONS, FEEDBACK_DISCLAIMER, FEEDBACK_PAGE_TITLE (+32 more)

### Community 56 - "Feature: Voice Answers (speak an answer, review the transcript, send)"
Cohesion: 0.11
Nodes (17): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Voice Answers (speak an answer, review the transcript, send), Goal, Non-Functional (+9 more)

### Community 57 - "AuthedShell.tsx"
Cohesion: 0.20
Nodes (15): Implementation Steps, Completed Steps, Deviations from Plan, Known Issues, AuthedShell(), AuthedShellProps, getSessionUser(), AppLayout() (+7 more)

### Community 58 - "InterviewLobby.tsx"
Cohesion: 0.18
Nodes (14): InterviewLobby(), InterviewLobbyProps, LobbyLive, LobbyMicTest, LIVE_HEADPHONES_NOTE, LIVE_JOIN_LABEL, LOBBY_TIP, MIC_CHECK_MESSAGES (+6 more)

### Community 59 - "Implementation: Voice Answers"
Cohesion: 0.12
Nodes (16): 15. Manual end-to-end run (user), Baseline Failures, Completed Steps, Current Step, Deviations from Plan, Implementation: Voice Answers, Known Issues, Links (+8 more)

### Community 60 - "use-interview-turn.ts"
Cohesion: 0.11
Nodes (36): Acceptance Criteria Traceability, EMPTY_RECORDING_MESSAGE, MIC_REQUIRED_MESSAGE, RECORDING_FAILED_MESSAGE, RECORDING_LIMIT_MESSAGE, ROOM_STATUS_LABELS, EffectContext, finishSpeech() (+28 more)

### Community 61 - "sse.test.ts"
Cohesion: 0.14
Nodes (9): Step 2: The SSE parser (`src/lib/api/sse.ts`), Phase 2: Frontend (cuewise-fe), readSseStream(), AnswerErrorResult, cancel(), collect(), encoder, EXPECTED (+1 more)

### Community 62 - "useMutationCallbacks"
Cohesion: 0.08
Nodes (28): @hookform/resolvers, AuthFormProps, FORM_FIELDS, SUBMIT_LABELS, AuthFormContainerProps, ERROR_TITLES, ActionMode, BuildCallbackEffects (+20 more)

### Community 63 - "getQueryClient"
Cohesion: 0.17
Nodes (12): Data Fetching (TanStack Query), Project Rules Applied, next-themes, sonner, Providers(), ProvidersProps, getQueryClient(), makeQueryClient() (+4 more)

### Community 64 - "feedback.utils.ts"
Cohesion: 0.15
Nodes (16): 6. Try it yourself, Step 11: The chat hook (`modules/interviews/hooks/use-interview-chat.ts`), CRITERION_LABELS, FEEDBACK_ERROR_CODES, FEEDBACK_START_VALUE, Criterion, FeedbackQuestion, FeedbackViewInput (+8 more)

### Community 65 - "vitest"
Cohesion: 0.06
Nodes (32): ref_node_url, @testing-library/react, vitest, SILENCE_HINT, useEndedSession(), useSecondsUntil(), activityWrapper(), AudioLevelFake (+24 more)

### Community 66 - "Implementation: Auth Session (cookie-based BFF)"
Cohesion: 0.12
Nodes (14): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Auth Session (cookie-based BFF), Links, Not verified automatically (manual browser check by the user), Open Questions, Skills Consulted During Implementation (+6 more)

### Community 67 - "Button"
Cohesion: 0.26
Nodes (20): Deviations from Plan, Button(), Dialog(), DialogClose(), DialogContent(), DialogDescription(), DialogFooter(), DialogHeader() (+12 more)

### Community 68 - "profile/constants.ts"
Cohesion: 0.16
Nodes (15): PROFILE_ERROR_CODES, RESUME_ACCEPT, RESUME_EXTENSIONS, RESUME_FILE_MESSAGES, RESUME_MAX_BYTES, RESUME_PAGE_COPY, RESUME_PROVIDER_NOTICE, RESUME_UPLOAD_TIMEOUT_MS (+7 more)

### Community 69 - "Feature: Job description import (link and smart paste)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Job description import (link and smart paste), Functional, Goal (+6 more)

### Community 70 - "interviews.ts"
Cohesion: 0.12
Nodes (24): Implementation Steps, Step 13: Removals and constants (`constants.ts`, `tests/helpers/interviews.ts`), Implementation Steps, INTERVIEWER_THINKING_LABELS, INTERVIEWER_WRAP_UP_LABEL, AnswerRequest, AnswerResponse, InterviewQuestion (+16 more)

### Community 71 - "DataTable"
Cohesion: 0.16
Nodes (20): Architecture & Design, Implementation Plan: Interview History Table Rework (TanStack Table v9, shared DataTable), Overview, Project Rules Applied, Ready to Implement, Requirements -> Implementation, Skills Consulted, Trade-offs & Rationale (+12 more)

### Community 72 - "RecentInterviewsCard.tsx"
Cohesion: 0.14
Nodes (27): RecentInterviewsCard(), RecentInterviewsCardProps, RowAction(), ROWS, column, interviewHistoryColumns, RowAction(), CUSTOM_MODE_LABEL (+19 more)

### Community 73 - "FeedbackResult.tsx"
Cohesion: 0.13
Nodes (25): Project Conventions, Architecture & Design, Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), Badge(), badgeVariants (+17 more)

### Community 74 - "done"
Cohesion: 0.10
Nodes (21): Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interview Answer Streaming (client support for the backend's SSE turn), Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation, Testing Strategy (+13 more)

### Community 75 - "Completed Steps"
Cohesion: 0.11
Nodes (32): Affected Files & Patterns, Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Room (frontend), Overview, Project Rules Applied, Ready to Implement (+24 more)

### Community 76 - "InterviewRoom.tsx"
Cohesion: 0.17
Nodes (14): Drawer(), DrawerContent(), DrawerHeader(), DrawerOverlay(), DrawerPortal(), DrawerTitle(), subscribe(), useIsMobile() (+6 more)

### Community 77 - "job-import.utils.test.ts"
Cohesion: 0.19
Nodes (12): JOB_URL_MAX_LENGTH, jobImportResponseSchema, axiosErrorWith(), errorBody(), networkError(), body(), assign, bypass (+4 more)

### Community 78 - "sidebar.tsx"
Cohesion: 0.10
Nodes (20): Skills Consulted During Implementation, Input(), Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal() (+12 more)

### Community 79 - "Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.22
Nodes (8): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 9. Go deeper / Still open, Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)

### Community 80 - "Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)"
Cohesion: 0.17
Nodes (11): Blockers, Constraints, Edge Cases, Error handling (what the user sees), Feature: Auth Session (cookie-based, Next.js as backend-for-frontend), Goal, Non-Functional, Out of Scope (+3 more)

### Community 81 - "eslint.config.mjs"
Cohesion: 0.29
Nodes (5): eslintConfig, MEDIA_KIT, mediaKitPattern, eslint, eslint-config-next

### Community 82 - "Learn: The interview room, frontend (voice-first, transcript-style)"
Cohesion: 0.25
Nodes (7): 1. Why it exists, 2. What it is (so far), 3. When to use it, 6. Try it yourself, 8. Check your understanding, 9. Go deeper / Still open, Learn: The interview room, frontend (voice-first, transcript-style)

### Community 83 - "Implementation: Interview Room Polish"
Cohesion: 0.14
Nodes (13): Baseline Failures, Browser Audit (2026-11-16, Chrome, desktop 1736 px and a 360 px iframe), Changes Made, Debug Log, Implementation: Interview Room Polish, Known Issues, Links, Open Questions (+5 more)

### Community 84 - "Implementation: Interview Feedback Screen (frontend)"
Cohesion: 0.12
Nodes (15): 8. Verify and close: manual run of EC1-EC30 with cuewise-be running, Baseline Failures, Changes Made, Completed Steps, Current Step, Implementation: Interview Feedback Screen (frontend), Known Issues, Links (+7 more)

### Community 85 - "apiClient"
Cohesion: 0.09
Nodes (19): axios, zod, apiClient, API, decodeBlobBody(), LIVE_TOKEN_TIMEOUT_MS, SPEECH_TIMEOUT_MS, TRANSCRIBE_TIMEOUT_MS (+11 more)

### Community 86 - "use-audio-recorder.ts"
Cohesion: 0.22
Nodes (13): Deviations from Plan, AudioRecorderOptions, closeContext(), createLevelStore(), detectFormat(), detectLevelSupport(), noSubscription(), openContext() (+5 more)

### Community 87 - "Feature: Interview Room Polish (make the room feel like a video call)"
Cohesion: 0.12
Nodes (15): Acceptance Criteria, Blockers, Constraints, Decisions (from the spec grilling), Edge Cases, Feature: Interview Room Polish (make the room feel like a video call), Functional, Goal (+7 more)

### Community 88 - "breadcrumb.tsx"
Cohesion: 0.35
Nodes (9): Breadcrumb(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator(), Breadcrumbs(), BreadcrumbsProps (+1 more)

### Community 89 - "CustomInterviewContainer.tsx"
Cohesion: 0.18
Nodes (15): CustomInterviewContainer(), handleStart(), CustomInterviewerContent(), CustomInterviewerPage(), CUSTOM_INTERVIEW_COPY, CUSTOM_INTERVIEWER_ROUTE, CUSTOM_QUESTION_MAX_LENGTH, CUSTOM_QUESTIONS_MAX (+7 more)

### Community 90 - "Implementation Steps"
Cohesion: 0.18
Nodes (10): Blockers & Resolutions, Implementation Plan: Interview History Page (frontend), Implementation Steps, Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation, Trade-offs & Rationale (+2 more)

### Community 91 - "Learn: Showing a slow, stored AI result (the interview feedback screen)"
Cohesion: 0.17
Nodes (10): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open (+2 more)

### Community 92 - "lucide-react"
Cohesion: 0.09
Nodes (29): Skills Consulted, Project Conventions, lucide-react, use-stick-to-bottom, ConversationContent(), ConversationContentProps, ConversationEmptyStateProps, ConversationProps (+21 more)

### Community 93 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, start, test

### Community 94 - "InterviewTitleBar.tsx"
Cohesion: 0.20
Nodes (15): Layout & UX Design, Deviations from Plan, Follow-up: conversation title with a menu (after review), Skills Consulted, DropdownMenu(), DropdownMenuContent(), DropdownMenuItem(), DropdownMenuLabel() (+7 more)

### Community 95 - "Implementation Plan: Interview Feedback Screen (frontend)"
Cohesion: 0.20
Nodes (9): Blockers & Resolutions, Implementation Plan: Interview Feedback Screen (frontend), Overview, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Testing Strategy, Trade-offs & Rationale (+1 more)

### Community 96 - "profileService"
Cohesion: 0.40
Nodes (3): 8. Check your understanding, Test Cases, profileService

### Community 97 - "Implementation Steps"
Cohesion: 0.07
Nodes (41): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+33 more)

### Community 98 - "FieldError"
Cohesion: 0.14
Nodes (21): Architecture & Design, Affected Files & Patterns, react-hook-form, Checkbox(), FieldError(), FieldTitle(), Label(), RadioGroup() (+13 more)

### Community 99 - "requireUser"
Cohesion: 0.13
Nodes (17): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: App Sidebar (shared shell for user and admin), Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+9 more)

### Community 100 - "Feature: Interview Feedback Screen (frontend)"
Cohesion: 0.18
Nodes (10): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Feedback Screen (frontend), Goal, Out of Scope, Problem (+2 more)

### Community 101 - "Feature: Dashboard Overview (Tier 1)"
Cohesion: 0.15
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Dashboard Overview (Tier 1), Functional, Goal, Non-Functional (+6 more)

### Community 102 - "Implementation Plan: Résumé profile and résumé-aware interviews"
Cohesion: 0.20
Nodes (9): Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Résumé profile and résumé-aware interviews, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Testing Strategy (+1 more)

### Community 103 - "InterviewMessageCard"
Cohesion: 0.17
Nodes (15): Affected Files & Patterns, Approaches Considered, Blockers & Resolutions, Implementation Plan: Dashboard Overview (Tier 1), Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+7 more)

### Community 104 - "HistoryContainer.tsx"
Cohesion: 0.11
Nodes (26): Implementation Steps, Architecture & Design, Testing Strategy, HistoryContainer(), HistoryContainerProps, NO_ROWS, HistoryContent(), HistoryPage() (+18 more)

### Community 105 - "Implementation: Interviews Chat Layout"
Cohesion: 0.12
Nodes (15): Baseline Failures, Changes Made, Completed Steps, Current Step, Follow-up: chat-assistant styling (after review), Follow-up: interview bar instead of the details panel (after review), Implementation: Interviews Chat Layout, Links (+7 more)

### Community 106 - "current-user.server.ts"
Cohesion: 0.22
Nodes (10): ref_server_only, apiErrorBodySchema, axios, AxiosRequestConfig, backendApi, apiUrlSchema, getApiUrl(), backendTokenSchema (+2 more)

### Community 107 - "Implementation: Interview Follow-up Questions (client support)"
Cohesion: 0.14
Nodes (13): Baseline Failures, Changes Made, Completed Steps, Current Step, Deviations from Plan, Implementation: Interview Follow-up Questions (client support), Links, Open Questions (+5 more)

### Community 108 - "InterviewsContainer"
Cohesion: 0.12
Nodes (26): Project Conventions, Architecture & Design, Step 3: Shared fetch error types (`src/lib/config/api.helper.ts`), Test Cases, Completed Steps, 4. How it works, InterviewsContainer(), handleStart() (+18 more)

### Community 109 - "Implementation Steps"
Cohesion: 0.17
Nodes (12): Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interviews Setup UI (foundation), Implementation Steps, Overview, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+4 more)

### Community 110 - "FeedbackSnapshotCard.tsx"
Cohesion: 0.17
Nodes (19): nextConfig, next, CUSTOM_SNAPSHOT, DashboardFallback(), Home(), HomeContent(), Skeleton(), ContinueInterviewCardProps (+11 more)

### Community 111 - "Implementation Plan: Interview Room Polish"
Cohesion: 0.20
Nodes (9): Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interview Room Polish, Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+1 more)

### Community 112 - "Feature: Interviews Setup UI (foundation)"
Cohesion: 0.15
Nodes (12): Blockers, Constraints, Feature: Interviews Setup UI (foundation), Functional, Goal, Non-Functional, Out of Scope, Problem (+4 more)

### Community 113 - "lib/media.ts"
Cohesion: 0.19
Nodes (11): Affected Files & Patterns, CameraStatus, DEVICE_ERROR_MESSAGES, DeviceError, pickRecordingFormat(), RECORDING_FORMATS, SILENCE_LEVEL, SILENCE_MS (+3 more)

### Community 114 - "auth.routes.test.ts"
Cohesion: 0.18
Nodes (8): CREDENTIALS, get, post, PROFILE, ok(), cookieJar, nextHeadersMock, StoredCookie

### Community 115 - "trackSilence"
Cohesion: 0.20
Nodes (14): 1. Why it exists, 2. What it is, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 9. Go deeper / Still open, Learn: Interview room polish (a call-like room, a mic you can trust) (+6 more)

### Community 116 - "app/layout.tsx"
Cohesion: 0.21
Nodes (10): Architecture & Design, Test Results, src_app_globals, metadata, RootLayout(), viewport, TooltipProvider(), inter (+2 more)

### Community 117 - "FeedbackStateMessage.tsx"
Cohesion: 0.22
Nodes (10): Implementation Steps, ALERTS, FeedbackMessageKind, FeedbackStateMessage(), FeedbackStateMessageProps, ICONS, linkButton(), FEEDBACK_MESSAGES (+2 more)

### Community 118 - "interviews/page.tsx"
Cohesion: 0.29
Nodes (7): Affected Files & Patterns, Skills Consulted, InterviewsContent(), InterviewsPage(), InterviewsPageProps, parseSessionParam(), getInitials()

### Community 119 - "avatar.tsx"
Cohesion: 0.22
Nodes (5): 7. What surprised me, Avatar(), AvatarFallback(), SidebarUserCardProps, SidebarUser

### Community 120 - "FeedbackGenerating.tsx"
Cohesion: 0.22
Nodes (8): motion, MOTION_ELEMENTS, Shimmer, TextShimmerProps, FEEDBACK_GENERATING_LABEL, FEEDBACK_LEAVE_HINT, FEEDBACK_SLOW_AFTER_MS, FEEDBACK_SLOW_LABEL

### Community 121 - "InterviewsContainer.tsx"
Cohesion: 0.22
Nodes (9): InterviewsContainerProps, START_ERROR_CODES, sessionParamSchema, InterviewStep, ResumeStatus, SessionParam, StartInterviewFieldErrors, StartInterviewFormValues (+1 more)

### Community 122 - "profile.queries.ts"
Cohesion: 0.24
Nodes (7): profileKeys, resumeUploadFormSchema, Profile, ProfileProject, ProfileRole, ResumeUploadErrorResult, ResumeUploadFormValues

### Community 124 - "GET"
Cohesion: 0.25
Nodes (8): Acceptance Criteria, Edge Cases, Functional, Non-Functional, Requirements, Acceptance Criteria, Edge Cases, GET()

### Community 125 - "auth-cookie.server.ts"
Cohesion: 0.53
Nodes (3): POST(), clearAccessTokenCookie(), ACCESS_TOKEN_MAX_AGE_SECONDS

### Community 126 - "Functional"
Cohesion: 0.67
Nodes (3): Functional, Non-Functional, Requirements

## Knowledge Gaps
- **791 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+786 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 940 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `AppSidebar.tsx`, `RoomControls.tsx`, `Part A: Chat core`, `CustomInterviewForm.tsx`, `Implementation Steps`, `SelectField.tsx`, `auth.schema.ts`, `feedback/page.tsx`, `LiveCallScreen.tsx`, `ResumeContainer.tsx`, `live.utils.test.ts`, `history.utils.ts`, `ActiveInterview.tsx`, `use-interview-feedback.ts`, `interviews.queries.ts`, `use-interview-answer.ts`, `DashboardContainer.test.tsx`, `LevelMeter`, `interviews/constants.ts`, `AuthedShell.tsx`, `InterviewLobby.tsx`, `use-interview-turn.ts`, `getQueryClient`, `vitest`, `Button`, `DataTable`, `FeedbackResult.tsx`, `InterviewRoom.tsx`, `sidebar.tsx`, `use-audio-recorder.ts`, `breadcrumb.tsx`, `CustomInterviewContainer.tsx`, `lucide-react`, `InterviewTitleBar.tsx`, `FieldError`, `requireUser`, `HistoryContainer.tsx`, `current-user.server.ts`, `FeedbackSnapshotCard.tsx`, `lib/media.ts`, `FeedbackStateMessage.tsx`, `interviews/page.tsx`, `avatar.tsx`, `FeedbackGenerating.tsx`, `InterviewsContainer.tsx`, `dropdown-menu.tsx`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Why does `useMutationCallbacks()` connect `useMutationCallbacks` to `auth-session.ts`, `Part A: Chat core`, `Implementation Steps`, `AuthForm`, `Cuewise FE — Project Instructions`, `Implementation Plan: Interviews Answer Flow`, `Feature: Interviews Answer Flow (submit answer, reaction, completion)`, `Implementation Steps`, `ResumeContainer.tsx`, `pickThinkingLabel`, `use-interview-feedback.ts`, `Implementation: Résumé profile and résumé-aware interviews`, `use-interview-answer.ts`, `Implementation Plan: Voice Answers`, `interviews.services.ts`, `Feature: Voice Answers (speak an answer, review the transcript, send)`, `AuthedShell.tsx`, `sse.test.ts`, `getQueryClient`, `Button`, `interviews.ts`, `Completed Steps`, `Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)`, `CustomInterviewContainer.tsx`, `lucide-react`, `Implementation Steps`, `FieldError`, `requireUser`, `InterviewsContainer`, `Implementation Steps`, `Feature: Interviews Setup UI (foundation)`, `lib/media.ts`, `FeedbackStateMessage.tsx`, `InterviewsContainer.tsx`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `package.json`, `RoomControls.tsx`, `auth-session.ts`, `Implementation Steps`, `interviews.types.ts`, `auth.schema.ts`, `use-interview-turn.test.tsx`, `LiveCallScreen.tsx`, `live.utils.test.ts`, `history.utils.ts`, `interviews.queries.ts`, `use-interview-answer.ts`, `sidebar.types.ts`, `DashboardContainer.test.tsx`, `[...path]/route.test.ts`, `LevelMeter`, `interviews.services.ts`, `InterviewLobby.tsx`, `use-interview-turn.ts`, `sse.test.ts`, `useMutationCallbacks`, `feedback.utils.ts`, `profile/constants.ts`, `interviews.ts`, `RecentInterviewsCard.tsx`, `job-import.utils.test.ts`, `sidebar.tsx`, `apiClient`, `InterviewTitleBar.tsx`, `HistoryContainer.tsx`, `current-user.server.ts`, `InterviewsContainer`, `lib/media.ts`, `auth.routes.test.ts`, `interviews/page.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `Button()` (e.g. with `Implementation Steps` and `Project Conventions`) actually correct?**
  _`Button()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Are the 45 inferred relationships involving `useMutationCallbacks()` (e.g. with `Architecture: Modular, Feature-Driven` and `Data Fetching (TanStack Query)`) actually correct?**
  _`useMutationCallbacks()` has 45 INFERRED edges - model-reasoned connections that need verification._
- **Are the 53 inferred relationships involving `Completed Steps` (e.g. with `ActiveInterview()` and `FinishedInterview()`) actually correct?**
  _`Completed Steps` has 53 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _791 weakly-connected nodes found - possible documentation gaps or missing edges._