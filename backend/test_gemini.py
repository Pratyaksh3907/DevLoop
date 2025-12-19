"""
Test script to check which Gemini models are available with your API key
"""

import google.generativeai as genai
import os

# Load API key from .env
from dotenv import load_dotenv
load_dotenv()

api_key = os.getenv('GEMINI_API_KEY')

if not api_key:
    print("ERROR: GEMINI_API_KEY not found in .env file")
else:
    print(f"API Key found (first 10 chars): {api_key[:10]}...")
    
    # Configure Gemini
    genai.configure(api_key=api_key)
    
    # List all available models
    print("\n=== Available Models ===")
    try:
        for model in genai.list_models():
            if 'generateContent' in model.supported_generation_methods:
                print(f"✓ {model.name}")
    except Exception as e:
        print(f"Error listing models: {e}")
    
    # Test specific models
    print("\n=== Testing Specific Models ===")
    test_models = ['gemini-pro', 'gemini-1.5-pro', 'gemini-1.5-flash', 'gemini-2.0-flash-exp']
    
    for model_name in test_models:
        try:
            model = genai.GenerativeModel(model_name)
            response = model.generate_content("Say 'hi'")
            print(f"✓ {model_name}: WORKS")
        except Exception as e:
            print(f"✗ {model_name}: {str(e)[:80]}")
