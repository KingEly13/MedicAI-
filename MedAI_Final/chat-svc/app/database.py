from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings

client = AsyncIOMotorClient(settings.MONGO_URI)  # <- use directly
db = client[settings.DATABASE_NAME]

def get_chat_collection():
    return db["chat_history"]
