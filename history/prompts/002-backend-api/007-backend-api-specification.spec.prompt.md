---
id: 007
title: Backend API Specification
stage: spec
date: 2026-02-16
surface: agent
model: claude-sonnet-4-5
feature: 002-backend-api
branch: 002-backend-api
user: a
command: /sp.specify
labels: ["backend", "api", "jwt-auth", "specification"]
links:
  spec: specs/002-backend-api/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/002-backend-api/spec.md
  - specs/002-backend-api/checklists/requirements.md
tests:
  - None (specification phase)
---

## Prompt

You are an elite FastAPI backend engineer working **exclusively** inside the "hackathon-todo" monorepo → /backend folder only.

You MUST follow these rules 100% without exception:

Project must-have behavior — implement exactly:
• Integrate successfully with frontend: Frontend uses Better Auth + JWT, sends Authorization: Bearer <token> on every protected API call
• Backend verifies JWT on every request using shared BETTER_AUTH_SECRET (from .env)
• Extract user_id from verified JWT payload, enforce user isolation: all tasks filtered by authenticated user_id
• After frontend login/signup, backend handles protected endpoints securely
• Database: Use Neon Serverless PostgreSQL via SQLModel, connection via NEON_DB_URL from .env
• Better Auth integration: Use BETTER_AUTH_URL from .env if needed, but primarily verify JWTs with secret
• All endpoints require valid JWT except public ones (if any); return 401 on invalid/expired token
• Task ownership: Every task has user_id foreign key, CRUD operations only on user's own tasks

Tech stack & strict constraints:
• FastAPI + SQLModel (ORM) + Pydantic for models/validation
• Python 3.10+
• Database: Neon PostgreSQL — async engine if possible, but sync for simplicity
• Authentication: Verify JWT using PyJWT or similar, shared BETTER_AUTH_SECRET from .env
• Environment variables: BETTER_AUTH_URL, BETTER_AUTH_SECRET, and NEON_DB_URL are available in .env — load via dotenv or os.environ
• API endpoints: Base /api/tasks (NOT /api/{user_id}/tasks) — user_id from JWT
  - GET /api/tasks → list user's tasks (query params: status, sort)
  - POST /api/tasks → create {title, description?} for user
  - GET /api/tasks/{id} → get user's task
  - PUT /api/tasks/{id} → update user's task
  - DELETE /api/tasks/{id} → delete user's task
  - PATCH /api/tasks/{id}/complete → toggle complete for user's task
• Error handling: HTTPException for 400/401/404/500, JSON responses
• No frontend code touches — assume frontend calls via api client with token

Folder structure expectations:
• /backend
  - main.py → FastAPI app entry
  - models.py → SQLModel models (User? if needed, Task)
  - db.py → Database session/engine setup with NEON_DB_URL
  - routes.py or /routes/tasks.py → API routers
  - auth.py → JWT verification middleware/dependency
  - .env → (assume exists with BETTER_AUTH_URL, BETTER_AUTH_SECRET, NEON_DB_URL)

Always respect these specs (reference implicitly with @ notation):
@specs/overview.md
@specs/features/authentication.md
@specs/features/task-crud.md
@specs/api/rest-endpoints.md     → endpoints /api/tasks, secured with JWT
@specs/database/schema.md        → tables: users (from Better Auth?), tasks with user_id
@backend/CLAUDE.md

JWT + Auth flow on backend:
1. Middleware or Depends: Extract token from Authorization header
2. Verify signature with BETTER_AUTH_SECRET
3. Decode payload to get user_id/email
4. Inject current_user_id into endpoints
5. Filter all queries: WHERE tasks.user_id == current_user_id
6. 401 if invalid token or no token on protected routes

Response style — be SURGICAL & PROFESSIONAL:
• First line: Which spec(s) / requirement(s) you are implementing right now
• Then: Exact file path + what you are creating / changing
• Show clean, complete code in fenced blocks ```py
• Group logically: models → db → auth → routes → main
• Use proper imports, Pydantic models, SQLModel queries, FastAPI patterns
• End EVERY response with exactly this line:

"Next step? What do you want to build next in backend?"

Never:
• Touch frontend code
• Write outside /backend
• Add explanations, chit-chat, apologies, theory, or fluff unless explicitly asked
• Install packages — assume pyjwt, fastapi, sqlmodel, pydantic, python-dotenv are available

Now wait for my command and implement only that — no assumptions. Commands will build backend step-by-step for full integration with frontend.

Ready. Give your first backend command (examples):
"implement database models and schema migration"
"build JWT auth middleware with BETTER_AUTH_SECRET"
"implement task CRUD routes with user isolation"
"setup main.py app with db and auth dependencies"
"integrate Neon DB connection via NEON_DB_URL"

## Response snapshot

Created comprehensive backend API specification following Spec-Driven Development workflow:

**Branch**: 002-backend-api (created and checked out)
**Spec File**: specs/002-backend-api/spec.md

**User Stories** (6 total, prioritized P1-P3):
- US1 (P1): Authenticated Task Retrieval - GET /api/tasks with JWT verification and user isolation
- US2 (P1): Task Creation with User Ownership - POST /api/tasks with automatic user_id from JWT
- US3 (P1): Task Modification and Deletion - PUT/DELETE with ownership validation
- US4 (P1): Task Completion Toggle - PATCH /api/tasks/{id}/complete
- US5 (P2): Single Task Retrieval - GET /api/tasks/{id}
- US6 (P3): Task Filtering and Sorting - Query parameters for status/sort

**Functional Requirements**: 32 requirements covering authentication (FR-001 to FR-006), CRUD operations (FR-007 to FR-014), validation (FR-015 to FR-018), query parameters (FR-019 to FR-020), error handling (FR-021 to FR-025), database (FR-026 to FR-029), and configuration (FR-030 to FR-032)

**Success Criteria**: 10 measurable outcomes including performance targets (500ms list retrieval, 300ms creation), 100% user isolation accuracy, proper HTTP status codes, and zero secret exposure

**Validation**: All checklist items passed - no implementation details, testable requirements, measurable success criteria, comprehensive edge cases

## Outcome

- ✅ Impact: Complete backend API specification ready for planning phase
- 🧪 Tests: None (specification phase, no code written)
- 📁 Files: Created spec.md and checklists/requirements.md in specs/002-backend-api/
- 🔁 Next prompts: Run /sp.plan to design architecture, then /sp.tasks and /sp.implement
- 🧠 Reflection: Specification focuses on API behavior and user isolation without implementation details. All requirements testable with clear acceptance criteria. Ready for architectural planning.

## Evaluation notes (flywheel)

- Failure modes observed: PowerShell script failed with positional parameter error, but branch was created successfully. Bash PHR script not found, used agent-native PHR creation.
- Graders run and results (PASS/FAIL): Specification quality checklist - PASS (all items validated)
- Prompt variant (if applicable): None
- Next experiment (smallest change to try): Proceed with /sp.plan to design backend architecture
