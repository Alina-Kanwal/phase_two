# Data Model

**Feature**: Frontend Todo Application
**Date**: 2026-02-15
**Phase**: Phase 1 - Design

## Overview

This document defines the data entities and their relationships for the frontend application. These entities represent the client-side data structures used throughout the application.

---

## Entities

### User

Represents an authenticated user in the system.

**Fields**:
- `id`: string (UUID) - Unique identifier
- `name`: string - User's display name
- `email`: string - User's email address (unique)
- `createdAt`: Date - Account creation timestamp

**Validation Rules**:
- `email` must be valid email format
- `name` must be 1-100 characters
- `id` is immutable after creation

**State Transitions**: None (user data is relatively static)

**Usage**:
- Displayed in navbar when logged in
- Used for welcome message on dashboard
- Stored in session context

**TypeScript Definition**:
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}
```

---

### Task

Represents a todo item belonging to a user.

**Fields**:
- `id`: string (UUID) - Unique identifier
- `title`: string - Task title/description
- `description`: string | null - Optional detailed description
- `completed`: boolean - Completion status
- `userId`: string - Owner's user ID (foreign key)
- `createdAt`: Date - Creation timestamp
- `updatedAt`: Date - Last modification timestamp

**Validation Rules**:
- `title` must be 1-500 characters
- `description` max 2000 characters (optional)
- `completed` defaults to false
- `userId` must reference valid user

**State Transitions**:
```
[Created] → completed: false
[Active] → completed: true (toggle complete)
[Completed] → completed: false (toggle incomplete)
[Any State] → [Deleted] (permanent)
```

**Relationships**:
- Belongs to one User (many-to-one)
- User can have many Tasks (one-to-many)

**Usage**:
- Displayed in TaskCard component
- Edited via TaskForm component
- Filtered by authenticated user (backend enforces)

**TypeScript Definition**:
```typescript
interface Task {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}
```

---

### Session

Represents an authenticated user session.

**Fields**:
- `token`: string - JWT token
- `expiresAt`: Date - Token expiration timestamp
- `user`: User - Associated user object

**Validation Rules**:
- `token` must be valid JWT format
- `expiresAt` must be future timestamp
- `user` must be valid User object

**State Transitions**:
```
[Unauthenticated] → [Authenticated] (login/signup)
[Authenticated] → [Unauthenticated] (logout/expiration)
```

**Usage**:
- Managed by Better Auth library
- Stored in httpOnly cookie (secure)
- Checked by middleware for protected routes
- Accessed via `useSession()` hook

**TypeScript Definition**:
```typescript
interface Session {
  token: string;
  expiresAt: Date;
  user: User;
}
```

---

## Client-Side State Management

### Global State (React Context)

**AuthContext**:
- Current session (Session | null)
- Loading state (boolean)
- Login/logout functions

**ToastContext**:
- Active toasts (Toast[])
- Show/hide functions

### Component State (React hooks)

**Dashboard Page**:
- Tasks list (Task[])
- Loading state (boolean)
- Error state (string | null)

**TaskForm**:
- Form data (title, description)
- Validation errors
- Submitting state

**AuthForm**:
- Form data (email, password, name)
- Validation errors
- Submitting state

---

## Data Flow

### Authentication Flow

```
User Input → AuthForm → API Client → Backend
                ↓
         Better Auth (JWT)
                ↓
         Session Context
                ↓
         Protected Routes
```

### Task CRUD Flow

```
User Action → Component → API Client (+ JWT) → Backend
                                ↓
                         Response (Task)
                                ↓
                         Update Local State
                                ↓
                         Re-render UI
```

---

## Derived Data

### Task Statistics (computed client-side)

```typescript
interface TaskStats {
  total: number;
  completed: number;
  active: number;
  completionRate: number; // percentage
}
```

**Calculation**:
```typescript
const stats: TaskStats = {
  total: tasks.length,
  completed: tasks.filter(t => t.completed).length,
  active: tasks.filter(t => !t.completed).length,
  completionRate: (completed / total) * 100
};
```

---

## Data Persistence

**Client-Side**:
- Session token: httpOnly cookie (managed by Better Auth)
- No localStorage usage (security)
- No client-side caching (always fetch fresh from API)

**Server-Side** (Backend responsibility):
- User data: PostgreSQL (Neon)
- Task data: PostgreSQL (Neon)
- Session validation: JWT signature verification

---

## Type Definitions Location

All TypeScript type definitions are located in:
- `frontend/types/user.ts` - User and Session types
- `frontend/types/task.ts` - Task and TaskStats types

These types are imported throughout the application for type safety.

---

**Status**: ✅ Data model complete, ready for contract definition
