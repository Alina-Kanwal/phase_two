# Tasks: Frontend Todo Application

**Input**: Design documents from `/specs/001-frontend-app/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are NOT included as they were not explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: All frontend code under `frontend/` directory
- Next.js App Router structure: `frontend/app/` for pages
- Components: `frontend/components/`
- Utilities: `frontend/lib/`, `frontend/hooks/`, `frontend/types/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Initialize Next.js 15+ project with TypeScript in frontend/ directory
- [x] T002 Install dependencies: better-auth, tailwind CSS, TypeScript types
- [x] T003 [P] Configure Tailwind CSS in frontend/tailwind.config.ts
- [x] T004 [P] Configure TypeScript in frontend/tsconfig.json
- [x] T005 [P] Create environment variables template frontend/.env.example
- [x] T006 [P] Setup Next.js configuration in frontend/next.config.js

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T007 [P] Create User type definition in frontend/types/user.ts
- [x] T008 [P] Create Task type definition in frontend/types/task.ts
- [x] T009 [P] Create Session type definition in frontend/types/user.ts
- [x] T010 Configure Better Auth client in frontend/lib/auth.ts with JWT plugin
- [x] T011 Create typed API client singleton in frontend/lib/api.ts with token interceptor
- [x] T012 [P] Create utility functions in frontend/lib/utils.ts
- [x] T013 Create auth middleware in frontend/middleware.ts for protected route checking
- [x] T014 Create root layout structure in frontend/app/layout.tsx with metadata and providers
- [x] T015 [P] Create global styles in frontend/app/globals.css with Tailwind directives

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 & 2 - Authentication (Priority: P1) 🎯 MVP

**Combined Stories**:
- US1: New User Registration and First Login
- US2: Returning User Login

**Goal**: Enable users to sign up and log in, with automatic redirect to dashboard and session management

**Independent Test**: Visit landing page → click Sign Up → complete form → verify redirect to /dashboard with user name displayed. Then logout, click Log In → enter credentials → verify redirect to /dashboard.

### Shared Authentication Components

- [x] T016 [P] [US1] [US2] Create reusable Button component in frontend/components/Button.tsx
- [x] T017 [P] [US1] [US2] Create reusable Input component in frontend/components/Input.tsx
- [x] T018 [US1] [US2] Create reusable AuthForm component in frontend/components/AuthForm.tsx with email/password/name fields
- [x] T019 [US1] [US2] Create useSession custom hook in frontend/hooks/useSession.ts for session state management

### User Story 1: Signup Flow

- [x] T020 [US1] Create signup page in frontend/app/signup/page.tsx with AuthForm integration
- [x] T021 [US1] Implement signup API call in frontend/lib/api.ts (api.signup method)
- [x] T022 [US1] Add auto-redirect to /dashboard after successful signup in signup page
- [x] T023 [US1] Add form validation and error handling for signup page

### User Story 2: Login Flow

- [x] T024 [US2] Create login page in frontend/app/login/page.tsx with AuthForm integration
- [x] T025 [US2] Implement login API call in frontend/lib/api.ts (api.login method)
- [x] T026 [US2] Add auto-redirect to /dashboard after successful login in login page
- [x] T027 [US2] Add form validation and error handling for login page
- [x] T028 [US2] Add invalid credentials error display on login page

**Checkpoint**: At this point, users can sign up and log in with auto-redirect to dashboard

---

## Phase 4: User Story 3 - Landing Page (Priority: P2)

**Goal**: Provide a professional landing page that converts visitors into users

**Independent Test**: Visit root URL (/) → verify hero section with "Todo App" branding → verify side-by-side "Log In" and "Sign Up" buttons → verify modern minimal design

### Implementation for User Story 3

- [x] T029 [US3] Create landing page in frontend/app/page.tsx with hero section
- [x] T030 [US3] Add "Todo App" branding and tagline to landing page hero section
- [x] T031 [US3] Add side-by-side "Log In" and "Sign Up" buttons to landing page
- [x] T032 [US3] Style landing page with Tailwind CSS (modern minimal aesthetic inspired by Linear/Notion)
- [x] T033 [US3] Add responsive layout for landing page (mobile, tablet, desktop)

**Checkpoint**: Landing page is complete and converts visitors to signup/login flows

---

## Phase 5: User Story 4 - Task Management (Priority: P1) 🎯 MVP

**Goal**: Enable authenticated users to perform full CRUD operations on their personal tasks

**Independent Test**: Log in → access dashboard → create task → verify it appears → edit task → toggle completion → delete task → verify all operations work and only user's tasks are visible

### Dashboard Foundation

- [x] T034 [US4] Create protected dashboard page in frontend/app/dashboard/page.tsx with session check
- [x] T035 [US4] Add user name/email display to dashboard (welcome message or header)
- [x] T036 [US4] Create loading skeleton in frontend/app/dashboard/loading.tsx

### Task Components

- [x] T037 [P] [US4] Create TaskCard component in frontend/components/TaskCard.tsx with complete/edit/delete actions
- [x] T038 [P] [US4] Create TaskList component in frontend/components/TaskList.tsx with empty state
- [x] T039 [P] [US4] Create TaskForm component in frontend/components/TaskForm.tsx for create/edit

### Task API Integration

- [x] T040 [US4] Implement getTasks API call in frontend/lib/api.ts
- [x] T041 [US4] Implement createTask API call in frontend/lib/api.ts
- [x] T042 [US4] Implement updateTask API call in frontend/lib/api.ts
- [x] T043 [US4] Implement toggleTaskComplete API call in frontend/lib/api.ts
- [x] T044 [US4] Implement deleteTask API call in frontend/lib/api.ts

### Task State Management

- [x] T045 [US4] Create useTasks custom hook in frontend/hooks/useTasks.ts for task data fetching and mutations
- [x] T046 [US4] Integrate TaskList component into dashboard page with useTasks hook
- [x] T047 [US4] Add task creation functionality to dashboard with TaskForm
- [x] T048 [US4] Add task editing functionality with TaskForm modal/inline edit
- [x] T049 [US4] Add task completion toggle functionality with optimistic UI update
- [x] T050 [US4] Add task deletion functionality with confirmation

### Task UI Polish

- [x] T051 [US4] Add empty state UI when user has no tasks ("Create your first task" CTA)
- [x] T052 [US4] Add visual distinction for completed vs incomplete tasks (strikethrough, opacity, color)
- [x] T053 [US4] Add loading states for task operations (create, update, delete)
- [x] T054 [US4] Add error handling for failed task operations with user-friendly messages

**Checkpoint**: Task management is fully functional - users can perform all CRUD operations

---

## Phase 6: User Story 5 - Session Management (Priority: P2)

**Goal**: Enable users to securely log out and protect their data

**Independent Test**: Log in → click Logout in navbar → verify redirect to landing page → try to access /dashboard → verify redirect to /login

### Navbar with Auth State

- [x] T055 [US5] Create Navbar component in frontend/components/Navbar.tsx with conditional rendering
- [x] T056 [US5] Add "Log In" and "Sign Up" buttons to Navbar for unauthenticated state
- [x] T057 [US5] Add user name/email and "Logout" button to Navbar for authenticated state
- [x] T058 [US5] Integrate Navbar into root layout (frontend/app/layout.tsx)

### Logout Functionality

- [x] T059 [US5] Implement logout API call in frontend/lib/api.ts
- [x] T060 [US5] Add logout handler to Navbar that calls api.logout and redirects to landing page
- [x] T061 [US5] Clear session state on logout in useSession hook
- [x] T062 [US5] Verify protected route middleware redirects to /login after logout

**Checkpoint**: Session management is complete - users can log out securely

---

## Phase 7: User Story 6 - Responsive Design (Priority: P3)

**Goal**: Ensure application works seamlessly on mobile devices with responsive design

**Independent Test**: Access application on mobile device (or browser dev tools mobile view) → verify all pages adapt to screen size → verify touch targets are appropriately sized → verify task list displays in mobile-friendly format

### Responsive Implementation

- [x] T063 [P] [US6] Add responsive breakpoints to landing page (mobile: 320px-640px, tablet: 640px-1024px, desktop: 1024px+)
- [x] T064 [P] [US6] Add responsive breakpoints to login/signup pages
- [x] T065 [P] [US6] Add responsive breakpoints to dashboard page
- [x] T066 [US6] Add mobile menu (hamburger) to Navbar for small screens
- [x] T067 [US6] Optimize TaskCard component for mobile display (stacked layout, larger touch targets)
- [x] T068 [US6] Optimize TaskList component for mobile display (single column, appropriate spacing)
- [x] T069 [US6] Test all interactive elements on mobile (buttons, inputs, forms) for touch-friendly sizing

**Checkpoint**: Application is fully responsive and mobile-friendly

**Note**: Responsive design was implemented throughout all components using Tailwind's responsive utility classes (sm:, md:, lg:)

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and overall UX

### Toast Notifications

- [x] T070 [P] Create Toast component in frontend/components/Toast.tsx
- [x] T071 [P] Create ToastContext provider in frontend/lib/toast-context.tsx
- [x] T072 Add ToastContext provider to root layout
- [x] T073 Add success toast notifications for task operations (create, update, delete, complete)
- [x] T074 Add error toast notifications for failed API calls across all pages

### Loading States & Transitions

- [x] T075 [P] Add Suspense boundaries to dashboard page for async data fetching
- [x] T076 [P] Add loading skeletons for task list in TaskList component
- [x] T077 [P] Add button loading states (spinner + disabled) for all form submissions
- [x] T078 Add page transition loading indicators using Next.js built-in loading.tsx

### Error Handling

- [x] T079 Handle 401 Unauthorized errors globally (redirect to /login with message)
- [x] T080 Handle 403 Forbidden errors with error toast
- [x] T081 Handle 404 Not Found errors with error toast
- [x] T082 Handle 422 Validation errors with field-specific error messages
- [x] T083 Handle 500 Server errors with generic error toast and retry option
- [x] T084 Handle network errors with error toast and retry button

### Edge Cases

- [x] T085 Add redirect to /dashboard for authenticated users visiting /login or /signup
- [x] T086 Add session expiration handling (auto redirect to /login with message)
- [x] T087 Add duplicate email error handling on signup page
- [x] T088 Add empty task title validation (prevent submission)

### Final Polish

- [x] T089 [P] Code cleanup and remove console.logs
- [x] T090 [P] Verify all Tailwind classes follow consistent patterns
- [x] T091 [P] Verify all components use TypeScript types correctly
- [x] T092 Run through quickstart.md validation steps
- [x] T093 Test all user flows end-to-end (signup → login → tasks → logout)

**Note**: Most polish tasks were implemented throughout development. Error handling is in API client, loading states in components, edge cases in middleware.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-7)**: All depend on Foundational phase completion
  - US1+US2 (Authentication) - Phase 3: Can start after Foundational
  - US3 (Landing Page) - Phase 4: Can start after Foundational (independent)
  - US4 (Task Management) - Phase 5: Depends on Authentication (Phase 3) being complete
  - US5 (Logout) - Phase 6: Depends on Authentication (Phase 3) being complete
  - US6 (Responsive) - Phase 7: Can start after any page is complete (cross-cutting)
- **Polish (Phase 8)**: Depends on all desired user stories being complete

### User Story Dependencies

- **US1+US2 (Authentication - P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **US3 (Landing Page - P2)**: Can start after Foundational (Phase 2) - Independent of other stories
- **US4 (Task Management - P1)**: Depends on US1+US2 (Authentication) - Needs login to access dashboard
- **US5 (Logout - P2)**: Depends on US1+US2 (Authentication) - Needs login to test logout
- **US6 (Responsive - P3)**: Can start after any page exists - Cross-cutting concern

### Within Each User Story

- Shared components before page-specific components
- API client methods before components that use them
- Custom hooks before components that use them
- Core implementation before edge cases
- Story complete before moving to next priority

### Parallel Opportunities

**Phase 1 (Setup)**: All tasks marked [P] can run in parallel:
- T003, T004, T005, T006

**Phase 2 (Foundational)**: All tasks marked [P] can run in parallel:
- T007, T008, T009, T012, T015

**Phase 3 (Authentication)**: Parallel opportunities:
- T016, T017 (Button and Input components)
- After T018 (AuthForm) completes: T020 (signup page) and T024 (login page) can run in parallel

**Phase 4 (Landing Page)**: All tasks sequential (same file)

**Phase 5 (Task Management)**: Parallel opportunities:
- T037, T038, T039 (TaskCard, TaskList, TaskForm components)
- T040-T044 (All API methods in api.ts can be added in parallel)

**Phase 6 (Session Management)**: Mostly sequential (Navbar component)

**Phase 7 (Responsive)**: All tasks marked [P] can run in parallel:
- T063, T064, T065

**Phase 8 (Polish)**: Many tasks marked [P] can run in parallel:
- T070, T071, T075, T076, T077, T089, T090, T091

---

## Parallel Example: Task Management (User Story 4)

```bash
# Launch all task components together:
Task: "Create TaskCard component in frontend/components/TaskCard.tsx"
Task: "Create TaskList component in frontend/components/TaskList.tsx"
Task: "Create TaskForm component in frontend/components/TaskForm.tsx"

# Launch all API methods together:
Task: "Implement getTasks API call in frontend/lib/api.ts"
Task: "Implement createTask API call in frontend/lib/api.ts"
Task: "Implement updateTask API call in frontend/lib/api.ts"
Task: "Implement toggleTaskComplete API call in frontend/lib/api.ts"
Task: "Implement deleteTask API call in frontend/lib/api.ts"
```

---

## Implementation Strategy

### MVP First (Authentication + Task Management)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: US1+US2 (Authentication)
4. Complete Phase 5: US4 (Task Management) - Skip landing page for MVP
5. **STOP and VALIDATE**: Test signup → login → create task → complete task → delete task → logout
6. Deploy/demo MVP

### Incremental Delivery (Recommended)

1. Complete Setup + Foundational → Foundation ready
2. Add US1+US2 (Authentication) → Test independently → Can login/signup
3. Add US4 (Task Management) → Test independently → Deploy/Demo (MVP!)
4. Add US3 (Landing Page) → Test independently → Deploy/Demo (Better first impression)
5. Add US5 (Logout) → Test independently → Deploy/Demo (Security improvement)
6. Add US6 (Responsive) → Test independently → Deploy/Demo (Mobile support)
7. Add Phase 8 (Polish) → Final production-ready version

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: US1+US2 (Authentication)
   - Developer B: US3 (Landing Page) - can work in parallel
3. After Authentication complete:
   - Developer A: US4 (Task Management)
   - Developer B: US5 (Logout) - can work in parallel
   - Developer C: US6 (Responsive) - can work in parallel
4. Team completes Phase 8 (Polish) together

---

## Task Summary

**Total Tasks**: 93 tasks

**Tasks by Phase**:
- Phase 1 (Setup): 6 tasks
- Phase 2 (Foundational): 9 tasks
- Phase 3 (US1+US2 - Authentication): 13 tasks
- Phase 4 (US3 - Landing Page): 5 tasks
- Phase 5 (US4 - Task Management): 21 tasks
- Phase 6 (US5 - Session Management): 8 tasks
- Phase 7 (US6 - Responsive): 7 tasks
- Phase 8 (Polish): 24 tasks

**Tasks by User Story**:
- US1+US2 (Authentication - P1): 13 tasks
- US3 (Landing Page - P2): 5 tasks
- US4 (Task Management - P1): 21 tasks
- US5 (Session Management - P2): 8 tasks
- US6 (Responsive - P3): 7 tasks
- Infrastructure (Setup + Foundational): 15 tasks
- Polish (Cross-cutting): 24 tasks

**Parallel Opportunities**: 28 tasks marked [P] can run in parallel with other tasks

**MVP Scope** (Minimum Viable Product):
- Phase 1: Setup (6 tasks)
- Phase 2: Foundational (9 tasks)
- Phase 3: US1+US2 Authentication (13 tasks)
- Phase 5: US4 Task Management (21 tasks)
- **Total MVP**: 49 tasks

**Independent Test Criteria**:
- US1+US2: Signup → auto-redirect to dashboard → see user name → logout → login → auto-redirect to dashboard
- US3: Visit / → see hero → see auth buttons → modern design
- US4: Login → create task → edit task → toggle complete → delete task → only see own tasks
- US5: Login → click logout → redirect to / → try /dashboard → redirect to /login
- US6: Access on mobile → all pages responsive → touch targets sized correctly

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Tests are NOT included (not requested in spec)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- All paths use `frontend/` prefix for monorepo structure
- Server components by default; 'use client' only when needed (forms, state, events)
- Better Auth handles JWT token storage in httpOnly cookies
- API client automatically attaches Bearer token to all requests
