import os
import asyncio
import logging
from typing import Optional

from dotenv import load_dotenv
from openai import AsyncOpenAI
from agents import Agent, OpenAIChatCompletionsModel, Runner

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

load_dotenv()

_client: Optional[AsyncOpenAI] = None
_agent: Optional[Agent] = None


def _ensure_client_and_agent_initialized() -> None:
    global _client, _agent
    try:
        if _client is None:
            gemini_api_key = os.getenv("GEMINI_API_KEY")
            if not gemini_api_key:
                raise RuntimeError("GEMINI_API_KEY is not set in the environment. Please set it in your .env file.")
            
            logger.info("Initializing Gemini API client...")
            _client = AsyncOpenAI(
                api_key=gemini_api_key,
                base_url="https://generativelanguage.googleapis.com/v1beta/openai/",
                timeout=30.0,  # Add timeout for better error handling
            )

        if _agent is None:
            logger.info("Initializing medical agent...")
            _agent = Agent(
                name="Medical Expert",
                instructions=(
                    "You are a medical expert who provides accurate and helpful information "
                    "about health, diseases, treatments, and wellness. You can answer questions, "
                    "provide explanations, and offer advice on a wide range of medical topics. "
                    "Always include a brief safety disclaimer and encourage consulting professionals for urgent or personal cases. "
                    "Keep responses concise but informative, and always prioritize safety."
                ),
                model=OpenAIChatCompletionsModel(model="gemini-2.5-flash", openai_client=_client),
            )
            logger.info("Medical agent initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize client or agent: {str(e)}")
        raise


def get_medical_response_sync(query: str) -> str:
    try:
        _ensure_client_and_agent_initialized()
        logger.info(f"Processing medical query: {query[:50]}...")
        
        result = Runner.run_sync(_agent, query)
        response = str(result.final_output)
        
        logger.info("Medical response generated successfully")
        return response
    except Exception as e:
        logger.error(f"Error generating medical response: {str(e)}")
        return f"I apologize, but I'm experiencing technical difficulties. Please try again later. Error: {str(e)}"


async def get_medical_response(query: str) -> str:
    """Get medical response asynchronously with proper error handling."""
    try:
        # Validate input
        if not query or not query.strip():
            return "Please provide a valid medical question or concern."
        
        # Limit query length to prevent abuse
        if len(query) > 1000:
            return "Your question is too long. Please keep it under 1000 characters and try again."
        
        # Run the sync function in a thread pool to avoid blocking
        loop = asyncio.get_running_loop()
        response = await loop.run_in_executor(None, get_medical_response_sync, query.strip())
        
        return response
    except Exception as e:
        logger.error(f"Async error in get_medical_response: {str(e)}")
        return "I apologize, but I'm experiencing technical difficulties. Please try again later."



# from agents import Agent, OpenAIChatCompletionsModel, Runner
# from openai import AsyncOpenAI
# import os
# from dotenv import load_dotenv
# load_dotenv()
# gemini_api_key = os.getenv('GEMINI_API_KEY')
# client = AsyncOpenAI(
#     api_key
#     =gemini_api_key,
#     base_url="https://generativelanguage.googleapis.com/v1beta/openai/",
# )
# agent=Agent(
#     name="Medical Expert.",
#     instructions="You are a medical expert who provides accurate and helpful information about health, diseases, treatments, and wellness. You can answer questions, provide explanations, and offer advice on a wide range of medical topics.",
#     model=OpenAIChatCompletionsModel(model="gemini-2.5-flash", openai_client=client),
# )
# query = input("Enter the medical query: ")
# result = Runner.run_sync(
#     agent,
#     query,
# )
# print(result.final_output)



