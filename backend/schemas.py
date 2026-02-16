from pydantic import BaseModel, Field
from datetime import datetime
from uuid import UUID
from typing import Optional, List


class TaskCreate(BaseModel):
    """Schema for creating a new task"""
    title: str = Field(..., min_length=1, max_length=500, description="Task title")
    description: Optional[str] = Field(None, max_length=5000, description="Optional task description")


class TaskUpdate(BaseModel):
    """Schema for updating an existing task"""
    title: Optional[str] = Field(None, min_length=1, max_length=500, description="Updated task title")
    description: Optional[str] = Field(None, max_length=5000, description="Updated task description")


class TaskResponse(BaseModel):
    """Schema for task responses"""
    id: UUID
    user_id: str = Field(..., serialization_alias="userId")
    title: str
    description: Optional[str]
    completed: bool
    created_at: datetime = Field(..., serialization_alias="createdAt")
    updated_at: datetime = Field(..., serialization_alias="updatedAt")

    class Config:
        from_attributes = True  # Enable ORM mode for SQLModel compatibility
        populate_by_name = True  # Allow population by field name or alias


class TaskListResponse(BaseModel):
    """Schema for task list responses"""
    tasks: List[TaskResponse]
    count: int
