import os
from dotenv import load_dotenv

if os.getenv("DOCKER_ENV") == "1":
    load_dotenv(".env")          
else:
    load_dotenv(".env.local")   

class Settings:
    MONGO_URI: str = os.getenv("MONGO_URI", "mongodb://localhost:27017")
    MONGO_DB_NAME: str = os.getenv("MONGO_DB_NAME", "medicIA")

    JWT_SECRET: str = os.getenv("JWT_SECRET")
    JWT_ALGORITHM: str = "HS256"

    ACCESS_TOKEN_EXPIRE_MINUTES: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 30))
    REFRESH_TOKEN_EXPIRE_DAYS: int = int(os.getenv("REFRESH_TOKEN_EXPIRE_DAYS", 7))

settings = Settings()



# import os
# from dotenv import load_dotenv

# # Charger .env.local si existant, sinon .env
# if os.path.exists(".env.local"):
#     load_dotenv(".env.local")
# else:
#     load_dotenv(".env")

# class Settings:
#     MONGO_URI: str = os.getenv("MONGO_URI", "mongodb://localhost:27017")
#     MONGO_DB_NAME: str = os.getenv("MONGO_DB_NAME", "medicIA")
#     JWT_SECRET: str = os.getenv("JWT_SECRET")
#     JWT_ALGORITHM: str = "HS256"
#     ACCESS_TOKEN_EXPIRE_MINUTES: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 30))
#     REFRESH_TOKEN_EXPIRE_DAYS: int = int(os.getenv("REFRESH_TOKEN_EXPIRE_DAYS", 7))

# settings = Settings()
