# Feature Specification: Backend API with JWT Authentication

**Feature Branch**: `002-backend-api`
**Created**: 2026-02-16
**Status**: Draft
**Input**: User description: "FastAPI backend with JWT auth, SQLModel ORM, Neon PostgreSQL, task CRUD endpoints with user isolation"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Authenticated Task Retrieval (Priority: P1)

A frontend application sends an authenticated request to retrieve all tasks belonging to the logged-in user, receiving only their own tasks with proper user isolation enforced at the API level.

**Why this priority**: This is the foundational capability that enables users to view their task list. Without this, the application cannot display any user data. This represents the minimum viable API that delivers immediate value.

**Independent Test**: Can be fully tested by sending a GET request to /api/tasks with a valid JWT token in the Authorization header, verifying that only tasks belonging to the authenticated user are returned, and confirming that requests without valid tokens receive 401 responses.

**Acceptance Scenarios**:

1. **Given** a valid JWT token for user A, **When** the frontend sends GET /api/tasks with Authorization header, **Then** the API returns only tasks created by user A with 200 status
2. **Given** a valid JWT token for user B, **When** the frontend sends GET /api/tasks, **Then** the API returns only tasks created by user B (different from user A's tasks)
3. **Given** no JWT token, **When** the frontend sends GET /api/tasks, **Then** the API returns 401 Unauthorized
4. **Given** an expired JWT token, **When** the frontend sends GET /api/tasks, **Then** the API returns 401 Unauthorized
5. **Given** a JWT token with invalid signature, **When** the frontend sends GET /api/tasks, **Then** the API returns 401 Unauthorized

---

### User Story 2 - Task Creation with User Ownership (Priority: P1)

A frontend application creates a new task on behalf of an authenticated user, with the API automatically associating the task with the user extracted from the JWT token (not from request body).

**Why this priority**: Essential for users to add tasks to their list. Without creation capability, users cannot populate their task list. This is equally critical as retrieval for a functional application.

**Independent Test**: Can be fully tested by sending a POST request to /api/tasks with valid JWT token and task data (title, description), verifying the task is created and associated with the authenticated user, and confirming the created task appears in subsequent GET requests.

**Acceptance Scenarios**:

1. **Given** a valid JWT token for user A, **When** the frontend sends POST /api/tasks with {title: "Buy milk"}, **Then** the API creates a task owned by user A and returns 201 with the created task
2. **Given** a valid JWT token, **When** the frontend sends POST /api/tasks with {title: "Task", description: "Details"}, **Then** the API creates a task with both title and description
3. **Given** a valid JWT token, **When** the frontend sends POST /api/tasks with empty title, **Then** the API returns 422 validation error
4. **Given** no JWT token, **When** the frontend sends POST /api/tasks, **Then** the API returns 401 Unauthorized
5. **Given** a valid JWT token for user A, **When** a task is created, **Then** the task's user_id is extracted from JWT (not trusted from request body)

---

### User Story 3 - Task Modification and Deletion (Priority: P1)

A frontend application updates or deletes an existing task, with the API enforcing that users can only modify their own tasks based on JWT authentication.

**Why this priority**: Core functionality for task management. Users must be able to edit and remove tasks. This completes the basic CRUD operations needed for MVP.

**Independent Test**: Can be fully tested by creating a task, then sending PUT /api/tasks/{id} to update it and DELETE /api/tasks/{id} to remove it, verifying that users can only modify their own tasks and receive 403 when attempting to access other users' tasks.

**Acceptance Scenarios**:

1. **Given** a valid JWT token for user A and task ID owned by user A, **When** the frontend sends PUT /api/tasks/{id} with updated data, **Then** the API updates the task and returns 200 with updated task
2. **Given** a valid JWT token for user A and task ID owned by user B, **When** the frontend sends PUT /api/tasks/{id}, **Then** the API returns 403 Forbidden
3. **Given** a valid JWT token for user A and task ID owned by user A, **When** the frontend sends DELETE /api/tasks/{id}, **Then** the API deletes the task and returns 204 No Content
4. **Given** a valid JWT token for user A and task ID owned by user B, **When** the frontend sends DELETE /api/tasks/{id}, **Then** the API returns 403 Forbidden
5. **Given** a valid JWT token and non-existent task ID, **When** the frontend sends PUT or DELETE /api/tasks/{id}, **Then** the API returns 404 Not Found

---

### User Story 4 - Task Completion Toggle (Priority: P1)

A frontend application toggles the completion status of a task, with the API providing a dedicated endpoint for this common operation.

**Why this priority**: Primary user interaction with tasks. Users frequently mark tasks as complete/incomplete. This is part of the core MVP functionality.

**Independent Test**: Can be fully tested by creating a task, sending PATCH /api/tasks/{id}/complete to toggle its status, and verifying the completion state changes with each request.

**Acceptance Scenarios**:

1. **Given** a valid JWT token and incomplete task owned by the user, **When** the frontend sends PATCH /api/tasks/{id}/complete, **Then** the API marks the task as complete and returns 200 with updated task
2. **Given** a valid JWT token and complete task owned by the user, **When** the frontend sends PATCH /api/tasks/{id}/complete, **Then** the API marks the task as incomplete and returns 200 with updated task
3. **Given** a valid JWT token and task owned by another user, **When** the frontend sends PATCH /api/tasks/{id}/complete, **Then** the API returns 403 Forbidden
4. **Given** a valid JWT token and non-existent task ID, **When** the frontend sends PATCH /api/tasks/{id}/complete, **Then** the API returns 404 Not Found

---

### User Story 5 - Single Task Retrieval (Priority: P2)

A frontend application retrieves a specific task by ID, with the API enforcing user ownership validation.

**Why this priority**: Useful for displaying task details or refreshing a single task, but the application can function with list retrieval only. Lower priority than core CRUD operations.

**Independent Test**: Can be fully tested by sending GET /api/tasks/{id} with valid JWT token and verifying that only tasks owned by the authenticated user can be retrieved.

**Acceptance Scenarios**:

1. **Given** a valid JWT token for user A and task ID owned by user A, **When** the frontend sends GET /api/tasks/{id}, **Then** the API returns the task with 200 status
2. **Given** a valid JWT token for user A and task ID owned by user B, **When** the frontend sends GET /api/tasks/{id}, **Then** the API returns 403 Forbidden
3. **Given** a valid JWT token and non-existent task ID, **When** the frontend sends GET /api/tasks/{id}, **Then** the API returns 404 Not Found

---

### User Story 6 - Task Filtering and Sorting (Priority: P3)

A frontend application retrieves tasks with optional filtering by completion status and sorting options.

**Why this priority**: Enhances user experience by allowing filtered views (e.g., show only incomplete tasks), but the application can launch with unfiltered lists. Can be added incrementally.

**Independent Test**: Can be fully tested by sending GET /api/tasks?status=completed or GET /api/tasks?sort=created_desc and verifying the returned tasks match the filter/sort criteria.

**Acceptance Scenarios**:

1. **Given** a valid JWT token, **When** the frontend sends GET /api/tasks?status=completed, **Then** the API returns only completed tasks owned by the user
2. **Given** a valid JWT token, **When** the frontend sends GET /api/tasks?status=incomplete, **Then** the API returns only incomplete tasks owned by the user
3. **Given** a valid JWT token, **When** the frontend sends GET /api/tasks?sort=created_desc, **Then** the API returns tasks sorted by creation date descending

---

### Edge Cases

- What happens when JWT token is malformed (not valid JSON)? → Return 401 with error message indicating invalid token format
- What happens when JWT token has valid signature but missing user_id claim? → Return 401 with error message indicating invalid token claims
- What happens when database connection fails during request? → Return 500 with generic error message, log detailed error server-side
- What happens when user tries to create task with title exceeding maximum length? → Return 422 with validation error specifying field and constraint
- What happens when user sends invalid JSON in request body? → Return 422 with error message indicating malformed JSON
- What happens when user sends extra unexpected fields in request body? → Ignore extra fields, process only expected fields (permissive validation)
- What happens when multiple requests try to update the same task simultaneously? → Last write wins (optimistic concurrency, no locking for MVP)
- What happens when user_id from JWT doesn't exist in database? → Process request normally (user existence validated by JWT issuer, not API)
- What happens when BETTER_AUTH_SECRET environment variable is missing? → API fails to start with clear error message
- What happens when database URL is invalid or database is unreachable? → API fails to start with clear error message

## Requirements *(mandatory)*

### Functional Requirements

**Authentication & Authorization**

- **FR-001**: API MUST verify JWT signature on every protected endpoint using shared BETTER_AUTH_SECRET
- **FR-002**: API MUST extract user_id from verified JWT payload for all authenticated requests
- **FR-003**: API MUST return 401 Unauthorized for requests with missing, expired, or invalid JWT tokens
- **FR-004**: API MUST return 403 Forbidden when authenticated users attempt to access resources owned by other users
- **FR-005**: API MUST never trust user_id from URL parameters or request body; user context MUST come from JWT only
- **FR-006**: API MUST attach Authorization: Bearer token from request headers for authentication

**Task CRUD Operations**

- **FR-007**: API MUST provide GET /api/tasks endpoint to list all tasks owned by authenticated user
- **FR-008**: API MUST provide POST /api/tasks endpoint to create new task with title and optional description
- **FR-009**: API MUST provide GET /api/tasks/{id} endpoint to retrieve single task owned by authenticated user
- **FR-010**: API MUST provide PUT /api/tasks/{id} endpoint to update task title and/or description
- **FR-011**: API MUST provide DELETE /api/tasks/{id} endpoint to delete task owned by authenticated user
- **FR-012**: API MUST provide PATCH /api/tasks/{id}/complete endpoint to toggle task completion status
- **FR-013**: API MUST automatically associate created tasks with user_id extracted from JWT
- **FR-014**: API MUST filter all task queries by authenticated user_id (WHERE user_id = current_user_id)

**Data Validation**

- **FR-015**: API MUST validate that task title is non-empty and within reasonable length limits
- **FR-016**: API MUST return 422 Unprocessable Entity for validation errors with field-specific error messages
- **FR-017**: API MUST validate request body structure and return 422 for malformed JSON
- **FR-018**: API MUST accept optional description field for tasks (can be null or empty)

**Query Parameters**

- **FR-019**: API MUST support optional status query parameter on GET /api/tasks (values: completed, incomplete, all)
- **FR-020**: API MUST support optional sort query parameter on GET /api/tasks for ordering results

**Error Handling**

- **FR-021**: API MUST return structured JSON error responses for all error conditions
- **FR-022**: API MUST return 404 Not Found when requested task ID does not exist
- **FR-023**: API MUST return 500 Internal Server Error for unexpected server errors with generic message
- **FR-024**: API MUST log detailed error information server-side without exposing sensitive details to clients
- **FR-025**: API MUST return appropriate HTTP status codes (200, 201, 204, 400, 401, 403, 404, 422, 500)

**Database & Persistence**

- **FR-026**: API MUST persist tasks to database with user_id foreign key relationship
- **FR-027**: API MUST connect to database using connection string from environment variable
- **FR-028**: API MUST enforce user isolation at database query level (all queries filtered by user_id)
- **FR-029**: API MUST handle database connection failures gracefully with appropriate error responses

**Configuration**

- **FR-030**: API MUST load BETTER_AUTH_SECRET from environment variables for JWT verification
- **FR-031**: API MUST load database connection URL from environment variables
- **FR-032**: API MUST fail to start with clear error messages if required environment variables are missing

### Key Entities

- **Task**: Represents a todo item with title (required), description (optional), completion status (boolean), creation timestamp, and user ownership (user_id foreign key). Tasks are the primary data entity that users create, read, update, and delete through the API.

- **User**: Represents an authenticated user identity extracted from JWT token. User information (user_id, email) comes from the authentication system (Better Auth) and is used for task ownership and access control. The API does not manage user registration or authentication directly.

- **JWT Token**: Represents an authentication credential issued by Better Auth containing user claims (user_id, email, expiration). Tokens are verified by the API using shared secret and provide the security context for all protected endpoints.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Authenticated requests to retrieve tasks complete in under 500ms for lists up to 1000 tasks
- **SC-002**: Task creation requests complete in under 300ms
- **SC-003**: API successfully enforces user isolation with 100% accuracy (zero instances of users accessing other users' tasks)
- **SC-004**: API returns appropriate HTTP status codes for all error conditions with 100% consistency
- **SC-005**: 95% of valid authenticated requests succeed on first attempt without errors
- **SC-006**: API handles 100 concurrent authenticated requests without degradation
- **SC-007**: All protected endpoints reject requests without valid JWT tokens with 401 status
- **SC-008**: All attempts to access other users' tasks are rejected with 403 status
- **SC-009**: API startup fails immediately with clear error messages when required configuration is missing
- **SC-010**: Zero authentication tokens or secrets exposed in API responses or logs

## Assumptions

- Better Auth system is operational and issuing valid JWT tokens with user_id and email claims
- JWT tokens include standard claims: user_id (or sub), email, exp (expiration), iat (issued at)
- BETTER_AUTH_SECRET is securely shared between frontend Better Auth and backend API
- Database schema includes tasks table with columns: id, user_id, title, description, completed, created_at, updated_at
- Database supports standard SQL queries with WHERE clauses for filtering
- Frontend sends JWT token in Authorization header as "Bearer {token}"
- Token expiration is handled by Better Auth (tokens include exp claim)
- User records exist in database (created by Better Auth during signup)
- Network communication between frontend and backend is over HTTPS in production
- API responses use JSON format exclusively
- Task IDs are unique identifiers (UUID or auto-increment integer)
- Timestamps are stored in UTC timezone
- Maximum task title length is 500 characters (reasonable default)
- Maximum task description length is 5000 characters (reasonable default)

## Out of Scope

- User registration and authentication endpoints (handled by Better Auth)
- Password reset or email verification (handled by Better Auth)
- User profile management endpoints
- Task categories, tags, or labels
- Task due dates, reminders, or notifications
- Task priority levels or ordering
- Task search functionality (full-text search)
- Task sharing or collaboration features
- File attachments or rich text in task descriptions
- Task history or audit logs
- Bulk operations (create/update/delete multiple tasks)
- Task archiving or soft deletes
- Rate limiting or throttling
- API versioning (v1, v2)
- GraphQL or WebSocket endpoints
- Admin endpoints or user management
- Analytics or usage tracking
- Caching layer (Redis, Memcached)
- Database migrations or schema management tools
- API documentation generation (Swagger/OpenAPI)
- Automated testing infrastructure
- Monitoring and alerting setup
- Deployment configuration (Docker, Kubernetes)
- CI/CD pipeline setup

## Dependencies

- Better Auth system must be configured and issuing JWT tokens
- BETTER_AUTH_SECRET must be identical in both frontend Better Auth and backend API
- Database must be provisioned and accessible via connection URL
- Database schema must include tasks table with required columns
- Database must support user_id foreign key relationship
- Python runtime environment (3.10+) must be available
- Required Python packages must be installed (FastAPI, SQLModel, PyJWT, python-dotenv)
- Environment variables must be configured (BETTER_AUTH_SECRET, NEON_DB_URL, BETTER_AUTH_URL)
- Frontend must send properly formatted Authorization headers with Bearer tokens
- Network connectivity between frontend and backend must be established
