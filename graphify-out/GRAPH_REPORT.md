# Graph Report - cuewise-fe  (2026-12-12)

## Corpus Check
- 337 files · ~242,014 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .css 1)

## Summary
- 2482 nodes · 7011 edges · 119 communities (116 shown, 3 thin omitted)
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 1163 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `975d0489`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- compilerOptions
- package.json
- interviews.ts
- components.json
- Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)
- RoomControls.tsx
- dependencies
- Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)
- react
- auth-session.ts
- README.md
- AGENTS.md
- useMutationCallbacks
- CustomInterviewForm.tsx
- voice.utils.test.ts
- AuthFormContainer.tsx
- InterviewHistoryStatusFilter.tsx
- interviews.types.ts
- job-import.utils.test.ts
- cn
- Feature: App Sidebar (shared shell for user and admin)
- signin/page.tsx
- Implementation: Interviews Setup UI (foundation)
- feedback/page.tsx
- InterviewRoom.test.tsx
- Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)
- error
- Feature: Interviews Answer Flow (submit answer, reaction, completion)
- devDependencies
- Feature: Interview Room (a voice interview, styled like a video call)
- Implementation: Dashboard Overview (Tier 1)
- Implementation Steps
- LiveCall.tsx
- Feature: Interview Follow-up Questions (client support)
- ResumeContainer.tsx
- status
- live.utils.test.ts
- history.utils.ts
- Implementation: Interview Room (frontend)
- api.helper.ts
- done
- Implementation Plan: Job description import (link and smart paste)
- Implementation: App Sidebar (shared shell for user and admin)
- Implementation: Interviews Answer Flow
- Learn: a dashboard built from list endpoints
- Implementation: Résumé profile and résumé-aware interviews
- interviews.queries.ts
- transcript.utils.ts
- bff.server.ts
- live.services.ts
- DashboardContainer
- interviews.services.test.ts
- Implementation Plan: Interview Room Polish
- Implementation Plan: Voice Answers
- .answerStream
- interviews/constants.ts
- Feature: Voice Answers (speak an answer, review the transcript, send)
- Implementation Steps
- InterviewLobby.tsx
- Implementation: Voice Answers
- Completed Steps
- stream.utils.ts
- auth.types.ts
- Cuewise FE — Project Instructions
- feedback.utils.ts
- vitest
- Implementation: Auth Session (cookie-based BFF)
- Button
- profile.types.ts
- Feature: Job description import (link and smart paste)
- transcript.utils.test.ts
- DataTable
- format.utils.ts
- FeedbackResult.tsx
- Implementation: Interview Answer Streaming (client support for the backend's SSE turn)
- Implementation Plan: Interview Room (frontend)
- ActiveInterview.tsx
- axios.ts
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
- CustomInterviewContainer.test.tsx
- Implementation Plan: Interview History Page (frontend)
- Implementation Plan: Interview Feedback Screen (frontend)
- field.tsx
- scripts
- InterviewTitleBar.tsx
- voice.services.ts
- profile.services.test.ts
- Implementation Steps
- Implementation Steps
- requireUser
- use-mutation-callback.ts
- Feature: Dashboard Overview (Tier 1)
- Implementation Plan: Résumé profile and résumé-aware interviews
- CustomInterviewForm.test.tsx
- HistoryContainer.tsx
- apiClient
- current-user.server.ts
- Implementation: Interview Follow-up Questions (client support)
- profile.queries.ts
- use-seconds-until.test.tsx
- RecentInterviewsCard.tsx
- use-interview-completion.test.tsx
- Feature: Interviews Setup UI (foundation)
- lib/media.ts
- LevelSource
- InterviewConfigForm.tsx
- interviews/page.tsx
- InterviewerAvatar.tsx
- TranscriptPanel.tsx

## God Nodes (most connected - your core abstractions)
1. `react` - 113 edges
2. `Button()` - 76 edges
3. `vitest` - 69 edges
4. `useMutationCallbacks()` - 64 edges
5. `Completed Steps` - 55 edges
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
- `Functional` --references--> `GET()`  [INFERRED]
  docs/features/interviews-answer-flow/spec.md → src/app/api/auth/session-expired/route.ts
- `Edge Cases` --references--> `GET()`  [INFERRED]
  docs/features/interviews-setup-ui/spec.md → src/app/api/auth/session-expired/route.ts
- `7. What surprised me` --references--> `Avatar()`  [INFERRED]
  docs/features/interview-room/learnings.md → src/components/ui/avatar.tsx

## Import Cycles
- None detected.

## Communities (119 total, 3 thin omitted)

### Community 0 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 1 - "package.json"
Cohesion: 0.13
Nodes (14): name, private, version, happy-dom, react-dom, shadcn, tailwindcss, @tailwindcss/turbopack (+6 more)

### Community 2 - "interviews.ts"
Cohesion: 0.15
Nodes (15): InterviewQuestion, abandoned, completed, feedbackRefetch, inProgress, Overview, emptyFeedback(), feedback() (+7 more)

### Community 3 - "components.json"
Cohesion: 0.09
Nodes (22): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+14 more)

### Community 4 - "Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d)"
Cohesion: 0.13
Nodes (15): Overview, Acceptance Criteria, Blockers, Edge Cases, Feature: Résumé profile and résumé-aware interviews (frontend for Slices 8c and 8d), Functional, Goal, Non-Functional (+7 more)

### Community 5 - "RoomControls.tsx"
Cohesion: 0.14
Nodes (22): Kbd(), KbdGroup(), Popover(), PopoverContent(), PopoverTitle(), PopoverTrigger(), SidebarMenuButton(), Tooltip() (+14 more)

### Community 6 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, axios, class-variance-authority, cn, @hookform/resolvers, livekit-client, @livekit/components-react, lucide-react (+16 more)

### Community 7 - "Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable)"
Cohesion: 0.13
Nodes (14): Baseline Failures, Completed Steps, Earlier build (v1, summarized), Implementation: Interview History Table Rework (TanStack pagination, page size, sorting, shared DataTable), Known Issues, Links, Skills Consulted During Implementation, Status (+6 more)

### Community 8 - "react"
Cohesion: 0.18
Nodes (7): Skills Consulted, react, FieldSeparator(), Separator(), SidebarSeparator(), Textarea(), button()

### Community 9 - "auth-session.ts"
Cohesion: 0.10
Nodes (34): Project Conventions, Testing Strategy, Acceptance Criteria, Edge Cases, Acceptance Criteria, POST(), GET(), clearAccessTokenCookie() (+26 more)

### Community 10 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 12 - "useMutationCallbacks"
Cohesion: 0.06
Nodes (75): About the Project, Affected Files & Patterns, Implementation Steps, Project Rules Applied, Skills Consulted, Project Conventions, Deviations from Plan, Skills Consulted During Implementation (+67 more)

### Community 13 - "CustomInterviewForm.tsx"
Cohesion: 0.17
Nodes (29): Visual design (aligned with the current app), Layout & UX Design, @hookform/resolvers, AuthCard(), AuthCardProps, COPY, SignUpContent(), SignUpPage() (+21 more)

### Community 14 - "voice.utils.test.ts"
Cohesion: 0.14
Nodes (21): Phase 2: Frontend (cuewise-fe), Changes Made (cuewise-fe, uncommitted), PlaybackEnd, useAudioPlayer(), pickRecordingFormat(), RECORDING_FAILED_MESSAGE, SPEECH_RATE_LIMITED_MESSAGE, SPEECH_UNAVAILABLE_MESSAGE (+13 more)

### Community 15 - "AuthFormContainer.tsx"
Cohesion: 0.13
Nodes (22): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Deviations recorded at /implement start (project CLAUDE.md, added after planning), Deviations recorded during /implement, Implementation Plan: Auth Session (cookie-based BFF), Overview, Project Rules Applied (+14 more)

### Community 16 - "InterviewHistoryStatusFilter.tsx"
Cohesion: 0.26
Nodes (14): Select(), SelectContent(), SelectGroup(), SelectItem(), SelectScrollDownButton(), SelectScrollUpButton(), SelectTrigger(), SelectValue() (+6 more)

### Community 17 - "interviews.types.ts"
Cohesion: 0.05
Nodes (60): ANSWER_MAX_LENGTH, DEFAULT_START_VALUES, DURATION_MINUTES, FEEDBACK_STATUSES, HISTORY_SORT_COLUMNS, INTERVIEW_MODES, INTERVIEW_TYPES, JOB_PASTE_FORMATS (+52 more)

### Community 18 - "job-import.utils.test.ts"
Cohesion: 0.14
Nodes (15): JOB_DESCRIPTION_MAX_LENGTH, JOB_IMPORT_FAILED_MESSAGE, JOB_IMPORT_REPLACED_MESSAGE, JOB_PASTE_MAX_CHARS, JOB_TEXT_ERROR_CODE, JOB_URL_ERROR_CODES, JOB_URL_MAX_LENGTH, JobImportActions (+7 more)

### Community 19 - "cn"
Cohesion: 0.24
Nodes (10): cn, radix-ui, react-hook-form, Checkbox(), Label(), toggleVariants, CheckboxField(), CheckboxFieldProps (+2 more)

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
Cohesion: 0.16
Nodes (17): motion, FeedbackContainer(), FeedbackContainerProps, FeedbackContent(), FeedbackPage(), FeedbackPageProps, MOTION_ELEMENTS, TextShimmerProps (+9 more)

### Community 24 - "InterviewRoom.test.tsx"
Cohesion: 0.13
Nodes (11): SILENCE_HINT, IN_PROGRESS, interviewOf(), mocks, renderRoom(), Q1, items, level (+3 more)

### Community 25 - "Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator)"
Cohesion: 0.14
Nodes (13): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interviews Chat Layout (conversation thread, composer, thinking indicator), Functional, Goal, Non-Functional (+5 more)

### Community 26 - "error"
Cohesion: 0.13
Nodes (16): 5. What can go wrong, Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Answer Streaming (client support for the backend's SSE turn), Functional, Goal (+8 more)

### Community 27 - "Feature: Interviews Answer Flow (submit answer, reaction, completion)"
Cohesion: 0.15
Nodes (12): Blockers, Constraints, Feature: Interviews Answer Flow (submit answer, reaction, completion), Functional, Goal, Non-Functional, Out of Scope, Problem (+4 more)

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
Cohesion: 0.26
Nodes (14): Implementation Steps, Acceptance Criteria, Functional, Project Conventions, Toaster(), authKeys, useCurrentProfileQuery(), useLogoutMutation() (+6 more)

### Community 32 - "LiveCall.tsx"
Cohesion: 0.15
Nodes (18): livekit-client, @livekit/components-react, CallBody(), LiveCall(), LiveCallProps, LiveCallScreen(), LIVE_AGENT_JOINED_LABEL, LIVE_AGENT_STATE_LABELS (+10 more)

### Community 33 - "Feature: Interview Follow-up Questions (client support)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview Follow-up Questions (client support), Functional, Goal, Non-Functional (+6 more)

### Community 34 - "ResumeContainer.tsx"
Cohesion: 0.17
Nodes (19): Project Rules Applied, Deviations from Plan, ResumeContainer(), ResumeContent(), ResumePage(), Alert(), AlertDescription(), AlertTitle() (+11 more)

### Community 35 - "status"
Cohesion: 0.11
Nodes (18): Affected Files & Patterns, Blockers & Resolutions, Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Interview History Page (frontend), Functional (+10 more)

### Community 36 - "live.utils.test.ts"
Cohesion: 0.10
Nodes (32): Debug Log, LIVE_AGENT_WAIT_MS, LIVE_TOKEN_DEFAULT_RETRY_SECONDS, LIVE_TOKEN_MAX_RETRY_SECONDS, LIVE_TOKEN_MESSAGES, Deps, useLiveCall(), LiveCallEffect (+24 more)

### Community 37 - "history.utils.ts"
Cohesion: 0.16
Nodes (26): Implementation Steps, Testing Strategy, Implementation Steps, Testing Strategy, Changes Made, Deviations from Plan, @tanstack/react-table, HISTORY_DEFAULT_PARAMS (+18 more)

### Community 38 - "Implementation: Interview Room (frontend)"
Cohesion: 0.10
Nodes (19): Baseline Failures, Changes Made, Check results, Current Step, Debug Log, Done: ready for `/review-feature`, Findings, Fixes applied (2026-11-16, user selected R1, R2, R5) (+11 more)

### Community 39 - "api.helper.ts"
Cohesion: 0.10
Nodes (25): Step 12: Components (`ChatThread.tsx`, `ChatMessage.tsx`, `InterviewChat.tsx`, `ActiveInterview.tsx`), Trade-offs & Rationale, forward(), ForwardContext, isStreaming(), isTextual(), OWNED_BY_NEXT, parseJsonOrNull() (+17 more)

### Community 40 - "done"
Cohesion: 0.21
Nodes (12): Affected Files & Patterns, Blockers & Resolutions, Implementation Plan: Interview Answer Streaming (client support for the backend's SSE turn), Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation, Step 8: The live-turn reducer (`modules/interviews/utils/reduce-answer-stream.ts`) (+4 more)

### Community 41 - "Implementation Plan: Job description import (link and smart paste)"
Cohesion: 0.18
Nodes (10): Architecture & Design, Blockers & Resolutions, Deviations found during implementation (2026-11-13), Implementation Plan: Job description import (link and smart paste), Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation (+2 more)

### Community 42 - "Implementation: App Sidebar (shared shell for user and admin)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made (uncommitted, for the user to review), Implementation: App Sidebar (shared shell for user and admin), Known Issues, Links, Open Questions, Skills Consulted During Implementation, Status (+4 more)

### Community 43 - "Implementation: Interviews Answer Flow"
Cohesion: 0.14
Nodes (13): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interviews Answer Flow, Known Issues, Links, Open Questions, Skills Consulted During Implementation (+5 more)

### Community 44 - "Learn: a dashboard built from list endpoints"
Cohesion: 0.22
Nodes (8): 1. Why it exists, 2. What it is, 3. When to use it, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open, Learn: a dashboard built from list endpoints

### Community 45 - "Implementation: Résumé profile and résumé-aware interviews"
Cohesion: 0.13
Nodes (14): Baseline Failures, Changes Made, Completed Steps, Current Step, Debug Log, Done, Implementation: Résumé profile and résumé-aware interviews, Known Issues (+6 more)

### Community 46 - "interviews.queries.ts"
Cohesion: 0.14
Nodes (17): @tanstack/react-query, FEEDBACK_POLL_MS, useVoiceFallback(), VoiceFallbackOptions, interviewKeys, AnswerStreamOptions, useInterviewMessagesQuery(), useInterviewQuery() (+9 more)

### Community 47 - "transcript.utils.ts"
Cohesion: 0.15
Nodes (19): Rename map (done in Step 1, no behaviour change), Deviations from Plan, INTERVIEWER_SLOW_LABEL, RESYNC_ERROR_CODES, RESYNC_MESSAGE, reduceTurn(), TurnAction, useInterviewAnswer() (+11 more)

### Community 48 - "bff.server.ts"
Cohesion: 0.47
Nodes (9): POST(), POST(), backendErrorToResponse(), errorResponse(), logBffError(), parseJsonBody(), validationErrorResponse(), setAccessTokenCookie() (+1 more)

### Community 49 - "live.services.ts"
Cohesion: 0.31
Nodes (6): LIVE_TOKEN_TIMEOUT_MS, liveTokenResponseSchema, liveService, LiveToken, post, TOKEN

### Community 50 - "DashboardContainer"
Cohesion: 0.14
Nodes (25): 4. How it works, Affected Files & Patterns, Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Dashboard Overview (Tier 1), Implementation Steps, Overview (+17 more)

### Community 51 - "interviews.services.test.ts"
Cohesion: 0.13
Nodes (12): ANSWER_TIMEOUT_MS, FEEDBACK_TIMEOUT_MS, SPEECH_FORWARD_TIMEOUT_MS, START_TIMEOUT_MS, fetchMock, encoder, openStream(), sseFrame() (+4 more)

### Community 52 - "Implementation Plan: Interview Room Polish"
Cohesion: 0.11
Nodes (17): 8. Check your understanding, Affected Files & Patterns, Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Room Polish, Overview, Project Rules Applied (+9 more)

### Community 53 - "Implementation Plan: Voice Answers"
Cohesion: 0.13
Nodes (14): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: Voice Answers, Implementation Steps, Overview, Phase 0: Spike (no product code), Phase 1: Backend (cuewise-be) (+6 more)

### Community 54 - ".answerStream"
Cohesion: 0.17
Nodes (19): Implementation Steps, Step 10: The mutation (`modules/interviews/queries/interviews.queries.ts`, `types/interviews.types.ts`), Step 14: Gates and the manual end-to-end run, Step 1: The event contract (`constants.ts`, `schemas/interviews.schema.ts`, `types/interviews.types.ts`, `utils/parse-answer-stream-event.ts`), Step 3: Shared fetch error types (`src/lib/config/api.helper.ts`), Step 4: The shared session redirect (`src/lib/config/session-redirect.ts`, `src/lib/config/axios.client.ts`), Step 5: The forwarder's streaming branch (`src/app/api/[...path]/route.ts`), Step 6: The service (`modules/interviews/services/interviews.services.ts`) (+11 more)

### Community 55 - "interviews/constants.ts"
Cohesion: 0.05
Nodes (46): LiveCallScreenProps, CUSTOM_INTERVIEW_COPY, CUSTOM_QUESTION_MAX_LENGTH, CUSTOM_QUESTIONS_MAX, DASHBOARD_SAMPLE_SIZE, DURATION_MINUTES_OPTIONS, EMPTY_RECORDING_MESSAGE, FEEDBACK_DISCLAIMER (+38 more)

### Community 56 - "Feature: Voice Answers (speak an answer, review the transcript, send)"
Cohesion: 0.11
Nodes (17): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Voice Answers (speak an answer, review the transcript, send), Goal, Non-Functional (+9 more)

### Community 57 - "Implementation Steps"
Cohesion: 0.42
Nodes (7): Implementation Steps, Completed Steps, Deviations from Plan, AuthedShell(), AppLayout(), RoleSidebar(), AppShellSkeleton()

### Community 58 - "InterviewLobby.tsx"
Cohesion: 0.18
Nodes (13): InterviewLobbyProps, LobbyLive, LobbyMicTest, LIVE_HEADPHONES_NOTE, LIVE_JOIN_LABEL, LOBBY_TIP, MIC_CHECK_MESSAGES, MIC_TEST_HEARD (+5 more)

### Community 59 - "Implementation: Voice Answers"
Cohesion: 0.11
Nodes (17): 15. Manual end-to-end run (user), Baseline Failures, Changes Made (cuewise-be, uncommitted, branch `feat/voice-answer-stt`), Completed Steps, Current Step, Deviations from Plan, Implementation: Voice Answers, Known Issues (+9 more)

### Community 60 - "Completed Steps"
Cohesion: 0.08
Nodes (58): 4. How it works, 5. What can go wrong, Implementation Steps, Testing Strategy, Phase 2: Frontend (cuewise-fe), Acceptance Criteria Traceability, Completed Steps, Skills Consulted During Implementation (+50 more)

### Community 61 - "stream.utils.ts"
Cohesion: 0.12
Nodes (13): Step 2: The SSE parser (`src/lib/api/sse.ts`), readSseStream(), SseFrame, AnswerStreamEventName, AnswerStreamState, isKnown(), ParsedStreamEvent, StreamData (+5 more)

### Community 62 - "auth.types.ts"
Cohesion: 0.11
Nodes (22): Deviations During Implementation, zod, authCredentialsSchema, authFormSchemas, authSearchParamsSchema, currentProfileSchema, email, roleSchema (+14 more)

### Community 63 - "Cuewise FE — Project Instructions"
Cohesion: 0.07
Nodes (28): AI Features (UI side), Common Commands, Components, Cuewise FE — Project Instructions, Data Fetching (TanStack Query), Don'ts, Git Rules (STRICT), Security & Auth (+20 more)

### Community 64 - "feedback.utils.ts"
Cohesion: 0.15
Nodes (14): CRITERION_LABELS, FEEDBACK_CRITERIA, FEEDBACK_ERROR_CODES, FEEDBACK_RATE_LIMIT_MESSAGE, FEEDBACK_STALL_MS, FEEDBACK_START_VALUE, Criterion, Feedback (+6 more)

### Community 65 - "vitest"
Cohesion: 0.12
Nodes (16): ref_node_url, @testing-library/react, vitest, useEndedSession(), activityWrapper(), AudioLevelFake, domError(), fakeMediaRecorder() (+8 more)

### Community 66 - "Implementation: Auth Session (cookie-based BFF)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Auth Session (cookie-based BFF), Links, Not verified automatically (manual browser check by the user), Open Questions, Skills Consulted During Implementation (+4 more)

### Community 67 - "Button"
Cohesion: 0.26
Nodes (20): Deviations from Plan, Button(), Dialog(), DialogClose(), DialogContent(), DialogDescription(), DialogFooter(), DialogHeader() (+12 more)

### Community 68 - "profile.types.ts"
Cohesion: 0.15
Nodes (13): RESUME_EXTENSIONS, RESUME_FILE_MESSAGES, RESUME_MAX_BYTES, RESUME_UPLOAD_UNCONFIRMED_MESSAGE, profileSchema, projectSchema, resumeFileSchema, resumeUploadFormSchema (+5 more)

### Community 69 - "Feature: Job description import (link and smart paste)"
Cohesion: 0.13
Nodes (14): Acceptance Criteria, Blockers, Constraints, Decisions, Edge Cases, Feature: Job description import (link and smart paste), Functional, Goal (+6 more)

### Community 70 - "transcript.utils.test.ts"
Cohesion: 0.08
Nodes (24): Step 13: Removals and constants (`constants.ts`, `tests/helpers/interviews.ts`), INTERVIEWER_THINKING_LABELS, INTERVIEWER_WRAP_UP_LABEL, ANSWER_STREAM_START, answerResponse(), Q3, REACTION, transcriptItem() (+16 more)

### Community 71 - "DataTable"
Cohesion: 0.16
Nodes (20): Architecture & Design, Implementation Plan: Interview History Table Rework (TanStack Table v9, shared DataTable), Overview, Project Rules Applied, Ready to Implement, Requirements -> Implementation, Skills Consulted, Trade-offs & Rationale (+12 more)

### Community 72 - "format.utils.ts"
Cohesion: 0.19
Nodes (17): Skills Consulted, ContinueInterviewCard(), column, interviewHistoryColumns, RowAction(), FOLLOW_UP_CAPTION, LEVEL_LABELS, ROLE_LABELS (+9 more)

### Community 73 - "FeedbackResult.tsx"
Cohesion: 0.13
Nodes (25): Architecture & Design, class-variance-authority, Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), Badge(), badgeVariants (+17 more)

### Community 74 - "Implementation: Interview Answer Streaming (client support for the backend's SSE turn)"
Cohesion: 0.17
Nodes (11): Baseline Failures, Changes Made, Deviations from Plan, Implementation: Interview Answer Streaming (client support for the backend's SSE turn), Known Issues, Links, Open Questions, Skills Consulted During Implementation (+3 more)

### Community 75 - "Implementation Plan: Interview Room (frontend)"
Cohesion: 0.21
Nodes (11): Approaches Considered, Architecture & Design, Blockers & Resolutions, Implementation Plan: Interview Room (frontend), Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+3 more)

### Community 76 - "ActiveInterview.tsx"
Cohesion: 0.10
Nodes (31): vaul, ActiveInterviewProps, FinishedInterview(), LiveCall, LiveInterview(), retryNotice(), Drawer(), DrawerContent() (+23 more)

### Community 77 - "axios.ts"
Cohesion: 0.11
Nodes (18): Affected Files & Patterns, CREDENTIALS, get, post, PROFILE, axiosErrorWith(), errorBody(), networkError() (+10 more)

### Community 78 - "sidebar.tsx"
Cohesion: 0.06
Nodes (50): Sheet(), SheetContent(), SheetDescription(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle(), Sidebar() (+42 more)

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
Cohesion: 0.22
Nodes (8): 1. Why it exists, 2. What it is (so far), 3. When to use it, 6. Try it yourself, 7. What surprised me, 8. Check your understanding, 9. Go deeper / Still open, Learn: The interview room, frontend (voice-first, transcript-style)

### Community 83 - "Implementation: Interview Room Polish"
Cohesion: 0.13
Nodes (14): Baseline Failures, Browser Audit (2026-11-16, Chrome, desktop 1736 px and a 360 px iframe), Changes Made, Debug Log, Implementation: Interview Room Polish, Known Issues, Links, Open Questions (+6 more)

### Community 84 - "Implementation: Interview Feedback Screen (frontend)"
Cohesion: 0.12
Nodes (15): 8. Verify and close: manual run of EC1-EC30 with cuewise-be running, Baseline Failures, Changes Made, Completed Steps, Current Step, Implementation: Interview Feedback Screen (frontend), Known Issues, Links (+7 more)

### Community 85 - "axios"
Cohesion: 0.21
Nodes (5): axios, API, decodeBlobBody(), body(), redirectIfSessionEnded

### Community 86 - "use-audio-recorder.ts"
Cohesion: 0.23
Nodes (14): 4. How it works, AudioRecorderOptions, closeContext(), createLevelStore(), detectFormat(), detectLevelSupport(), noSubscription(), openContext() (+6 more)

### Community 87 - "Feature: Interview Room Polish (make the room feel like a video call)"
Cohesion: 0.12
Nodes (15): Acceptance Criteria, Blockers, Constraints, Decisions (from the spec grilling), Edge Cases, Feature: Interview Room Polish (make the room feel like a video call), Functional, Goal (+7 more)

### Community 88 - "breadcrumb.tsx"
Cohesion: 0.35
Nodes (9): Breadcrumb(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator(), Breadcrumbs(), BreadcrumbsProps (+1 more)

### Community 89 - "CustomInterviewContainer.test.tsx"
Cohesion: 0.20
Nodes (15): CustomInterviewContainer(), handleStart(), CustomInterviewerContent(), CustomInterviewerPage(), CUSTOM_INTERVIEWER_ROUTE, interviewSessionRoute(), START_TIMEOUT_MESSAGE, useOnInterviewStarted() (+7 more)

### Community 90 - "Implementation Plan: Interview History Page (frontend)"
Cohesion: 0.25
Nodes (7): Blockers & Resolutions, Implementation Plan: Interview History Page (frontend), Overview, Project Rules Applied, Ready to Implement, Spec Requirements -> Implementation, Trade-offs & Rationale

### Community 91 - "Implementation Plan: Interview Feedback Screen (frontend)"
Cohesion: 0.08
Nodes (25): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+17 more)

### Community 92 - "field.tsx"
Cohesion: 0.14
Nodes (26): Forms, Known Issues, Skills Consulted, Project Conventions, Skills Consulted During Implementation, AuthFormProps, FORM_FIELDS, SUBMIT_LABELS (+18 more)

### Community 93 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, start, test

### Community 94 - "InterviewTitleBar.tsx"
Cohesion: 0.05
Nodes (39): Layout & UX Design, Baseline Failures, Changes Made, Current Step, Deviations from Plan, Follow-up: chat-assistant styling (after review), Follow-up: conversation title with a menu (after review), Follow-up: interview bar instead of the details panel (after review) (+31 more)

### Community 95 - "voice.services.ts"
Cohesion: 0.28
Nodes (7): SPEECH_TIMEOUT_MS, TRANSCRIBE_TIMEOUT_MS, transcriptionResponseSchema, SPEECH_ROUTE, Transcription, downloadBlob, post

### Community 96 - "profile.services.test.ts"
Cohesion: 0.20
Nodes (9): 8. Check your understanding, Test Cases, PROFILE_ERROR_CODES, RESUME_UPLOAD_TIMEOUT_MS, profileService, Profile, get, post (+1 more)

### Community 97 - "Implementation Steps"
Cohesion: 0.09
Nodes (35): 1. Why it exists, 2. What it is, 3. When to use it, 4. How it works, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 8. Check your understanding (+27 more)

### Community 98 - "Implementation Steps"
Cohesion: 0.11
Nodes (21): Architecture & Design, Blockers & Resolutions, Implementation Plan: Interviews Setup UI (foundation), Implementation Steps, Overview, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation (+13 more)

### Community 99 - "requireUser"
Cohesion: 0.16
Nodes (14): Affected Files & Patterns, Architecture & Design, Blockers & Resolutions, Implementation Plan: App Sidebar (shared shell for user and admin), Overview, Project Rules Applied, Ready to Implement, Skills Consulted (+6 more)

### Community 100 - "use-mutation-callback.ts"
Cohesion: 0.25
Nodes (7): sonner, ActionMode, BuildCallbackEffects, runEffects(), SideEffect, SideEffects, UseCrudCallbacksParams

### Community 101 - "Feature: Dashboard Overview (Tier 1)"
Cohesion: 0.07
Nodes (27): Acceptance Criteria, Blockers, Constraints, Edge Cases, Feature: Dashboard Overview (Tier 1), Functional, Goal, Non-Functional (+19 more)

### Community 102 - "Implementation Plan: Résumé profile and résumé-aware interviews"
Cohesion: 0.22
Nodes (8): Architecture & Design, Blockers & Resolutions, Implementation Plan: Résumé profile and résumé-aware interviews, Ready to Implement, Skills Consulted, Spec Requirements -> Implementation, Testing Strategy, Trade-offs & Rationale

### Community 103 - "CustomInterviewForm.test.tsx"
Cohesion: 0.33
Nodes (4): OnSubmit, questionsBox(), renderForm(), type()

### Community 104 - "HistoryContainer.tsx"
Cohesion: 0.11
Nodes (22): Architecture & Design, HistoryContainer(), HistoryContainerProps, NO_ROWS, HistoryContent(), HistoryPage(), HistoryPageProps, InterviewHistorySkeleton() (+14 more)

### Community 106 - "current-user.server.ts"
Cohesion: 0.18
Nodes (13): ref_server_only, AuthedShellProps, getSessionUser(), ApiErrorBody, axios, AxiosRequestConfig, backendApi, SessionExpiredError (+5 more)

### Community 107 - "Implementation: Interview Follow-up Questions (client support)"
Cohesion: 0.15
Nodes (12): Baseline Failures, Changes Made, Current Step, Deviations from Plan, Implementation: Interview Follow-up Questions (client support), Links, Open Questions, Skills Consulted During Implementation (+4 more)

### Community 108 - "profile.queries.ts"
Cohesion: 0.23
Nodes (10): 4. How it works, Approaches Considered, Implementation Steps, Review, handleUpload(), profileKeys, useDeleteProfileMutation(), useMarkProfileMissing() (+2 more)

### Community 110 - "RecentInterviewsCard.tsx"
Cohesion: 0.14
Nodes (27): DashboardFallback(), Home(), HomeContent(), CardAction(), Skeleton(), ContinueInterviewCardProps, DASHBOARD_LABEL_CLASS, DASHBOARD_LINK_CLASS (+19 more)

### Community 111 - "use-interview-completion.test.tsx"
Cohesion: 0.40
Nodes (4): custom, generated, push, router

### Community 112 - "Feature: Interviews Setup UI (foundation)"
Cohesion: 0.14
Nodes (13): Blockers, Constraints, Edge Cases, Feature: Interviews Setup UI (foundation), Functional, Goal, Non-Functional, Out of Scope (+5 more)

### Community 113 - "lib/media.ts"
Cohesion: 0.29
Nodes (7): DEVICE_ERROR_MESSAGES, RECORDING_FORMATS, SILENCE_LEVEL, SILENCE_MS, silenceStart, SilenceState, SOUND_MS

### Community 115 - "LevelSource"
Cohesion: 0.17
Nodes (17): 1. Why it exists, 2. What it is, 3. When to use it, 5. What can go wrong, 6. Try it yourself, 7. What surprised me, 9. Go deeper / Still open, Learn: Interview room polish (a call-like room, a mic you can trust) (+9 more)

### Community 117 - "InterviewConfigForm.tsx"
Cohesion: 0.09
Nodes (26): nextConfig, lucide-react, next, InterviewsContainerProps, buttonVariants, src_lib_utils_cn, InterviewMessageCard(), InterviewMessageCardProps (+18 more)

### Community 118 - "interviews/page.tsx"
Cohesion: 0.36
Nodes (6): Affected Files & Patterns, Skills Consulted, InterviewsContent(), InterviewsPage(), InterviewsPageProps, parseSessionParam()

### Community 119 - "InterviewerAvatar.tsx"
Cohesion: 0.22
Nodes (6): Avatar(), AvatarFallback(), InterviewerAvatarProps, SidebarUserCard(), SidebarUserCardProps, getInitials()

### Community 120 - "TranscriptPanel.tsx"
Cohesion: 0.21
Nodes (13): Project Conventions, Known Issues, use-stick-to-bottom, ConversationContent(), ConversationContentProps, ConversationEmptyStateProps, ConversationProps, ConversationScrollButtonProps (+5 more)

## Knowledge Gaps
- **795 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+790 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 946 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `RoomControls.tsx`, `CustomInterviewForm.tsx`, `voice.utils.test.ts`, `InterviewHistoryStatusFilter.tsx`, `job-import.utils.test.ts`, `cn`, `signin/page.tsx`, `feedback/page.tsx`, `InterviewRoom.test.tsx`, `LiveCall.tsx`, `ResumeContainer.tsx`, `live.utils.test.ts`, `history.utils.ts`, `interviews.queries.ts`, `transcript.utils.ts`, `Implementation Plan: Interview Room Polish`, `interviews/constants.ts`, `Implementation Steps`, `InterviewLobby.tsx`, `Completed Steps`, `Cuewise FE — Project Instructions`, `feedback.utils.ts`, `vitest`, `Button`, `DataTable`, `FeedbackResult.tsx`, `ActiveInterview.tsx`, `sidebar.tsx`, `use-audio-recorder.ts`, `breadcrumb.tsx`, `CustomInterviewContainer.test.tsx`, `field.tsx`, `InterviewTitleBar.tsx`, `Implementation Steps`, `requireUser`, `CustomInterviewForm.test.tsx`, `HistoryContainer.tsx`, `current-user.server.ts`, `use-seconds-until.test.tsx`, `RecentInterviewsCard.tsx`, `InterviewConfigForm.tsx`, `interviews/page.tsx`, `InterviewerAvatar.tsx`, `TranscriptPanel.tsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Why does `useMutationCallbacks()` connect `useMutationCallbacks` to `auth-session.ts`, `voice.utils.test.ts`, `AuthFormContainer.tsx`, `Feature: Interviews Answer Flow (submit answer, reaction, completion)`, `Implementation Steps`, `ResumeContainer.tsx`, `done`, `Implementation Plan: Job description import (link and smart paste)`, `transcript.utils.ts`, `Implementation Plan: Voice Answers`, `Feature: Voice Answers (speak an answer, review the transcript, send)`, `Implementation Steps`, `auth.types.ts`, `Cuewise FE — Project Instructions`, `feedback.utils.ts`, `Button`, `axios.ts`, `Feature: Auth Session (cookie-based, Next.js as backend-for-frontend)`, `CustomInterviewContainer.test.tsx`, `Implementation Plan: Interview Feedback Screen (frontend)`, `field.tsx`, `Implementation Steps`, `Implementation Steps`, `requireUser`, `use-mutation-callback.ts`, `apiClient`, `profile.queries.ts`, `Feature: Interviews Setup UI (foundation)`, `InterviewConfigForm.tsx`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Why does `vitest` connect `vitest` to `package.json`, `interviews.ts`, `RoomControls.tsx`, `auth-session.ts`, `voice.utils.test.ts`, `interviews.types.ts`, `job-import.utils.test.ts`, `InterviewRoom.test.tsx`, `live.utils.test.ts`, `history.utils.ts`, `interviews.queries.ts`, `live.services.ts`, `DashboardContainer`, `interviews.services.test.ts`, `Implementation Plan: Interview Room Polish`, `interviews/constants.ts`, `InterviewLobby.tsx`, `Completed Steps`, `stream.utils.ts`, `auth.types.ts`, `profile.types.ts`, `transcript.utils.test.ts`, `format.utils.ts`, `axios.ts`, `sidebar.tsx`, `axios`, `CustomInterviewContainer.test.tsx`, `InterviewTitleBar.tsx`, `voice.services.ts`, `profile.services.test.ts`, `CustomInterviewForm.test.tsx`, `HistoryContainer.tsx`, `current-user.server.ts`, `use-seconds-until.test.tsx`, `use-interview-completion.test.tsx`, `lib/media.ts`, `InterviewConfigForm.tsx`, `InterviewerAvatar.tsx`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `Button()` (e.g. with `Implementation Steps` and `Project Conventions`) actually correct?**
  _`Button()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Are the 45 inferred relationships involving `useMutationCallbacks()` (e.g. with `Architecture: Modular, Feature-Driven` and `Data Fetching (TanStack Query)`) actually correct?**
  _`useMutationCallbacks()` has 45 INFERRED edges - model-reasoned connections that need verification._
- **Are the 54 inferred relationships involving `Completed Steps` (e.g. with `ActiveInterview()` and `FinishedInterview()`) actually correct?**
  _`Completed Steps` has 54 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _795 weakly-connected nodes found - possible documentation gaps or missing edges._