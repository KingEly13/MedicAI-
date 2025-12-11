from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError
import os

security = HTTPBearer()
SECRET_KEY = os.getenv("SECRET_KEY", "secret-key")
JWT_ALGORITHM = os.getenv("ALGORITHM", "HS256")

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    print("TOKEN RECEIVED IN PATIENT-SVC:", token)
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[JWT_ALGORITHM])
        print("PAYLOAD DECODED IN PATIENT-SVC:", payload)
        return {
            "user_id": payload.get("user_id"),
            "role": payload.get("role")
        }
    except JWTError as e:
        print("JWT ERROR IN PATIENT-SVC:", e)
        raise HTTPException(status_code=401, detail="Token invalide")
