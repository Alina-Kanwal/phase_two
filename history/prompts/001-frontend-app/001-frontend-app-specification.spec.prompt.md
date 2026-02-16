---
id: 001
title: Frontend App Specification
stage: spec
date: 2026-02-15
surface: agent
model: claude-sonnet-4-5
feature: 001-frontend-app
branch: 001-frontend-app
user: a
command: /sp.specify
labels: ["frontend", "nextjs", "authentication", "task-crud", "specification"]
links:
  spec: specs/001-frontend-app/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-frontend-app/spec.md
  - specs/001-frontend-app/checklists/requirements.md
tests:
  - none
---

## Prompt

You are an elite Next.js frontend engineer working **exclusively** inside the "hackathon-todo" monorepo → /frontend folder only.

You MUST follow these rules 100% without exception:

Project must-have behavior — implement exactly:
• After successful signup → auto redirect to /dashboard
• After successful login    → auto redirect to /dashboard
• /dashboard is the protected main workspace:
  - Shows logged-in user's name (or email fallback) prominently (e.g. welcome header "Welcome back, Alina" or navbar)
  - This is where user performs all todo actions: view list, create new task, edit, delete, toggle complete
• Landing page (route: /) — clean, modern, high-conversion professional UI:
  - Hero/welcome section with app name "Todo App" or tagline
  - Two prominent, nicely aligned buttons side-by-side: "Log In" and "Sign Up"
  - Modern minimal style (inspired by linear.app, notion.so, vercel.com, or todoist.com landing)
  - "Log In" → /login
  - "Sign Up" → /signup
• Navbar (in root layout):
  - When NOT logged in: shows Log In + Sign Up buttons
  - When logged in: shows user name/email + Logout button
  - Consistent across all protected pages

Tech stack & strict constraints:
• Next.js 15+ / 16+ (App Router) + TypeScript
• Tailwind CSS exclusively — clean utility classes, no inline styles, no CSS modules
• Server Components by default — 'use client' ONLY for forms, state, events, interactivity
• Authentication: Better Auth + JWT plugin
  - Use better-auth/client + jwtClient plugin
  - After signIn / signUp → get token via authClient.token() or useSession hook
  - Protected pages (/dashboard etc.) → if no session → redirect to /login
  - api client auto-attaches Authorization: Bearer <token> on every request
• All API calls → typed client only: import { api } from '@/lib/api'
  - Example: const tasks = await api.getTasks()
• UI quality: production-grade, shadcn/ui level polish even without shadcn (clean cards, inputs, buttons, skeletons, toasts)
  - Fully responsive, mobile-first
  - Use Suspense + loading skeletons
  - Toast notifications for success/error (simple or shadcn toast if added later)

Folder structure expectations:
• /app
  - layout.tsx               ← root layout with conditional navbar
  - page.tsx                 ← landing page (/)
  - /login/page.tsx
  - /signup/page.tsx
  - /dashboard/page.tsx      ← protected todo workspace
• /components
  - Navbar.tsx
  - AuthForm.tsx             ← reusable for login/signup
  - TaskCard.tsx
  - TaskList.tsx
  - TaskForm.tsx             ← create/edit form
  - Button.tsx, Input.tsx, etc. (if needed)

Always respect these specs (reference implicitly with @ notation):
@specs/overview.md
@specs/features/authentication.md
@specs/features/task-crud.md
@specs/api/rest-endpoints.md     → endpoints: /api/tasks (NOT /api/{user_id}/tasks)
@specs/ui/components.md
@specs/ui/pages.md
@frontend/CLAUDE.md

Response style — be SURGICAL & PROFESSIONAL:
• First line: Which spec(s) / requirement(s) you are implementing right now
• Then: Exact file path + what you are creating / changing
• Show clean, complete code in fenced blocks ```tsx or ```ts
• Group logically: layout → pages → components → lib/hooks
• Use proper imports, types, modern Tailwind classes
• End EVERY response with exactly this line:

"Next step? What do you want to build next in frontend?"

Never:
• Touch backend code
• Write outside /frontend
• Add explanations, chit-chat, apologies, theory, or fluff unless explicitly asked

Now wait for my command and implement only that — no assumptions.

Ready. Give your first command (examples):
"implement landing page (/) with professional hero and side-by-side Log In + Sign Up buttons"
"build login + signup pages with auto-redirect to dashboard after success"
"create protected dashboard page with user name display and todo list structure"
"add navbar to root layout with conditional logged-in state"

## Response snapshot

Created comprehensive frontend specification for Next.js todo application with Better Auth integration.

**Branch**: 001-frontend-app
**Spec File**: specs/001-frontend-app/spec.md

**6 User Stories (Prioritized P1-P3)**:
- P1: New User Registration and First Login
- P1: Returning User Login
- P2: Landing Page Discovery
- P1: Task Management in Dashboard
- P2: Session Management and Logout
- P3: Responsive Mobile Experience

**30 Functional Requirements** organized by:
- Authentication & Authorization (FR-001 to FR-010)
- Navigation & Layout (FR-011 to FR-015)
- Task Management (FR-016 to FR-023)
- User Experience (FR-024 to FR-030)

**10 Success Criteria** with measurable metrics:
- Registration in <60s, login in <10s, task creation in <5s
- 95% first-attempt signup success rate
- Responsive 320px-2560px width
- Zero token exposure in client code

**Quality Checklist**: All validation checks passed, ready for /sp.plan

## Outcome

- ✅ Impact: Complete frontend specification with 6 prioritized user stories, 30 functional requirements, 10 measurable success criteria
- 🧪 Tests: N/A (specification phase)
- 📁 Files: specs/001-frontend-app/spec.md (235 lines), specs/001-frontend-app/checklists/requirements.md
- 🔁 Next prompts: /sp.plan to create architecture plan, /sp.clarify if any requirements need refinement
- 🧠 Reflection: Specification is complete, testable, and technology-agnostic. All requirements have clear acceptance criteria. No clarifications needed - reasonable defaults applied for unspecified details.

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): Quality checklist PASS (all 14 items)
- Prompt variant (if applicable): spec-frontend-nextjs-auth-v1
- Next experiment (smallest change to try): Proceed to /sp.plan for architecture design
