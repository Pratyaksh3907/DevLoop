from pydantic_settings import BaseSettings
from typing import Optional

"""
Configuration settings for the DevLoop backend
Loads from environment variables or uses defaults
Create a .env file to override these settings
"""

class Settings(BaseSettings):
    # Application
    APP_NAME: str = "DevLoop API"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True
    
    # MongoDB Configuration
    MONGODB_URL: str = "mongodb://localhost:27017"
    MONGODB_DB_NAME: str = "devloop"
    
    # JWT Configuration
    JWT_SECRET_KEY: str = "your-secret-key-change-this-in-production"
    JWT_ALGORITHM: str = "HS256"
    JWT_ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours
    
    # CORS Configuration
    CORS_ORIGINS: list = [
        "http://localhost:3000",
        "http://localhost:5173",  # Vite default port
        "http://localhost:8000",
    ]
    
    # AI Configuration
    AI_PROVIDER: str = "gemini"  # "gemini", "openai", "claude"
    GEMINI_API_KEY: str = ""  # Set in .env file
    OPENAI_API_KEY: str = ""
    
    class Config:
        env_file = ".env"

settings = Settings()
