from sqlmodel import Session, select
from models import Task
from schemas import TaskCreate, TaskUpdate
from exceptions import NotFoundException, ForbiddenException
from datetime import datetime
from uuid import UUID
from typing import List, Optional


class TaskService:
    """Service layer for task operations with user isolation"""

    @staticmethod
    def list_tasks(
        db: Session,
        user_id: str,
        status: Optional[str] = "all",
        sort: Optional[str] = "created_desc"
    ) -> List[Task]:
        """
        List all tasks for the authenticated user with optional filtering and sorting.

        Args:
            db: Database session
            user_id: Authenticated user ID from JWT
            status: Filter by completion status (completed, incomplete, all)
            sort: Sort order (created_asc, created_desc)

        Returns:
            List of tasks owned by the user
        """
        # Base query with user isolation
        query = select(Task).where(Task.user_id == user_id)

        # Apply status filter
        if status == "completed":
            query = query.where(Task.completed == True)
        elif status == "incomplete":
            query = query.where(Task.completed == False)
        # "all" returns everything (no additional filter)

        # Apply sorting
        if sort == "created_asc":
            query = query.order_by(Task.created_at.asc())
        else:  # Default to created_desc
            query = query.order_by(Task.created_at.desc())

        # Execute query
        tasks = db.exec(query).all()
        return tasks

    @staticmethod
    def create_task(db: Session, user_id: str, task_data: TaskCreate) -> Task:
        """
        Create a new task owned by the authenticated user.

        Args:
            db: Database session
            user_id: Authenticated user ID from JWT
            task_data: Task creation data

        Returns:
            Created task
        """
        task = Task(
            user_id=user_id,
            title=task_data.title.strip(),
            description=task_data.description.strip() if task_data.description else None,
            completed=False
        )

        db.add(task)
        db.commit()
        db.refresh(task)

        return task

    @staticmethod
    def get_task(db: Session, task_id: UUID, user_id: str) -> Task:
        """
        Get a single task owned by the authenticated user.

        Args:
            db: Database session
            task_id: Task ID
            user_id: Authenticated user ID from JWT

        Returns:
            Task if found and owned by user

        Raises:
            NotFoundException: If task not found
            ForbiddenException: If task exists but owned by another user
        """
        task = db.get(Task, task_id)

        if not task:
            raise NotFoundException("Task not found")

        if task.user_id != user_id:
            raise ForbiddenException("Access denied")

        return task

    @staticmethod
    def update_task(
        db: Session,
        task_id: UUID,
        user_id: str,
        task_data: TaskUpdate
    ) -> Task:
        """
        Update a task owned by the authenticated user.

        Args:
            db: Database session
            task_id: Task ID
            user_id: Authenticated user ID from JWT
            task_data: Task update data

        Returns:
            Updated task

        Raises:
            NotFoundException: If task not found
            ForbiddenException: If task owned by another user
        """
        task = TaskService.get_task(db, task_id, user_id)

        # Update fields if provided
        if task_data.title is not None:
            task.title = task_data.title.strip()
        if task_data.description is not None:
            task.description = task_data.description.strip() if task_data.description else None

        task.updated_at = datetime.utcnow()

        db.add(task)
        db.commit()
        db.refresh(task)

        return task

    @staticmethod
    def delete_task(db: Session, task_id: UUID, user_id: str) -> None:
        """
        Delete a task owned by the authenticated user.

        Args:
            db: Database session
            task_id: Task ID
            user_id: Authenticated user ID from JWT

        Raises:
            NotFoundException: If task not found
            ForbiddenException: If task owned by another user
        """
        task = TaskService.get_task(db, task_id, user_id)

        db.delete(task)
        db.commit()

    @staticmethod
    def toggle_complete(db: Session, task_id: UUID, user_id: str) -> Task:
        """
        Toggle the completion status of a task owned by the authenticated user.

        Args:
            db: Database session
            task_id: Task ID
            user_id: Authenticated user ID from JWT

        Returns:
            Updated task with toggled completion status

        Raises:
            NotFoundException: If task not found
            ForbiddenException: If task owned by another user
        """
        task = TaskService.get_task(db, task_id, user_id)

        task.completed = not task.completed
        task.updated_at = datetime.utcnow()

        db.add(task)
        db.commit()
        db.refresh(task)

        return task
