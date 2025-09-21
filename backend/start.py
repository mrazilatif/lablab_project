#!/usr/bin/env python3
"""
Startup script for the Lablob Medical Backend
This script handles environment setup and starts the server
"""

import os
import sys
import logging
from pathlib import Path

# Add the backend directory to Python path
backend_dir = Path(__file__).parent
sys.path.insert(0, str(backend_dir))

def check_environment():
    """Check if required environment variables are set"""
    required_vars = ["GEMINI_API_KEY"]
    missing_vars = []
    
    for var in required_vars:
        if not os.getenv(var):
            missing_vars.append(var)
    
    if missing_vars:
        print("❌ Missing required environment variables:")
        for var in missing_vars:
            print(f"   - {var}")
        print("\nPlease create a .env file in the backend directory with:")
        print("GEMINI_API_KEY=your_gemini_api_key_here")
        print("FRONTEND_ORIGIN=http://localhost:3000")
        return False
    
    print("✅ Environment variables are properly configured")
    return True

def main():
    """Main startup function"""
    print("🚀 Starting Lablob Medical Backend...")
    
    # Check environment
    if not check_environment():
        sys.exit(1)
    
    # Import and run the FastAPI app
    try:
        import uvicorn
        from main import app
        
        print("✅ Backend initialized successfully")
        print("🌐 Server will be available at: http://localhost:8000")
        print("📚 API documentation at: http://localhost:8000/docs")
        print("🔍 Health check at: http://localhost:8000/health")
        print("\nPress Ctrl+C to stop the server")
        
        uvicorn.run(
            app,
            host="0.0.0.0",
            port=8000,
            reload=True,
            log_level="info"
        )
    except ImportError as e:
        print(f"❌ Import error: {e}")
        print("Please make sure all dependencies are installed:")
        print("   uv sync")
        sys.exit(1)
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
