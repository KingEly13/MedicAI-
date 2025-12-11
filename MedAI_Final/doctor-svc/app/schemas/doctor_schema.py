from pydantic import BaseModel
from typing import Optional, Dict
from datetime import datetime

class DoctorBase(BaseModel):
    user_id: str
    name: str
    specialty: str
    license_number: str
    hospital: str
    contact: str
    availability: Optional[Dict] = None 

class DoctorCreate(DoctorBase):
    pass

class DoctorUpdate(BaseModel):
    name: Optional[str]
    specialty: Optional[str]
    license_number: Optional[str]
    hospital: Optional[str]
    contact: Optional[str]
    availability: Optional[Dict]

class DoctorOut(DoctorBase):
    id: str
    user_id: str
    created_at: datetime
    updated_at: datetime
