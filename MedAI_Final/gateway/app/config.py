from pydantic_settings import BaseSettings
from pydantic.networks import AnyHttpUrl
import os
from dotenv import load_dotenv

load_dotenv()

class Settings(BaseSettings):
    SECRET_KEY: str = os.getenv("JWT_SECRET")
    ALGORITHM: str = os.getenv("JWT_ALGORITHM", "HS256")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 60))

    AUTH_SERVICE_URL: AnyHttpUrl
    PATIENT_SERVICE_URL: AnyHttpUrl
    DOCTOR_SERVICE_URL: AnyHttpUrl
    CHAT_SERVICE_URL: AnyHttpUrl
    TELECONSULT_SERVICE_URL: AnyHttpUrl
    INGEST_SERVICE_URL: AnyHttpUrl  
    RAG_SERVICE_URL: AnyHttpUrl

    DEBUG: bool = False

    class Config:
        env_file = ".env" if os.getenv("DOCKER_ENV") == "1" else ".env.local"
        env_file_encoding = "utf-8"


settings = Settings()
