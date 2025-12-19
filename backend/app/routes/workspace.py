from fastapi import APIRouter, Request, Header
from typing import Optional
from app.controllers.workspace_controller import save_workspace
from app.models.workspace import WorkspaceCreate

"""
Workspace Routes
Endpoints:
- POST /workspace/save - Save a workspace
"""

router = APIRouter()

@router.post("/save")
async def save(
    workspace_data: WorkspaceCreate,
    request: Request,
    authorization: Optional[str] = Header(None)
):
    """
    Save a user's workspace
    
    Request Body:
        - name: Workspace name
        - description: Optional description
        - code: Code content
        - language: Programming language
    
    Returns:
        Saved workspace information
    
    NOTE: In production, extract user_id from JWT token in authorization header
    For now, using a placeholder user_id
    """
    # In production: Extract user_id from JWT token
    # from app.utils.jwt_handler import verify_token
    # token = authorization.replace("Bearer ", "")
    # payload = verify_token(token)
    # user_id = payload["user_id"]
    
    # Placeholder user_id for development
    user_id = "placeholder_user_123"
    
    return await save_workspace(workspace_data, user_id, request)
