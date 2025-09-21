import os
import logging
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field
import uvicorn

from agent_service import get_medical_response

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Lablob Medical Backend",
    description="AI-powered medical assistant backend",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS: allow frontend Next.js dev server on localhost and any provided FRONTEND_ORIGIN
frontend_origin = os.getenv("FRONTEND_ORIGIN")
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",  # Additional port for development
]
if frontend_origin:
    origins.append(frontend_origin)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=1000, description="Medical question or concern")


class ChatResponse(BaseModel):
    reply: str = Field(..., description="AI medical assistant response")


class HealthResponse(BaseModel):
    status: str
    message: str


@app.get("/", response_model=HealthResponse)
async def root():
    """Root endpoint for health check"""
    return HealthResponse(status="healthy", message="Lablob Medical Backend is running")


@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    return HealthResponse(status="healthy", message="Service is operational")


@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(payload: ChatRequest) -> ChatResponse:
    """Chat endpoint for medical queries"""
    try:
        logger.info(f"Received chat request: {payload.message[:50]}...")
        
        # Validate input
        if not payload.message.strip():
            raise HTTPException(status_code=400, detail="Message cannot be empty")
        
        # Get response from medical agent
        reply_text = await get_medical_response(payload.message)
        
        logger.info("Chat response generated successfully")
        return ChatResponse(reply=reply_text)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in chat endpoint: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")


@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    """Global exception handler"""
    logger.error(f"Unhandled exception: {str(exc)}")
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error"}
    )


if __name__ == "__main__":
    # Get configuration from environment variables
    host = os.getenv("BACKEND_HOST", "0.0.0.0")
    port = int(os.getenv("BACKEND_PORT", "8000"))
    
    logger.info(f"Starting server on {host}:{port}")
    uvicorn.run(
        "main:app",
        host=host,
        port=port,
        reload=True,
        log_level="info"
    )

