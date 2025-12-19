import uvicorn
from app.main import app

"""
Entry point for running the FastAPI backend server
Run this file to start the development server:
    python run.py
"""

if __name__ == "__main__":
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True  # Enable auto-reload for development
    )
