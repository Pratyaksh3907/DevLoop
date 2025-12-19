from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime

"""
User Model
Pydantic models for user data validation and serialization
"""

class UserBase(BaseModel):
    """Base user model with common fields"""
    email: EmailStr
    username: str
    name: str

class UserCreate(UserBase):
    """User creation model (used for signup)"""
    password: str

class UserLogin(BaseModel):
    """User login model"""
    email: EmailStr
    password: str

class UserInDB(UserBase):
    """User model as stored in database"""
    id: str = Field(alias="_id")
    hashed_password: str
    created_at: datetime
    updated_at: datetime
    
    class Config:
        populate_by_name = True

class UserResponse(UserBase):
    """User response model (returned to client, no password)"""
    id: str
    created_at: datetime
    
    class Config:
        from_attributes = True
