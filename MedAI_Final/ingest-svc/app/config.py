import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    TESSERACT_PATH: str
    RAG_SVC_URL: str
    mongo_uri: str
    mongo_db_name: str
    
    class Config:
        env_file = ".env.local" if os.path.exists(".env.local") else ".env"
        env_file_encoding = "utf-8"

settings = Settings()
