from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class PatientBase(BaseModel):
    user_id: str
    name: str
    age: int
    gender: str
    contact: str
    address: str
    medical_history: List[str] = []

class PatientCreate(PatientBase):
    pass

class PatientUpdate(BaseModel):
    name: Optional[str]
    age: Optional[int]
    gender: Optional[str]
    contact: Optional[str]
    address: Optional[str]
    medical_history: Optional[List[str]]

class PatientOut(PatientBase):
    id: str
    created_at: Optional[datetime]
    updated_at: Optional[datetime]
