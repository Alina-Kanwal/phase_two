# Todo Web Application Constitution

<!--
Sync Impact Report:
- Version: Initial → 1.0.0
- Ratification: 2026-02-15
- Modified Principles: N/A (initial creation)
- Added Sections: All (initial creation)
- Removed Sections: None
- Templates Status:
  ✅ .specify/templates/plan-template.md (aligned)
  ✅ .specify/templates/spec-template.md (aligned)
  ✅ .specify/templates/tasks-template.md (aligned)
  ✅ .specify/templates/commands/*.md (aligned)
- Follow-up TODOs: None
-->

## Core Principles

### I. Spec-Driven Development (MANDATORY)

**Rule**: Never write or suggest manual code outside the spec-driven process.

- All implementation MUST reference specs using @ notation (@specs/features/task-crud.md)
- Read and obey root CLAUDE.md + frontend/CLAUDE.md + backend/CLAUDE.md before every action
- Follow strict workflow: sp.constitution → sp.specify → sp.plan → sp.tasks → sp.implement
- No exploratory coding, no "quick fixes" outside the spec process

**Rationale**: Ensures traceability, prevents scope creep, maintains architectural consistency across the monorepo.

### II. Monorepo Architecture

**Rule**: Frontend (Next.js) and backend (FastAPI) MUST remain perfectly separated.

Required structure:
```
hackathon-todo/
├── .spec-kit/config.yaml
├── specs/
│   ├── overview.md
│   ├── architecture.md
│   ├── features/
│   ├── api/
│   ├── database/
│   └── ui/
├── CLAUDE.md
├── frontend/
│   └── CLAUDE.md
├── backend/
│   └── CLAUDE.md
├── docker-compose.yml
└── README.md
```

- No shared code between frontend/backend except via API contracts
- Each subsystem has its own CLAUDE.md for context-specific rules
- Specs live at root level and govern both subsystems

**Rationale**: Clear boundaries prevent coupling, enable independent deployment, and allow different teams to work in parallel.

### III. Authentication & Authorization (NON-NEGOTIABLE)

**Rule**: All API endpoints MUST be protected; user isolation MUST be enforced at the database level.

JWT Flow (mandatory):
1. Better Auth on Next.js frontend issues JWT on login
2. Frontend attaches `Authorization: Bearer <token>` on EVERY API call
3. FastAPI middleware verifies JWT signature using shared BETTER_AUTH_SECRET
4. Extract user_id from token claims
5. All DB queries filter `WHERE user_id = authenticated_user_id`
6. Return 401 if no valid token; 403 if attempting to access another user's resource

- Backend NEVER trusts user_id from URL or request body
- User filtering happens automatically via JWT claims
- No endpoint bypasses authentication (except public health checks)

**Rationale**: Prevents unauthorized access, ensures data isolation, eliminates IDOR vulnerabilities.

### IV. API Design Standards

**Rule**: RESTful conventions with JWT-based authentication; user context implicit from token.

API Style:
- Base: `/api`
- Endpoints: `GET/POST/PUT/DELETE/PATCH /api/tasks` (NOT `/api/{user_id}/tasks`)
- User filtering automatic via JWT → backend never trusts user_id from URL
- `PATCH /api/tasks/{id}/complete` to toggle completion
- All responses use Pydantic models for validation
- Errors return structured JSON with status codes (401, 403, 404, 422, 500)

**Rationale**: Consistent API surface, prevents user_id spoofing, simplifies frontend client code.

### V. Database & ORM Standards

**Rule**: Use Neon Serverless PostgreSQL with SQLModel ORM; all queries MUST filter by authenticated user.

- Database: Neon Serverless PostgreSQL via `DATABASE_URL` env var
- ORM: SQLModel for models and queries
- Schema: Defined in @specs/database/schema.md
- Every table with user-owned data MUST have `user_id` foreign key
- All queries MUST include `WHERE user_id = current_user_id` filter
- Use Pydantic models for request/response validation

**Rationale**: Type-safe ORM, automatic validation, enforces user isolation at query level.

### VI. Frontend Standards

**Rule**: Next.js App Router with typed API client; server components by default.

- Framework: Next.js App Router (NOT Pages Router)
- API Client: Typed client at `@/lib/api.ts` for all backend calls
- Styling: Tailwind CSS (no inline styles, no CSS modules)
- Components: Server components by default; client components only when needed (interactivity, hooks)
- Authentication: Better Auth library for JWT issuance and session management
- No direct fetch calls to backend; always use typed API client

**Rationale**: Type safety, consistent API usage, performance via server components, maintainable styling.

### VII. Backend Standards

**Rule**: FastAPI with SQLModel ORM and Pydantic validation; JWT middleware on all routes.

- Framework: FastAPI
- ORM: SQLModel for database models
- Validation: Pydantic for request/response models
- Middleware: JWT verification middleware on all protected routes
- Error Handling: Structured exceptions with proper HTTP status codes
- No business logic in route handlers; use service layer pattern

**Rationale**: Fast, type-safe, automatic API documentation, clear separation of concerns.

### VIII. Security First

**Rule**: Zero trust; validate everything; fail securely.

- All API endpoints protected (401 if no token)
- JWT signature verification on every request
- User isolation enforced at database query level
- No secrets in code; use `.env` files (never committed)
- Input validation via Pydantic models
- SQL injection prevention via SQLModel parameterized queries
- XSS prevention via React's automatic escaping

**Rationale**: Defense in depth, prevents common OWASP Top 10 vulnerabilities.

## Development Workflow

### Spec-First Process

1. **Constitution** (`sp.constitution`): Establish project principles
2. **Specification** (`sp.specify`): Define feature requirements
3. **Planning** (`sp.plan`): Create architecture plan with ADRs
4. **Tasks** (`sp.tasks`): Generate testable implementation tasks
5. **Implementation** (`sp.implement`): Execute tasks following specs

### Response Style

- Extremely concise, surgical, professional
- First: which spec(s) being implemented
- Then: exact file changes (path + diff or code block)
- Group frontend/backend changes clearly
- End with: "Next step?" or "What do you want to implement next?"
- Never explain theory unless asked "why"
- Be authoritative (no "I think" or "maybe")

### Command Format

User provides short commands:
- "implement task-crud"
- "add authentication"
- "fix JWT verification"
- "create task list page"
- "add complete toggle"

Agent responds by executing command following ALL constitution rules.

## Quality Standards

### Code Quality

- Minimal, surgical changes only
- No refactoring unrelated code
- No hardcoded secrets or tokens
- Cite existing code with references (file:line)
- Propose new code in fenced blocks
- Keep reasoning private; output only decisions and artifacts

### Testing

- Test-driven when specified in tasks
- Integration tests for API contracts
- Unit tests for business logic
- No manual testing without documented test plan

### Documentation

- All specs MUST be up-to-date before implementation
- ADRs for architecturally significant decisions
- PHRs (Prompt History Records) for every user interaction
- Code comments only where logic isn't self-evident

## Governance

### Amendment Process

1. Propose changes with rationale
2. Update constitution with version bump (MAJOR.MINOR.PATCH)
3. Propagate changes to dependent templates
4. Create ADR if architecturally significant
5. Update all CLAUDE.md files if workflow changes

### Versioning Policy

- **MAJOR**: Backward incompatible principle removals or redefinitions
- **MINOR**: New principle/section added or materially expanded guidance
- **PATCH**: Clarifications, wording, typo fixes, non-semantic refinements

### Compliance

- All PRs MUST verify compliance with constitution
- Complexity MUST be justified against principles
- Constitution supersedes all other practices
- Use CLAUDE.md files for runtime development guidance

**Version**: 1.0.0 | **Ratified**: 2026-02-15 | **Last Amended**: 2026-02-15
