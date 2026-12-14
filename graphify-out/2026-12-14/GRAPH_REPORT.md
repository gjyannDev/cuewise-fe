# Graph Report - cuewise-fe  (2026-12-13)

## Corpus Check
- 341 files · ~245,619 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .css 1)

## Summary
- 2508 nodes · 7122 edges · 122 communities (120 shown, 2 thin omitted)
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 1161 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5628ea34`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- compilerOptions
- package.json
- interviews.ts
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
- use-interview-voice.ts
- Implementation Plan: Auth Session (cookie-based BFF)
- SelectField.tsx
- interviews/constants.ts
- job-import.utils.test.ts
- AppSidebar.tsx
- Feature: App Sidebar (shared shell for user and admin)
- signin/page.tsx
- Implementation: Interviews Setup UI (foundation)
- feedback/page.tsx
- InterviewRoom.test.tsx
- Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)
- Feature: Interview Answer Streaming (client support for the backend's SSE turn)
- sidebar.types.ts
- devDependencies
- Feature: Interview Room (a voice interview, styled like a video call)
- Implementation: Dashboard Overview (Tier 1)
- Implementation Steps
- Cuewise FE — Project Instructions
- Feature: Interview Follow-up Questions (client support)
- ResumeContainer.tsx
- status
- live.utils.ts
- history.utils.ts
- Implementation: Interview Room (frontend)
- [...path]/route.ts
- done
- useMutationCallbacks
- Implementation: App Sidebar (shared shell for user and admin)
- Implementation: Interviews Answer Flow
- InterviewMessageCard
- Implementation: Résumé profile and résumé-aware interviews
- interviews.queries.test.tsx
- room.utils.ts
- next
- live.services.ts
- DashboardContainer
- getInterviewStep
- Implementation Plan: Interview Room Polish
- Implementation Plan: Voice Answers
- interviews.services.ts
- LiveCallScreen.tsx
- Feature: Voice Answers (speak an answer, review the transcript, send)
- Implementation: Interviews Chat Layout
- InterviewLobby.tsx
- Implementation: Voice Answers
- Completed Steps
- RoomFrame
- auth.types.ts
- app/layout.tsx
- feedback.utils.ts
- use-audio-recorder.test.tsx
- Implementation: Auth Session (cookie-based BFF)
- ResumeProfileView.tsx
- ResumeUploadCard.tsx
- Feature: Job description import (link and smart paste)
- interviews.queries.ts
- DataTable
- RecentInterviewsCard.tsx
- FeedbackResult.tsx
- Feature: Interview Feedback Screen (frontend)
- Implementation Plan: Interview Room (frontend)
- ActiveInterview.tsx
- voice.utils.test.ts
- sidebar.tsx
- Learn: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)
- Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)
- eslint.config.mjs
- use-interview-turn.test.tsx
- Implementation: Interview Room Polish
- Implementation: Interview Feedback Screen (frontend)
- api.helper.ts
- use-interview-feedback.ts
- Feature: Interview Room Polish (make the room feel like a video call)
- breadcrumb.tsx
- isNoResponseError
- Implementation Plan: Interview History Page (frontend)
- Learn: Showing a slow, stored AI result (the interview feedback screen)
- field.tsx
- scripts
- InterviewTitleBar
- voice.services.ts
- profile.queries.ts
- Implementation Steps
- RadioGroupField.tsx
- requireUser
- InterviewsContainer
- Feature: Dashboard Overview (Tier 1)
- Implementation Plan: Résumé profile and résumé-aware interviews
- CustomInterviewForm.test.tsx
- HistoryContainer.tsx
- AppShell
- Implementation Plan: Interview Follow-up Questions (client support)
- Implementation: Interview Follow-up Questions (client support)
- Implementation Plan: Interview Feedback Screen (frontend)
- FeedbackStateMessage.tsx
- Button
- vitest
- GET
- custom.utils.ts
- Implementation Steps
- lib/media.ts
- DataTableColumnHeader.tsx
- react
- formatQuestionPosition
- avatar.tsx
- FeedbackGenerating.tsx
- useIsMobile

## God Nodes (most connected - your core abstractions)
1. `react` - 117 edges
2. `Button()` - 79 edges
3. `vitest` - 71 edges
4. `useMutationCallbacks()` - 64 edges
5. `Completed Steps` - 55 edges
6. `lucide-react` - 46 edges
7. `InterviewsContainer()` - 46 edges
8. `parseApiError()` - 45 edges
9. `requireUser()` - 43 edges
10. `Implementation Steps` - 37 edges

## Surprising Connections (you probably didn't know these)
- `Deviations from Plan` --references--> `ActiveInterview()`  [INFERRED]
  docs/features/interviews-answer-flow/task.md → src/app/(app)/interviews/_components/ActiveInterview.tsx
- `Blockers & Resolutions` --references--> `InterviewsContainer()`  [INFERRED]
  docs/features/interview-history/plan-v1.md → src/app/(app)/interviews/_components/InterviewsContainer.tsx
- `Architecture & Design` --references--> `AuthForm()`  [INFERRED]
  docs/features/auth-session/plan.md → src/app/(auth)/_components/AuthForm.tsx
- `Overview` --references--> `AuthForm()`  [INFERRED]
  docs/features/auth-session/plan.md → src/app/(auth)/_components/AuthForm.tsx
- `UX Requirements` --references--> `Progress()`  [INFERRED]
  docs/features/dashboard-overview/spec.md → src/components/ui/progress.tsx

## Import Cycles
- None detected.

## Communities (122 total, 2 thin omitted)

### Community 0 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 1 - "package.json"
Cohesion: 0.13
Nodes (14): name, private, version, happy-dom, react-dom, shadcn, tailwindcss, @tailwindcss/turbopack (+6 more)

### Community 2 - "interviews.ts"
Cohesion: 0.16
Nodes (15): abandoned, completed, feedbackRefetch, inProgress, Overview, emptyFeedback(), feedback(), FEEDBACK_ID (+7 more)

### Community 3 - "components.json"
Cohesion: 0.09
Nodes (22): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+14 more)

### Community 4 - "Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.13
Nodes (15): Overview, Acceptance Criteria, Blockers, Edge Cases, Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d), Functional, Goal, Non-Functional (+7 more)

### Community 5 - "RoomControlBar.tsx"
Cohesion: 0.11
Nodes (24): radix-ui, Kbd(), KbdGroup(), Popover(), PopoverContent(), PopoverTitle(), PopoverTrigger(), Spinner() (+16 more)

### Community 6 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, axios, class-variance-authority, cn, @hookform/resolvers, livekit-client, @livekit/components-react, lucide-react (+16 more)

### Community 7 - "Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)"
Cohesion: 0.13
Nodes (14): Baseline Failures, Completed Steps, Earlier build (v1, summarized), Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable), Known Issues, Links, Skills Consulted During Implementation, Status (+6 more)

### Community 8 - "interviews.types.ts"
Cohesion: 0.10
Nodes (20): Phase 2: Frontend (cuewise-fe), FEEDBACK_CRITERIA, SESSION_STATUSES, interviewListItemSchema, interviewTypeSchema, jobTextRequestSchema, levelSchema, roleSchema (+12 more)

### Community 9 - "auth-session.ts"
Cohesion: 0.14
Nodes (28): Project Conventions, Deviations recorded during /implement, handleSubmit(), ACCESS_TOKEN_COOKIE, authRouteHref(), canRoleAccessRoute(), getRoleLandingRoute(), isPublicAuthRoute() (+20 more)

### Community 10 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 12 - "Part A: Chat core"
Cohesion: 0.10
Nodes (34): Affected Files & Patterns, Deviations from Plan, Completed Steps, Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interviews Chat Layout, Implementation Steps (+26 more)

### Community 13 - "CustomInterviewForm.tsx"
Cohesion: 0.20
Nodes (24): Layout & UX Design, AuthCard(), AuthCardProps, COPY, SignUpContent(), SignUpPage(), SignUpPageProps, Card() (+16 more)

### Community 14 - "use-interview-voice.ts"
Cohesion: 0.33
Nodes (9): PlaybackEnd, useAudioPlayer(), clipKey(), useInterviewVoice(), TranscribeVariables, useSpeechClip(), useTranscribeAnswerMutation(), InterviewerLine (+1 more)

### Community 15 - "Implementation Plan: Auth Session (cookie-based BFF)"
Cohesion: 0.18
Nodes (10): Architecture & Design, Blockers & Resolutions, Deviations recorded at /implement start (project CLAUDE.md, added after planning), Implementation Plan: Auth Session (cookie-based BFF), Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+2 more)

### Community 16 - "SelectField.tsx"
Cohesion: 0.18
Nodes (22): Label(), Select(), SelectContent(), SelectGroup(), SelectItem(), SelectScrollDownButton(), SelectScrollUpButton(), SelectTrigger() (+14 more)

### Community 17 - "interviews/constants.ts"
Cohesion: 0.04
Nodes (69): InterviewConfigFormProps, TYPE_ICONS, TYPE_OPTIONS, ANSWER_MAX_LENGTH, DASHBOARD_COMPLETED_PARAMS, DASHBOARD_RECENT_PARAMS, DASHBOARD_SAMPLE_SIZE, DEFAULT_START_VALUES (+61 more)

### Community 18 - "job-import.utils.test.ts"
Cohesion: 0.13
Nodes (16): GENERIC_ERROR_MESSAGE, JOB_DESCRIPTION_MAX_LENGTH, JOB_IMPORT_FAILED_MESSAGE, JOB_IMPORT_REPLACED_MESSAGE, JOB_PASTE_MAX_CHARS, JOB_TEXT_ERROR_CODE, JOB_URL_ERROR_CODES, JOB_URL_MAX_LENGTH (+8 more)

### Community 19 - "AppSidebar.tsx"
Cohesion: 0.20
Nodes (18): SidebarContent(), SidebarFooter(), SidebarGroup(), SidebarGroupContent(), SidebarGroupLabel(), SidebarHeader(), SidebarMenu(), SidebarMenuButton() (+10 more)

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
Cohesion: 0.24
Nodes (13): FeedbackContainer(), FeedbackContainerProps, FeedbackContent(), FeedbackPage(), FeedbackPageProps, InterviewNotFoundCard(), InterviewNotFoundCardProps, FeedbackGenerating() (+5 more)

### Community 24 - "InterviewRoom.test.tsx"
Cohesion: 0.25
Nodes (6): SILENCE_HINT, items, level, line(), renderRoom(), session

### Community 25 - "Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator), Functional, Goal, Non-Functional (+5 more)

### Community 26 - "Feature: Interview Answer Streaming (client support for the backend's SSE turn)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Answer Streaming (client support for the backend's SSE turn), Functional, Goal, Non-Functional (+6 more)

### Community 27 - "sidebar.types.ts"
Cohesion: 0.20
Nodes (11): Deviations During Implementation, AppHeaderTitle(), AppHeaderTitleProps, NavItem, NavSection, SidebarConfig, SidebarUser, findActiveNavItem() (+3 more)

### Community 28 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, eslint-config-next, happy-dom, tailwindcss, @tailwindcss/turbopack, @testing-library/react, @types/node (+4 more)

### Community 29 - "Feature: Interview Room (a voice interview, styled like a video call)"
Cohesion: 0.09
Nodes (21): Acceptance Criteria, API Contract (shared by both repos; the single source of truth), Blockers, Constraints, Decisions, Edge Cases, Feature: Interview Room (a voice interview, styled like a video call), Goal (+13 more)

### Community 30 - "Implementation: Dashboard Overview (Tier 1)"
Cohesion: 0.12
Nodes (16): 6. Container tests and final checks, Baseline Failures, Changes Made, Completed Steps, Current Step, Deviations from Plan, Implementation: Dashboard Overview (Tier 1), Known Issues (+8 more)

### Community 31 - "Implementation Steps"
Cohesion: 0.13
Nodes (33): Forms, Affected Files & Patterns, Implementation Steps, Acceptance Criteria, Functional, Project Conventions, User Flow, Known Issues (+25 more)

### Community 32 - "Cuewise FE — Project Instructions"
Cohesion: 0.12
Nodes (15): About the Project, AI Features (UI side), Common Commands, Components, Cuewise FE — Project Instructions, Don'ts, Git Rules (STRICT), Security & Auth (+7 more)

### Community 33 - "Feature: Interview Follow-up Questions (client support)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Follow-up Questions (client support), Functional, Goal, Non-Functional (+6 more)

### Community 34 - "ResumeContainer.tsx"
Cohesion: 0.16
Nodes (20): 4. How it works, Implementation Steps, Project Rules Applied, Deviations from Plan, ResumeContainer(), handleUpload(), ResumeContent(), ResumePage() (+12 more)

### Community 35 - "status"
Cohesion: 0.12
Nodes (16): Blockers & Resolutions, Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview History Page (frontend), Functional, Goal (+8 more)

### Community 36 - "live.utils.ts"
Cohesion: 0.06
Nodes (54): Debug Log, livekit-client, @livekit/components-react, CallBody(), CallBodyProps, LiveCall(), LiveCallProps, LIVE_AGENT_JOINED_LABEL (+46 more)

### Community 37 - "history.utils.ts"
Cohesion: 0.22
Nodes (17): Testing Strategy, Changes Made, HISTORY_DEFAULT_PARAMS, InterviewHistoryTableOptions, useInterviewHistoryTable(), historyOrderParamSchema, historyPageParamSchema, historySizeParamSchema (+9 more)

### Community 38 - "Implementation: Interview Room (frontend)"
Cohesion: 0.10
Nodes (19): Baseline Failures, Changes Made, Check results, Current Step, Debug Log, Deviations from Plan, Done: ready for `/review-feature`, Fixes applied (2026-11-16, user selected R1, R2, R5) (+11 more)

### Community 39 - "[...path]/route.ts"
Cohesion: 0.05
Nodes (34): Step 12: Components (`ChatThread.tsx`, `ChatMessage.tsx`, `InterviewChat.tsx`, `ActiveInterview.tsx`), Step 2: The SSE parser (`src/lib/api/sse.ts`), Trade-offs & Rationale, forward(), ForwardContext, isStreaming(), isTextual(), OWNED_BY_NEXT (+26 more)

### Community 40 - "done"
Cohesion: 0.11
Nodes (26): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Answer Streaming (client support for the backend's SSE turn), Implementation Steps, Overview, Project Rules Applied, Ready to Implement (+18 more)

### Community 41 - "useMutationCallbacks"
Cohesion: 0.08
Nodes (34): Data Fetching (TanStack Query), Completed Steps, Project Conventions, Architecture & Design, Blockers & Resolutions, Deviations found during implementation (2026-11-13), Implementation Plan: Job description import (link and smart paste), Overview (+26 more)

### Community 42 - "Implementation: App Sidebar (shared shell for user and admin)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made (uncommitted, for the user to review), Implementation: App Sidebar (shared shell for user and admin), Known Issues, Links, Open Questions, Skills Consulted During Implementation, Status (+4 more)

### Community 43 - "Implementation: Interviews Answer Flow"
Cohesion: 0.14
Nodes (13): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interviews Answer Flow, Known Issues, Links, Open Questions, Skills Consulted During Implementation (+5 more)

### Community 44 - "InterviewMessageCard"
Cohesion: 0.17
Nodes (15): Affected Files & Patterns, Approaches Considered, Blockers & Resolutions, Implementation Plan: Dashboard Overview (Tier 1), Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+7 more)

### Community 45 - "Implementation: Résumé profile and résumé-aware interviews"
Cohesion: 0.12
Nodes (16): Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log, Done, Implementation: Résumé profile and résumé-aware interviews, Known Issues (+8 more)

### Community 46 - "interviews.queries.test.tsx"
Cohesion: 0.12
Nodes (18): Affected Files & Patterns, @tanstack/react-query, interviewKeys, useInterviewMessagesQuery(), useInterviewQuery(), useRefreshInterview(), IN_PROGRESS, interviewOf() (+10 more)

### Community 47 - "room.utils.ts"
Cohesion: 0.14
Nodes (26): Phase 2: Frontend (cuewise-fe), Findings, INTERVIEWER_SLOW_LABEL, MIC_REQUIRED_MESSAGE, RoomEvent, RoomPhase, RoomState, afterSpeech() (+18 more)

### Community 48 - "next"
Cohesion: 0.15
Nodes (22): nextConfig, next, ref_server_only, POST(), POST(), POST(), ApiErrorBody, axios (+14 more)

### Community 49 - "live.services.ts"
Cohesion: 0.31
Nodes (6): LIVE_TOKEN_TIMEOUT_MS, liveTokenResponseSchema, liveService, LiveToken, post, TOKEN

### Community 50 - "DashboardContainer"
Cohesion: 0.15
Nodes (24): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+16 more)

### Community 51 - "getInterviewStep"
Cohesion: 0.14
Nodes (15): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Notes (deviations found while building), Implementation Plan: Interviews Answer Flow, Layout & UX Design, Overview, Project Rules Applied (+7 more)

### Community 52 - "Implementation Plan: Interview Room Polish"
Cohesion: 0.15
Nodes (14): Affected Files & Patterns, Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Room Polish, Overview, Project Rules Applied, Ready to Implement (+6 more)

### Community 53 - "Implementation Plan: Voice Answers"
Cohesion: 0.14
Nodes (13): Architecture & Design, Blockers & Resolutions, Implementation Plan: Voice Answers, Implementation Steps, Overview, Phase 0: Spike (no product code), Phase 1: Backend (cuewise-be), Project Rules Applied (+5 more)

### Community 54 - "interviews.services.ts"
Cohesion: 0.07
Nodes (32): Architecture: Modular, Feature-Driven, Step 3: Shared fetch error types (`src/lib/config/api.helper.ts`), Step 6: The service (`modules/interviews/services/interviews.services.ts`), Step 7: The outcome mapping (`modules/interviews/utils/get-answer-error-result.ts`), Baseline Failures, Changes Made, Completed Steps, Implementation: Interview Answer Streaming (client support for the backend's SSE turn) (+24 more)

### Community 55 - "LiveCallScreen.tsx"
Cohesion: 0.16
Nodes (15): LiveCallScreen(), LiveCallScreenProps, LIVE_BACK_LABEL, LIVE_CAPTION_SPEAKERS, LIVE_CAPTIONS_EMPTY, LIVE_CAPTIONS_LABEL, LIVE_ENDED_COPY, LIVE_FALLBACK_LABEL (+7 more)

### Community 56 - "Feature: Voice Answers (speak an answer, review the transcript, send)"
Cohesion: 0.11
Nodes (17): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Voice Answers (speak an answer, review the transcript, send), Goal, Non-Functional (+9 more)

### Community 57 - "Implementation: Interviews Chat Layout"
Cohesion: 0.12
Nodes (15): Baseline Failures, Changes Made, Current Step, Follow-up: chat-assistant styling (after review), Follow-up: interview bar instead of the details panel (after review), Implementation: Interviews Chat Layout, Known Issues, Links (+7 more)

### Community 58 - "InterviewLobby.tsx"
Cohesion: 0.17
Nodes (15): InterviewLobby(), InterviewLobbyProps, LobbyLive, LobbyMicTest, LIVE_HEADPHONES_NOTE, LIVE_JOIN_LABEL, LOBBY_TIP, MIC_CHECK_MESSAGES (+7 more)

### Community 59 - "Implementation: Voice Answers"
Cohesion: 0.12
Nodes (16): 15. Manual end-to-end run (user), Baseline Failures, Completed Steps, Current Step, Deviations from Plan, Implementation: Voice Answers, Known Issues, Links (+8 more)

### Community 60 - "Completed Steps"
Cohesion: 0.11
Nodes (43): 4. How it works, 5. What can go wrong, Architecture & Design, Implementation Steps, Rename map (done in Step 1, no behaviour change), Testing Strategy, Project Conventions, Acceptance Criteria Traceability (+35 more)

### Community 61 - "RoomFrame"
Cohesion: 0.18
Nodes (9): vaul, DrawerContent(), DrawerHeader(), DrawerOverlay(), DrawerPortal(), DrawerTitle(), RoomFrame(), renderFrame() (+1 more)

### Community 62 - "auth.types.ts"
Cohesion: 0.12
Nodes (20): AuthedShellProps, authCredentialsSchema, authFormSchemas, authSearchParamsSchema, backendTokenSchema, currentProfileSchema, email, roleSchema (+12 more)

### Community 63 - "app/layout.tsx"
Cohesion: 0.16
Nodes (12): next-themes, src_app_globals, metadata, RootLayout(), viewport, Providers(), ProvidersProps, inter (+4 more)

### Community 64 - "feedback.utils.ts"
Cohesion: 0.16
Nodes (14): 6. Try it yourself, Implementation Steps, CRITERION_LABELS, FEEDBACK_ERROR_CODES, FEEDBACK_START_VALUE, Criterion, FeedbackErrorResult, FeedbackQuestion (+6 more)

### Community 65 - "use-audio-recorder.test.tsx"
Cohesion: 0.24
Nodes (9): AudioLevelFake, domError(), fakeMediaRecorder(), fakeStream(), fakeTrack, installAudioLevelFake(), installMediaFakes(), MediaFakes (+1 more)

### Community 66 - "Implementation: Auth Session (cookie-based BFF)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Auth Session (cookie-based BFF), Links, Not verified automatically (manual browser check by the user), Open Questions, Skills Consulted During Implementation (+4 more)

### Community 67 - "ResumeProfileView.tsx"
Cohesion: 0.29
Nodes (18): Deviations from Plan, Dialog(), DialogClose(), DialogContent(), DialogDescription(), DialogFooter(), DialogHeader(), DialogOverlay() (+10 more)

### Community 68 - "ResumeUploadCard.tsx"
Cohesion: 0.15
Nodes (18): zod, ResumeUploadCardProps, RESUME_ACCEPT, RESUME_EXTENSIONS, RESUME_FILE_MESSAGES, RESUME_MAX_BYTES, RESUME_PROVIDER_NOTICE, RESUME_UPLOAD_UNCONFIRMED_MESSAGE (+10 more)

### Community 69 - "Feature: Job description import (link and smart paste)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Job description import (link and smart paste), Functional, Goal (+6 more)

### Community 70 - "interviews.queries.ts"
Cohesion: 0.09
Nodes (33): Implementation Steps, Step 8: The live-turn reducer (`modules/interviews/utils/reduce-answer-stream.ts`), Part A: Chat core (committed: c23b36f), Implementation Steps, INTERVIEWER_THINKING_LABELS, INTERVIEWER_WRAP_UP_LABEL, reduceTurn(), TurnAction (+25 more)

### Community 71 - "DataTable"
Cohesion: 0.16
Nodes (20): Architecture & Design, Implementation Plan: Interview History Table Rework (TanStack Table v9, shared DataTable), Overview, Project Rules Applied, Ready to Implement, Requirements -> Implementation, Skills Consulted, Trade-offs & Rationale (+12 more)

### Community 72 - "RecentInterviewsCard.tsx"
Cohesion: 0.13
Nodes (30): CardAction(), FeedbackSnapshotCard(), RecentInterviewsCard(), RecentInterviewsCardProps, RowAction(), ROWS, column, interviewHistoryColumns (+22 more)

### Community 73 - "FeedbackResult.tsx"
Cohesion: 0.12
Nodes (26): Architecture & Design, Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), Badge(), badgeVariants, Progress() (+18 more)

### Community 74 - "Feature: Interview Feedback Screen (frontend)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Feedback Screen (frontend), Functional, Goal, Non-Functional (+5 more)

### Community 75 - "Implementation Plan: Interview Room (frontend)"
Cohesion: 0.22
Nodes (10): Approaches Considered, Blockers & Resolutions, Implementation Plan: Interview Room (frontend), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+2 more)

### Community 76 - "ActiveInterview.tsx"
Cohesion: 0.14
Nodes (20): Skills Consulted During Implementation, ActiveInterview(), ActiveInterviewProps, FinishedInterview(), LiveCall, LiveInterview(), retryNotice(), useCamera() (+12 more)

### Community 77 - "voice.utils.test.ts"
Cohesion: 0.10
Nodes (25): Affected Files & Patterns, RECORDING_FAILED_MESSAGE, RESYNC_ERROR_CODES, SPEECH_RATE_LIMITED_MESSAGE, SPEECH_UNAVAILABLE_MESSAGE, TRANSCRIPTION_ERROR_MESSAGES, TRANSCRIPTION_UNAVAILABLE_MESSAGE, SpeechErrorResult (+17 more)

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

### Community 82 - "use-interview-turn.test.tsx"
Cohesion: 0.19
Nodes (7): activityWrapper(), REACTION, CLIP, deferred(), fakes(), QUESTION, renderTurn()

### Community 83 - "Implementation: Interview Room Polish"
Cohesion: 0.13
Nodes (14): Baseline Failures, Browser Audit (2026-11-16, Chrome, desktop 1736 px and a 360 px iframe), Changes Made, Debug Log, Implementation: Interview Room Polish, Known Issues, Links, Open Questions (+6 more)

### Community 84 - "Implementation: Interview Feedback Screen (frontend)"
Cohesion: 0.12
Nodes (15): 8. Verify and close: manual run of EC1-EC30 with cuewise-be running, Baseline Failures, Changes Made, Completed Steps, Current Step, Implementation: Interview Feedback Screen (frontend), Known Issues, Links (+7 more)

### Community 85 - "api.helper.ts"
Cohesion: 0.12
Nodes (16): axios, ApiError, apiErrorBodySchema, conflictDetailsSchema, isSessionErrorCode(), NormalizedError, normalizeError(), responseOf() (+8 more)

### Community 86 - "use-interview-feedback.ts"
Cohesion: 0.26
Nodes (10): 8. Check your understanding, Testing Strategy, Affected Files & Patterns, FEEDBACK_RATE_LIMIT_MESSAGE, FEEDBACK_STALL_MS, useInterviewFeedback(), startGeneration(), useGenerateFeedbackMutation() (+2 more)

### Community 87 - "Feature: Interview Room Polish (make the room feel like a video call)"
Cohesion: 0.12
Nodes (15): Acceptance Criteria, Blockers, Constraints, Decisions (from the spec grilling), Edge Cases, Feature: Interview Room Polish (make the room feel like a video call), Functional, Goal (+7 more)

### Community 88 - "breadcrumb.tsx"
Cohesion: 0.35
Nodes (9): Breadcrumb(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator(), Breadcrumbs(), BreadcrumbsProps (+1 more)

### Community 89 - "isNoResponseError"
Cohesion: 0.27
Nodes (12): CustomInterviewContainer(), handleStart(), isNoResponseError(), interviewSessionRoute(), START_TIMEOUT_MESSAGE, useStartCustomInterviewMutation(), getCustomStartErrorResult(), mutateAsync (+4 more)

### Community 90 - "Implementation Plan: Interview History Page (frontend)"
Cohesion: 0.20
Nodes (8): Blockers & Resolutions, Implementation Plan: Interview History Page (frontend), Overview, Project Rules Applied, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Trade-offs & Rationale

### Community 91 - "Learn: Showing a slow, stored AI result (the interview feedback screen)"
Cohesion: 0.18
Nodes (9): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 7. What surprised me, 9. Go deeper / Still open, Learn: Showing a slow, stored AI result (the interview feedback screen) (+1 more)

### Community 92 - "field.tsx"
Cohesion: 0.11
Nodes (30): Skills Consulted During Implementation, cn, react-hook-form, Checkbox(), Field(), FieldDescription(), FieldError(), FieldLabel() (+22 more)

### Community 93 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, start, test

### Community 94 - "InterviewTitleBar"
Cohesion: 0.13
Nodes (10): Layout & UX Design, Follow-up: conversation title with a menu (after review), Completed Steps, DropdownMenu(), DropdownMenuContent(), DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuSeparator() (+2 more)

### Community 95 - "voice.services.ts"
Cohesion: 0.31
Nodes (7): SPEECH_TIMEOUT_MS, TRANSCRIBE_TIMEOUT_MS, transcriptionResponseSchema, SPEECH_ROUTE, voiceService, downloadBlob, post

### Community 96 - "profile.queries.ts"
Cohesion: 0.17
Nodes (10): 8. Check your understanding, Test Cases, PROFILE_ERROR_CODES, RESUME_UPLOAD_TIMEOUT_MS, profileKeys, profileService, Profile, get (+2 more)

### Community 97 - "Implementation Steps"
Cohesion: 0.09
Nodes (34): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+26 more)

### Community 98 - "RadioGroupField.tsx"
Cohesion: 0.33
Nodes (7): RadioGroup(), RadioGroupItem(), LAYOUT, OPTION, RadioGroupField(), RadioGroupFieldProps, RadioOption

### Community 99 - "requireUser"
Cohesion: 0.09
Nodes (31): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: App Sidebar (shared shell for user and admin), Implementation Steps, Overview, Project Rules Applied, Ready to Implement (+23 more)

### Community 100 - "InterviewsContainer"
Cohesion: 0.10
Nodes (26): Project Conventions, Implementation Steps, InterviewsContainer(), handleStart(), InterviewsContainerProps, ActionMode, BuildCallbackEffects, getErrorMessage() (+18 more)

### Community 101 - "Feature: Dashboard Overview (Tier 1)"
Cohesion: 0.15
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Dashboard Overview (Tier 1), Functional, Goal, Non-Functional (+6 more)

### Community 102 - "Implementation Plan: Résumé profile and résumé-aware interviews"
Cohesion: 0.20
Nodes (9): Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Résumé profile and résumé-aware interviews, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Testing Strategy (+1 more)

### Community 103 - "CustomInterviewForm.test.tsx"
Cohesion: 0.33
Nodes (4): OnSubmit, questionsBox(), renderForm(), type()

### Community 104 - "HistoryContainer.tsx"
Cohesion: 0.12
Nodes (22): Architecture & Design, HistoryContainer(), HistoryContainerProps, NO_ROWS, HistoryContent(), HistoryPage(), HistoryPageProps, InterviewHistorySkeleton() (+14 more)

### Community 105 - "AppShell"
Cohesion: 0.32
Nodes (9): SidebarInset(), SidebarProvider(), SidebarRail(), SidebarTrigger(), useSidebar(), useRoomSidebar(), AppShell(), AppShellProps (+1 more)

### Community 106 - "Implementation Plan: Interview Follow-up Questions (client support)"
Cohesion: 0.18
Nodes (10): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Follow-up Questions (client support), Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation (+2 more)

### Community 107 - "Implementation: Interview Follow-up Questions (client support)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made, Current Step, Deviations from Plan, Implementation: Interview Follow-up Questions (client support), Links, Open Questions, Skills Consulted During Implementation (+4 more)

### Community 108 - "Implementation Plan: Interview Feedback Screen (frontend)"
Cohesion: 0.25
Nodes (7): Blockers & Resolutions, Implementation Plan: Interview Feedback Screen (frontend), Overview, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Trade-offs & Rationale

### Community 109 - "FeedbackStateMessage.tsx"
Cohesion: 0.29
Nodes (7): ALERTS, FeedbackMessageKind, FeedbackStateMessage(), FeedbackStateMessageProps, ICONS, linkButton(), FEEDBACK_MESSAGES

### Community 110 - "Button"
Cohesion: 0.20
Nodes (18): DashboardFallback(), Home(), HomeContent(), Button(), Skeleton(), ContinueInterviewCard(), ContinueInterviewCardProps, DASHBOARD_LABEL_CLASS (+10 more)

### Community 111 - "vitest"
Cohesion: 0.13
Nodes (11): ref_node_url, @testing-library/react, vitest, renderBar(), session, jobImport, renderForm(), custom (+3 more)

### Community 112 - "GET"
Cohesion: 0.07
Nodes (29): Testing Strategy, Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interviews Answer Flow (submit answer, reaction, completion), Functional, Goal (+21 more)

### Community 113 - "custom.utils.ts"
Cohesion: 0.29
Nodes (6): CUSTOM_INTERVIEW_COPY, CUSTOM_QUESTION_MAX_LENGTH, CUSTOM_QUESTIONS_MAX, CustomInterviewFieldErrors, CHOICE_FIELDS, getQuestionsError()

### Community 114 - "Implementation Steps"
Cohesion: 0.40
Nodes (6): Affected Files & Patterns, Implementation Steps, Testing Strategy, SessionStatus, buildHistoryHref(), toHistoryListParams()

### Community 115 - "lib/media.ts"
Cohesion: 0.07
Nodes (44): Affected Files & Patterns, 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me (+36 more)

### Community 116 - "DataTableColumnHeader.tsx"
Cohesion: 0.47
Nodes (4): Deviations from Plan, @tanstack/react-table, DataTableFeatures, DataTableColumnHeaderProps

### Community 117 - "react"
Cohesion: 0.11
Nodes (22): class-variance-authority, lucide-react, react, use-stick-to-bottom, ConversationContentProps, ConversationEmptyStateProps, ConversationProps, ConversationScrollButtonProps (+14 more)

### Community 118 - "formatQuestionPosition"
Cohesion: 0.67
Nodes (3): Deviations from Plan, Skills Consulted, formatQuestionPosition()

### Community 119 - "avatar.tsx"
Cohesion: 0.13
Nodes (12): 1. Why it exists, 2. What it is (so far), 3. When to use it, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open, Learn: The interview room, frontend (voice-first, transcript-style) (+4 more)

### Community 120 - "FeedbackGenerating.tsx"
Cohesion: 0.22
Nodes (8): motion, MOTION_ELEMENTS, Shimmer, TextShimmerProps, FEEDBACK_GENERATING_LABEL, FEEDBACK_LEAVE_HINT, FEEDBACK_SLOW_AFTER_MS, FEEDBACK_SLOW_LABEL

## Knowledge Gaps
- **803 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+798 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 957 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `RoomControlBar.tsx`, `Part A: Chat core`, `CustomInterviewForm.tsx`, `use-interview-voice.ts`, `SelectField.tsx`, `interviews/constants.ts`, `job-import.utils.test.ts`, `AppSidebar.tsx`, `signin/page.tsx`, `feedback/page.tsx`, `InterviewRoom.test.tsx`, `ResumeContainer.tsx`, `live.utils.ts`, `history.utils.ts`, `interviews.queries.test.tsx`, `next`, `DashboardContainer`, `LiveCallScreen.tsx`, `InterviewLobby.tsx`, `Completed Steps`, `RoomFrame`, `auth.types.ts`, `app/layout.tsx`, `use-audio-recorder.test.tsx`, `ResumeProfileView.tsx`, `interviews.queries.ts`, `DataTable`, `RecentInterviewsCard.tsx`, `FeedbackResult.tsx`, `ActiveInterview.tsx`, `sidebar.tsx`, `use-interview-turn.test.tsx`, `use-interview-feedback.ts`, `breadcrumb.tsx`, `isNoResponseError`, `field.tsx`, `InterviewTitleBar`, `RadioGroupField.tsx`, `requireUser`, `InterviewsContainer`, `CustomInterviewForm.test.tsx`, `HistoryContainer.tsx`, `AppShell`, `FeedbackStateMessage.tsx`, `Button`, `lib/media.ts`, `avatar.tsx`, `FeedbackGenerating.tsx`, `useIsMobile`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Why does `useMutationCallbacks()` connect `useMutationCallbacks` to `interviews.types.ts`, `auth-session.ts`, `Part A: Chat core`, `use-interview-voice.ts`, `Implementation Plan: Auth Session (cookie-based BFF)`, `Implementation Steps`, `Cuewise FE — Project Instructions`, `ResumeContainer.tsx`, `done`, `Implementation: Résumé profile and résumé-aware interviews`, `getInterviewStep`, `Implementation Plan: Voice Answers`, `interviews.services.ts`, `Feature: Voice Answers (speak an answer, review the transcript, send)`, `Implementation: Interviews Chat Layout`, `Completed Steps`, `auth.types.ts`, `feedback.utils.ts`, `ResumeProfileView.tsx`, `interviews.queries.ts`, `voice.utils.test.ts`, `Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)`, `use-interview-feedback.ts`, `isNoResponseError`, `Implementation Steps`, `requireUser`, `InterviewsContainer`, `GET`, `lib/media.ts`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `package.json`, `interviews.ts`, `RoomControlBar.tsx`, `auth-session.ts`, `interviews/constants.ts`, `job-import.utils.test.ts`, `InterviewRoom.test.tsx`, `sidebar.types.ts`, `live.utils.ts`, `history.utils.ts`, `[...path]/route.ts`, `interviews.queries.test.tsx`, `room.utils.ts`, `live.services.ts`, `interviews.services.ts`, `LiveCallScreen.tsx`, `InterviewLobby.tsx`, `RoomFrame`, `auth.types.ts`, `use-audio-recorder.test.tsx`, `ResumeUploadCard.tsx`, `interviews.queries.ts`, `RecentInterviewsCard.tsx`, `ActiveInterview.tsx`, `voice.utils.test.ts`, `use-interview-turn.test.tsx`, `api.helper.ts`, `isNoResponseError`, `voice.services.ts`, `profile.queries.ts`, `requireUser`, `CustomInterviewForm.test.tsx`, `HistoryContainer.tsx`, `AppShell`, `Button`, `lib/media.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `Button()` (e.g. with `Implementation Steps` and `Project Conventions`) actually correct?**
  _`Button()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Are the 45 inferred relationships involving `useMutationCallbacks()` (e.g. with `Architecture: Modular, Feature-Driven` and `Data Fetching (TanStack Query)`) actually correct?**
  _`useMutationCallbacks()` has 45 INFERRED edges - model-reasoned connections that need verification._
- **Are the 54 inferred relationships involving `Completed Steps` (e.g. with `ActiveInterview()` and `FinishedInterview()`) actually correct?**
  _`Completed Steps` has 54 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _803 weakly-connected nodes found - possible documentation gaps or missing edges._