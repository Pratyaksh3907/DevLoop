from pydantic import BaseModel
from typing import Optional
from app.services import code_generator

"""
Agent Controller
Handles AI agent execution requests - NOW WITH REAL AI!
"""

class AgentRequest(BaseModel):
    """Agent execution request model"""
    task: str
    context: Optional[str] = None
    agent_type: str = "code_generator"
    language: str = "python"

async def run_agent(agent_request: AgentRequest):
    """
    Execute an AI agent with the given task
    
    Args:
        agent_request (AgentRequest): Agent execution parameters
    
    Returns:
        dict: Agent execution result
    """
    
    # Route to appropriate agent based on type
    if agent_request.agent_type == "code_generator":
        # Use real Gemini AI code generation
        result = await code_generator.generate_code(
            task=agent_request.task,
            language=agent_request.language,
            context=agent_request.context
        )
        
        return {
            "status": "success",
            "message": "Code generated using Gemini AI",
            "task": agent_request.task,
            "agent_type": agent_request.agent_type,
            "result": result
        }
    
    else:
        # Other agent types still use placeholders for now
        return {
            "status": "success",
            "message": f"Agent {agent_request.agent_type} - placeholder",
            "task": agent_request.task,
            "agent_type": agent_request.agent_type,
            "result": {
                "code": f"# {agent_request.agent_type} not yet implemented",
                "explanation": "This agent type is still a placeholder"
            }
        }
