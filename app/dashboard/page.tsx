"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/hooks/useSession";
import { useTasks } from "@/hooks/useTasks";
import { useToast } from "@/lib/toast-context";
import { Task } from "@/types/task";
import TaskList from "@/components/TaskList";
import TaskForm from "@/components/TaskForm";
import TaskDetailModal from "@/components/TaskDetailModal";
import Button from "@/components/Button";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading, isAuthenticated } = useSession();
  const {
    tasks,
    isLoading: tasksLoading,
    createTask,
    updateTask,
    toggleTaskComplete,
    deleteTask,
  } = useTasks();
  const { showToast } = useToast();

  const [mounted, setMounted] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [viewingTask, setViewingTask] = useState<Task | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [mounted, isLoading, isAuthenticated, router]);

  if (!mounted || isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleCreateTask = async (data: {
    title: string;
    description?: string;
  }) => {
    try {
      await createTask(data);
      setShowCreateForm(false);
      showToast("Task created successfully", "success");
    } catch (error: any) {
      showToast(error.message || "Failed to create task", "error");
    }
  };

  const handleUpdateTask = async (data: {
    title: string;
    description?: string;
  }) => {
    if (editingTask) {
      try {
        await updateTask(editingTask.id, data);
        setEditingTask(null);
        showToast("Task updated successfully", "success");
      } catch (error: any) {
        showToast(error.message || "Failed to update task", "error");
      }
    }
  };

  const handleToggleComplete = async (id: string) => {
    try {
      await toggleTaskComplete(id);
      showToast("Task status updated", "success");
    } catch (error: any) {
      showToast(error.message || "Failed to update task", "error");
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await deleteTask(id);
        showToast("Task deleted successfully", "success");
      } catch (error: any) {
        showToast(error.message || "Failed to delete task", "error");
      }
    }
  };

  const handleViewTask = (task: Task) => {
    setViewingTask(task);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Welcome back, {user.name || user.email}
            </h1>
            <p className="mt-2 text-slate-600">
              Manage your tasks and stay productive
            </p>
          </div>
          {!showCreateForm && !editingTask && tasks.length > 0 && (
            <Button onClick={() => setShowCreateForm(true)}>
              <svg
                className="mr-2 h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              New Task
            </Button>
          )}
        </div>

        {/* Create Task Form */}
        {showCreateForm && (
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Create New Task
            </h2>
            <TaskForm
              onSubmit={handleCreateTask}
              onCancel={() => setShowCreateForm(false)}
            />
          </div>
        )}

        {/* Edit Task Form */}
        {editingTask && (
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Edit Task
            </h2>
            <TaskForm
              task={editingTask}
              onSubmit={handleUpdateTask}
              onCancel={() => setEditingTask(null)}
            />
          </div>
        )}

        {/* Task List */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
          <TaskList
            tasks={tasks}
            isLoading={tasksLoading}
            onToggleComplete={handleToggleComplete}
            onEdit={setEditingTask}
            onDelete={handleDeleteTask}
            onView={handleViewTask}
            onCreateNew={() => setShowCreateForm(true)}
          />
        </div>

        {/* Task Detail Modal */}
        {viewingTask && (
          <TaskDetailModal
            task={viewingTask}
            onClose={() => setViewingTask(null)}
          />
        )}
      </div>
    </div>
  );
}
