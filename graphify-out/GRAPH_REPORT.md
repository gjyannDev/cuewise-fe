# Graph Report - cuewise-fe  (2026-12-20)

## Corpus Check
- 361 files · ~262,371 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .css 1)

## Summary
- 2649 nodes · 7643 edges · 121 communities (119 shown, 2 thin omitted)
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 1166 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c8f51b21`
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
- Implementation Steps
- interviews.queries.ts
- SelectField.tsx
- interviews/constants.ts
- drill.utils.test.ts
- Completed Steps
- Feature: App Sidebar (shared shell for user and admin)
- signin/page.tsx
- Implementation: Interviews Setup UI (foundation)
- feedback/page.tsx
- pickThinkingLabel
- Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)
- done
- sidebar.types.ts
- devDependencies
- Feature: Interview Room (a voice interview, styled like a video call)
- Implementation: Dashboard Overview (Tier 1)
- Implementation Steps
- Cuewise FE — Project Instructions
- Feature: Interview Follow-up Questions (client support)
- lucide-react
- requireUser
- live.utils.ts
- history.utils.ts
- Implementation: Interview Room (frontend)
- interviews.services.test.ts
- Implementation: Interview Answer Streaming (client support for the backend's SSE turn)
- getInterviewStep
- LiveCall.tsx
- Implementation: Interviews Answer Flow
- InterviewMessageCard
- Implementation: Résumé profile and résumé-aware interviews
- interviews.services.ts
- sse.test.ts
- [...path]/route.ts
- apiClient
- Learn: a dashboard built from list endpoints
- transcript.utils.ts
- Implementation Plan: Interview Room Polish
- Implementation Plan: Voice Answers
- InterviewsContainer
- LiveCallScreen.tsx
- Feature: Voice Answers (speak an answer, review the transcript, send)
- auth.routes.test.ts
- InterviewLobby.tsx
- Implementation: Voice Answers
- use-interview-turn.ts
- RoomFrame.tsx
- auth.types.ts
- app/layout.tsx
- feedback.utils.ts
- use-audio-recorder.test.tsx
- Implementation: Auth Session (cookie-based BFF)
- Button
- profile/constants.ts
- Feature: Job description import (link and smart paste)
- transcript.utils.test.ts
- DataTable
- InterviewConfigForm.tsx
- FeedbackQuestionAccordion.tsx
- AuthedShell.tsx
- bff.server.ts
- ActiveInterview.tsx
- api.helper.ts
- react
- Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)
- Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)
- eslint.config.mjs
- Implementation Plan: Job description import (link and smart paste)
- Implementation: Interview Room Polish
- Implementation: Interview Feedback Screen (frontend)
- session-redirect.ts
- use-live-call.test.tsx
- Feature: Interview Room Polish (make the room feel like a video call)
- breadcrumb.tsx
- CustomInterviewContainer.tsx
- interviews/page.tsx
- Implementation: App Sidebar (shared shell for user and admin)
- field.tsx
- scripts
- InterviewTitleBar.tsx
- Implementation Plan: Interviews Setup UI (foundation)
- profile.queries.ts
- Implementation Steps
- radix-ui
- Implementation Plan: App Sidebar (shared shell for user and admin)
- useMutationCallbacks
- CustomInterviewForm.test.tsx
- Implementation Plan: Résumé profile and résumé-aware interviews
- RoleSidebar.tsx
- HistoryContainer.tsx
- use-live-room.ts
- ActiveInterview.test.tsx
- Implementation: Interview Follow-up Questions (client support)
- Implementation Plan: Interview Feedback Screen (frontend)
- axios.client.test.ts
- RecentInterviewsCard.tsx
- vitest
- GET
- Learn: Showing a slow, stored AI result (the interview feedback screen)
- lib/media.ts
- use-interview-history-table.ts
- TranscriptPanel.tsx
- InterviewerAvatar.tsx
- format.utils.ts
- use-format-card-preference.ts
- profile.types.ts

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
- `UX Requirements` --references--> `Progress()`  [INFERRED]
  docs/features/dashboard-overview/spec.md → src/components/ui/progress.tsx
- `Skills Consulted` --references--> `useMutationCallbacks()`  [INFERRED]
  docs/features/app-sidebar/plan.md → src/hooks/use-mutation-callback.ts
- `Edge Cases` --references--> `useMutationCallbacks()`  [INFERRED]
  docs/features/auth-session/spec.md → src/hooks/use-mutation-callback.ts

## Import Cycles
- None detected.

## Communities (121 total, 2 thin omitted)

### Community 0 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 1 - "package.json"
Cohesion: 0.12
Nodes (15): name, private, version, happy-dom, react-dom, shadcn, tailwindcss, @tailwindcss/turbopack (+7 more)

### Community 2 - "FeedbackFormatBreakdown.tsx"
Cohesion: 0.19
Nodes (11): FeedbackFormatBreakdown(), FormatBreakdownProps, STATE_WORDS, StateIcon(), DrillResultPanelProps, DRILL_CHECKING_LABEL, DRILL_RESULT_COPY, DrillResult (+3 more)

### Community 3 - "components.json"
Cohesion: 0.09
Nodes (22): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+14 more)

### Community 4 - "Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.13
Nodes (15): Overview, Acceptance Criteria, Blockers, Edge Cases, Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d), Functional, Goal, Non-Functional (+7 more)

### Community 5 - "RoomControlBar.tsx"
Cohesion: 0.10
Nodes (23): Test Results, Kbd(), KbdGroup(), Popover(), PopoverContent(), PopoverTitle(), PopoverTrigger(), Toggle() (+15 more)

### Community 6 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, axios, class-variance-authority, cn, @hookform/resolvers, livekit-client, @livekit/components-react, lucide-react (+16 more)

### Community 7 - "Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)"
Cohesion: 0.13
Nodes (16): Baseline Failures, Changes Made, Completed Steps, Earlier build (v1, summarized), Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable), Known Issues, Links, Open Questions (+8 more)

### Community 8 - "interviews.types.ts"
Cohesion: 0.05
Nodes (61): ANSWER_MAX_LENGTH, DURATION_MINUTES, FEEDBACK_STATUSES, FORMAT_PARTS, HISTORY_SORT_COLUMNS, INTERVIEW_MODES, INTERVIEW_TYPES, JOB_PASTE_FORMATS (+53 more)

### Community 9 - "auth-session.ts"
Cohesion: 0.13
Nodes (29): Project Conventions, Deviations recorded during /implement, handleSubmit(), ACCESS_TOKEN_COOKIE, authRouteHref(), canRoleAccessRoute(), getRoleLandingRoute(), isPublicAuthRoute() (+21 more)

### Community 10 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 12 - "Part A: Chat core"
Cohesion: 0.13
Nodes (26): Deviations from Plan, Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interviews Chat Layout, Implementation Steps, Overview, Part A: Chat core (+18 more)

### Community 13 - "CustomInterviewForm.tsx"
Cohesion: 0.19
Nodes (27): Layout & UX Design, AuthCard(), AuthCardProps, COPY, SignUpContent(), SignUpPage(), SignUpPageProps, Card() (+19 more)

### Community 14 - "Implementation Steps"
Cohesion: 0.11
Nodes (28): 5. What can go wrong, Approaches Considered, Blockers & Resolutions, Implementation Plan: Interview Room (frontend), Implementation Steps, Overview, Project Rules Applied, Ready to Implement (+20 more)

### Community 15 - "interviews.queries.ts"
Cohesion: 0.09
Nodes (34): @tanstack/react-query, DRILL_ERROR_CODES, DRILL_ERROR_MESSAGES, FEEDBACK_POLL_MS, DrillAnswerOptions, KEEP_UNSENT, messageFor(), NO_RELOAD_ON_NEXT (+26 more)

### Community 16 - "SelectField.tsx"
Cohesion: 0.19
Nodes (21): Select(), SelectContent(), SelectGroup(), SelectItem(), SelectScrollDownButton(), SelectScrollUpButton(), SelectTrigger(), SelectValue() (+13 more)

### Community 17 - "interviews/constants.ts"
Cohesion: 0.05
Nodes (49): FormatHintCard(), DASHBOARD_COMPLETED_PARAMS, DASHBOARD_RECENT_PARAMS, DASHBOARD_SAMPLE_SIZE, DEFAULT_DRILL_VALUES, DRILL_FORMAT_TOGGLE_COPY, DRILL_MAX_ATTEMPTS, DRILL_PAGE_COPY (+41 more)

### Community 18 - "drill.utils.test.ts"
Cohesion: 0.13
Nodes (23): DrillResultPanel(), INTERVIEW_NOT_FOUND_TITLE, DrillQuestion, drillSummaryRows(), interviewOf(), mocks, renderContainer(), arrange() (+15 more)

### Community 19 - "Completed Steps"
Cohesion: 0.19
Nodes (19): Architecture & Design, Rename map (done in Step 1, no behaviour change), Project Conventions, Completed Steps, Known Issues, InterviewerAvatar(), InterviewRoom(), InterviewRoomProps (+11 more)

### Community 20 - "Feature: App Sidebar (shared shell for user and admin)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: App Sidebar (shared shell for user and admin), Functional, Goal, Non-Functional (+5 more)

### Community 21 - "signin/page.tsx"
Cohesion: 0.53
Nodes (4): SessionExpiredNotice(), SignInContent(), SignInPage(), SignInPageProps

### Community 22 - "Implementation: Interviews Setup UI (foundation)"
Cohesion: 0.13
Nodes (14): Baseline Failures, Changes Made, Completed Steps, Deviations from Plan, Implementation: Interviews Setup UI (foundation), Known Issues, Links, Open Questions (+6 more)

### Community 23 - "feedback/page.tsx"
Cohesion: 0.22
Nodes (15): 8. Check your understanding, Implementation Steps, Testing Strategy, FeedbackContainer(), FeedbackContainerProps, FeedbackContent(), FeedbackPage(), FeedbackPageProps (+7 more)

### Community 24 - "pickThinkingLabel"
Cohesion: 0.17
Nodes (12): Affected Files & Patterns, Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interview Follow-up Questions (client support), Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation (+4 more)

### Community 25 - "Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator), Functional, Goal, Non-Functional (+5 more)

### Community 26 - "done"
Cohesion: 0.08
Nodes (32): Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Answer Streaming (client support for the backend's SSE turn), Implementation Steps, Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+24 more)

### Community 27 - "sidebar.types.ts"
Cohesion: 0.20
Nodes (11): Deviations During Implementation, RoleHeaderTitle(), RoleHeaderTitleProps, AppHeaderTitle(), AppHeaderTitleProps, NavItem, SidebarConfig, findActiveNavItem() (+3 more)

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
Cohesion: 0.14
Nodes (26): Forms, Implementation Steps, Acceptance Criteria, Functional, Project Conventions, Implementation Steps, AuthFormProps, FORM_FIELDS (+18 more)

### Community 32 - "Cuewise FE — Project Instructions"
Cohesion: 0.12
Nodes (15): About the Project, AI Features (UI side), Common Commands, Components, Cuewise FE — Project Instructions, Don'ts, Git Rules (STRICT), Security & Auth (+7 more)

### Community 33 - "Feature: Interview Follow-up Questions (client support)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Follow-up Questions (client support), Functional, Goal, Non-Functional (+6 more)

### Community 34 - "lucide-react"
Cohesion: 0.19
Nodes (16): Project Rules Applied, Deviations from Plan, lucide-react, ResumeContainer(), ResumeContent(), ResumePage(), Alert(), AlertDescription() (+8 more)

### Community 35 - "requireUser"
Cohesion: 0.10
Nodes (23): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview History Page (frontend), Functional, Goal, Non-Functional (+15 more)

### Community 36 - "live.utils.ts"
Cohesion: 0.13
Nodes (23): Debug Log, LIVE_TOKEN_DEFAULT_RETRY_SECONDS, LIVE_TOKEN_MAX_RETRY_SECONDS, LIVE_TOKEN_MESSAGES, Deps, LiveCallEffect, LiveCallEvent, LiveCallState (+15 more)

### Community 37 - "history.utils.ts"
Cohesion: 0.21
Nodes (18): Blockers & Resolutions, Testing Strategy, Testing Strategy, Deviations from Plan, HISTORY_DEFAULT_PARAMS, HISTORY_PAGE_SIZES, useInterviewHistoryTable(), historyPageParamSchema (+10 more)

### Community 38 - "Implementation: Interview Room (frontend)"
Cohesion: 0.10
Nodes (19): Baseline Failures, Changes Made, Check results, Current Step, Debug Log, Done: ready for `/review-feature`, Findings, Fixes applied (2026-11-16, user selected R1, R2, R5) (+11 more)

### Community 39 - "interviews.services.test.ts"
Cohesion: 0.09
Nodes (18): Step 8: The live-turn reducer (`modules/interviews/utils/reduce-answer-stream.ts`), Functional, SPEECH_FORWARD_TIMEOUT_MS, reduceTurn(), reduceAnswerStream(), fetchMock, encoder, openStream() (+10 more)

### Community 40 - "Implementation: Interview Answer Streaming (client support for the backend's SSE turn)"
Cohesion: 0.17
Nodes (11): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interview Answer Streaming (client support for the backend's SSE turn), Known Issues, Links, Open Questions, Skills Consulted During Implementation (+3 more)

### Community 41 - "getInterviewStep"
Cohesion: 0.16
Nodes (13): Architecture & Design, Blockers & Resolutions, Implementation Notes (deviations found while building), Implementation Plan: Interviews Answer Flow, Layout & UX Design, Overview, Project Rules Applied, Ready to Implement (+5 more)

### Community 42 - "LiveCall.tsx"
Cohesion: 0.17
Nodes (12): @livekit/components-react, CallBody(), CallBodyProps, LiveCall(), LiveCallProps, LIVE_AGENT_JOINED_LABEL, LIVE_AGENT_STATE_LABELS, useRoomClock() (+4 more)

### Community 43 - "Implementation: Interviews Answer Flow"
Cohesion: 0.14
Nodes (13): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interviews Answer Flow, Known Issues, Links, Open Questions, Skills Consulted During Implementation (+5 more)

### Community 44 - "InterviewMessageCard"
Cohesion: 0.12
Nodes (34): 4. How it works, Affected Files & Patterns, Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Dashboard Overview (Tier 1), Implementation Steps, Overview (+26 more)

### Community 45 - "Implementation: Résumé profile and résumé-aware interviews"
Cohesion: 0.13
Nodes (14): Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log, Done, Implementation: Résumé profile and résumé-aware interviews, Known Issues (+6 more)

### Community 46 - "interviews.services.ts"
Cohesion: 0.13
Nodes (15): Implementation Steps, ANSWER_TIMEOUT_MS, FEEDBACK_TIMEOUT_MS, jobImportResponseSchema, interviewsService, TERMINAL_EVENTS, AnswerRequest, Drill (+7 more)

### Community 47 - "sse.test.ts"
Cohesion: 0.14
Nodes (10): Step 2: The SSE parser (`src/lib/api/sse.ts`), Phase 2: Frontend (cuewise-fe), readSseStream(), SseFrame, AnswerErrorResult, TranscribeErrorResult, cancel(), collect() (+2 more)

### Community 48 - "[...path]/route.ts"
Cohesion: 0.10
Nodes (26): Trade-offs & Rationale, ref_server_only, POST(), forward(), ForwardContext, isStreaming(), isTextual(), OWNED_BY_NEXT (+18 more)

### Community 49 - "apiClient"
Cohesion: 0.11
Nodes (17): Architecture: Modular, Feature-Driven, zod, apiClient, LIVE_TOKEN_TIMEOUT_MS, SPEECH_TIMEOUT_MS, TRANSCRIBE_TIMEOUT_MS, TranscribeVariables, liveTokenResponseSchema (+9 more)

### Community 50 - "Learn: a dashboard built from list endpoints"
Cohesion: 0.20
Nodes (9): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open (+1 more)

### Community 51 - "transcript.utils.ts"
Cohesion: 0.09
Nodes (31): Implementation Steps, Step 1: The event contract (`constants.ts`, `schemas/interviews.schema.ts`, `types/interviews.types.ts`, `utils/parse-answer-stream-event.ts`), Step 6: The service (`modules/interviews/services/interviews.services.ts`), Completed Steps, INTERVIEWER_THINKING_LABELS, INTERVIEWER_WRAP_UP_LABEL, RESYNC_MESSAGE, THINKING_SLOW_AFTER_MS (+23 more)

### Community 52 - "Implementation Plan: Interview Room Polish"
Cohesion: 0.07
Nodes (28): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open (+20 more)

### Community 53 - "Implementation Plan: Voice Answers"
Cohesion: 0.13
Nodes (14): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: Voice Answers, Implementation Steps, Overview, Phase 0: Spike (no product code), Phase 1: Backend (cuewise-be) (+6 more)

### Community 54 - "InterviewsContainer"
Cohesion: 0.16
Nodes (23): Affected Files & Patterns, Project Conventions, Completed Steps, Step 10: The mutation (`modules/interviews/queries/interviews.queries.ts`, `types/interviews.types.ts`), Test Cases, Part B: Robustness, Known Issues, Part B: Robustness (+15 more)

### Community 55 - "LiveCallScreen.tsx"
Cohesion: 0.12
Nodes (21): Trade-offs & Rationale, Spinner(), LiveCallScreen(), LiveCallScreenProps, CONTROL_LABELS, LIVE_BACK_LABEL, LIVE_CAPTION_SPEAKERS, LIVE_CAPTIONS_EMPTY (+13 more)

### Community 56 - "Feature: Voice Answers (speak an answer, review the transcript, send)"
Cohesion: 0.11
Nodes (17): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Voice Answers (speak an answer, review the transcript, send), Goal, Non-Functional (+9 more)

### Community 57 - "auth.routes.test.ts"
Cohesion: 0.18
Nodes (8): CREDENTIALS, get, post, PROFILE, ok(), cookieJar, nextHeadersMock, StoredCookie

### Community 58 - "InterviewLobby.tsx"
Cohesion: 0.17
Nodes (16): DEVICE_ERROR_MESSAGES, CameraTile(), InterviewLobby(), InterviewLobbyProps, LobbyLive, LobbyMicTest, LIVE_HEADPHONES_NOTE, LIVE_JOIN_LABEL (+8 more)

### Community 59 - "Implementation: Voice Answers"
Cohesion: 0.11
Nodes (17): 15. Manual end-to-end run (user), Baseline Failures, Changes Made (cuewise-be, uncommitted, branch `feat/voice-answer-stt`), Completed Steps, Current Step, Deviations from Plan, Implementation: Voice Answers, Known Issues (+9 more)

### Community 60 - "use-interview-turn.ts"
Cohesion: 0.11
Nodes (42): 4. How it works, Phase 2: Frontend (cuewise-fe), Acceptance Criteria Traceability, INTERVIEWER_SLOW_LABEL, MIC_REQUIRED_MESSAGE, EffectContext, finishSpeech(), handleSent() (+34 more)

### Community 61 - "RoomFrame.tsx"
Cohesion: 0.17
Nodes (13): Drawer(), DrawerContent(), DrawerHeader(), DrawerOverlay(), DrawerPortal(), DrawerTitle(), subscribe(), useIsMobile() (+5 more)

### Community 62 - "auth.types.ts"
Cohesion: 0.20
Nodes (14): backendApi, authCredentialsSchema, authFormSchemas, authSearchParamsSchema, backendTokenSchema, currentProfileSchema, email, roleSchema (+6 more)

### Community 63 - "app/layout.tsx"
Cohesion: 0.16
Nodes (12): next-themes, src_app_globals, metadata, RootLayout(), viewport, Providers(), ProvidersProps, inter (+4 more)

### Community 64 - "feedback.utils.ts"
Cohesion: 0.11
Nodes (24): 5. What can go wrong, 6. Try it yourself, CRITERION_LABELS, FEEDBACK_CRITERIA, FEEDBACK_ERROR_CODES, FEEDBACK_RATE_LIMIT_MESSAGE, FEEDBACK_STALL_MS, FEEDBACK_START_VALUE (+16 more)

### Community 65 - "use-audio-recorder.test.tsx"
Cohesion: 0.17
Nodes (12): useEndedSession(), activityWrapper(), AudioLevelFake, domError(), fakeMediaRecorder(), fakeStream(), fakeTrack, installAudioLevelFake() (+4 more)

### Community 66 - "Implementation: Auth Session (cookie-based BFF)"
Cohesion: 0.14
Nodes (13): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Auth Session (cookie-based BFF), Known Issues, Links, Not verified automatically (manual browser check by the user), Open Questions (+5 more)

### Community 67 - "Button"
Cohesion: 0.15
Nodes (28): Deviations from Plan, Button(), buttonVariants, Dialog(), DialogClose(), DialogContent(), DialogDescription(), DialogFooter() (+20 more)

### Community 68 - "profile/constants.ts"
Cohesion: 0.15
Nodes (16): PROFILE_ERROR_CODES, RESUME_ACCEPT, RESUME_EXTENSIONS, RESUME_FILE_MESSAGES, RESUME_MAX_BYTES, RESUME_PAGE_COPY, RESUME_PROVIDER_NOTICE, RESUME_UPLOAD_TIMEOUT_MS (+8 more)

### Community 69 - "Feature: Job description import (link and smart paste)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Job description import (link and smart paste), Functional, Goal (+6 more)

### Community 70 - "transcript.utils.test.ts"
Cohesion: 0.07
Nodes (31): Implementation Steps, answerResponse(), Q1, Q2, Q3, REACTION, transcriptItem(), items (+23 more)

### Community 71 - "DataTable"
Cohesion: 0.14
Nodes (24): Affected Files & Patterns, Architecture & Design, Implementation Plan: Interview History Table Rework (TanStack Table v9, shared DataTable), Implementation Steps, Overview, Project Rules Applied, Ready to Implement, Requirements -> Implementation (+16 more)

### Community 72 - "InterviewConfigForm.tsx"
Cohesion: 0.08
Nodes (27): @hookform/resolvers, InterviewsContainerProps, InterviewNotFoundCardProps, DrillSetupForm(), DrillSetupFormProps, InterviewConfigFormProps, TYPE_ICONS, TYPE_OPTIONS (+19 more)

### Community 73 - "FeedbackQuestionAccordion.tsx"
Cohesion: 0.11
Nodes (28): Architecture & Design, class-variance-authority, Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), Badge(), badgeVariants (+20 more)

### Community 74 - "AuthedShell.tsx"
Cohesion: 0.19
Nodes (16): Implementation Steps, Completed Steps, Deviations from Plan, Known Issues, AuthedShell(), AuthedShellProps, getSessionUser(), AppLayout() (+8 more)

### Community 75 - "bff.server.ts"
Cohesion: 0.47
Nodes (9): POST(), POST(), backendErrorToResponse(), errorResponse(), logBffError(), parseJsonBody(), validationErrorResponse(), setAccessTokenCookie() (+1 more)

### Community 76 - "ActiveInterview.tsx"
Cohesion: 0.12
Nodes (23): Skills Consulted During Implementation, ActiveInterview(), ActiveInterviewProps, DrillRoom, FinishedInterview(), LiveCall, LiveDrill(), LiveInterview() (+15 more)

### Community 77 - "api.helper.ts"
Cohesion: 0.11
Nodes (28): Step 3: Shared fetch error types (`src/lib/config/api.helper.ts`), Step 7: The outcome mapping (`modules/interviews/utils/get-answer-error-result.ts`), axios, sonner, ApiError, ApiResponseError, conflictDetailsSchema, GENERIC_ERROR_MESSAGE (+20 more)

### Community 78 - "react"
Cohesion: 0.08
Nodes (37): react, Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle() (+29 more)

### Community 79 - "Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.18
Nodes (9): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open (+1 more)

### Community 80 - "Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)"
Cohesion: 0.17
Nodes (11): Blockers, Constraints, Edge Cases, Error handling (what the user sees), Feature: Auth Session (cookie-based, Next.js as backend-for-frontend), Goal, Non-Functional, Out of Scope (+3 more)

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

### Community 85 - "session-redirect.ts"
Cohesion: 0.24
Nodes (10): Data Fetching (TanStack Query), apiErrorBodySchema, isSessionErrorCode(), API, decodeBlobBody(), getQueryClient(), makeQueryClient(), shouldRetry() (+2 more)

### Community 86 - "use-live-call.test.tsx"
Cohesion: 0.31
Nodes (9): LIVE_AGENT_WAIT_MS, useLiveCall(), LivePort, LivePortHandlers, GRANT, inCall(), settle(), setup() (+1 more)

### Community 87 - "Feature: Interview Room Polish (make the room feel like a video call)"
Cohesion: 0.12
Nodes (15): Acceptance Criteria, Blockers, Constraints, Decisions (from the spec grilling), Edge Cases, Feature: Interview Room Polish (make the room feel like a video call), Functional, Goal (+7 more)

### Community 88 - "breadcrumb.tsx"
Cohesion: 0.35
Nodes (9): Breadcrumb(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator(), Breadcrumbs(), BreadcrumbsProps (+1 more)

### Community 89 - "CustomInterviewContainer.tsx"
Cohesion: 0.16
Nodes (17): CustomInterviewContainer(), handleStart(), CustomInterviewerContent(), CustomInterviewerPage(), CUSTOM_INTERVIEWER_ROUTE, CUSTOM_QUESTION_MAX_LENGTH, CUSTOM_QUESTIONS_MAX, interviewSessionRoute() (+9 more)

### Community 90 - "interviews/page.tsx"
Cohesion: 0.16
Nodes (13): Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interview History Page (frontend), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+5 more)

### Community 91 - "Implementation: App Sidebar (shared shell for user and admin)"
Cohesion: 0.17
Nodes (11): Baseline Failures, Changes Made (uncommitted, for the user to review), Implementation: App Sidebar (shared shell for user and admin), Links, Open Questions, Skills Consulted During Implementation, Status, Test Cases (+3 more)

### Community 92 - "field.tsx"
Cohesion: 0.12
Nodes (28): Skills Consulted, cn, react-hook-form, Checkbox(), Field(), FieldDescription(), FieldError(), FieldLabel() (+20 more)

### Community 93 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, start, test

### Community 94 - "InterviewTitleBar.tsx"
Cohesion: 0.07
Nodes (28): Layout & UX Design, Baseline Failures, Changes Made, Current Step, Deviations from Plan, Follow-up: chat-assistant styling (after review), Follow-up: conversation title with a menu (after review), Follow-up: interview bar instead of the details panel (after review) (+20 more)

### Community 95 - "Implementation Plan: Interviews Setup UI (foundation)"
Cohesion: 0.20
Nodes (9): Blockers & Resolutions, Implementation Plan: Interviews Setup UI (foundation), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Testing Strategy (+1 more)

### Community 96 - "profile.queries.ts"
Cohesion: 0.20
Nodes (11): 4. How it works, Approaches Considered, Implementation Steps, Review, Test Cases, handleUpload(), profileKeys, useDeleteProfileMutation() (+3 more)

### Community 97 - "Implementation Steps"
Cohesion: 0.08
Nodes (39): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+31 more)

### Community 98 - "radix-ui"
Cohesion: 0.18
Nodes (13): Architecture & Design, radix-ui, FieldTitle(), RadioGroup(), RadioGroupItem(), Slider(), LAYOUT, OPTION (+5 more)

### Community 99 - "Implementation Plan: App Sidebar (shared shell for user and admin)"
Cohesion: 0.18
Nodes (10): Architecture & Design, Blockers & Resolutions, Implementation Plan: App Sidebar (shared shell for user and admin), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+2 more)

### Community 100 - "useMutationCallbacks"
Cohesion: 0.10
Nodes (30): Affected Files & Patterns, Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Deviations recorded at /implement start (project CLAUDE.md, added after planning), Implementation Plan: Auth Session (cookie-based BFF), Overview, Project Rules Applied (+22 more)

### Community 101 - "CustomInterviewForm.test.tsx"
Cohesion: 0.06
Nodes (31): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Dashboard Overview (Tier 1), Functional, Goal, Non-Functional (+23 more)

### Community 102 - "Implementation Plan: Résumé profile and résumé-aware interviews"
Cohesion: 0.22
Nodes (8): Architecture & Design, Blockers & Resolutions, Implementation Plan: Résumé profile and résumé-aware interviews, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Testing Strategy, Trade-offs & Rationale

### Community 103 - "RoleSidebar.tsx"
Cohesion: 0.25
Nodes (6): Role, RoleSidebarProps, ADMIN_SIDEBAR, ROLE_LABELS, SIDEBAR_BY_ROLE, USER_SIDEBAR

### Community 104 - "HistoryContainer.tsx"
Cohesion: 0.12
Nodes (16): HistoryContainerProps, NO_ROWS, HistoryPageProps, InterviewHistorySkeleton(), ROWS, HISTORY_EMPTY_DESCRIPTION, HISTORY_EMPTY_TITLE, HISTORY_ERROR_DESCRIPTION (+8 more)

### Community 105 - "use-live-room.ts"
Cohesion: 0.31
Nodes (7): livekit-client, createLivePort(), useLiveCaptions(), useLiveRoom(), LiveCaptionUpdate, mergeCaption(), readCaptionStream()

### Community 106 - "ActiveInterview.test.tsx"
Cohesion: 0.20
Nodes (7): drillAnswer(), IN_PROGRESS, interviewOf(), mocks, renderDrill(), renderHinted(), renderRoom()

### Community 107 - "Implementation: Interview Follow-up Questions (client support)"
Cohesion: 0.17
Nodes (11): Baseline Failures, Changes Made, Current Step, Implementation: Interview Follow-up Questions (client support), Links, Open Questions, Skills Consulted During Implementation, Status (+3 more)

### Community 108 - "Implementation Plan: Interview Feedback Screen (frontend)"
Cohesion: 0.29
Nodes (6): Blockers & Resolutions, Implementation Plan: Interview Feedback Screen (frontend), Overview, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation

### Community 110 - "RecentInterviewsCard.tsx"
Cohesion: 0.16
Nodes (22): nextConfig, next, DashboardFallback(), Home(), HomeContent(), Skeleton(), ContinueInterviewCardProps, DASHBOARD_LABEL_CLASS (+14 more)

### Community 111 - "vitest"
Cohesion: 0.08
Nodes (27): ref_node_url, @testing-library/react, vitest, abandoned, completed, feedbackRefetch, inProgress, Overview (+19 more)

### Community 112 - "GET"
Cohesion: 0.08
Nodes (27): Testing Strategy, Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interviews Answer Flow (submit answer, reaction, completion), Functional, Goal (+19 more)

### Community 114 - "Learn: Showing a slow, stored AI result (the interview feedback screen)"
Cohesion: 0.25
Nodes (7): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 7. What surprised me, 9. Go deeper / Still open, Learn: Showing a slow, stored AI result (the interview feedback screen)

### Community 115 - "lib/media.ts"
Cohesion: 0.13
Nodes (28): Affected Files & Patterns, 4. How it works, Implementation Steps, Completed Steps, AudioRecorderOptions, closeContext(), createLevelStore(), detectFormat() (+20 more)

### Community 116 - "use-interview-history-table.ts"
Cohesion: 0.48
Nodes (4): @tanstack/react-table, InterviewHistoryTableOptions, DataTableFeatures, DataTableColumnHeaderProps

### Community 117 - "TranscriptPanel.tsx"
Cohesion: 0.13
Nodes (14): motion, use-stick-to-bottom, ConversationContentProps, ConversationEmptyStateProps, ConversationProps, ConversationScrollButtonProps, MOTION_ELEMENTS, Shimmer (+6 more)

### Community 119 - "InterviewerAvatar.tsx"
Cohesion: 0.11
Nodes (15): 1. Why it exists, 2. What it is (so far), 3. When to use it, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open, Learn: The interview room, frontend (voice-first, transcript-style) (+7 more)

### Community 121 - "format.utils.ts"
Cohesion: 0.13
Nodes (26): ContinueInterviewCard(), RowAction(), column, interviewHistoryColumns, RowAction(), TranscriptEntryProps, feedbackRoute(), FOLLOW_UP_CAPTION (+18 more)

### Community 122 - "use-format-card-preference.ts"
Cohesion: 0.33
Nodes (6): FORMAT_CARD_STORAGE_PREFIX, listeners, memory, read(), subscribe(), useFormatCardPreference()

### Community 124 - "profile.types.ts"
Cohesion: 0.24
Nodes (7): RESUME_UPLOAD_UNCONFIRMED_MESSAGE, resumeUploadFormSchema, Profile, ProfileProject, ProfileRole, ResumeUploadErrorResult, ResumeUploadFormValues

## Knowledge Gaps
- **831 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+826 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 990 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `RoomControlBar.tsx`, `CustomInterviewForm.tsx`, `Implementation Steps`, `interviews.queries.ts`, `SelectField.tsx`, `Completed Steps`, `signin/page.tsx`, `feedback/page.tsx`, `lucide-react`, `requireUser`, `live.utils.ts`, `LiveCall.tsx`, `InterviewMessageCard`, `apiClient`, `transcript.utils.ts`, `Implementation Plan: Interview Room Polish`, `InterviewsContainer`, `LiveCallScreen.tsx`, `InterviewLobby.tsx`, `use-interview-turn.ts`, `RoomFrame.tsx`, `auth.types.ts`, `app/layout.tsx`, `feedback.utils.ts`, `use-audio-recorder.test.tsx`, `Button`, `transcript.utils.test.ts`, `DataTable`, `InterviewConfigForm.tsx`, `FeedbackQuestionAccordion.tsx`, `AuthedShell.tsx`, `ActiveInterview.tsx`, `use-live-call.test.tsx`, `breadcrumb.tsx`, `CustomInterviewContainer.tsx`, `interviews/page.tsx`, `field.tsx`, `InterviewTitleBar.tsx`, `Implementation Steps`, `radix-ui`, `CustomInterviewForm.test.tsx`, `HistoryContainer.tsx`, `use-live-room.ts`, `ActiveInterview.test.tsx`, `RecentInterviewsCard.tsx`, `vitest`, `lib/media.ts`, `use-interview-history-table.ts`, `TranscriptPanel.tsx`, `InterviewerAvatar.tsx`, `format.utils.ts`, `use-format-card-preference.ts`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Why does `useMutationCallbacks()` connect `useMutationCallbacks` to `auth-session.ts`, `Part A: Chat core`, `Implementation Steps`, `Completed Steps`, `feedback/page.tsx`, `pickThinkingLabel`, `Implementation Steps`, `Cuewise FE — Project Instructions`, `lucide-react`, `requireUser`, `getInterviewStep`, `sse.test.ts`, `apiClient`, `transcript.utils.ts`, `Implementation Plan: Voice Answers`, `InterviewsContainer`, `Feature: Voice Answers (speak an answer, review the transcript, send)`, `feedback.utils.ts`, `Button`, `InterviewConfigForm.tsx`, `AuthedShell.tsx`, `Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)`, `Implementation Plan: Job description import (link and smart paste)`, `session-redirect.ts`, `CustomInterviewContainer.tsx`, `Implementation Plan: Interviews Setup UI (foundation)`, `profile.queries.ts`, `Implementation Steps`, `Implementation Plan: App Sidebar (shared shell for user and admin)`, `RoleSidebar.tsx`, `GET`, `lib/media.ts`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Why does `Button()` connect `Button` to `FeedbackFormatBreakdown.tsx`, `RoomControlBar.tsx`, `Part A: Chat core`, `CustomInterviewForm.tsx`, `SelectField.tsx`, `drill.utils.test.ts`, `Completed Steps`, `feedback/page.tsx`, `Implementation Steps`, `lucide-react`, `InterviewMessageCard`, `interviews.services.ts`, `InterviewsContainer`, `LiveCallScreen.tsx`, `InterviewLobby.tsx`, `DataTable`, `InterviewConfigForm.tsx`, `FeedbackQuestionAccordion.tsx`, `AuthedShell.tsx`, `ActiveInterview.tsx`, `react`, `field.tsx`, `InterviewTitleBar.tsx`, `Implementation Steps`, `useMutationCallbacks`, `HistoryContainer.tsx`, `RecentInterviewsCard.tsx`, `use-interview-history-table.ts`, `TranscriptPanel.tsx`, `format.utils.ts`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `Button()` (e.g. with `Implementation Steps` and `Project Conventions`) actually correct?**
  _`Button()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Are the 45 inferred relationships involving `useMutationCallbacks()` (e.g. with `Architecture: Modular, Feature-Driven` and `Data Fetching (TanStack Query)`) actually correct?**
  _`useMutationCallbacks()` has 45 INFERRED edges - model-reasoned connections that need verification._
- **Are the 24 inferred relationships involving `InterviewsContainer()` (e.g. with `Debug Log` and `Affected Files & Patterns`) actually correct?**
  _`InterviewsContainer()` has 24 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _831 weakly-connected nodes found - possible documentation gaps or missing edges._