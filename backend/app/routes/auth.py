from fastapi import APIRouter, Request
from app.models.user import UserCreate, UserLogin
from app.controllers.auth_controller import signup_user, login_user

"""
Authentication Routes
Endpoints:
- POST /auth/signup - Register new user
- POST /auth/login - Authenticate user
"""

router = APIRouter()

@router.post("/signup")
async def signup(user_data: UserCreate, request: Request):
    """
    Register a new user
    
    Request Body:
        - name: User's full name
        - username: Unique username
        - email: User's email
        - password: Password (will be hashed)
    
    Returns:
        User object and JWT access token
    """
    return await signup_user(user_data, request)

@router.post("/login")
async def login(login_data: UserLogin, request: Request):
    """
    Authenticate user and return access token
    
    Request Body:
        - email: User's email
        - password: User's password
    
    Returns:
        User object and JWT access token
    """
    return await login_user(login_data, request)
