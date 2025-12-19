from datetime import datetime
from fastapi import HTTPException, Request
from app.models.user import UserCreate, UserLogin, UserResponse
from app.utils.password_handler import hash_password, verify_password
from app.utils.jwt_handler import create_access_token
from bson import ObjectId

"""
Authentication Controller
Handles user signup and login logic
"""

async def signup_user(user_data: UserCreate, request: Request):
    """
    Create a new user account
    
    Args:
        user_data (UserCreate): User registration data
        request (Request): FastAPI request object (to access database)
    
    Returns:
        dict: Response with user data and access token
    """
    db = request.app.mongodb
    
    # Check if user already exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    existing_username = await db.users.find_one({"username": user_data.username})
    if existing_username:
        raise HTTPException(status_code=400, detail="Username already taken")
    
    # Hash password
    hashed_password = hash_password(user_data.password)
    
    # Create user document
    user_doc = {
        "email": user_data.email,
        "username": user_data.username,
        "name": user_data.name,
        "hashed_password": hashed_password,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    # Insert into database
    result = await db.users.insert_one(user_doc)
    user_id = str(result.inserted_id)
    
    # Create access token
    access_token = create_access_token(
        data={"user_id": user_id, "email": user_data.email}
    )
    
    return {
        "user": {
            "id": user_id,
            "email": user_data.email,
            "username": user_data.username,
            "name": user_data.name,
            "created_at": user_doc["created_at"]
        },
        "token": access_token,
        "token_type": "bearer"
    }

async def login_user(login_data: UserLogin, request: Request):
    """
    Authenticate user and return access token
    
    Args:
        login_data (UserLogin): User login credentials
        request (Request): FastAPI request object (to access database)
    
    Returns:
        dict: Response with user data and access token
    """
    db = request.app.mongodb
    
    # Find user by email
    user = await db.users.find_one({"email": login_data.email})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    # Verify password
    if not verify_password(login_data.password, user["hashed_password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    # Create access token
    access_token = create_access_token(
        data={"user_id": str(user["_id"]), "email": user["email"]}
    )
    
    return {
        "user": {
            "id": str(user["_id"]),
            "email": user["email"],
            "username": user["username"],
            "name": user["name"],
            "created_at": user["created_at"]
        },
        "token": access_token,
        "token_type": "bearer"
    }
