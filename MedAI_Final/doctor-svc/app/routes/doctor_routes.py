from fastapi import APIRouter, HTTPException
from typing import List
from bson import ObjectId
from app.database import get_doctor_collection
from app.schemas.doctor_schema import DoctorCreate, DoctorUpdate, DoctorOut
from app.utils.ObjectId import str_object_id
from datetime import datetime

router = APIRouter()
collection = get_doctor_collection()

# GET all doctors
@router.get("/", response_model=List[DoctorOut])
async def get_doctors():
    doctors = []
    async for d in collection.find():
        doctors.append(str_object_id(d))
    return doctors

# GET doctor by id
@router.get("/{doctor_id}", response_model=DoctorOut)
async def get_doctor(doctor_id: str):
    d = await collection.find_one({"_id": ObjectId(doctor_id)})
    if not d:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return str_object_id(d)


# POST create doctor
@router.post("/", response_model=DoctorOut)
async def create_doctor(doctor: DoctorCreate):
    new_doc = doctor.dict()
    
    if "user_id" in new_doc and new_doc["user_id"]:
        try:
            new_doc["user_id"] = ObjectId(new_doc["user_id"])
        except Exception:
            raise HTTPException(status_code=400, detail="Invalid user_id format")
    
    new_doc["created_at"] = datetime.utcnow()
    new_doc["updated_at"] = datetime.utcnow()
    
    res = await collection.insert_one(new_doc)
    new_doc["_id"] = res.inserted_id
    return str_object_id(new_doc)

# PUT update doctor
@router.put("/{doctor_id}", response_model=DoctorOut)
async def update_doctor(doctor_id: str, doctor: DoctorUpdate):
    update_data = {k: v for k, v in doctor.dict(exclude_unset=True).items()}
    update_data["updated_at"] = datetime.utcnow()
    result = await collection.update_one({"_id": ObjectId(doctor_id)}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Doctor not found")
    d = await collection.find_one({"_id": ObjectId(doctor_id)})
    return str_object_id(d)



# DELETE doctor
@router.delete("/{doctor_id}")
async def delete_doctor(doctor_id: str):
    result = await collection.delete_one({"_id": ObjectId(doctor_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return {"message": "Doctor deleted successfully"}



@router.get("/by-user/{user_id}", response_model=DoctorOut)
async def get_doctor_by_user(user_id: str):
    try:
        obj_id = ObjectId(user_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid user_id format")
    
    d = await collection.find_one({"user_id": obj_id})
    if not d:
        raise HTTPException(status_code=404, detail="Doctor not found")
    
    return str_object_id(d)