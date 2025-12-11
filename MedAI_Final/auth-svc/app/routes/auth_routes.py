from fastapi import APIRouter, HTTPException
from app.schemas.auth_schema import LoginSchema, RegisterSchema
from app.database import users_collection
from app.auth.password_handler import hash_password, verify_password
from app.auth.jwt_handler import create_access_token
from datetime import datetime
from bson import ObjectId


auth_router = APIRouter(prefix="/auth", tags=["Auth"])


# --- LOGIN ---
@auth_router.post("/login")
def login(credentials: LoginSchema):

    user = users_collection.find_one({"email": credentials.email})

    if not user:
        raise HTTPException(status_code=404, detail="Email introuvable")

    if not verify_password(credentials.password, user["password"]):
        raise HTTPException(status_code=403, detail="Mot de passe incorrect")

    token = create_access_token({"user_id": str(user["_id"]), "role": user["role"]})

    return {
        "success": True,
        "access_token": token,
        "token_type": "bearer",
        "role": user["role"],
        "user_id": str(user["_id"]) 
    }



@auth_router.post("/register")
def register(data: RegisterSchema):
    if users_collection.find_one({"email": data.email}):
        raise HTTPException(status_code=409, detail="Email déjà utilisé")

    user_data = {
        "email": data.email,
        "password": hash_password(data.password),
        "role": data.role,
        "status": "active",
        "created_At": datetime.utcnow(),
        "updated_At": datetime.utcnow()
    }

    result = users_collection.insert_one(user_data)
    user_id = str(result.inserted_id)

    # Générer le token dès la création
    token = create_access_token({"user_id": user_id, "role": data.role})

    return {
        "success": True,
        "access_token": token,
        "token_type": "bearer",
        "role": data.role,
        "user_id": user_id
    }