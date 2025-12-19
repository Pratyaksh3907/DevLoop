"""
AI Code Generator Service - GEMINI INTEGRATION
Generates code using Google's Gemini AI model
Using google-generativeai library (stable version)
"""

import google.generativeai as genai
from app.config import settings
from typing import Optional

# Configure Gemini with API key
model = None
if settings.GEMINI_API_KEY:
    genai.configure(api_key=settings.GEMINI_API_KEY)
    # Using 'models/gemini-flash-latest' which was explicitly in your available list
    model = genai.GenerativeModel('models/gemini-flash-latest')

async def generate_code(task: str, language: str = "python", context: str = None) -> dict:
    """
    Generate code based on task description using Gemini AI
    
    Args:
        task (str): Description of what the code should do
        language (str): Target programming language
        context (str): Optional context or additional requirements
    
    Returns:
        dict: Generated code and explanation
    """
    
    # Check if API key is configured
    if not model:
        return {
            "code": f"# ERROR: Gemini API key not configured\n# Please add GEMINI_API_KEY to your .env file\n# Get your key from: https://aistudio.google.com/app/apikey",
            "explanation": "API key not configured. Please set GEMINI_API_KEY in .env file.",
            "confidence": 0.0,
            "error": "Missing API key"
        }
    
    try:
        # Build prompt for code generation
        prompt = f"""You are an expert {language} programmer. Generate clean, working code for the following task.

Task: {task}
Language: {language}
{f"Additional Context: {context}" if context else ""}

Requirements:
- Write production-ready code
- Include helpful comments
- Add error handling where appropriate
- Follow {language} best practices
- Make the code clear and maintainable

Return ONLY the code, no explanations before or after."""

        # Generate code using Gemini
        response = model.generate_content(prompt)
        
        # Extract code from response
        generated_code = response.text.strip()
        
        # Clean up markdown code blocks if present
        if generated_code.startswith("```"):
            lines = generated_code.split("\n")
            # Remove first line (```language)
            lines = lines[1:]
            # Remove last line (```)
            if lines and lines[-1].strip() == "```":
                lines = lines[:-1]
            generated_code = "\n".join(lines)
        
        return {
            "code": generated_code,
            "explanation": f"Generated using Google Gemini 1.5 Pro for {language}",
            "confidence": 0.85,
            "suggestions": [
                "Review the code for your specific use case",
                "Test thoroughly before production use",
                "Add more error handling if needed"
            ]
        }
    
    except Exception as e:
        # Handle API errors gracefully
        error_message = str(e)
        return {
            "code": f"# Error generating code\n# {error_message}\n\n# Please check:\n# 1. Your API key is valid\n# 2. You have internet connection\n# 3. Gemini API is accessible",
            "explanation": f"Error: {error_message}",
            "confidence": 0.0,
            "error": error_message
        }

async def refine_code(code: str, requirements: str) -> dict:
    """
    Refine existing code based on new requirements using Gemini AI
    
    Args:
        code (str): Existing code to refine
        requirements (str): New requirements or improvements
    
    Returns:
        dict: Refined code and changes made
    """
    
    if not model:
        return {
            "code": code,
            "changes": "API key not configured",
            "explanation": "Please set GEMINI_API_KEY in .env file"
        }
    
    try:
        prompt = f"""You are an expert programmer. Improve the following code based on the requirements.

Current Code:
```
{code}
```

Requirements for improvement:
{requirements}

Return the improved code with comments explaining the changes."""

        response = model.generate_content(prompt)
        refined_code = response.text.strip()
        
        # Clean up markdown
        if refined_code.startswith("```"):
            lines = refined_code.split("\n")
            lines = lines[1:]
            if lines and lines[-1].strip() == "```":
                lines = lines[:-1]
            refined_code = "\n".join(lines)
        
        return {
            "code": refined_code,
            "changes": f"Code refined based on: {requirements}",
            "explanation": "Code improved using Gemini AI"
        }
    
    except Exception as e:
        return {
            "code": code,
            "changes": f"Error: {str(e)}",
            "explanation": "Failed to refine code"
        }
