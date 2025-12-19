from fastapi import APIRouter
from app.controllers.code_controller import execute_code, debug_code, CodeExecuteRequest, CodeDebugRequest

"""
Code Routes
Endpoints:
- POST /code/execute - Execute code
- POST /code/debug - Debug code
"""

router = APIRouter()

@router.post("/execute")
async def run_code(execute_request: CodeExecuteRequest):
    """
    Execute code in a secure environment
    
    Request Body:
        - code: Code to execute
        - language: Programming language (default: "python")
        - stdin: Optional standard input
    
    Returns:
        Execution result with output
    """
    return await execute_code(execute_request)

@router.post("/debug")
async def debug(debug_request: CodeDebugRequest):
    """
    Analyze and debug code using AI
    
    Request Body:
        - code: Code to debug
        - language: Programming language (default: "python")
        - error_message: Optional error message to analyze
    
    Returns:
        Debugging suggestions and fixed code
    """
    return await debug_code(debug_request)
