# Data Model: Backend API

**Feature**: Backend API with JWT Authentication
**Date**: 2026-02-16
**Status**: Complete

## Overview

This document defines the database schema and data models for the backend API. The schema enforces user isolation through foreign key relationships and supports all CRUD operations defined in the feature specification.

## Database Schema

### Tasks Table

**Table Name**: `tasks`

**Purpose**: Store user-owned todo items with completion status and timestamps

**Columns**:

| Column       | Type         | Constraints                    | Description                                      |
|--------------|--------------|--------------------------------|--------------------------------------------------|
| id           | UUID         | PRIMARY KEY, DEFAULT uuid_v4() | Unique task identifier                           |
| user_id      | String(255)  | NOT NULL, FOREIGN KEY          | Owner user ID (from Better Auth users table)    |
| title        | String(500)  | NOT NULL                       | Task title (max 500 characters)                  |
| description  | Text         | NULLABLE                       | Optional task description (max 5000 characters)  |
| completed    | Boolean      | NOT NULL, DEFAULT false        | Task completion status                           |
| created_at   | DateTime     | NOT NULL, DEFAULT now()        | Task creation timestamp (UTC)                    |
| updated_at   | DateTime     | NOT NULL, DEFAULT now()        | Last update timestamp (UTC)                      |

**Indexes**:
- PRIMARY KEY on `id`
- INDEX on `user_id` (for fast user-specific queries)
- INDEX on `user_id, completed` (for filtered queries)
- INDEX on `user_id, created_at DESC` (for sorted queries)

**Foreign Keys**:
- `user_id` REFERENCES `users(id)` ON DELETE CASCADE

**Constraints**:
- `title` length between 1 and 500 characters
- `description` length max 5000 characters (if provided)
- `completed` must be boolean (true/false)

---

### Users Table (Reference Only)

**Table Name**: `users`

**Purpose**: Store user accounts (managed by Better Auth, not by this API)

**Note**: This table is created and managed by Better Auth. The backend API only references it via foreign key but does not create, update, or delete user records.

**Referenced Columns**:
- `id` (String): User identifier used in JWT tokens and as foreign key in tasks table
- `email` (String): User email address (available in JWT claims)

---

## SQLModel Models

### Task Model (Database)

```python
from sqlmodel import SQLModel, Field
from datetime import datetime
from uuid import UUID, uuid4
from typing import Optional

class Task(SQLModel, table=True):
    """Database model for tasks table"""
    __tablename__ = "tasks"

    id: UUID = Field(default_factory=uuid4, primary_key=True)
    user_id: str = Field(index=True, nullable=False, max_length=255)
    title: str = Field(nullable=False, min_length=1, max_length=500)
    description: Optional[str] = Field(default=None, max_length=5000)
    completed: bool = Field(default=False, nullable=False)
    created_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    updated_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
```

---

## Pydantic Schemas (API Contracts)

### TaskCreate (Request)

```python
from pydantic import BaseModel, Field
from typing import Optional

class TaskCreate(BaseModel):
    """Schema for creating a new task"""
    title: str = Field(..., min_length=1, max_length=500, description="Task title")
    description: Optional[str] = Field(None, max_length=5000, description="Optional task description")
```

### TaskUpdate (Request)

```python
class TaskUpdate(BaseModel):
    """Schema for updating an existing task"""
    title: Optional[str] = Field(None, min_length=1, max_length=500, description="Updated task title")
    description: Optional[str] = Field(None, max_length=5000, description="Updated task description")
```

### TaskResponse (Response)

```python
from datetime import datetime
from uuid import UUID

class TaskResponse(BaseModel):
    """Schema for task responses"""
    id: UUID
    user_id: str
    title: str
    description: Optional[str]
    completed: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True  # Enable ORM mode for SQLModel compatibility
```

### TaskListResponse (Response)

```python
from typing import List

class TaskListResponse(BaseModel):
    """Schema for task list responses"""
    tasks: List[TaskResponse]
    count: int
```

---

## Data Validation Rules

### Title Validation
- **Required**: Yes
- **Min Length**: 1 character
- **Max Length**: 500 characters
- **Allowed Characters**: Any Unicode characters
- **Trimming**: Leading/trailing whitespace should be trimmed

### Description Validation
- **Required**: No (optional field)
- **Min Length**: 0 characters (can be empty string or null)
- **Max Length**: 5000 characters
- **Allowed Characters**: Any Unicode characters
- **Trimming**: Leading/trailing whitespace should be trimmed

### Completed Validation
- **Required**: Yes (defaults to false on creation)
- **Type**: Boolean (true/false)
- **Toggle**: PATCH endpoint toggles current value

### User ID Validation
- **Source**: Extracted from verified JWT token only
- **Never Trusted From**: URL parameters, request body, query parameters
- **Format**: String (format determined by Better Auth)
- **Validation**: Must exist in JWT claims (user_id or sub)

---

## Query Patterns

### List All User Tasks

```sql
SELECT * FROM tasks
WHERE user_id = :authenticated_user_id
ORDER BY created_at DESC;
```

### List Completed Tasks

```sql
SELECT * FROM tasks
WHERE user_id = :authenticated_user_id
  AND completed = true
ORDER BY created_at DESC;
```

### List Incomplete Tasks

```sql
SELECT * FROM tasks
WHERE user_id = :authenticated_user_id
  AND completed = false
ORDER BY created_at DESC;
```

### Get Single Task

```sql
SELECT * FROM tasks
WHERE id = :task_id
  AND user_id = :authenticated_user_id;
```

### Create Task

```sql
INSERT INTO tasks (id, user_id, title, description, completed, created_at, updated_at)
VALUES (:id, :authenticated_user_id, :title, :description, false, now(), now())
RETURNING *;
```

### Update Task

```sql
UPDATE tasks
SET title = :title,
    description = :description,
    updated_at = now()
WHERE id = :task_id
  AND user_id = :authenticated_user_id
RETURNING *;
```

### Toggle Task Completion

```sql
UPDATE tasks
SET completed = NOT completed,
    updated_at = now()
WHERE id = :task_id
  AND user_id = :authenticated_user_id
RETURNING *;
```

### Delete Task

```sql
DELETE FROM tasks
WHERE id = :task_id
  AND user_id = :authenticated_user_id;
```

---

## User Isolation Enforcement

**Critical Security Requirement**: Every query MUST include `WHERE user_id = :authenticated_user_id`

**Implementation Strategy**:
1. Extract `user_id` from verified JWT token in auth dependency
2. Pass `user_id` to all service layer methods
3. Service layer adds `WHERE user_id = :user_id` to all queries
4. Return 403 Forbidden if query returns no results (implies wrong user)

**Example Service Method**:

```python
def get_task(db: Session, task_id: UUID, user_id: str) -> Optional[Task]:
    """Get a single task owned by the authenticated user"""
    task = db.query(Task).filter(
        Task.id == task_id,
        Task.user_id == user_id  # User isolation
    ).first()

    if not task:
        raise NotFoundException("Task not found")

    return task
```

---

## Database Migrations

**Initial Schema Creation**:

```sql
-- Create tasks table
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id VARCHAR(255) NOT NULL,
    title VARCHAR(500) NOT NULL CHECK (length(title) >= 1),
    description TEXT,
    completed BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP NOT NULL DEFAULT now(),
    updated_at TIMESTAMP NOT NULL DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_user_completed ON tasks(user_id, completed);
CREATE INDEX idx_tasks_user_created ON tasks(user_id, created_at DESC);

-- Add foreign key constraint (assumes users table exists from Better Auth)
ALTER TABLE tasks
ADD CONSTRAINT fk_tasks_user
FOREIGN KEY (user_id)
REFERENCES users(id)
ON DELETE CASCADE;
```

**Note**: For MVP, schema can be created manually or via SQLModel's `create_all()` method. Production deployments should use proper migration tools (Alembic).

---

## Data Lifecycle

### Task Creation
1. User submits task via POST /api/tasks
2. Backend validates request (title required, length limits)
3. Backend extracts user_id from JWT token
4. Backend creates task with user_id, title, description (optional)
5. Task defaults: completed=false, timestamps=now()
6. Backend returns created task with 201 status

### Task Updates
1. User submits updates via PUT /api/tasks/{id}
2. Backend validates request (length limits)
3. Backend queries task with user_id filter (user isolation)
4. If not found, return 404 (or 403 if exists but wrong user)
5. Backend updates title and/or description
6. Backend updates updated_at timestamp
7. Backend returns updated task with 200 status

### Task Completion Toggle
1. User submits PATCH /api/tasks/{id}/complete
2. Backend queries task with user_id filter
3. Backend toggles completed field (true ↔ false)
4. Backend updates updated_at timestamp
5. Backend returns updated task with 200 status

### Task Deletion
1. User submits DELETE /api/tasks/{id}
2. Backend queries task with user_id filter
3. If not found, return 404 (or 403 if exists but wrong user)
4. Backend deletes task from database
5. Backend returns 204 No Content

---

## Performance Considerations

**Indexes**:
- `user_id` index enables fast filtering (most common query pattern)
- Composite indexes support filtered queries (completed status, sorting)

**Query Optimization**:
- Use SELECT with specific columns when full object not needed
- Implement pagination for large result sets (future enhancement)
- Connection pooling prevents database bottlenecks

**Timestamp Strategy**:
- Store all timestamps in UTC
- Convert to user timezone in frontend (if needed)
- Use database default functions (now()) for consistency

---

## References

- Feature Specification: specs/002-backend-api/spec.md
- SQLModel Documentation: https://sqlmodel.tiangolo.com/
- PostgreSQL UUID: https://www.postgresql.org/docs/current/datatype-uuid.html
