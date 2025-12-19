from pydantic import BaseModel
from typing import Optional

"""
Code Controller
Placeholder implementations for code execution and debugging
"""

class CodeExecuteRequest(BaseModel):
    """Code execution request model"""
    code: str
    language: str = "python"
    stdin: Optional[str] = None

class CodeDebugRequest(BaseModel):
    """Code debugging request model"""
    code: str
    language: str = "python"
    error_message: Optional[str] = None

from app.services.code_executor import execute_code as service_execute_code
from app.services.code_debugger import debug_code as service_debug_code

async def execute_code(execute_request: CodeExecuteRequest):
    """
    Execute code in a secure environment
    
    Args:
        execute_request (CodeExecuteRequest): Code execution parameters
    
    Returns:
        dict: Execution result with output or errors
    """
    return await service_execute_code(
        code=execute_request.code,
        language=execute_request.language,
        stdin=execute_request.stdin
    )

async def debug_code(debug_request: CodeDebugRequest):
    """
    Debug code using AI
    
    Args:
        debug_request (CodeDebugRequest): Code debugging parameters
    
    Returns:
        dict: Debugging suggestions and fixes
    """
    return await service_debug_code(
        code=debug_request.code,
        error_message=debug_request.error_message,
        language=debug_request.language
    )
