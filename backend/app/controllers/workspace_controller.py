from datetime import datetime
from fastapi import Request
from app.models.workspace import WorkspaceCreate
from bson import ObjectId

"""
Workspace Controller
Handles workspace save operations
"""

async def save_workspace(workspace_data: WorkspaceCreate, user_id: str, request: Request):
    """
    Save a user's workspace
    
    Args:
        workspace_data (WorkspaceCreate): Workspace data to save
        user_id (str): ID of the user saving the workspace
        request (Request): FastAPI request object
    
    Returns:
        dict: Saved workspace information
    """
    db = request.app.mongodb
    
    # Create workspace document
    workspace_doc = {
        "name": workspace_data.name,
        "description": workspace_data.description,
        "code": workspace_data.code,
        "language": workspace_data.language,
        "user_id": user_id,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow(),
        "metadata": {}
    }
    
    # Insert into database
    result = await db.workspaces.insert_one(workspace_doc)
    workspace_id = str(result.inserted_id)
    
    return {
        "status": "success",
        "message": "Workspace saved successfully",
        "workspace": {
            "id": workspace_id,
            "name": workspace_data.name,
            "description": workspace_data.description,
            "created_at": workspace_doc["created_at"]
        }
    }
