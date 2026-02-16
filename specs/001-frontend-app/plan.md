# Implementation Plan: Frontend Todo Application

**Branch**: `001-frontend-app` | **Date**: 2026-02-15 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-frontend-app/spec.md`

## Summary

Build a complete Next.js 15+ frontend application with Better Auth JWT authentication, featuring a professional landing page, login/signup flows with auto-redirect to dashboard, and a protected dashboard workspace where authenticated users can perform full CRUD operations on their personal todo tasks. The application enforces user isolation via JWT tokens, uses server components by default with client components only for interactivity, and provides a production-grade responsive UI with Tailwind CSS.

## Technical Context

**Language/Version**: TypeScript 5.x with Next.js 15+/16+ (App Router)
**Primary Dependencies**:
- better-auth (with JWT plugin) for authentication
- Tailwind CSS for styling
- React 18+ (server components default)
- TypeScript for type safety

**Storage**: Backend API (FastAPI) via typed client at `@/lib/api.ts`
**Testing**: React Testing Library + Jest (or Vitest) for component tests
**Target Platform**: Web browsers (modern, JavaScript-enabled)
**Project Type**: Web frontend (monorepo structure under `/frontend`)
**Performance Goals**:
- Page transitions <2s on standard broadband
- Interactive elements respond <100ms
- Task list displays <1s after dashboard load

**Constraints**:
- Server components by default; 'use client' only when necessary
- No direct fetch calls; all API calls via typed client
- JWT token auto-attached to all requests
- Protected routes redirect to /login if unauthenticated
- Responsive 320px-2560px width

**Scale/Scope**:
- 6 user stories (3 P1, 2 P2, 1 P3)
- 30 functional requirements
- 5 main pages (landing, login, signup, dashboard, layout)
- ~10-15 reusable components

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### ✅ I. Spec-Driven Development (MANDATORY)
- All implementation references specs using @ notation
- Following strict workflow: constitution → specify → plan → tasks → implement
- No exploratory coding outside spec process

### ✅ II. Monorepo Architecture
- Frontend code lives exclusively in `/frontend` folder
- No shared code with backend except via API contracts
- Specs at root level govern both subsystems

### ✅ III. Authentication & Authorization (NON-NEGOTIABLE)
- Better Auth with JWT plugin for token issuance
- Frontend attaches `Authorization: Bearer <token>` on every API call
- Protected routes redirect to /login if no session
- User isolation enforced (backend filters by JWT user_id)

### ✅ IV. API Design Standards
- API base: `/api`
- Endpoints: `GET/POST/PUT/DELETE/PATCH /api/tasks`
- User filtering automatic via JWT (no user_id in URL)
- Typed API client at `@/lib/api.ts`

### ✅ VI. Frontend Standards
- Next.js App Router (NOT Pages Router)
- Typed API client for all backend calls
- Tailwind CSS exclusively (no inline styles, no CSS modules)
- Server components by default; client components only when needed
- Better Auth library for JWT issuance and session management

### ✅ VIII. Security First
- Zero trust: validate everything
- No secrets in code (use .env)
- JWT tokens in secure httpOnly cookies
- XSS prevention via React's automatic escaping

**Gate Result**: ✅ PASS - All constitution principles satisfied

## Project Structure

### Documentation (this feature)

```text
specs/001-frontend-app/
├── spec.md              # Feature specification (completed)
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (technology decisions)
├── data-model.md        # Phase 1 output (entities and state)
├── quickstart.md        # Phase 1 output (setup instructions)
├── contracts/           # Phase 1 output (API contracts)
│   └── api-client.ts    # TypeScript API client interface
├── checklists/
│   └── requirements.md  # Quality checklist (completed)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created yet)
```

### Source Code (repository root)

```text
frontend/
├── app/
│   ├── layout.tsx           # Root layout with Navbar
│   ├── page.tsx             # Landing page (/)
│   ├── login/
│   │   └── page.tsx         # Login page
│   ├── signup/
│   │   └── page.tsx         # Signup page
│   └── dashboard/
│       ├── page.tsx         # Protected dashboard (main workspace)
│       └── loading.tsx      # Loading skeleton
├── components/
│   ├── Navbar.tsx           # Conditional navbar (auth state)
│   ├── AuthForm.tsx         # Reusable login/signup form
│   ├── TaskList.tsx         # Task list container
│   ├── TaskCard.tsx         # Individual task display
│   ├── TaskForm.tsx         # Create/edit task form
│   ├── Button.tsx           # Reusable button component
│   ├── Input.tsx            # Reusable input component
│   └── Toast.tsx            # Toast notification component
├── lib/
│   ├── api.ts               # Typed API client (auto Bearer token)
│   ├── auth.ts              # Better Auth client setup
│   └── utils.ts             # Utility functions
├── hooks/
│   ├── useSession.ts        # Session management hook
│   └── useTasks.ts          # Task data fetching hook
├── types/
│   ├── user.ts              # User type definitions
│   └── task.ts              # Task type definitions
├── middleware.ts            # Auth middleware for protected routes
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
├── next.config.js           # Next.js configuration
├── package.json             # Dependencies
└── .env.local               # Environment variables (not committed)
```

**Structure Decision**: Web application structure with frontend-only code. All files live under `/frontend` directory following Next.js App Router conventions. Server components by default in `app/`, client components in `components/` when needed, shared utilities in `lib/`, custom hooks in `hooks/`, and TypeScript types in `types/`.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations. All constitution principles are satisfied by the planned architecture.

---

## Phase 0: Research & Technology Decisions

### Research Topics

1. **Better Auth JWT Integration**
   - How to configure Better Auth with JWT plugin in Next.js App Router
   - Session management patterns (server vs client components)
   - Token storage and refresh strategies

2. **Protected Route Patterns**
   - Middleware vs component-level protection
   - Server-side redirect vs client-side redirect
   - Handling session expiration gracefully

3. **API Client Architecture**
   - Typed client with automatic token attachment
   - Error handling and retry logic
   - Request/response type safety

4. **Server Component Data Fetching**
   - When to use server components vs client components
   - Data fetching patterns for authenticated requests
   - Loading states and Suspense boundaries

5. **Toast Notification Strategy**
   - Lightweight toast library vs custom implementation
   - Global toast provider pattern
   - Success/error message handling

### Technology Decisions

**Decision 1: Better Auth Configuration**
- **Chosen**: Better Auth with JWT plugin, configured in `lib/auth.ts`
- **Rationale**: Official Better Auth library provides JWT support, integrates seamlessly with Next.js App Router, handles token issuance and verification
- **Alternatives Considered**: NextAuth.js (more complex, overkill for JWT-only), custom JWT implementation (reinventing the wheel)

**Decision 2: Protected Route Strategy**
- **Chosen**: Next.js middleware for route protection + server component session checks
- **Rationale**: Middleware runs before page render, provides fast redirects, server components can verify session server-side for additional security
- **Alternatives Considered**: Client-only protection (insecure, flash of content), HOC pattern (more boilerplate)

**Decision 3: API Client Pattern**
- **Chosen**: Singleton API client class with interceptors for token attachment
- **Rationale**: Centralized token management, type-safe methods, easy to mock for testing
- **Alternatives Considered**: Raw fetch with manual token (repetitive), axios (extra dependency)

**Decision 4: State Management**
- **Chosen**: React hooks (useState, useEffect) + Server Components for initial data
- **Rationale**: Simple, no external state library needed for this scope, server components reduce client JS
- **Alternatives Considered**: Zustand (overkill), Redux (too complex), React Query (good but adds dependency)

**Decision 5: Toast Notifications**
- **Chosen**: Custom toast component with React context
- **Rationale**: Lightweight, full control, no external dependency, simple implementation
- **Alternatives Considered**: react-hot-toast (good but adds dependency), sonner (similar tradeoff)

**Decision 6: Form Validation**
- **Chosen**: Native HTML5 validation + client-side checks
- **Rationale**: Simple, no extra library, sufficient for basic email/password validation
- **Alternatives Considered**: Zod (overkill for simple forms), react-hook-form (adds complexity)

---

## Phase 1: Design & Contracts

### Data Model

See [data-model.md](./data-model.md) for complete entity definitions.

**Key Entities**:
- **User**: { id, name, email, createdAt }
- **Task**: { id, title, description?, completed, userId, createdAt, updatedAt }
- **Session**: { token, expiresAt, user }

### API Contracts

See [contracts/api-client.ts](./contracts/api-client.ts) for TypeScript interface definitions.

**Authentication Endpoints** (Better Auth handles these):
- `POST /api/auth/signup` → { user, token }
- `POST /api/auth/login` → { user, token }
- `POST /api/auth/logout` → { success }
- `GET /api/auth/session` → { user } | null

**Task Endpoints** (Backend API):
- `GET /api/tasks` → Task[]
- `POST /api/tasks` → Task
- `PUT /api/tasks/:id` → Task
- `PATCH /api/tasks/:id/complete` → Task
- `DELETE /api/tasks/:id` → { success }

### Component Architecture

**Page Components** (Server Components):
- `app/page.tsx` - Landing page with hero and auth buttons
- `app/login/page.tsx` - Login form page
- `app/signup/page.tsx` - Signup form page
- `app/dashboard/page.tsx` - Protected dashboard with task list

**Layout Components**:
- `app/layout.tsx` - Root layout with Navbar, metadata, providers

**Reusable Components** (Client Components when interactive):
- `Navbar.tsx` - Conditional navbar based on auth state
- `AuthForm.tsx` - Shared form for login/signup
- `TaskList.tsx` - Task list container with empty state
- `TaskCard.tsx` - Individual task with complete/edit/delete actions
- `TaskForm.tsx` - Create/edit task form
- `Button.tsx` - Reusable button with variants
- `Input.tsx` - Reusable input with validation
- `Toast.tsx` - Toast notification component

**Utility Modules**:
- `lib/api.ts` - API client with typed methods
- `lib/auth.ts` - Better Auth client configuration
- `hooks/useSession.ts` - Session management hook
- `hooks/useTasks.ts` - Task data fetching and mutations

### Authentication Flow

1. **Signup Flow**:
   - User fills signup form → `AuthForm` component
   - Submit → `api.signup(email, password, name)`
   - Success → Better Auth issues JWT → store in httpOnly cookie
   - Auto redirect to `/dashboard`

2. **Login Flow**:
   - User fills login form → `AuthForm` component
   - Submit → `api.login(email, password)`
   - Success → Better Auth issues JWT → store in httpOnly cookie
   - Auto redirect to `/dashboard`

3. **Protected Route Access**:
   - User navigates to `/dashboard`
   - Middleware checks session → if no token → redirect to `/login`
   - If valid token → allow access
   - Server component fetches user data and tasks

4. **Logout Flow**:
   - User clicks Logout in Navbar
   - Call `api.logout()`
   - Clear session → redirect to `/`

### UI & Styling Strategy

**Layout Structure**:
- Max width containers: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Flexbox for navbar and page layouts
- Grid for task list (responsive columns)

**Color Scheme**:
- Base: Tailwind neutral colors (slate/gray)
- Accent: Indigo/blue for primary actions
- Success: Green for completed tasks
- Error: Red for error messages

**Typography**:
- Font: System font stack (default Tailwind)
- Headings: `text-3xl font-bold` to `text-xl font-semibold`
- Body: `text-base` to `text-sm`

**Responsive Breakpoints**:
- Mobile: 320px-640px (sm)
- Tablet: 640px-1024px (md)
- Desktop: 1024px+ (lg, xl)

**Component Patterns**:
- Cards: `bg-white rounded-lg shadow-sm border p-4`
- Buttons: `px-4 py-2 rounded-md font-medium transition-colors`
- Inputs: `border rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500`

**Landing Page Inspiration**:
- Clean hero section with centered content
- Large heading + subtitle
- Side-by-side CTA buttons with visual hierarchy
- Minimal, professional aesthetic (Linear/Notion style)

### Loading, Error & Edge Cases

**Loading States**:
- Suspense boundaries around async server components
- Skeleton UI for task list: `animate-pulse bg-gray-200 rounded`
- Button loading state: spinner + disabled
- Page transitions: Next.js built-in loading.tsx

**Form Validation**:
- Email: HTML5 `type="email"` + pattern check
- Password: Minimum length check (8 chars)
- Required fields: `required` attribute
- Client-side validation before submit

**Error Handling**:
- 401 Unauthorized → redirect to `/login` with message
- 403 Forbidden → show error toast
- 404 Not Found → show error toast
- 422 Validation Error → show field-specific errors
- 500 Server Error → show generic error toast with retry

**Edge Cases**:
- No tasks → empty state with "Create your first task" CTA
- Session expired → auto redirect to `/login` with message
- Network error → error toast with retry button
- Duplicate email on signup → show error message
- Already authenticated user visits `/login` → redirect to `/dashboard`
- Mobile menu → hamburger icon for navbar on small screens

### Implementation Sequence

**Phase 1: Foundation** (P1)
1. Setup Next.js project structure and dependencies
2. Configure Tailwind CSS and TypeScript
3. Create root layout with basic structure
4. Setup Better Auth configuration

**Phase 2: Authentication** (P1)
5. Implement API client with token management
6. Create AuthForm component (reusable)
7. Build login page with auto-redirect
8. Build signup page with auto-redirect
9. Add middleware for protected routes

**Phase 3: Navigation** (P2)
10. Build Navbar component with conditional rendering
11. Integrate Navbar into root layout
12. Add logout functionality

**Phase 4: Landing Page** (P2)
13. Create landing page with hero section
14. Add side-by-side auth buttons
15. Style with professional aesthetic

**Phase 5: Dashboard & Tasks** (P1)
16. Create protected dashboard page
17. Build TaskList component with empty state
18. Build TaskCard component with actions
19. Build TaskForm component for create/edit
20. Implement task CRUD operations via API client
21. Add loading skeletons and error handling

**Phase 6: Polish** (P3)
22. Add toast notification system
23. Implement responsive design refinements
24. Add loading states and transitions
25. Test all user flows end-to-end

### Quickstart

See [quickstart.md](./quickstart.md) for detailed setup instructions.

**Prerequisites**:
- Node.js 18+ installed
- Backend API running (see backend setup)
- Environment variables configured

**Quick Start**:
```bash
cd frontend
npm install
cp .env.example .env.local
# Edit .env.local with BETTER_AUTH_SECRET and API_URL
npm run dev
```

---

## Next Steps

**After Plan Approval**:
1. Run `/sp.tasks` to generate detailed implementation tasks
2. Run `/sp.implement` to execute tasks in sequence
3. Test each user story independently as implemented

**Commands for Implementation**:
- "implement app/layout.tsx with navbar"
- "implement app/page.tsx landing page"
- "implement login and signup pages"
- "implement dashboard with task CRUD"
- "implement reusable components"

**Plan Status**: ✅ Ready for task generation (`/sp.tasks`)
