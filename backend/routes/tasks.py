from fastapi import APIRouter, Depends, Query, status
from sqlmodel import Session
from typing import Optional
from uuid import UUID

from db import get_session
from auth import get_current_user
from schemas import TaskCreate, TaskUpdate, TaskResponse, TaskListResponse
from services.task_service import TaskService

router = APIRouter(prefix="/api/tasks", tags=["Tasks"])


@router.get("", response_model=TaskListResponse)
def list_tasks(
    status_filter: Optional[str] = Query("all", alias="status", regex="^(completed|incomplete|all)$"),
    sort: Optional[str] = Query("created_desc", regex="^(created_asc|created_desc)$"),
    db: Session = Depends(get_session),
    user_id: str = Depends(get_current_user)
):
    """
    List all tasks for the authenticated user.

    Query parameters:
    - status: Filter by completion status (completed, incomplete, all)
    - sort: Sort order (created_asc, created_desc)
    """
    tasks = TaskService.list_tasks(db, user_id, status_filter, sort)
    return TaskListResponse(tasks=[TaskResponse.model_validate(task) for task in tasks], count=len(tasks))


@router.post("", response_model=TaskResponse, status_code=status.HTTP_201_CREATED)
def create_task(
    task_data: TaskCreate,
    db: Session = Depends(get_session),
    user_id: str = Depends(get_current_user)
):
    """Create a new task owned by the authenticated user."""
    task = TaskService.create_task(db, user_id, task_data)
    return TaskResponse.model_validate(task)


@router.get("/{task_id}", response_model=TaskResponse)
def get_task(
    task_id: UUID,
    db: Session = Depends(get_session),
    user_id: str = Depends(get_current_user)
):
    """Get a single task owned by the authenticated user."""
    task = TaskService.get_task(db, task_id, user_id)
    return TaskResponse.model_validate(task)


@router.put("/{task_id}", response_model=TaskResponse)
def update_task(
    task_id: UUID,
    task_data: TaskUpdate,
    db: Session = Depends(get_session),
    user_id: str = Depends(get_current_user)
):
    """Update a task owned by the authenticated user."""
    task = TaskService.update_task(db, task_id, user_id, task_data)
    return TaskResponse.model_validate(task)


@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(
    task_id: UUID,
    db: Session = Depends(get_session),
    user_id: str = Depends(get_current_user)
):
    """Delete a task owned by the authenticated user."""
    TaskService.delete_task(db, task_id, user_id)
    return None


@router.patch("/{task_id}/complete", response_model=TaskResponse)
def toggle_task_complete(
    task_id: UUID,
    db: Session = Depends(get_session),
    user_id: str = Depends(get_current_user)
):
    """Toggle the completion status of a task owned by the authenticated user."""
    task = TaskService.toggle_complete(db, task_id, user_id)
    return TaskResponse.model_validate(task)
