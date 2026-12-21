from app.services.llm.base import LLMClient
from app.services.llm.gemini import GeminiClient


def get_llm_client() -> LLMClient:
    return GeminiClient()