from fastapi import APIRouter
from app.controllers.agent_controller import run_agent, AgentRequest

"""
Agent Routes
Endpoints:
- POST /agent/run - Execute an AI agent (NOW WITH REAL GEMINI AI!)
"""

router = APIRouter()

@router.post("/run")
async def execute_agent(agent_request: AgentRequest):
    """
    Run an AI agent with the specified task
    
    Request Body:
        - task: Description of the task for the agent
        - context: Optional context information
        - agent_type: Type of agent ("code_generator", "debugger", etc.)
        - language: Programming language (default: "python")
    
    Returns:
        Agent execution result with AI-generated code and explanation
    """
    return await run_agent(agent_request)
