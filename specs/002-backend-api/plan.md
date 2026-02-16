# Implementation Plan: Backend API with JWT Authentication

**Branch**: `002-backend-api` | **Date**: 2026-02-16 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-backend-api/spec.md`

## Summary

Build a FastAPI backend that provides RESTful task CRUD endpoints with JWT-based authentication and user isolation. The API verifies JWT tokens issued by Better Auth, extracts user_id from token claims, and enforces user isolation at the database query level using SQLModel ORM with Neon PostgreSQL. All endpoints require valid JWT tokens and return appropriate HTTP status codes for authentication, authorization, and validation errors.

## Technical Context

**Language/Version**: Python 3.10+
**Primary Dependencies**: FastAPI, SQLModel, PyJWT, Pydantic, python-dotenv
**Storage**: Neon Serverless PostgreSQL (via SQLModel ORM)
**Testing**: pytest (unit and integration tests)
**Target Platform**: Linux server (containerized web API)
**Project Type**: Web backend (monorepo structure)
**Performance Goals**: <500ms task list retrieval (up to 1000 tasks), <300ms task creation, 100 concurrent requests without degradation
**Constraints**: 100% user isolation accuracy (zero cross-user data access), all endpoints require valid JWT, fail-fast on missing configuration
**Scale/Scope**: Support multiple users with up to 1000 tasks each, 6 REST endpoints (GET/POST/PUT/DELETE/PATCH), JWT verification on every request

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Principle I: Spec-Driven Development** ✅ PASS
- Following strict workflow: sp.specify → sp.plan → sp.tasks → sp.implement
- All implementation will reference @specs/002-backend-api/spec.md
- No exploratory coding outside spec process

**Principle II: Monorepo Architecture** ✅ PASS
- Backend code isolated in /backend folder
- No shared code with frontend except API contracts
- Specs at root level govern both subsystems

**Principle III: Authentication & Authorization** ✅ PASS
- JWT verification using shared BETTER_AUTH_SECRET
- User_id extracted from JWT claims (never from URL/body)
- All queries filtered by authenticated user_id
- 401 for invalid tokens, 403 for unauthorized resource access

**Principle IV: API Design Standards** ✅ PASS
- RESTful endpoints at /api/tasks (not /api/{user_id}/tasks)
- User context implicit from JWT token
- PATCH /api/tasks/{id}/complete for completion toggle
- Pydantic models for request/response validation
- Structured JSON errors with proper status codes

**Principle V: Database & ORM Standards** ✅ PASS
- SQLModel ORM with Neon PostgreSQL
- Connection via NEON_DB_URL environment variable
- All queries include WHERE user_id = current_user_id filter
- Pydantic models for validation

**Principle VII: Backend Standards** ✅ PASS
- FastAPI framework
- SQLModel for database models
- Pydantic for request/response validation
- JWT verification middleware on all protected routes
- Service layer pattern (no business logic in route handlers)
- Structured exceptions with proper HTTP status codes

**Principle VIII: Security First** ✅ PASS
- All endpoints protected with JWT verification
- User isolation enforced at database query level
- Environment variables for secrets (BETTER_AUTH_SECRET, NEON_DB_URL)
- Input validation via Pydantic models
- SQL injection prevention via SQLModel parameterized queries

**Gate Result**: ✅ ALL CHECKS PASSED - Proceed to Phase 0

---

## Post-Design Constitution Re-Check

*Re-evaluated after Phase 1 design completion*

**Principle I: Spec-Driven Development** ✅ PASS
- All design artifacts reference spec.md
- No implementation code written during planning
- Clear separation between planning and implementation phases

**Principle II: Monorepo Architecture** ✅ PASS
- Backend structure isolated in /backend folder
- API contracts defined in OpenAPI format for frontend integration
- No code sharing, only contract-based communication

**Principle III: Authentication & Authorization** ✅ PASS
- JWT verification implemented as FastAPI dependency
- User isolation enforced in service layer (all queries filtered by user_id)
- Auth dependency injected into all protected routes

**Principle IV: API Design Standards** ✅ PASS
- OpenAPI contract defines RESTful endpoints at /api/tasks
- User context implicit from JWT (not in URL)
- Pydantic schemas for all request/response validation
- Structured error responses with proper status codes

**Principle V: Database & ORM Standards** ✅ PASS
- SQLModel models defined with proper constraints
- All queries include user_id filter in service layer
- Database schema enforces foreign key relationships

**Principle VII: Backend Standards** ✅ PASS
- Service layer pattern implemented (services/ directory)
- Route handlers delegate to services (no business logic in routes)
- Pydantic schemas separate from SQLModel models where needed

**Principle VIII: Security First** ✅ PASS
- Environment variables for all secrets
- Input validation via Pydantic models
- User isolation at query level
- Fail-fast on missing configuration

**Final Gate Result**: ✅ ALL CHECKS PASSED - Ready for /sp.tasks

## Project Structure

### Documentation (this feature)

```text
specs/002-backend-api/
├── spec.md              # Feature specification (completed)
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (technology decisions)
├── data-model.md        # Phase 1 output (database schema)
├── quickstart.md        # Phase 1 output (setup instructions)
├── contracts/           # Phase 1 output (API contracts)
│   └── openapi.yaml     # OpenAPI 3.0 specification
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
backend/
├── main.py              # FastAPI app entry point, CORS, startup/shutdown
├── models.py            # SQLModel database models (Task)
├── schemas.py           # Pydantic request/response schemas
├── db.py                # Database engine, session management
├── auth.py              # JWT verification dependency
├── services/            # Business logic layer
│   └── task_service.py  # Task CRUD operations with user isolation
├── routes/              # API route handlers
│   └── tasks.py         # Task endpoints (delegate to services)
├── config.py            # Environment variable loading and validation
├── exceptions.py        # Custom exception classes
├── .env.example         # Environment variable template
└── requirements.txt     # Python dependencies

tests/
├── conftest.py          # Pytest fixtures (test DB, auth tokens)
├── test_auth.py         # JWT verification tests
├── test_task_routes.py  # API endpoint integration tests
└── test_task_service.py # Service layer unit tests
```

**Structure Decision**: Backend-only structure following monorepo principle. All backend code isolated in /backend folder with clear separation of concerns: models (database), schemas (API contracts), services (business logic), routes (HTTP handlers), and auth (JWT verification). Tests mirror source structure with fixtures for database and authentication setup.

## Complexity Tracking

> **No violations detected - this section is empty**

All constitution principles are satisfied without requiring additional complexity or workarounds.
