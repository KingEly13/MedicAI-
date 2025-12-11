from fastapi import APIRouter, HTTPException
from typing import List
from bson import ObjectId
from app.database import get_patient_collection
from app.schemas.patient_schema import PatientCreate, PatientUpdate, PatientOut
from datetime import datetime

router = APIRouter()
collection = get_patient_collection()

def convert_doc(doc):
    doc = dict(doc)
    for k, v in doc.items():
        if isinstance(v, ObjectId):
            doc[k] = str(v)
        elif isinstance(v, list):
            doc[k] = [str(i) if isinstance(i, ObjectId) else i for i in v]
        elif isinstance(v, dict):
            doc[k] = convert_doc(v)
    doc["id"] = str(doc["_id"])
    return doc

# GET all patients
@router.get("/", response_model=List[PatientOut])
async def get_patients():
    patients = []
    async for p in collection.find():
        patients.append(convert_doc(p))
    return patients

# GET patient by id
@router.get("/{patient_id}", response_model=PatientOut)
async def get_patient(patient_id: str):
    if not ObjectId.is_valid(patient_id):
        raise HTTPException(status_code=400, detail="ID patient invalide")

    patient = await collection.find_one({"_id": ObjectId(patient_id)})
    if not patient:
        raise HTTPException(status_code=404, detail="Patient non trouvé")

    return convert_doc(patient)

# POST create patient
@router.post("/", response_model=PatientOut)
async def create_patient(patient: PatientCreate):
    new_patient = patient.dict()
    new_patient["created_at"] = datetime.utcnow()
    new_patient["updated_at"] = datetime.utcnow()
    res = await collection.insert_one(new_patient)
    new_patient["id"] = str(res.inserted_id)
    return new_patient

# PUT update patient
@router.put("/{patient_id}", response_model=PatientOut)
async def update_patient(patient_id: str, patient: PatientUpdate):
    if not ObjectId.is_valid(patient_id):
        raise HTTPException(status_code=400, detail="ID patient invalide")

    update_data = {k: v for k, v in patient.dict(exclude_unset=True).items()}
    update_data["updated_at"] = datetime.utcnow()
    result = await collection.update_one({"_id": ObjectId(patient_id)}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Patient non trouvé")
    
    p = await collection.find_one({"_id": ObjectId(patient_id)})
    return convert_doc(p)

# DELETE patient
@router.delete("/{patient_id}")
async def delete_patient(patient_id: str):
    if not ObjectId.is_valid(patient_id):
        raise HTTPException(status_code=400, detail="ID patient invalide")
    
    result = await collection.delete_one({"_id": ObjectId(patient_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Patient non trouvé")
    return {"message": "Patient deleted successfully"}

# GET patient by user_id
@router.get("/by-user/{user_id}", response_model=PatientOut)
async def get_patient_by_user(user_id: str):
    if not ObjectId.is_valid(user_id):
        raise HTTPException(status_code=400, detail="ID utilisateur invalide")

    patient = await collection.find_one({"user_id": ObjectId(user_id)})
    if not patient:
        raise HTTPException(status_code=404, detail="Patient non trouvé pour cet utilisateur")

    return convert_doc(patient)

