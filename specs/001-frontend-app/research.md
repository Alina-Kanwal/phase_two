# Research & Technology Decisions

**Feature**: Frontend Todo Application
**Date**: 2026-02-15
**Phase**: Phase 0 - Research

## Research Topics

### 1. Better Auth JWT Integration

**Question**: How to configure Better Auth with JWT plugin in Next.js App Router?

**Findings**:
- Better Auth provides native JWT plugin support
- Configuration in `lib/auth.ts` with JWT secret
- Token stored in httpOnly cookies for security
- Session management via `useSession()` hook or server-side checks

**Decision**: Use Better Auth with JWT plugin, configured in `lib/auth.ts`

**Rationale**: Official library with JWT support, seamless Next.js App Router integration, handles token issuance and verification automatically

**Alternatives Considered**:
- NextAuth.js: More complex, overkill for JWT-only authentication
- Custom JWT implementation: Reinventing the wheel, more maintenance burden

---

### 2. Protected Route Patterns

**Question**: Middleware vs component-level protection for authenticated routes?

**Findings**:
- Next.js middleware runs before page render (fast redirects)
- Server components can verify session server-side (additional security layer)
- Client-only protection causes flash of unauthenticated content
- Middleware + server component checks provide defense in depth

**Decision**: Next.js middleware for route protection + server component session checks

**Rationale**: Middleware provides fast redirects before page render, server components add additional security verification, prevents flash of content

**Alternatives Considered**:
- Client-only protection: Insecure, flash of content, poor UX
- HOC pattern: More boilerplate, less idiomatic for App Router

---

### 3. API Client Architecture

**Question**: How to implement typed API client with automatic token attachment?

**Findings**:
- Singleton pattern centralizes token management
- Interceptors can auto-attach Authorization header
- TypeScript interfaces provide type safety
- Easy to mock for testing

**Decision**: Singleton API client class with interceptors for token attachment

**Rationale**: Centralized token management, type-safe methods, DRY principle, easy to test

**Alternatives Considered**:
- Raw fetch with manual token: Repetitive, error-prone, violates DRY
- Axios library: Extra dependency, overkill for simple needs

---

### 4. Server Component Data Fetching

**Question**: When to use server components vs client components for data fetching?

**Findings**:
- Server components reduce client JS bundle size
- Server components can fetch data server-side (faster initial load)
- Client components needed for interactivity (forms, buttons, state)
- Hybrid approach: server components for initial data, client for mutations

**Decision**: React hooks (useState, useEffect) + Server Components for initial data

**Rationale**: Simple, no external state library needed, server components reduce client JS, sufficient for this scope

**Alternatives Considered**:
- Zustand: Overkill for simple state management
- Redux: Too complex, unnecessary boilerplate
- React Query: Good option but adds dependency, not needed for simple CRUD

---

### 5. Toast Notification Strategy

**Question**: Use toast library or custom implementation?

**Findings**:
- Custom toast with React context is lightweight
- Full control over styling and behavior
- No external dependency
- Simple implementation (~50 lines)

**Decision**: Custom toast component with React context

**Rationale**: Lightweight, full control, no external dependency, simple implementation

**Alternatives Considered**:
- react-hot-toast: Good library but adds dependency
- sonner: Similar tradeoff, adds dependency
- Native browser notifications: Poor UX, requires permissions

---

### 6. Form Validation

**Question**: Use validation library or native HTML5 validation?

**Findings**:
- HTML5 validation sufficient for basic email/password forms
- Client-side checks can supplement HTML5 validation
- Zod/react-hook-form add complexity for simple forms
- Backend validation is ultimate source of truth

**Decision**: Native HTML5 validation + client-side checks

**Rationale**: Simple, no extra library, sufficient for basic email/password validation, backend validates anyway

**Alternatives Considered**:
- Zod: Overkill for simple forms, adds complexity
- react-hook-form: Good for complex forms, unnecessary here

---

## Technology Stack Summary

| Category | Technology | Rationale |
|----------|-----------|-----------|
| Framework | Next.js 15+ App Router | Modern, server components, fast |
| Language | TypeScript 5.x | Type safety, better DX |
| Styling | Tailwind CSS | Utility-first, fast development |
| Authentication | Better Auth + JWT | Official library, JWT support |
| State Management | React hooks | Simple, no external library needed |
| API Client | Custom singleton | Type-safe, centralized token management |
| Validation | HTML5 + client checks | Simple, sufficient for basic forms |
| Notifications | Custom toast | Lightweight, full control |
| Testing | React Testing Library + Jest/Vitest | Standard, good ecosystem |

---

## Best Practices Applied

1. **Server Components First**: Use server components by default, client components only when needed
2. **Type Safety**: TypeScript everywhere, typed API client, typed responses
3. **Security**: JWT in httpOnly cookies, no tokens in localStorage, XSS prevention via React
4. **Performance**: Server components reduce bundle size, Suspense for loading states
5. **DRY**: Reusable components (AuthForm, Button, Input), centralized API client
6. **Responsive**: Mobile-first Tailwind classes, responsive breakpoints
7. **Error Handling**: Structured error responses, user-friendly messages, retry logic
8. **Accessibility**: Semantic HTML, proper form labels, keyboard navigation

---

## Open Questions Resolved

All technical unknowns from the planning phase have been resolved through research. No blocking issues identified.

**Status**: ✅ Research complete, ready for Phase 1 (Design & Contracts)
