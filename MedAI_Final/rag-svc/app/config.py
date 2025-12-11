import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    MONGO_URI: str
    MONGO_DB_NAME: str

    OLLAMA_URL: str = "http://localhost:11434"

    class Config:
        env_path = os.path.join(os.path.dirname(__file__), ".env.local")
        if not os.path.exists(env_path):
            env_path = os.path.join(os.path.dirname(__file__), ".env")
        env_file = env_path
        env_file_encoding = "utf-8"

settings = Settings()
