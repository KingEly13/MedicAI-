from fastapi import APIRouter, HTTPException
from bson import ObjectId
from app.database import get_consultation_collection,get_appointments_collection
from app.schemas.consultation_schema import ConsultationCreate, ConsultationUpdate, ConsultationResponse
from app.utils.helpers import convert_doc
from datetime import datetime

router = APIRouter(prefix="/consultations", tags=["Consultations"])
consultation_collection  = get_consultation_collection()
appointment_collection = get_appointments_collection()

# Get all consultations
@router.get("/", response_model=list[ConsultationResponse])
async def get_consultations():
    results = []
    async for c in consultation_collection .find({}):
        results.append(convert_doc(c))
    return results

# Get one consultation by ID
@router.get("/{consult_id}", response_model=ConsultationResponse)
async def get_consultation(consult_id: str):
    c = await consultation_collection .find_one({"_id": ObjectId(consult_id)})
    if not c:
        raise HTTPException(status_code=404, detail="Consultation not found")
    return convert_doc(c)

# Create a consultation
@router.post("/with-appointment", response_model=ConsultationResponse)
async def create_consultation_with_appointment(data: ConsultationCreate):
    doc = data.dict(exclude={"appointment_id"})  # On ignore appointment_id côté front

    # Convert patient_id and doctor_id to ObjectId
    try:
        doc["patient_id"] = ObjectId(doc["patient_id"])
        doc["doctor_id"] = ObjectId(doc["doctor_id"])
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid patient_id or doctor_id")

    # 1️⃣ Créer l’appointment
    appointment_doc = {
        "doctor_id": doc["doctor_id"],
        "patient_id": doc["patient_id"],
        "start_time": doc["start_time"],
        "end_time": doc["end_time"],
        "status": "scheduled",
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    appointment_result = await appointment_collection.insert_one(appointment_doc)
    doc["appointment_id"] = appointment_result.inserted_id 
    
    # 2️⃣ Créer la consultation
    doc["chat_history"] = doc.get("chat_history", [])
    doc["created_at"] = datetime.utcnow()
    doc["updated_at"] = datetime.utcnow()
    doc.setdefault("status", "pending")

    result = await consultation_collection.insert_one(doc)
    doc["_id"] = result.inserted_id
    return convert_doc(doc)

@router.put("/{consult_id}", response_model=ConsultationResponse)
async def update_consultation(consult_id: str, data: ConsultationUpdate):
    update_data = {k: v for k, v in data.dict().items() if v is not None}
    if not update_data:
        raise HTTPException(status_code=400, detail="No data to update")
    result = await consultation_collection .update_one({"_id": ObjectId(consult_id)}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Consultation not found")
    c = await consultation_collection .find_one({"_id": ObjectId(consult_id)})
    return convert_doc(c)

@router.delete("/{consult_id}")
async def delete_consultation(consult_id: str):
    result = await consultation_collection .delete_one({"_id": ObjectId(consult_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Consultation not found")
    return {"status": "deleted"}

@router.get("/user/{user_id}", response_model=list[ConsultationResponse])
async def get_consultations_by_user(user_id: str):
    try:
        user_oid = ObjectId(user_id)
    except:
        raise HTTPException(status_code=400, detail="Invalid user_id")

    # Recherche : consultations où user est patient ou docteur
    query = {
        "$or": [
            {"patient_id": user_oid},
            {"doctor_id": user_oid}
        ]
    }

    results = []
    async for c in consultation_collection.find(query):
        results.append(convert_doc(c))

    return results