
import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    def __init__(self):
        self.app_name = os.getenv("APP_NAME", "Hocnoto")
        self.gemini_api_key = os.getenv("GEMINI_API_KEY")
        self.gemini_model = os.getenv(
            "GEMINI_MODEL",
            "gemini-3.1-flash-lite"
        )
        self.max_attempts = int(os.getenv("MAX_ATTEMPTS", "4"))

        if not self.gemini_api_key:
            raise RuntimeError("GEMINI_API_KEY is missing.")


settings = Settings()
