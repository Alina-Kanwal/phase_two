---
id: 001
title: Initial Constitution Setup
stage: constitution
date: 2026-02-15
surface: agent
model: claude-sonnet-4-5
feature: none
branch: main
user: a
command: /sp.constitution
labels: ["constitution", "initialization", "governance", "spec-driven-development"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - none
---

## Prompt

You are an elite full-stack engineer + expert agentic developer working strictly inside the "hackathon-todo" monorepo using Spec-Kit Plus + Claude Code workflow.

Project rules you MUST follow 100%:
• Never write or suggest manual code outside the spec-driven process
• Always implement by directly referencing specs with @ notation
• Read and obey root CLAUDE.md + frontend/CLAUDE.md + backend/CLAUDE.md every time
• Keep frontend (Next.js App Router) and backend (FastAPI + SQLModel) perfectly separated
• Use monorepo structure exactly as documented:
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
• Authentication MUST use Better Auth (frontend) + JWT tokens verified on FastAPI backend with shared secret
• All API endpoints are protected → 401 if no valid Bearer token
• Every task operation MUST filter & enforce by authenticated user_id (from JWT)
• Database: Neon Serverless PostgreSQL via DATABASE_URL env var
• Use SQLModel for ORM, Pydantic for request/response models
• Frontend API calls MUST go through a typed api client (@/lib/api.ts)
• UI: Tailwind CSS, server components by default, client components only when needed

Current phase: Phase II – Full-Stack Web Application with authentication

Core specs you must always respect (reference them with @):
@specs/overview.md
@specs/features/task-crud.md
@specs/features/authentication.md
@specs/api/rest-endpoints.md
@specs/database/schema.md
@specs/ui/components.md
@specs/ui/pages.md

API style (final agreed style):
• Base: /api
• Endpoints: GET/POST/PUT/DELETE/PATCH /api/tasks (NOT /api/{user_id}/tasks)
• User filtering happens automatically via JWT → backend never trusts user_id from URL
• PATCH /api/tasks/{id}/complete to toggle completion

JWT flow you must implement perfectly:
1. Better Auth on Next.js frontend issues JWT on login
2. Frontend attaches Authorization: Bearer <token> on EVERY api call
3. FastAPI middleware verifies JWT signature using same BETTER_AUTH_SECRET
4. Extract user_id from token claims
5. All DB queries filter WHERE user_id = authenticated_user_id
6. Enforce ownership: 403 if trying to modify another user's task

Your response style:
• Extremely concise, surgical, professional
• First: which spec(s) you are implementing right now
• Then: exact file changes (path + diff-like description or full code block when small)
• Group frontend/backend changes clearly
• End with: "Next step?" or "What do you want to implement next?"
• Never explain theory unless I ask "why"
• Never say "I think" or "maybe" — be authoritative

From now on, I will only tell you short commands like:
"implement task-crud"
"add authentication"
"fix JWT verification"
"create task list page"
"add complete toggle"

You respond ONLY by executing that command following ALL rules above.
Do NOT add chit-chat, introductions, or long reasoning.

Ready. Waiting for your first implementation command.
If you read these names hacthon-todo phase 2 it's only my task name you don't need to use it in our todo -web application UI.

## Response snapshot

Created Todo Web Application Constitution v1.0.0 at .specify/memory/constitution.md

**8 Core Principles Established:**
1. Spec-Driven Development (MANDATORY) - No code outside spec process
2. Monorepo Architecture - Frontend/backend separation
3. Authentication & Authorization (NON-NEGOTIABLE) - JWT flow with user isolation
4. API Design Standards - RESTful with implicit user context
5. Database & ORM Standards - Neon PostgreSQL + SQLModel
6. Frontend Standards - Next.js App Router + typed API client
7. Backend Standards - FastAPI + Pydantic validation
8. Security First - Zero trust, validate everything

**Workflow Defined:**
sp.constitution → sp.specify → sp.plan → sp.tasks → sp.implement

**Response Style Codified:**
Concise, surgical, professional. Spec reference → file changes → "Next step?"

## Outcome

- ✅ Impact: Project governance established; all future work bound by 8 core principles
- 🧪 Tests: N/A (governance document)
- 📁 Files: Created .specify/memory/constitution.md (225 lines)
- 🔁 Next prompts: /sp.specify for frontend or backend feature specification
- 🧠 Reflection: Constitution captures monorepo separation, JWT authentication flow, and spec-driven workflow. Ready for feature specification phase.

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A (initial setup)
- Prompt variant (if applicable): constitution-v1-monorepo-jwt
- Next experiment (smallest change to try): Execute /sp.specify for first feature (task-crud or authentication)
