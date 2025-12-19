from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings
from app.routes import auth, agent, code, workspace

"""
Main FastAPI application
- Configures CORS for frontend communication
- Sets up MongoDB connection
- Registers all route modules
"""

# Initialize FastAPI app
app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    debug=settings.DEBUG
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
# Global variable to store database connection
app.mongodb_client = None
app.mongodb = None

@app.on_event("startup")
async def startup_db_client():
    """Connect to MongoDB on application startup"""
    app.mongodb_client = AsyncIOMotorClient(settings.MONGODB_URL)
    app.mongodb = app.mongodb_client[settings.MONGODB_DB_NAME]
    print(f"Connected to MongoDB at {settings.MONGODB_URL}")

@app.on_event("shutdown")
async def shutdown_db_client():
    """Close MongoDB connection on application shutdown"""
    if app.mongodb_client:
        app.mongodb_client.close()
        print("Closed MongoDB connection")

# Register routes
app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(agent.router, prefix="/agent", tags=["Agent"])
app.include_router(code.router, prefix="/code", tags=["Code"])
app.include_router(workspace.router, prefix="/workspace", tags=["Workspace"])

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "message": "DevLoop API is running",
        "version": settings.APP_VERSION,
        "status": "healthy"
    }
