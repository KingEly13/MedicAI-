from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse
from app.schemas.chat_schema import ChatCreateSchema
from app.database import get_chat_collection
from app.utils.helpers import convert_doc
from datetime import datetime
from bson import ObjectId
from fastapi import APIRouter, HTTPException, Query

router = APIRouter(prefix="/chats", tags=["Chats"])

@router.get("/all")
async def get_chats():
    collection = get_chat_collection()
    cursor = collection.find()
    chats = await cursor.to_list(length=100) 
    return [convert_doc(c) for c in chats]

@router.get("/{chat_id}")
async def get_chat(chat_id: str):
    collection = get_chat_collection()
    chat = await collection.find_one({"_id": ObjectId(chat_id)}) 
    if not chat:
        raise HTTPException(status_code=404, detail="Chat not found")
    return convert_doc(chat)

@router.post("/")
async def create_chat(chat: ChatCreateSchema):
    collection = get_chat_collection()
    new_chat = chat.dict()
    new_chat["timestamp"] = datetime.utcnow()
    result = await collection.insert_one(new_chat)  
    new_chat["_id"] = result.inserted_id
    return convert_doc(new_chat)

@router.put("/{chat_id}")
async def update_chat(chat_id: str, chat: ChatCreateSchema):
    collection = get_chat_collection()
    updated_chat = chat.dict()
    updated_chat["timestamp"] = datetime.utcnow()
    result = await collection.update_one({"_id": ObjectId(chat_id)}, {"$set": updated_chat}) 
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Chat not found")
    updated = await collection.find_one({"_id": ObjectId(chat_id)})  
    return convert_doc(updated)

@router.delete("/{chat_id}")
async def delete_chat(chat_id: str):
    collection = get_chat_collection()
    result = await collection.delete_one({"_id": ObjectId(chat_id)})  
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Chat not found")
    return JSONResponse({"message": "Chat deleted successfully"})

@router.get("/")
async def get_chats(user_id: str = Query(None, description="ID de l'utilisateur")):
    collection = get_chat_collection()
    query = {}
    if user_id:
        query["user_id"] = user_id
    cursor = collection.find(query)
    chats = await cursor.to_list(length=100)
    return [convert_doc(c) for c in chats]