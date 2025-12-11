from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings

client = AsyncIOMotorClient(settings.MONGO_URI)
db = client[settings.DATABASE_NAME]

def get_consultation_collection():
    return db.consultations

def get_appointments_collection():
    return db.appointments
