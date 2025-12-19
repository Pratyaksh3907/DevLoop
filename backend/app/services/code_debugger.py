import google.generativeai as genai
from app.config import settings
import json

# Reuse the same model configuration as the generator for consistency
model = None
try:
    if settings.GEMINI_API_KEY:
        genai.configure(api_key=settings.GEMINI_API_KEY)
        # Using the same proven available model
        model = genai.GenerativeModel('models/gemini-flash-latest')
except Exception as e:
    print(f"Error configuring Gemini for debugger: {e}")

async def debug_code(code: str, error_message: str = None, language: str = "python") -> dict:
    """
    Debug code using AI analysis
    """
    if not model:
        return {
            "analysis": "AI Service unavailable (Model not configured)",
            "errors_found": [],
            "suggestions": [{"message": "Check API Key configuration"}],
            "fixed_code": code,
            "confidence": 0.0
        }

    prompt = f"""You are an expert {language} debugger. Analyze the following code and error.

Code:
{code}

{f"Error Message: {error_message}" if error_message else "Task: Find potential bugs, logical errors, or improvements."}

Provide a structured JSON response with the following fields:
1. analysis: Brief explanation of what is wrong.
2. errors_found: List of specific issues.
3. suggestions: List of actionable fixes.
4. fixed_code: The complete corrected code.
5. confidence: A number between 0 and 1.

Return ONLY valid JSON.
"""

    try:
        response = model.generate_content(prompt)
        text_response = response.text.replace('```json', '').replace('```', '').strip()
        result = json.loads(text_response)
        return result
    except Exception as e:
        return {
            "analysis": f"Debugging failed: {str(e)}",
            "errors_found": ["AI processing error"],
            "suggestions": [],
            "fixed_code": code,
            "confidence": 0.0
        }

async def explain_code(code: str, language: str = "python") -> dict:
    """
    Explain what code does using AI
    """
    if not model:
        return {"explanation": "AI Service unavailable", "complexity": "Unknown", "purpose": "Unknown"}

    prompt = f"""Explain this {language} code concisely.

Code:
{code}

Return JSON with:
1. explanation: Summary of functionality
2. complexity: Time/Space complexity estimation
3. purpose: Main goal of the code
"""
    try:
        response = model.generate_content(prompt)
        text_response = response.text.replace('```json', '').replace('```', '').strip()
        return json.loads(text_response)
    except Exception:
        return {
            "explanation": "Could not generate explanation",
            "complexity": "Unknown",
            "purpose": "Unknown"
        }
