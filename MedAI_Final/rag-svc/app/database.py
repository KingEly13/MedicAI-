from pymongo import MongoClient
import os

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
MONGO_DB = os.getenv("MONGO_DB_NAME", "medicIA")
client = MongoClient(MONGO_URI)
db = client[MONGO_DB]

chat_history_collection = db["chat_history"]
documents_collection = db["rag_raw_documents"]
chunks_collection = db["rag_chunks"]
