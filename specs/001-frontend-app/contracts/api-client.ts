/**
 * API Client TypeScript Interface
 *
 * This file defines the TypeScript interfaces for the frontend API client.
 * The actual implementation will be in frontend/lib/api.ts
 */

// ============================================================================
// Type Definitions
// ============================================================================

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Session {
  token: string;
  expiresAt: Date;
  user: User;
}

// ============================================================================
// Request/Response Types
// ============================================================================

// Authentication
export interface SignupRequest {
  email: string;
  password: string;
  name: string;
}

export interface SignupResponse {
  user: User;
  token: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface LogoutResponse {
  success: boolean;
}

export interface SessionResponse {
  user: User | null;
}

// Tasks
export interface CreateTaskRequest {
  title: string;
  description?: string;
}

export interface CreateTaskResponse {
  task: Task;
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  completed?: boolean;
}

export interface UpdateTaskResponse {
  task: Task;
}

export interface ToggleCompleteResponse {
  task: Task;
}

export interface DeleteTaskResponse {
  success: boolean;
}

export interface GetTasksResponse {
  tasks: Task[];
}

// Error Response
export interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
  details?: Record<string, string[]>; // Field-specific validation errors
}

// ============================================================================
// API Client Interface
// ============================================================================

export interface ApiClient {
  // Authentication Methods
  signup(data: SignupRequest): Promise<SignupResponse>;
  login(data: LoginRequest): Promise<LoginResponse>;
  logout(): Promise<LogoutResponse>;
  getSession(): Promise<SessionResponse>;

  // Task Methods
  getTasks(): Promise<Task[]>;
  createTask(data: CreateTaskRequest): Promise<Task>;
  updateTask(id: string, data: UpdateTaskRequest): Promise<Task>;
  toggleTaskComplete(id: string): Promise<Task>;
  deleteTask(id: string): Promise<DeleteTaskResponse>;

  // Utility Methods
  setToken(token: string): void;
  clearToken(): void;
  getToken(): string | null;
}

// ============================================================================
// API Client Configuration
// ============================================================================

export interface ApiClientConfig {
  baseUrl: string;
  timeout?: number;
  headers?: Record<string, string>;
}

// ============================================================================
// HTTP Methods
// ============================================================================

/**
 * API Endpoints
 *
 * Authentication (Better Auth):
 * - POST /api/auth/signup
 * - POST /api/auth/login
 * - POST /api/auth/logout
 * - GET /api/auth/session
 *
 * Tasks (Backend API):
 * - GET /api/tasks
 * - POST /api/tasks
 * - PUT /api/tasks/:id
 * - PATCH /api/tasks/:id/complete
 * - DELETE /api/tasks/:id
 */

// ============================================================================
// Usage Example
// ============================================================================

/**
 * Example usage in components:
 *
 * ```typescript
 * import { api } from '@/lib/api';
 *
 * // Signup
 * const { user, token } = await api.signup({
 *   email: 'user@example.com',
 *   password: 'password123',
 *   name: 'John Doe'
 * });
 *
 * // Login
 * const { user, token } = await api.login({
 *   email: 'user@example.com',
 *   password: 'password123'
 * });
 *
 * // Get tasks
 * const tasks = await api.getTasks();
 *
 * // Create task
 * const task = await api.createTask({
 *   title: 'Buy groceries',
 *   description: 'Milk, eggs, bread'
 * });
 *
 * // Toggle complete
 * const updatedTask = await api.toggleTaskComplete(task.id);
 *
 * // Delete task
 * await api.deleteTask(task.id);
 *
 * // Logout
 * await api.logout();
 * ```
 */

// ============================================================================
// Error Handling
// ============================================================================

/**
 * Error handling pattern:
 *
 * ```typescript
 * try {
 *   const tasks = await api.getTasks();
 * } catch (error) {
 *   if (error.statusCode === 401) {
 *     // Redirect to login
 *     router.push('/login');
 *   } else if (error.statusCode === 422) {
 *     // Show validation errors
 *     setErrors(error.details);
 *   } else {
 *     // Show generic error toast
 *     toast.error(error.message);
 *   }
 * }
 * ```
 */
