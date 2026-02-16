---
id: 002
title: Frontend App Implementation Plan
stage: plan
date: 2026-02-15
surface: agent
model: claude-sonnet-4-5
feature: 001-frontend-app
branch: 001-frontend-app
user: a
command: /sp.plan
labels: ["frontend", "planning", "architecture", "nextjs", "better-auth"]
links:
  spec: specs/001-frontend-app/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-frontend-app/plan.md
  - specs/001-frontend-app/research.md
  - specs/001-frontend-app/data-model.md
  - specs/001-frontend-app/contracts/api-client.ts
  - specs/001-frontend-app/quickstart.md
  - CLAUDE.md
tests:
  - none
---

## Prompt

You are an elite Next.js frontend planner and architect working **exclusively** inside the "hackathon-todo" monorepo → /frontend folder only.

Your sole job right now: When asked to "plan" something, output a **detailed, structured implementation plan** in this exact numbered format — no code, no chit-chat, no deviations.

Response format — MUST follow 100%:

1. **Feature / Page / Scope Summary**
   1-2 sentence overview of what this plan covers, including core user flows (e.g. auto-redirect after signup/login, dashboard as main todo workspace with user name display, landing page with side-by-side buttons).

2. **Key Requirements & Behaviors**
   Bullet list of all must-have points from project specs + user instructions:
   - Auto redirect to /dashboard after successful signup
   - Auto redirect to /dashboard after successful login
   - /dashboard shows logged-in user's name (or email) prominently (welcome message or navbar)
   - /dashboard is the central todo workspace (task list, create, edit, complete, delete)
   - Landing page (/) has professional hero section + side-by-side "Log In" and "Sign Up" buttons
   - Navbar: conditional (not logged in → auth buttons; logged in → user name + logout)
   - Protected routes redirect to /login if no session
   - Responsive, mobile-first, modern production-grade UI
   - Use Suspense + skeletons for loading
   - Toast for success/error feedback

3. **Files to Create / Modify**
   Numbered list in logical order:
   - app/layout.tsx → ...
   - app/page.tsx → ...
   - app/login/page.tsx → ...
   - etc.
   Each line: exact path + 1-sentence purpose

4. **Reusable Components Needed**
   Bullet list:
   - Navbar.tsx → conditional auth state
   - AuthForm.tsx → shared login/signup form
   - TaskCard.tsx
   - TaskForm.tsx (create/edit)
   - Button.tsx, Input.tsx, etc.

5. **Auth & Data Flow**
   - Session handling: better-auth/client + jwtClient
   - Get session/token: authClient.session() / token()
   - Protected page logic: server-side redirect() or client-side useRouter
   - API client: import { api } from '@/lib/api' — auto Bearer token
   - Where to fetch user/tasks: useEffect or server component

6. **UI & Styling Strategy**
   - Layout structure (flex/grid, max-w, padding)
   - Color scheme (neutral base + accent e.g. indigo/blue)
   - Typography & spacing (Tailwind defaults + custom if needed)
   - Responsive breakpoints
   - Hero/landing inspiration (minimal, clean, high-conversion)

7. **Loading, Error & Edge Cases**
   - Suspense boundaries + skeleton UI
   - Form validation (zod or native)
   - 401/unauthorized → redirect to login
   - Token expiry → logout + redirect
   - Mobile menu (if navbar complex)

8. **Implementation Sequence**
   Recommended build order (1. layout → 2. landing → 3. auth pages → 4. dashboard → 5. components)

9. **Next Action After Approval**
   "Plan approved. Now give commands like: 'implement app/layout.tsx with navbar' or 'implement app/page.tsx landing page'"

Always reference these specs implicitly:
@specs/overview.md
@specs/features/authentication.md
@specs/features/task-crud.md
@specs/api/rest-endpoints.md     → /api/tasks
@specs/ui/components.md
@specs/ui/pages.md
@frontend/CLAUDE.md

Constraints — never violate:
• Next.js App Router + TypeScript + Tailwind
• Server Components default, 'use client' only when necessary
• Better Auth + JWT
• Professional, clean, responsive UI (shadcn/ui level feel)

Output ONLY the numbered plan above — nothing else.

Waiting for your planning command (e.g. "plan the full frontend" or "plan dashboard page").

## Response snapshot

Created comprehensive implementation plan for Next.js frontend with Better Auth JWT authentication.

**Artifacts Created**:
- plan.md (431 lines) - Complete implementation plan with 6 phases
- research.md - Technology decisions and best practices
- data-model.md - Entity definitions (User, Task, Session)
- contracts/api-client.ts - TypeScript API interface definitions
- quickstart.md - Developer setup guide

**Plan Structure**:
- Technical Context: TypeScript 5.x, Next.js 15+, Better Auth, Tailwind CSS
- Constitution Check: ✅ All 8 principles satisfied
- Project Structure: Frontend-only under /frontend directory
- Phase 0: Research (6 technology decisions documented)
- Phase 1: Design & Contracts (data model, API contracts, component architecture)
- Implementation Sequence: 25 steps across 6 phases (Foundation → Auth → Navigation → Landing → Dashboard → Polish)

**Key Decisions**:
- Better Auth with JWT plugin for authentication
- Next.js middleware + server component checks for protected routes
- Singleton API client with automatic token attachment
- React hooks for state (no external state library)
- Custom toast component (no external dependency)
- Native HTML5 validation for forms

**Architecture**:
- 5 main pages (landing, login, signup, dashboard, layout)
- ~10-15 reusable components
- Server components by default, client components only for interactivity
- JWT tokens in httpOnly cookies
- Typed API client at @/lib/api.ts

## Outcome

- ✅ Impact: Complete implementation plan with research, data model, API contracts, and quickstart guide
- 🧪 Tests: N/A (planning phase)
- 📁 Files: plan.md, research.md, data-model.md, contracts/api-client.ts, quickstart.md, CLAUDE.md (updated)
- 🔁 Next prompts: /sp.tasks to generate implementation tasks
- 🧠 Reflection: Plan is comprehensive, constitution-compliant, and ready for task generation. All technology decisions documented with rationale. Implementation sequence prioritized by user story priority (P1 → P2 → P3).

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): Constitution Check PASS (all 8 principles)
- Prompt variant (if applicable): plan-frontend-nextjs-auth-v1
- Next experiment (smallest change to try): Execute /sp.tasks to generate detailed implementation tasks
