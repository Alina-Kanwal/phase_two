# Research: Backend API Technology Decisions

**Feature**: Backend API with JWT Authentication
**Date**: 2026-02-16
**Status**: Complete

## Overview

This document captures the technology decisions, rationale, and alternatives considered for the backend API implementation. All decisions align with the project constitution and feature specification requirements.

## Technology Stack Decisions

### Decision 1: FastAPI Framework

**Chosen**: FastAPI

**Rationale**:
- Constitution Principle VII mandates FastAPI for backend
- Automatic OpenAPI documentation generation
- Native async support for high performance
- Built-in Pydantic validation
- Type hints throughout for IDE support
- Excellent performance (comparable to Node.js and Go)
- Large ecosystem and active community

**Alternatives Considered**:
- Flask: Simpler but lacks automatic validation and async support
- Django REST Framework: More opinionated, heavier, slower
- Not considered due to constitution mandate

**Implementation Notes**:
- Use FastAPI 0.100+ for latest features
- Leverage dependency injection for auth and database sessions
- Use APIRouter for modular route organization

---

### Decision 2: SQLModel ORM

**Chosen**: SQLModel

**Rationale**:
- Constitution Principle V mandates SQLModel
- Combines SQLAlchemy and Pydantic for type safety
- Single model definition for database and API schemas
- Excellent IDE support with type hints
- Seamless integration with FastAPI
- Supports both sync and async operations

**Alternatives Considered**:
- SQLAlchemy alone: More verbose, separate schema definitions
- Tortoise ORM: Async-first but less mature ecosystem
- Not considered due to constitution mandate

**Implementation Notes**:
- Use synchronous engine for simplicity (async not required for MVP)
- Define models with proper relationships and constraints
- Use Pydantic models for request/response when schema differs from database model

---

### Decision 3: JWT Verification with PyJWT

**Chosen**: PyJWT library

**Rationale**:
- Industry standard for JWT handling in Python
- Supports all JWT algorithms (HS256 for shared secret)
- Simple API for token verification and decoding
- Well-tested and maintained
- No external service dependencies

**Alternatives Considered**:
- python-jose: Similar functionality, less popular
- authlib: More comprehensive but heavier
- Custom implementation: Reinventing the wheel, security risk

**Implementation Notes**:
- Verify signature using BETTER_AUTH_SECRET
- Extract user_id from token claims (check both 'user_id' and 'sub')
- Handle token expiration automatically
- Return 401 for any verification failure

---

### Decision 4: Neon Serverless PostgreSQL

**Chosen**: Neon PostgreSQL

**Rationale**:
- Constitution Principle V mandates Neon PostgreSQL
- Serverless architecture (auto-scaling, pay-per-use)
- PostgreSQL compatibility (standard SQL, ACID compliance)
- Built-in connection pooling
- Excellent for development and production
- No infrastructure management required

**Alternatives Considered**:
- Standard PostgreSQL: Requires infrastructure management
- SQLite: Not suitable for multi-user production
- Not considered due to constitution mandate

**Implementation Notes**:
- Use connection string from NEON_DB_URL environment variable
- Enable connection pooling in SQLModel engine
- Use UTC timezone for all timestamps
- Implement proper error handling for connection failures

---

### Decision 5: Service Layer Pattern

**Chosen**: Service layer between routes and database

**Rationale**:
- Constitution Principle VII mandates service layer pattern
- Separates business logic from HTTP handling
- Easier to test (mock services in route tests)
- Reusable logic across multiple endpoints
- Clear separation of concerns

**Alternatives Considered**:
- Direct database access in routes: Violates constitution, harder to test
- Repository pattern: More abstraction than needed for this scope

**Implementation Notes**:
- Create TaskService class with methods for each operation
- Inject database session via dependency injection
- Pass authenticated user_id to all service methods
- Service methods return domain objects, routes convert to responses

---

### Decision 6: Environment Configuration

**Chosen**: python-dotenv for environment variables

**Rationale**:
- Simple and standard approach for Python applications
- Loads .env file in development
- Uses system environment variables in production
- No additional dependencies or complexity
- Fail-fast validation on startup

**Alternatives Considered**:
- Pydantic Settings: More features but overkill for 3 variables
- python-decouple: Similar functionality, less popular
- Direct os.environ: No .env file support

**Implementation Notes**:
- Create config.py with Settings class
- Validate required variables on startup (fail if missing)
- Provide .env.example template
- Never commit .env file to version control

---

### Decision 7: Error Handling Strategy

**Chosen**: Custom exception classes with FastAPI exception handlers

**Rationale**:
- Consistent error responses across all endpoints
- Proper HTTP status codes (401, 403, 404, 422, 500)
- Structured JSON error format
- Separation of error types (auth, validation, not found, server)
- Easy to extend for new error types

**Alternatives Considered**:
- HTTPException only: Less semantic, harder to handle consistently
- Custom middleware: More complex, harder to maintain

**Implementation Notes**:
- Define custom exceptions: UnauthorizedException, ForbiddenException, NotFoundException
- Register exception handlers in main.py
- Return structured JSON: {"detail": "message", "status_code": 401}
- Log detailed errors server-side, return generic messages to clients

---

### Decision 8: Testing Strategy

**Chosen**: pytest with fixtures for database and auth

**Rationale**:
- Industry standard for Python testing
- Excellent fixture system for test setup
- Supports both unit and integration tests
- FastAPI provides TestClient for endpoint testing
- Easy to mock dependencies

**Alternatives Considered**:
- unittest: More verbose, less flexible
- nose2: Less popular, smaller ecosystem

**Implementation Notes**:
- Use in-memory SQLite for test database (fast, isolated)
- Create fixtures for test database session
- Create fixtures for valid/invalid JWT tokens
- Test each endpoint with various auth scenarios
- Test service layer independently with mocked database

---

## Integration Points

### Frontend Integration

**JWT Token Flow**:
1. Frontend obtains JWT from Better Auth after login/signup
2. Frontend stores token securely (httpOnly cookie managed by Better Auth)
3. Frontend sends token in Authorization header: `Bearer {token}`
4. Backend verifies token signature and extracts user_id
5. Backend uses user_id to filter all database queries

**API Contract**:
- All endpoints at /api/tasks base path
- JSON request/response format
- Standard HTTP methods (GET, POST, PUT, DELETE, PATCH)
- Consistent error response structure

### Database Integration

**Schema Requirements**:
- tasks table with columns: id, user_id, title, description, completed, created_at, updated_at
- user_id foreign key (references users table from Better Auth)
- Indexes on user_id for query performance
- UTC timestamps for all datetime fields

**Query Pattern**:
- All queries include WHERE user_id = {authenticated_user_id}
- Use SQLModel select() with filter conditions
- Parameterized queries prevent SQL injection

---

## Performance Considerations

**Database Queries**:
- Index on tasks.user_id for fast filtering
- Limit result sets (pagination for large lists)
- Use select() with specific columns when full object not needed

**JWT Verification**:
- Verification happens on every request (stateless)
- PyJWT is fast (<1ms per verification)
- No database lookup required for auth

**Concurrency**:
- FastAPI handles concurrent requests efficiently
- Database connection pooling prevents bottlenecks
- Stateless design enables horizontal scaling

---

## Security Considerations

**JWT Verification**:
- Verify signature on every request (no trust)
- Check token expiration automatically
- Extract user_id from verified claims only
- Never trust user_id from URL or request body

**User Isolation**:
- All queries filtered by authenticated user_id
- Return 403 when attempting to access other users' resources
- Database-level enforcement (not just application-level)

**Input Validation**:
- Pydantic models validate all request data
- Reject invalid JSON with 422 status
- Enforce field length limits (title: 500 chars, description: 5000 chars)

**Error Messages**:
- Generic messages to clients (no sensitive details)
- Detailed logging server-side for debugging
- No stack traces in production responses

---

## Deployment Considerations

**Environment Variables**:
- BETTER_AUTH_SECRET: Shared secret for JWT verification
- NEON_DB_URL: PostgreSQL connection string
- BETTER_AUTH_URL: Frontend Better Auth URL (optional, for reference)

**Startup Validation**:
- Check all required environment variables on startup
- Test database connection on startup
- Fail fast with clear error messages if misconfigured

**CORS Configuration**:
- Allow frontend origin (localhost in dev, domain in prod)
- Allow Authorization header
- Allow credentials for cookie-based auth

---

## Open Questions

None - all technical decisions are clear from specification and constitution.

---

## References

- FastAPI Documentation: https://fastapi.tiangolo.com/
- SQLModel Documentation: https://sqlmodel.tiangolo.com/
- PyJWT Documentation: https://pyjwt.readthedocs.io/
- Neon PostgreSQL: https://neon.tech/docs
- Project Constitution: .specify/memory/constitution.md
- Feature Specification: specs/002-backend-api/spec.md
