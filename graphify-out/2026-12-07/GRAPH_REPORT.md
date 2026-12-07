# Graph Report - cuewise-fe  (2026-12-07)

## Corpus Check
- 316 files · ~230,742 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .css 1)

## Summary
- 2373 nodes · 6564 edges · 115 communities (111 shown, 4 thin omitted)
- Extraction: 82% EXTRACTED · 18% INFERRED · 0% AMBIGUOUS · INFERRED: 1149 edges (avg confidence: 0.95)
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
- InterviewConfigForm
- auth-session.ts
- README.md
- AGENTS.md
- Part A: Chat core
- AuthCard
- voice.utils.test.ts
- Implementation Steps
- SelectField.tsx
- interviews.types.ts
- Cuewise FE — Project Instructions
- Implementation Plan: Interviews Answer Flow
- Feature: App Sidebar (shared shell for user and admin)
- auth.types.ts
- Implementation: Interviews Setup UI (foundation)
- feedback/page.tsx
- Implementation: Interview Feedback Screen (frontend)
- Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)
- status
- GET
- devDependencies
- Feature: Interview Room (a voice interview, styled like a video call)
- Implementation: Dashboard Overview (Tier 1)
- Button
- LiveCall.tsx
- Feature: Interview Follow-up Questions (client support)
- ResumeContainer.tsx
- Feature: Interview History Page (frontend)
- live.utils.test.ts
- history.utils.ts
- Implementation: Interview Room (frontend)
- [...path]/route.ts
- Implementation: Interview Follow-up Questions (client support)
- Completed Steps
- Implementation: App Sidebar (shared shell for user and admin)
- Implementation: Interviews Answer Flow
- feedback.utils.ts
- Implementation: Résumé profile and résumé-aware interviews
- InterviewsContainer
- interviews.queries.ts
- current-user.server.ts
- Implementation Steps
- DashboardContainer.test.tsx
- [...path]/route.test.ts
- Implementation Plan: Interview Room Polish
- Implementation Plan: Voice Answers
- parseApiError
- interviews/constants.ts
- Feature: Voice Answers (speak an answer, review the transcript, send)
- use-interview-turn.ts
- InterviewLobby.tsx
- Implementation: Voice Answers
- room.utils.ts
- react
- use-audio-recorder.ts
- AuthFormContainer
- auth.routes.test.ts
- vitest
- Implementation: Auth Session (cookie-based BFF)
- InterviewTitleBar.tsx
- ResumeUploadCard.tsx
- Feature: Job description import (link and smart paste)
- transcript.utils.test.ts
- DataTable
- interview-history-columns.tsx
- FeedbackResult.tsx
- Implementation: Interview Answer Streaming (client support for the backend's SSE turn)
- Implementation Plan: Interview Room (frontend)
- InterviewRoom.tsx
- feedback.utils.test.ts
- sidebar.tsx
- Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)
- Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)
- eslint.config.mjs
- Learn: The interview room, frontend (voice-first, transcript-style)
- Implementation: Interview Room Polish
- resume/page.tsx
- apiClient
- RecentInterviewsCard.tsx
- Feature: Interview Room Polish (make the room feel like a video call)
- breadcrumb.tsx
- ActiveInterview.tsx
- Implementation Plan: Interview History Page (frontend)
- Implementation: Job description import (link and smart paste)
- lucide-react
- scripts
- LevelSource
- Learn: a dashboard built from list endpoints
- profile.queries.ts
- job-import.utils.test.ts
- RadioGroupField.tsx
- useMutationCallbacks
- @tanstack/react-query
- Feature: Dashboard Overview (Tier 1)
- Implementation Plan: Résumé profile and résumé-aware interviews
- InterviewClosingCard.tsx
- lib/media.ts
- DataTableColumnHeader.tsx
- Learn: Interview room polish (a call-like room, a mic you can trust)
- app/layout.tsx
- history/page.tsx
- FeedbackStateMessage.tsx
- (app)/page.tsx
- axios.client.test.ts
- isNoResponseError
- next.config.ts
- use-interview-turn.test.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 101 edges
2. `Button()` - 74 edges
3. `useMutationCallbacks()` - 62 edges
4. `vitest` - 55 edges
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
- `7. What surprised me` --references--> `Avatar()`  [INFERRED]
  docs/features/interview-room/learnings.md → src/components/ui/avatar.tsx
- `UX Requirements` --references--> `Progress()`  [INFERRED]
  docs/features/dashboard-overview/spec.md → src/components/ui/progress.tsx
- `Known Issues` --references--> `SidebarProvider()`  [INFERRED]
  docs/features/app-sidebar/task.md → src/components/ui/sidebar.tsx

## Import Cycles
- None detected.

## Communities (115 total, 4 thin omitted)

### Community 0 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 1 - "package.json"
Cohesion: 0.12
Nodes (16): name, private, version, happy-dom, @hookform/resolvers, react-dom, shadcn, tailwindcss (+8 more)

### Community 2 - "AppSidebar.tsx"
Cohesion: 0.06
Nodes (45): Affected Files & Patterns, Deviations During Implementation, InterviewsContent(), InterviewsPage(), InterviewsPageProps, SidebarContent(), SidebarFooter(), SidebarGroup() (+37 more)

### Community 3 - "components.json"
Cohesion: 0.09
Nodes (22): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+14 more)

### Community 4 - "Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.13
Nodes (15): Overview, Acceptance Criteria, Blockers, Edge Cases, Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d), Functional, Goal, Non-Functional (+7 more)

### Community 5 - "RoomControls.tsx"
Cohesion: 0.16
Nodes (16): Kbd(), KbdGroup(), Popover(), PopoverContent(), PopoverTitle(), PopoverTrigger(), Tooltip(), TooltipProvider() (+8 more)

### Community 6 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, axios, class-variance-authority, cn, @hookform/resolvers, livekit-client, @livekit/components-react, lucide-react (+16 more)

### Community 7 - "Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)"
Cohesion: 0.12
Nodes (15): Baseline Failures, Completed Steps, Earlier build (v1, summarized), Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable), Known Issues, Links, Open Questions, Skills Consulted During Implementation (+7 more)

### Community 8 - "InterviewConfigForm"
Cohesion: 0.09
Nodes (42): Architecture & Design, Blockers & Resolutions, Deviations found during implementation (2026-11-13), Implementation Plan: Job description import (link and smart paste), Implementation Steps, Overview, Project Rules Applied, Ready to Implement (+34 more)

### Community 9 - "auth-session.ts"
Cohesion: 0.14
Nodes (26): Deviations recorded during /implement, isSessionErrorCode(), ACCESS_TOKEN_COOKIE, canRoleAccessRoute(), getRoleLandingRoute(), isPublicAuthRoute(), isTokenExpired(), isUnder() (+18 more)

### Community 10 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 12 - "Part A: Chat core"
Cohesion: 0.15
Nodes (24): Deviations from Plan, Skills Consulted During Implementation, Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interviews Chat Layout, Implementation Steps, Overview (+16 more)

### Community 13 - "AuthCard"
Cohesion: 0.33
Nodes (8): AuthCard(), SessionExpiredNotice(), SignInContent(), SignInPage(), SignInPageProps, SignUpContent(), SignUpPage(), SignUpPageProps

### Community 14 - "voice.utils.test.ts"
Cohesion: 0.14
Nodes (21): Affected Files & Patterns, Changes Made (cuewise-fe, uncommitted), PlaybackEnd, useAudioPlayer(), RECORDING_FAILED_MESSAGE, RESYNC_ERROR_CODES, RESYNC_MESSAGE, SPEECH_RATE_LIMITED_MESSAGE (+13 more)

### Community 15 - "Implementation Steps"
Cohesion: 0.14
Nodes (27): Forms, Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Deviations recorded at /implement start (project CLAUDE.md, added after planning), Implementation Plan: Auth Session (cookie-based BFF), Implementation Steps, Overview (+19 more)

### Community 16 - "SelectField.tsx"
Cohesion: 0.20
Nodes (19): Select(), SelectContent(), SelectGroup(), SelectItem(), SelectScrollDownButton(), SelectScrollUpButton(), SelectTrigger(), SelectValue() (+11 more)

### Community 17 - "interviews.types.ts"
Cohesion: 0.06
Nodes (51): ANSWER_MAX_LENGTH, DEFAULT_START_VALUES, FEEDBACK_STATUSES, HISTORY_SORT_COLUMNS, INTERVIEW_TYPES, JOB_PASTE_FORMATS, LEVELS, QUESTION_CATEGORIES (+43 more)

### Community 18 - "Cuewise FE — Project Instructions"
Cohesion: 0.13
Nodes (14): About the Project, AI Features (UI side), Common Commands, Components, Cuewise FE — Project Instructions, Don'ts, Git Rules (STRICT), Testing (+6 more)

### Community 19 - "Implementation Plan: Interviews Answer Flow"
Cohesion: 0.13
Nodes (16): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Notes (deviations found while building), Implementation Plan: Interviews Answer Flow, Implementation Steps, Layout & UX Design, Overview (+8 more)

### Community 20 - "Feature: App Sidebar (shared shell for user and admin)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: App Sidebar (shared shell for user and admin), Functional, Goal, Non-Functional (+5 more)

### Community 21 - "auth.types.ts"
Cohesion: 0.12
Nodes (23): AuthFormProps, FORM_FIELDS, SUBMIT_LABELS, AuthFormContainerProps, ERROR_TITLES, authKeys, useSignInMutation(), useSignUpMutation() (+15 more)

### Community 22 - "Implementation: Interviews Setup UI (foundation)"
Cohesion: 0.13
Nodes (14): Baseline Failures, Changes Made, Completed Steps, Deviations from Plan, Implementation: Interviews Setup UI (foundation), Known Issues, Links, Open Questions (+6 more)

### Community 23 - "feedback/page.tsx"
Cohesion: 0.16
Nodes (18): motion, FeedbackContainer(), FeedbackContainerProps, FeedbackContent(), FeedbackPage(), FeedbackPageProps, MOTION_ELEMENTS, Shimmer (+10 more)

### Community 24 - "Implementation: Interview Feedback Screen (frontend)"
Cohesion: 0.12
Nodes (15): 8. Verify and close: manual run of EC1-EC30 with cuewise-be running, Baseline Failures, Changes Made, Completed Steps, Current Step, Implementation: Interview Feedback Screen (frontend), Known Issues, Links (+7 more)

### Community 25 - "Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator), Functional, Goal, Non-Functional (+5 more)

### Community 26 - "status"
Cohesion: 0.08
Nodes (37): Affected Files & Patterns, Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interview Answer Streaming (client support for the backend's SSE turn), Implementation Steps, Overview, Project Rules Applied, Ready to Implement (+29 more)

### Community 27 - "GET"
Cohesion: 0.05
Nodes (42): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Feedback Screen (frontend), Functional, Goal, Non-Functional (+34 more)

### Community 28 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, happy-dom, tailwindcss, @tailwindcss/turbopack, @testing-library/react, @types/node (+4 more)

### Community 29 - "Feature: Interview Room (a voice interview, styled like a video call)"
Cohesion: 0.12
Nodes (16): Acceptance Criteria, API Contract (shared by both repos; the single source of truth), Blockers, Constraints, Decisions, Edge Cases, Feature: Interview Room (a voice interview, styled like a video call), Goal (+8 more)

### Community 30 - "Implementation: Dashboard Overview (Tier 1)"
Cohesion: 0.11
Nodes (17): 6. Container tests and final checks, Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log, Deviations from Plan, Implementation: Dashboard Overview (Tier 1) (+9 more)

### Community 31 - "Button"
Cohesion: 0.26
Nodes (20): Deviations from Plan, Button(), buttonVariants, Dialog(), DialogClose(), DialogContent(), DialogDescription(), DialogFooter() (+12 more)

### Community 32 - "LiveCall.tsx"
Cohesion: 0.11
Nodes (24): livekit-client, @livekit/components-react, CallBody(), LiveCall(), LiveCallProps, LiveCallScreen(), LiveCallScreenProps, LiveCaptions() (+16 more)

### Community 33 - "Feature: Interview Follow-up Questions (client support)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Follow-up Questions (client support), Functional, Goal, Non-Functional (+6 more)

### Community 34 - "ResumeContainer.tsx"
Cohesion: 0.27
Nodes (13): 4. How it works, Approaches Considered, Implementation Steps, ResumeContainer(), handleUpload(), Alert(), AlertDescription(), AlertTitle() (+5 more)

### Community 35 - "Feature: Interview History Page (frontend)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview History Page (frontend), Functional, Goal, Non-Functional (+5 more)

### Community 36 - "live.utils.test.ts"
Cohesion: 0.11
Nodes (26): LIVE_AGENT_WAIT_MS, LIVE_TOKEN_DEFAULT_RETRY_SECONDS, LIVE_TOKEN_MESSAGES, Deps, useLiveCall(), LiveCallEffect, LiveCallEvent, LiveCallState (+18 more)

### Community 37 - "history.utils.ts"
Cohesion: 0.26
Nodes (16): Testing Strategy, Changes Made, HISTORY_DEFAULT_PARAMS, HISTORY_ROUTE, InterviewHistoryTableOptions, useInterviewHistoryTable(), historyPageParamSchema, HistoryParams (+8 more)

### Community 38 - "Implementation: Interview Room (frontend)"
Cohesion: 0.10
Nodes (20): Baseline Failures, Changes Made, Check results, Current Step, Debug Log, Deviations from Plan, Done: ready for `/review-feature`, Findings (+12 more)

### Community 39 - "[...path]/route.ts"
Cohesion: 0.10
Nodes (22): Step 12: Components (`ChatThread.tsx`, `ChatMessage.tsx`, `InterviewChat.tsx`, `ActiveInterview.tsx`), Trade-offs & Rationale, POST(), forward(), ForwardContext, isStreaming(), isTextual(), OWNED_BY_NEXT (+14 more)

### Community 40 - "Implementation: Interview Follow-up Questions (client support)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made, Current Step, Deviations from Plan, Implementation: Interview Follow-up Questions (client support), Links, Open Questions, Skills Consulted During Implementation (+4 more)

### Community 41 - "Completed Steps"
Cohesion: 0.15
Nodes (18): 5. What can go wrong, Architecture & Design, Testing Strategy, Completed Steps, Skills Consulted During Implementation, Affected Files & Patterns, Changes Made (cuewise-be, uncommitted, branch `feat/voice-answer-stt`), SessionSkeleton() (+10 more)

### Community 42 - "Implementation: App Sidebar (shared shell for user and admin)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made (uncommitted, for the user to review), Implementation: App Sidebar (shared shell for user and admin), Known Issues, Links, Open Questions, Skills Consulted During Implementation, Status (+4 more)

### Community 43 - "Implementation: Interviews Answer Flow"
Cohesion: 0.14
Nodes (13): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interviews Answer Flow, Known Issues, Links, Open Questions, Skills Consulted During Implementation (+5 more)

### Community 44 - "feedback.utils.ts"
Cohesion: 0.08
Nodes (30): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+22 more)

### Community 45 - "Implementation: Résumé profile and résumé-aware interviews"
Cohesion: 0.12
Nodes (15): Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log, Deviations from Plan, Done, Implementation: Résumé profile and résumé-aware interviews (+7 more)

### Community 46 - "InterviewsContainer"
Cohesion: 0.13
Nodes (23): Skills Consulted, Affected Files & Patterns, Affected Files & Patterns, Completed Steps, Step 2: The SSE parser (`src/lib/api/sse.ts`), Skills Consulted, Completed Steps, Implementation Steps (+15 more)

### Community 47 - "interviews.queries.ts"
Cohesion: 0.13
Nodes (22): Architecture & Design, Completed Steps, reduceTurn(), TurnAction, AnswerStreamOptions, AnswerRequest, AnswerResponse, AnswerStreamEvent (+14 more)

### Community 48 - "current-user.server.ts"
Cohesion: 0.17
Nodes (21): ref_server_only, POST(), POST(), AuthedShellProps, getSessionUser(), ApiErrorBody, axios, AxiosRequestConfig (+13 more)

### Community 49 - "Implementation Steps"
Cohesion: 0.22
Nodes (10): Blockers & Resolutions, Implementation Plan: Interview Feedback Screen (frontend), Implementation Steps, Overview, Ready to Implement, Spec Requirements -> Implementation, Testing Strategy, Trade-offs & Rationale (+2 more)

### Community 50 - "DashboardContainer.test.tsx"
Cohesion: 0.09
Nodes (44): 4. How it works, Affected Files & Patterns, Approaches Considered, Architecture & Design, Implementation Plan: Dashboard Overview (Tier 1), Implementation Steps, Overview, Project Rules Applied (+36 more)

### Community 51 - "[...path]/route.test.ts"
Cohesion: 0.16
Nodes (8): fetchMock, encoder, openStream(), sseFrame(), streamOf(), collect(), encoder, EXPECTED

### Community 52 - "Implementation Plan: Interview Room Polish"
Cohesion: 0.11
Nodes (16): Affected Files & Patterns, Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Room Polish, Overview, Project Rules Applied, Ready to Implement (+8 more)

### Community 53 - "Implementation Plan: Voice Answers"
Cohesion: 0.11
Nodes (16): Architecture & Design, Blockers & Resolutions, Implementation Plan: Voice Answers, Implementation Steps, Overview, Phase 0: Spike (no product code), Phase 1: Backend (cuewise-be), Phase 2: Frontend (cuewise-fe) (+8 more)

### Community 54 - "parseApiError"
Cohesion: 0.07
Nodes (33): Architecture: Modular, Feature-Driven, Implementation Steps, Step 3: Shared fetch error types (`src/lib/config/api.helper.ts`), Step 4: The shared session redirect (`src/lib/config/session-redirect.ts`, `src/lib/config/axios.client.ts`), Step 6: The service (`modules/interviews/services/interviews.services.ts`), Step 7: The outcome mapping (`modules/interviews/utils/get-answer-error-result.ts`), Test Cases, readSseStream() (+25 more)

### Community 55 - "interviews/constants.ts"
Cohesion: 0.06
Nodes (47): HistoryContainerProps, NO_ROWS, ROWS, InterviewConfigFormProps, SectionCardProps, TYPE_ICONS, TYPE_OPTIONS, DASHBOARD_SAMPLE_SIZE (+39 more)

### Community 56 - "Feature: Voice Answers (speak an answer, review the transcript, send)"
Cohesion: 0.11
Nodes (17): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Voice Answers (speak an answer, review the transcript, send), Goal, Non-Functional (+9 more)

### Community 57 - "use-interview-turn.ts"
Cohesion: 0.21
Nodes (20): 4. How it works, Implementation Steps, Acceptance Criteria Traceability, CameraTile(), InterviewLobby(), EffectContext, finishSpeech(), handleSent() (+12 more)

### Community 58 - "InterviewLobby.tsx"
Cohesion: 0.19
Nodes (12): InterviewLobbyProps, LobbyLive, LobbyMicTest, LIVE_JOIN_LABEL, LOBBY_TIP, MIC_CHECK_MESSAGES, MIC_TEST_HEARD, MIC_TEST_LABEL (+4 more)

### Community 59 - "Implementation: Voice Answers"
Cohesion: 0.12
Nodes (16): 15. Manual end-to-end run (user), Baseline Failures, Completed Steps, Current Step, Deviations from Plan, Implementation: Voice Answers, Known Issues, Links (+8 more)

### Community 60 - "room.utils.ts"
Cohesion: 0.13
Nodes (28): Phase 2: Frontend (cuewise-fe), EMPTY_RECORDING_MESSAGE, INTERVIEWER_SLOW_LABEL, MIC_REQUIRED_MESSAGE, RECORDING_LIMIT_MESSAGE, ROOM_STATUS_LABELS, RoomEffect, RoomEvent (+20 more)

### Community 61 - "react"
Cohesion: 0.31
Nodes (4): class-variance-authority, cn, radix-ui, react

### Community 62 - "use-audio-recorder.ts"
Cohesion: 0.20
Nodes (16): 4. How it works, Affected Files & Patterns, AudioRecorderOptions, closeContext(), createLevelStore(), detectFormat(), detectLevelSupport(), noSubscription() (+8 more)

### Community 63 - "AuthFormContainer"
Cohesion: 0.15
Nodes (15): Data Fetching (TanStack Query), Completed Steps, Blockers & Resolutions, Implementation Plan: Interviews Setup UI (foundation), Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+7 more)

### Community 64 - "auth.routes.test.ts"
Cohesion: 0.18
Nodes (8): CREDENTIALS, get, post, PROFILE, ok(), cookieJar, nextHeadersMock, StoredCookie

### Community 65 - "vitest"
Cohesion: 0.15
Nodes (14): ref_node_url, @testing-library/react, vitest, useEndedSession(), activityWrapper(), AudioLevelFake, domError(), fakeMediaRecorder() (+6 more)

### Community 66 - "Implementation: Auth Session (cookie-based BFF)"
Cohesion: 0.14
Nodes (13): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Auth Session (cookie-based BFF), Known Issues, Links, Not verified automatically (manual browser check by the user), Open Questions (+5 more)

### Community 67 - "InterviewTitleBar.tsx"
Cohesion: 0.05
Nodes (38): Layout & UX Design, Baseline Failures, Changes Made, Current Step, Deviations from Plan, Follow-up: chat-assistant styling (after review), Follow-up: conversation title with a menu (after review), Follow-up: interview bar instead of the details panel (after review) (+30 more)

### Community 68 - "ResumeUploadCard.tsx"
Cohesion: 0.15
Nodes (17): ResumeUploadCardProps, PROFILE_ERROR_CODES, RESUME_ACCEPT, RESUME_EXTENSIONS, RESUME_FILE_MESSAGES, RESUME_MAX_BYTES, RESUME_PAGE_COPY, RESUME_PROFILE_COPY (+9 more)

### Community 69 - "Feature: Job description import (link and smart paste)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Job description import (link and smart paste), Functional, Goal (+6 more)

### Community 70 - "transcript.utils.test.ts"
Cohesion: 0.09
Nodes (27): Part A: Chat core (committed: c23b36f), Implementation Steps, INTERVIEWER_THINKING_LABELS, INTERVIEWER_WRAP_UP_LABEL, SILENCE_HINT, Reaction, appendAnswerTurn(), pickThinkingLabel() (+19 more)

### Community 71 - "DataTable"
Cohesion: 0.15
Nodes (22): Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview History Table Rework (TanStack Table v9, shared DataTable), Implementation Steps, Overview, Project Rules Applied, Ready to Implement, Requirements -> Implementation (+14 more)

### Community 72 - "interview-history-columns.tsx"
Cohesion: 0.29
Nodes (10): Blockers & Resolutions, RowAction(), column, interviewHistoryColumns, RowAction(), feedbackRoute(), feedbackStartRoute(), SESSION_STATUS_BADGE_VARIANTS (+2 more)

### Community 73 - "FeedbackResult.tsx"
Cohesion: 0.12
Nodes (25): Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), Badge(), badgeVariants, CriterionScore(), EvidenceQuote() (+17 more)

### Community 74 - "Implementation: Interview Answer Streaming (client support for the backend's SSE turn)"
Cohesion: 0.17
Nodes (11): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interview Answer Streaming (client support for the backend's SSE turn), Known Issues, Links, Open Questions, Skills Consulted During Implementation (+3 more)

### Community 75 - "Implementation Plan: Interview Room (frontend)"
Cohesion: 0.18
Nodes (12): Approaches Considered, Blockers & Resolutions, Implementation Plan: Interview Room (frontend), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+4 more)

### Community 76 - "InterviewRoom.tsx"
Cohesion: 0.10
Nodes (25): Rename map (done in Step 1, no behaviour change), Project Conventions, Known Issues, Avatar(), AvatarFallback(), Drawer(), DrawerContent(), DrawerHeader() (+17 more)

### Community 77 - "feedback.utils.test.ts"
Cohesion: 0.15
Nodes (17): axios, axiosErrorWith(), errorBody(), networkError(), emptyFeedback(), feedback(), feedbackQuestion(), assign (+9 more)

### Community 78 - "sidebar.tsx"
Cohesion: 0.10
Nodes (23): Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle(), Sidebar() (+15 more)

### Community 79 - "Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.14
Nodes (11): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open (+3 more)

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

### Community 84 - "resume/page.tsx"
Cohesion: 0.67
Nodes (3): ResumeContent(), ResumePage(), RESUME_ROUTE

### Community 85 - "apiClient"
Cohesion: 0.11
Nodes (16): zod, apiClient, LIVE_TOKEN_TIMEOUT_MS, SPEECH_TIMEOUT_MS, TRANSCRIBE_TIMEOUT_MS, liveTokenResponseSchema, transcriptionResponseSchema, liveService (+8 more)

### Community 86 - "RecentInterviewsCard.tsx"
Cohesion: 0.18
Nodes (33): next, AuthCardProps, COPY, Card(), CardAction(), CardContent(), CardDescription(), CardFooter() (+25 more)

### Community 87 - "Feature: Interview Room Polish (make the room feel like a video call)"
Cohesion: 0.12
Nodes (15): Acceptance Criteria, Blockers, Constraints, Decisions (from the spec grilling), Edge Cases, Feature: Interview Room Polish (make the room feel like a video call), Functional, Goal (+7 more)

### Community 88 - "breadcrumb.tsx"
Cohesion: 0.35
Nodes (9): Breadcrumb(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator(), Breadcrumbs(), BreadcrumbsProps (+1 more)

### Community 89 - "ActiveInterview.tsx"
Cohesion: 0.18
Nodes (14): sonner, ActiveInterviewProps, FinishedInterview(), LiveCall, LiveInterview(), retryNotice(), liveRateLimitedMessage(), MIC_TEST_SECONDS (+6 more)

### Community 90 - "Implementation Plan: Interview History Page (frontend)"
Cohesion: 0.18
Nodes (9): Blockers & Resolutions, Implementation Plan: Interview History Page (frontend), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Testing Strategy (+1 more)

### Community 91 - "Implementation: Job description import (link and smart paste)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made, Implementation: Job description import (link and smart paste), Known Issues, Links, Open Questions, Skills Consulted During Implementation, Status (+4 more)

### Community 92 - "lucide-react"
Cohesion: 0.16
Nodes (10): lucide-react, use-stick-to-bottom, ConversationContentProps, ConversationEmptyStateProps, ConversationProps, ConversationScrollButtonProps, PasswordInput(), Spinner() (+2 more)

### Community 93 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, start, test

### Community 94 - "LevelSource"
Cohesion: 0.35
Nodes (11): 3. When to use it, Deviations During Implementation, Implementation Steps, Completed Steps, Deviations from Plan, heardSpeech(), LevelSource, trackSilence() (+3 more)

### Community 95 - "Learn: a dashboard built from list endpoints"
Cohesion: 0.20
Nodes (9): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open (+1 more)

### Community 96 - "profile.queries.ts"
Cohesion: 0.22
Nodes (8): RESUME_UPLOAD_UNCONFIRMED_MESSAGE, profileKeys, Profile, ProfileProject, ProfileRole, ResumeUploadErrorResult, ResumeUploadFormValues, ResumeUploadNotice

### Community 97 - "job-import.utils.test.ts"
Cohesion: 0.09
Nodes (36): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+28 more)

### Community 98 - "RadioGroupField.tsx"
Cohesion: 0.21
Nodes (12): Architecture & Design, FieldTitle(), RadioGroup(), RadioGroupItem(), Slider(), LAYOUT, OPTION, RadioGroupField() (+4 more)

### Community 99 - "useMutationCallbacks"
Cohesion: 0.08
Nodes (35): Security & Auth, Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: App Sidebar (shared shell for user and admin), Implementation Steps, Overview, Project Rules Applied (+27 more)

### Community 100 - "@tanstack/react-query"
Cohesion: 0.19
Nodes (10): next-themes, @tanstack/react-query, RootLayout(), Providers(), ProvidersProps, makeQueryClient(), shouldRetry(), AppToaster() (+2 more)

### Community 101 - "Feature: Dashboard Overview (Tier 1)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Dashboard Overview (Tier 1), Functional, Goal, Non-Functional (+5 more)

### Community 102 - "Implementation Plan: Résumé profile and résumé-aware interviews"
Cohesion: 0.20
Nodes (9): Architecture & Design, Blockers & Resolutions, Implementation Plan: Résumé profile and résumé-aware interviews, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Testing Strategy (+1 more)

### Community 104 - "lib/media.ts"
Cohesion: 0.29
Nodes (7): DEVICE_ERROR_MESSAGES, RECORDING_FORMATS, SILENCE_LEVEL, SILENCE_MS, silenceStart, SilenceState, SOUND_MS

### Community 105 - "DataTableColumnHeader.tsx"
Cohesion: 0.47
Nodes (4): Deviations from Plan, @tanstack/react-table, DataTableFeatures, DataTableColumnHeaderProps

### Community 106 - "Learn: Interview room polish (a call-like room, a mic you can trust)"
Cohesion: 0.22
Nodes (8): 1. Why it exists, 2. What it is, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open, Learn: Interview room polish (a call-like room, a mic you can trust)

### Community 107 - "app/layout.tsx"
Cohesion: 0.38
Nodes (5): src_app_globals, metadata, viewport, inter, roboto_slab

### Community 108 - "history/page.tsx"
Cohesion: 0.53
Nodes (5): HistoryContent(), HistoryPage(), HistoryPageProps, InterviewHistorySkeleton(), parseHistoryParams()

### Community 109 - "FeedbackStateMessage.tsx"
Cohesion: 0.14
Nodes (13): InterviewMessageCardProps, InterviewNotFoundCardProps, ALERTS, FeedbackMessageKind, FeedbackStateMessage(), FeedbackStateMessageProps, ICONS, linkButton() (+5 more)

### Community 110 - "(app)/page.tsx"
Cohesion: 0.83
Nodes (3): DashboardFallback(), Home(), HomeContent()

### Community 112 - "isNoResponseError"
Cohesion: 0.18
Nodes (15): Project Conventions, Skills Consulted, Part B: Robustness, Completed Steps, Known Issues, Part B: Robustness, Review, useWarnBeforeUnload() (+7 more)

### Community 115 - "use-interview-turn.test.tsx"
Cohesion: 0.22
Nodes (7): SendResult, SpeechOutcome, CLIP, deferred(), fakes(), QUESTION, renderTurn()

## Knowledge Gaps
- **777 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+772 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 918 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `AppSidebar.tsx`, `RoomControls.tsx`, `InterviewConfigForm`, `AuthCard`, `voice.utils.test.ts`, `SelectField.tsx`, `feedback/page.tsx`, `Button`, `LiveCall.tsx`, `ResumeContainer.tsx`, `live.utils.test.ts`, `history.utils.ts`, `Completed Steps`, `feedback.utils.ts`, `InterviewsContainer`, `interviews.queries.ts`, `current-user.server.ts`, `DashboardContainer.test.tsx`, `Implementation Plan: Interview Room Polish`, `interviews/constants.ts`, `use-interview-turn.ts`, `InterviewLobby.tsx`, `use-audio-recorder.ts`, `vitest`, `InterviewTitleBar.tsx`, `transcript.utils.test.ts`, `DataTable`, `FeedbackResult.tsx`, `InterviewRoom.tsx`, `sidebar.tsx`, `resume/page.tsx`, `RecentInterviewsCard.tsx`, `breadcrumb.tsx`, `ActiveInterview.tsx`, `lucide-react`, `job-import.utils.test.ts`, `RadioGroupField.tsx`, `useMutationCallbacks`, `@tanstack/react-query`, `history/page.tsx`, `FeedbackStateMessage.tsx`, `(app)/page.tsx`, `isNoResponseError`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Why does `useMutationCallbacks()` connect `useMutationCallbacks` to `InterviewConfigForm`, `Part A: Chat core`, `voice.utils.test.ts`, `Implementation Steps`, `Cuewise FE — Project Instructions`, `Implementation Plan: Interviews Answer Flow`, `auth.types.ts`, `status`, `GET`, `Button`, `ResumeContainer.tsx`, `Completed Steps`, `feedback.utils.ts`, `InterviewsContainer`, `interviews.queries.ts`, `Implementation Steps`, `Implementation Plan: Voice Answers`, `parseApiError`, `Feature: Voice Answers (speak an answer, review the transcript, send)`, `use-audio-recorder.ts`, `AuthFormContainer`, `Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)`, `Implementation: Job description import (link and smart paste)`, `isNoResponseError`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Why does `Button()` connect `Button` to `RoomControls.tsx`, `InterviewConfigForm`, `Part A: Chat core`, `AuthCard`, `Implementation Steps`, `SelectField.tsx`, `auth.types.ts`, `feedback/page.tsx`, `LiveCall.tsx`, `ResumeContainer.tsx`, `InterviewsContainer`, `DashboardContainer.test.tsx`, `parseApiError`, `interviews/constants.ts`, `use-interview-turn.ts`, `InterviewLobby.tsx`, `InterviewTitleBar.tsx`, `DataTable`, `interview-history-columns.tsx`, `FeedbackResult.tsx`, `InterviewRoom.tsx`, `sidebar.tsx`, `RecentInterviewsCard.tsx`, `ActiveInterview.tsx`, `lucide-react`, `InterviewClosingCard.tsx`, `DataTableColumnHeader.tsx`, `FeedbackStateMessage.tsx`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `Button()` (e.g. with `Implementation Steps` and `Project Conventions`) actually correct?**
  _`Button()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Are the 45 inferred relationships involving `useMutationCallbacks()` (e.g. with `Architecture: Modular, Feature-Driven` and `Data Fetching (TanStack Query)`) actually correct?**
  _`useMutationCallbacks()` has 45 INFERRED edges - model-reasoned connections that need verification._
- **Are the 53 inferred relationships involving `Completed Steps` (e.g. with `ActiveInterview()` and `FinishedInterview()`) actually correct?**
  _`Completed Steps` has 53 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _777 weakly-connected nodes found - possible documentation gaps or missing edges._