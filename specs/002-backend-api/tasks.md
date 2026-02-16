# Tasks: Backend API with JWT Authentication

**Input**: Design documents from `/specs/002-backend-api/`
**Prerequisites**: plan.md (required), spec.md (required), data-model.md, contracts/, research.md, quickstart.md

**Tests**: Tests are NOT included as they were not explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Backend API**: All code under `backend/` directory
- FastAPI structure: `backend/main.py`, `backend/routes/`, `backend/services/`
- Models: `backend/models.py`, `backend/schemas.py`
- Configuration: `backend/config.py`, `backend/db.py`, `backend/auth.py`

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Initialize backend project structure and dependencies

- [x] T001 Create backend directory structure per implementation plan
- [x] T002 Create requirements.txt with FastAPI, SQLModel, PyJWT, Pydantic, python-dotenv, uvicorn, psycopg2-binary
- [x] T003 Create .env.example with NEON_DB_URL, BETTER_AUTH_SECRET, BETTER_AUTH_URL placeholders
- [x] T004 Create backend/README.md with setup instructions from quickstart.md

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 [P] Create config.py with Settings class for environment variable loading and validation
- [x] T006 [P] Create exceptions.py with custom exception classes (UnauthorizedException, ForbiddenException, NotFoundException)
- [x] T007 Create db.py with SQLModel engine setup and session dependency using NEON_DB_URL
- [x] T008 Create models.py with Task SQLModel (id, user_id, title, description, completed, created_at, updated_at)
- [x] T009 [P] Create schemas.py with Pydantic models (TaskCreate, TaskUpdate, TaskResponse, TaskListResponse)
- [x] T010 Create auth.py with JWT verification dependency (verify_token, get_current_user)
- [x] T011 Create main.py with FastAPI app initialization, CORS middleware, exception handlers
- [x] T012 [P] Create services/ directory and services/__init__.py
- [x] T013 [P] Create routes/ directory and routes/__init__.py

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Authenticated Task Retrieval (Priority: P1) 🎯 MVP

**Goal**: Enable authenticated users to retrieve their task list with proper user isolation

**Independent Test**: Send GET /api/tasks with valid JWT token → verify only user's tasks returned → verify 401 without token

### Implementation for User Story 1

- [x] T014 [US1] Create services/task_service.py with TaskService class
- [x] T015 [US1] Implement TaskService.list_tasks(db, user_id) method with user_id filtering
- [x] T016 [US1] Create routes/tasks.py with APIRouter for task endpoints
- [x] T017 [US1] Implement GET /api/tasks route handler that calls TaskService.list_tasks
- [x] T018 [US1] Add auth dependency (get_current_user) to GET /api/tasks route
- [x] T019 [US1] Register tasks router in main.py with /api prefix

**Checkpoint**: Users can retrieve their task list with JWT authentication

---

## Phase 4: User Story 2 - Task Creation (Priority: P1) 🎯 MVP

**Goal**: Enable authenticated users to create new tasks with automatic user ownership

**Independent Test**: Send POST /api/tasks with valid JWT token and task data → verify task created with user_id from JWT → verify appears in GET /api/tasks

### Implementation for User Story 2

- [x] T020 [US2] Implement TaskService.create_task(db, user_id, task_data) method in services/task_service.py
- [x] T021 [US2] Implement POST /api/tasks route handler in routes/tasks.py
- [x] T022 [US2] Add auth dependency to POST /api/tasks route
- [x] T023 [US2] Add request validation using TaskCreate schema
- [x] T024 [US2] Return 201 status with created task using TaskResponse schema

**Checkpoint**: Users can create tasks that are automatically associated with their user_id

---

## Phase 5: User Story 3 - Task Modification and Deletion (Priority: P1) 🎯 MVP

**Goal**: Enable authenticated users to update and delete their own tasks with ownership validation

**Independent Test**: Create task → send PUT /api/tasks/{id} with updates → verify updated → send DELETE /api/tasks/{id} → verify deleted → verify 403 when accessing other user's task

### Implementation for User Story 3

- [x] T025 [P] [US3] Implement TaskService.get_task(db, task_id, user_id) method in services/task_service.py
- [x] T026 [P] [US3] Implement TaskService.update_task(db, task_id, user_id, task_data) method in services/task_service.py
- [x] T027 [P] [US3] Implement TaskService.delete_task(db, task_id, user_id) method in services/task_service.py
- [x] T028 [US3] Implement PUT /api/tasks/{id} route handler in routes/tasks.py
- [x] T029 [US3] Add auth dependency to PUT /api/tasks/{id} route
- [x] T030 [US3] Add request validation using TaskUpdate schema for PUT route
- [x] T031 [US3] Implement DELETE /api/tasks/{id} route handler in routes/tasks.py
- [x] T032 [US3] Add auth dependency to DELETE /api/tasks/{id} route
- [x] T033 [US3] Return 204 No Content for successful DELETE
- [x] T034 [US3] Add 403 Forbidden handling when task not owned by user in service methods

**Checkpoint**: Users can update and delete their own tasks with proper ownership validation

---

## Phase 6: User Story 4 - Task Completion Toggle (Priority: P1) 🎯 MVP

**Goal**: Enable authenticated users to toggle task completion status

**Independent Test**: Create task → send PATCH /api/tasks/{id}/complete → verify completed=true → send again → verify completed=false

### Implementation for User Story 4

- [x] T035 [US4] Implement TaskService.toggle_complete(db, task_id, user_id) method in services/task_service.py
- [x] T036 [US4] Implement PATCH /api/tasks/{id}/complete route handler in routes/tasks.py
- [x] T037 [US4] Add auth dependency to PATCH /api/tasks/{id}/complete route
- [x] T038 [US4] Return updated task with TaskResponse schema

**Checkpoint**: Users can toggle task completion status

---

## Phase 7: User Story 5 - Single Task Retrieval (Priority: P2)

**Goal**: Enable authenticated users to retrieve a specific task by ID

**Independent Test**: Create task → send GET /api/tasks/{id} with valid JWT → verify task returned → verify 403 when accessing other user's task

### Implementation for User Story 5

- [x] T039 [US5] Implement GET /api/tasks/{id} route handler in routes/tasks.py
- [x] T040 [US5] Add auth dependency to GET /api/tasks/{id} route
- [x] T041 [US5] Call TaskService.get_task with user_id validation
- [x] T042 [US5] Return task with TaskResponse schema

**Checkpoint**: Users can retrieve individual tasks by ID

---

## Phase 8: User Story 6 - Task Filtering and Sorting (Priority: P3)

**Goal**: Enable authenticated users to filter and sort their task list

**Independent Test**: Create completed and incomplete tasks → send GET /api/tasks?status=completed → verify only completed returned → send GET /api/tasks?sort=created_desc → verify sorted correctly

### Implementation for User Story 6

- [x] T043 [US6] Update TaskService.list_tasks to accept status parameter (completed, incomplete, all)
- [x] T044 [US6] Update TaskService.list_tasks to accept sort parameter (created_asc, created_desc)
- [x] T045 [US6] Add query parameter filtering logic in TaskService.list_tasks
- [x] T046 [US6] Add query parameter sorting logic in TaskService.list_tasks
- [x] T047 [US6] Update GET /api/tasks route to accept and pass query parameters

**Checkpoint**: Users can filter and sort their task list

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and overall API quality

### CORS Configuration

- [x] T048 [P] Configure CORS middleware in main.py with frontend origin
- [x] T049 [P] Allow Authorization header in CORS configuration
- [x] T050 [P] Enable credentials in CORS for cookie-based auth

### Error Handling

- [x] T051 Register exception handlers in main.py for custom exceptions
- [x] T052 Add HTTPException handler for FastAPI exceptions
- [x] T053 Add generic exception handler for unexpected errors (500)
- [x] T054 Ensure all error responses return structured JSON with detail and status_code

### Database Initialization

- [x] T055 [P] Create scripts/ directory in backend/
- [x] T056 Create scripts/init_db.py for database schema initialization
- [x] T057 Add SQLModel.metadata.create_all() call in init_db.py
- [x] T058 Add database connection test in init_db.py

### Startup Validation

- [x] T059 Add startup event handler in main.py
- [x] T060 Validate required environment variables on startup (fail-fast)
- [x] T061 Test database connection on startup
- [x] T062 Log startup configuration (without secrets)

### Documentation

- [x] T063 [P] Add docstrings to all service methods
- [x] T064 [P] Add docstrings to all route handlers
- [x] T065 [P] Update main.py with API metadata (title, description, version)
- [x] T066 Verify OpenAPI docs accessible at /docs

### Final Validation

- [x] T067 Test all endpoints with valid JWT token
- [x] T068 Test all endpoints without JWT token (verify 401)
- [x] T069 Test user isolation (verify 403 when accessing other user's tasks)
- [x] T070 Test validation errors (verify 422 for invalid input)
- [x] T071 Verify all error responses follow structured format

**Checkpoint**: ✅ API is production-ready with proper error handling, CORS, and validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-8)**: All depend on Foundational phase completion
  - US1 (Task Retrieval - P1) - Phase 3: Can start after Foundational
  - US2 (Task Creation - P1) - Phase 4: Can start after Foundational (independent)
  - US3 (Task Modification/Deletion - P1) - Phase 5: Depends on US1 (needs get_task method)
  - US4 (Task Completion Toggle - P1) - Phase 6: Depends on US1 (needs get_task method)
  - US5 (Single Task Retrieval - P2) - Phase 7: Depends on US3 (uses get_task method)
  - US6 (Filtering/Sorting - P3) - Phase 8: Depends on US1 (modifies list_tasks)
- **Polish (Phase 9)**: Depends on all desired user stories being complete

### User Story Dependencies

- **US1 (Task Retrieval - P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **US2 (Task Creation - P1)**: Can start after Foundational (Phase 2) - Independent of other stories
- **US3 (Task Modification/Deletion - P1)**: Depends on US1 (uses get_task method from T025)
- **US4 (Task Completion Toggle - P1)**: Depends on US1 (uses get_task method from T025)
- **US5 (Single Task Retrieval - P2)**: Depends on US3 (get_task method already implemented)
- **US6 (Filtering/Sorting - P3)**: Depends on US1 (modifies list_tasks method)

### Within Each User Story

- Service methods before route handlers
- Route handlers before router registration
- Core implementation before edge cases
- Story complete before moving to next priority

### Parallel Opportunities

**Phase 1 (Setup)**: All tasks can run in parallel (different files)

**Phase 2 (Foundational)**: Parallel opportunities:
- T005, T006, T009, T012, T013 (different files, no dependencies)

**Phase 3 (US1)**: Sequential (same service and route file)

**Phase 4 (US2)**: Sequential (modifies same files as US1)

**Phase 5 (US3)**: Parallel opportunities:
- T025, T026, T027 (different service methods, can be written in parallel)

**Phase 6 (US4)**: Sequential (modifies same files)

**Phase 7 (US5)**: Sequential (modifies same files)

**Phase 8 (US6)**: Sequential (modifies existing methods)

**Phase 9 (Polish)**: Parallel opportunities:
- T048, T049, T050 (CORS configuration)
- T055, T063, T064, T065 (different files)

---

## Parallel Example: Task Modification and Deletion (User Story 3)

```bash
# Launch all service methods together:
Task: "Implement TaskService.get_task method in services/task_service.py"
Task: "Implement TaskService.update_task method in services/task_service.py"
Task: "Implement TaskService.delete_task method in services/task_service.py"

# Then implement routes sequentially (same file):
Task: "Implement PUT /api/tasks/{id} route handler in routes/tasks.py"
Task: "Implement DELETE /api/tasks/{id} route handler in routes/tasks.py"
```

---

## Implementation Strategy

### MVP First (Core CRUD Operations)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: US1 (Task Retrieval)
4. Complete Phase 4: US2 (Task Creation)
5. Complete Phase 5: US3 (Task Modification/Deletion)
6. Complete Phase 6: US4 (Task Completion Toggle)
7. **STOP and VALIDATE**: Test all CRUD operations with JWT authentication
8. Deploy/demo MVP

### Incremental Delivery (Recommended)

1. Complete Setup + Foundational → Foundation ready
2. Add US1 (Task Retrieval) → Test independently → Can list tasks
3. Add US2 (Task Creation) → Test independently → Can create tasks
4. Add US3 (Task Modification/Deletion) → Test independently → Deploy/Demo (MVP!)
5. Add US4 (Task Completion Toggle) → Test independently → Deploy/Demo (Enhanced MVP)
6. Add US5 (Single Task Retrieval) → Test independently → Deploy/Demo (Complete P1+P2)
7. Add US6 (Filtering/Sorting) → Test independently → Deploy/Demo (All features)
8. Add Phase 9 (Polish) → Final production-ready version

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: US1 (Task Retrieval)
   - Developer B: US2 (Task Creation) - can work in parallel
3. After US1 complete:
   - Developer A: US3 (Task Modification/Deletion)
   - Developer B: US4 (Task Completion Toggle) - can work in parallel after US1
4. After US3 complete:
   - Developer A: US5 (Single Task Retrieval)
   - Developer B: US6 (Filtering/Sorting) - can work in parallel
5. Team completes Phase 9 (Polish) together

---

## Task Summary

**Total Tasks**: 71 tasks

**Tasks by Phase**:
- Phase 1 (Setup): 4 tasks
- Phase 2 (Foundational): 9 tasks
- Phase 3 (US1 - Task Retrieval): 6 tasks
- Phase 4 (US2 - Task Creation): 5 tasks
- Phase 5 (US3 - Task Modification/Deletion): 10 tasks
- Phase 6 (US4 - Task Completion Toggle): 4 tasks
- Phase 7 (US5 - Single Task Retrieval): 4 tasks
- Phase 8 (US6 - Filtering/Sorting): 5 tasks
- Phase 9 (Polish): 24 tasks

**Tasks by User Story**:
- US1 (Task Retrieval - P1): 6 tasks
- US2 (Task Creation - P1): 5 tasks
- US3 (Task Modification/Deletion - P1): 10 tasks
- US4 (Task Completion Toggle - P1): 4 tasks
- US5 (Single Task Retrieval - P2): 4 tasks
- US6 (Filtering/Sorting - P3): 5 tasks
- Infrastructure (Setup + Foundational): 13 tasks
- Polish (Cross-cutting): 24 tasks

**Parallel Opportunities**: 15 tasks marked [P] can run in parallel with other tasks

**MVP Scope** (Minimum Viable Product):
- Phase 1: Setup (4 tasks)
- Phase 2: Foundational (9 tasks)
- Phase 3: US1 Task Retrieval (6 tasks)
- Phase 4: US2 Task Creation (5 tasks)
- Phase 5: US3 Task Modification/Deletion (10 tasks)
- Phase 6: US4 Task Completion Toggle (4 tasks)
- **Total MVP**: 38 tasks

**Independent Test Criteria**:
- US1: GET /api/tasks with JWT → returns user's tasks → 401 without token
- US2: POST /api/tasks with JWT → creates task → appears in GET /api/tasks
- US3: PUT/DELETE /api/tasks/{id} → updates/deletes task → 403 for other user's task
- US4: PATCH /api/tasks/{id}/complete → toggles completion status
- US5: GET /api/tasks/{id} → returns single task → 403 for other user's task
- US6: GET /api/tasks?status=completed → returns filtered tasks

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Tests are NOT included (not requested in spec)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- All paths use `backend/` prefix for monorepo structure
- Service layer handles business logic; routes delegate to services
- JWT verification via FastAPI dependency injection
- User isolation enforced at service layer (all queries filtered by user_id)
