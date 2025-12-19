from pydantic import BaseModel, Field
from typing import Optional, Dict, Any
from datetime import datetime

"""
Workspace Model
Pydantic models for workspace data (user's saved projects)
"""

class WorkspaceBase(BaseModel):
    """Base workspace model"""
    name: str
    description: Optional[str] = None
    code: str
    language: str = "python"

class WorkspaceCreate(WorkspaceBase):
    """Workspace creation model"""
    pass

class WorkspaceUpdate(BaseModel):
    """Workspace update model (all fields optional)"""
    name: Optional[str] = None
    description: Optional[str] = None
    code: Optional[str] = None
    language: Optional[str] = None

class WorkspaceInDB(WorkspaceBase):
    """Workspace model as stored in database"""
    id: str = Field(alias="_id")
    user_id: str
    created_at: datetime
    updated_at: datetime
    metadata: Optional[Dict[str, Any]] = None
    
    class Config:
        populate_by_name = True

class WorkspaceResponse(WorkspaceBase):
    """Workspace response model"""
    id: str
    user_id: str
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True
