from fastapi import APIRouter, Depends
from pydantic import BaseModel
from typing import List, Optional
from app.dependencies import verify_jwt

from app.services.patient_microservice import (
    get_all_patients,
    get_patient_by_id,
    create_patient as create_patient_service,
    update_patient as update_patient_service,
    delete_patient as delete_patient_service,
    get_patient_by_user_id
)

patient_router = APIRouter(prefix="/patients", tags=["patients"])

class PatientCreate(BaseModel):
    user_id: str
    name: str
    age: int
    gender: str
    contact: str
    address: str
    medical_history: List[str] = []

class PatientUpdate(BaseModel):
    name: Optional[str]
    age: Optional[int]
    gender: Optional[str]
    contact: Optional[str]
    address: Optional[str]
    medical_history: Optional[List[str]] = None

@patient_router.get("/")
async def route_get_all_patients(credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await get_all_patients(token)

@patient_router.get("/{patient_id}")
async def route_get_patient(patient_id: str, credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await get_patient_by_id(patient_id, token)

@patient_router.post("/")
async def route_create_patient(patient: PatientCreate, credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    payload = patient.dict()
    if payload.get("medical_history") is None:
        payload["medical_history"] = []
    print("Payload reçu par gateway :", payload)
    return await create_patient_service(payload, token)

@patient_router.put("/{patient_id}")
async def route_update_patient(patient_id: str, patient: PatientUpdate, credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    payload = patient.dict(exclude_unset=True)
    if payload.get("medical_history") is None and "medical_history" in patient.dict():
        payload["medical_history"] = []
    return await update_patient_service(patient_id, payload, token)

@patient_router.delete("/{patient_id}")
async def route_delete_patient(patient_id: str, credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await delete_patient_service(patient_id, token)

@patient_router.get("/by-user/{user_id}")
async def route_get_patient_by_user(user_id: str, credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await get_patient_by_user_id(user_id, token)
