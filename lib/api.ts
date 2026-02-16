import { User } from "@/types/user";
import { Task } from "@/types/task";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface ApiError {
  error: string;
  message: string;
  statusCode: number;
  details?: Record<string, string[]>;
}

class ApiClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  setToken(token: string) {
    this.token = token;
  }

  clearToken() {
    this.token = null;
  }

  getToken(): string | null {
    return this.token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error: ApiError = await response.json().catch(() => ({
        error: "Unknown Error",
        message: "An unexpected error occurred",
        statusCode: response.status,
      }));
      throw error;
    }

    return response.json();
  }

  // Authentication methods
  async signup(data: {
    email: string;
    password: string;
    name: string;
  }): Promise<{ user: User; token: string }> {
    return this.request("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async login(data: {
    email: string;
    password: string;
  }): Promise<{ user: User; token: string }> {
    return this.request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async logout(): Promise<{ success: boolean }> {
    return this.request("/api/auth/logout", {
      method: "POST",
    });
  }

  async getSession(): Promise<{ user: User | null }> {
    return this.request("/api/auth/session");
  }

  // Task methods
  async getTasks(): Promise<Task[]> {
    const response = await this.request<{ tasks: Task[] }>(
      "/api/tasks"
    );
    return response.tasks;
  }

  async createTask(data: {
    title: string;
    description?: string;
  }): Promise<Task> {
    const response = await this.request<{ task: Task }>("/api/tasks", {
      method: "POST",
      body: JSON.stringify(data),
    });
    return response.task;
  }

  async updateTask(
    id: string,
    data: {
      title?: string;
      description?: string;
      completed?: boolean;
    }
  ): Promise<Task> {
    const response = await this.request<{ task: Task }>(`/api/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
    return response.task;
  }

  async toggleTaskComplete(id: string): Promise<Task> {
    const response = await this.request<{ task: Task }>(
      `/api/tasks/${id}/complete`,
      {
        method: "PATCH",
      }
    );
    return response.task;
  }

  async deleteTask(id: string): Promise<{ success: boolean }> {
    return this.request(`/api/tasks/${id}`, {
      method: "DELETE",
    });
  }
}

export const api = new ApiClient(API_BASE_URL);
