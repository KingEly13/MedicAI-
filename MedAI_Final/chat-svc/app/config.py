from pydantic_settings import BaseSettings
import os
class Settings(BaseSettings):
    MONGO_URI: str
    DATABASE_NAME: str
    JWT_SECRET: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int
    REFRESH_TOKEN_DAYS: int
    
    class Config:
        env_file = ".env" if os.getenv("DOCKER_ENV") == "1" else ".env.local"

settings = Settings()
