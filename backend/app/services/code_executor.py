import httpx
from typing import Optional, Dict, Any

# Map internal language names to Piston API names and versions
LANGUAGE_MAP = {
    "python": {"name": "python", "version": "3.10.0"},
    "javascript": {"name": "javascript", "version": "18.15.0"},
    "typescript": {"name": "typescript", "version": "5.0.3"},
    "java": {"name": "java", "version": "15.0.2"},
    "cpp": {"name": "c++", "version": "10.2.0"},
    "go": {"name": "go", "version": "1.16.2"},
}

PISTON_API_URL = "https://emkc.org/api/v2/piston/execute"

async def execute_code(code: str, language: str = "python", stdin: str = "") -> Dict[str, Any]:
    """
    Execute code using the Piston API (sandboxed environment).
    
    Args:
        code (str): Code to execute
        language (str): Programming language
        stdin (str): Standard input for the program
    
    Returns:
        dict: Execution result containing output, error, and status
    """
    lang_config = LANGUAGE_MAP.get(language.lower())
    
    if not lang_config:
        return {
            "status": "error",
            "error": f"Unsupported language: {language}",
            "output": ""
        }
        
    payload = {
        "language": lang_config["name"],
        "version": lang_config["version"],
        "files": [{"content": code}],
        "stdin": stdin or ""
    }
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(PISTON_API_URL, json=payload, timeout=10.0)
            
            if response.status_code != 200:
                return {
                    "status": "error",
                    "error": f"Execution API error: {response.text}",
                    "output": ""
                }
                
            result = response.json()
            print(f"DEBUG: Piston Response: {result}") # Debug logging
            
            run_stage = result.get("run", {})
            compile_stage = result.get("compile", {}) # For compiled languages or early errors
            
            # Combine stdout and stderr
            output = run_stage.get("stdout", "")
            error = run_stage.get("stderr", "")
            
            # Check compile stage if run stage is empty/failed
            if compile_stage.get("code", 0) != 0:
                error += f"\nCompile Error: {compile_stage.get('stderr', '')}"
                output += f"\nCompile Output: {compile_stage.get('stdout', '')}"

            # Piston returns exit code 0 for success
            # If run_stage is empty (e.g. only compile error), result.get("run").get("code") is None
            run_code = run_stage.get("code")
            success = run_code == 0
            
            error_msg = error if error else "Unknown execution failure (check output)"
            if not success and not error:
                 # If failed but no stderr, maybe it's in stdout or just a crash
                 error_msg = f"Process exited with code {run_code}. Output: {output}"

            return {
                "status": "success" if success else "error",
                "output": output,
                "error": error_msg if not success else None,
                "execution_time": 0, 
                "memory_used": 0
            }
            
    except httpx.TimeoutException:
        return {
            "status": "error",
            "error": "Execution timed out (limit: 10s)",
            "output": ""
        }
    except Exception as e:
        return {
            "status": "error",
            "error": f"Internal execution error: {str(e)}",
            "output": ""
        }

async def validate_code(code: str, language: str) -> dict:
    """
    Basic client-side validation before execution.
    Real syntax checking usually requires running the compiler/interpreter.
    """
    if not code.strip():
        return {"valid": False, "errors": ["Code cannot be empty"]}
        
    return {
        "valid": True,
        "errors": [],
        "warnings": []
    }
