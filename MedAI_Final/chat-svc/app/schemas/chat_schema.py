from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class ChatMessageSchema(BaseModel):
    sender_id: str
    receiver_id: str
    content: str
    is_ai_response: bool = False
    created_at: Optional[datetime] = None

class ChatCreateSchema(BaseModel):
    sender_id: str
    receiver_id: str
    content: str
    is_ai_response: bool = False
