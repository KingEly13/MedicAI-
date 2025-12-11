from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class ChatItem(BaseModel):
    sender: str
    message: str
    timestamp: datetime
    ai_summary: Optional[str] = None
    created_at: Optional[datetime] = None

class ConsultationCreate(BaseModel):
    doctor_id: str
    patient_id: str
    appointment_id: str
    start_time: datetime
    end_time: datetime
    chat_history: Optional[List[ChatItem]] = []

class ConsultationUpdate(BaseModel):
    start_time: Optional[datetime]
    end_time: Optional[datetime]
    chat_history: Optional[List[ChatItem]]

class ConsultationResponse(BaseModel):
    id: str
    doctor_id: str
    patient_id: str
    appointment_id: str
    start_time: datetime
    end_time: datetime
    chat_history: List[ChatItem]
