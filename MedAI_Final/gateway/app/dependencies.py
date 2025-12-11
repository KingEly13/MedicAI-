from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError
from app.config import settings

security = HTTPBearer()

def verify_jwt(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    print("Gateway: token received:", token)
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        print("Gateway: payload decoded:", payload)
       
        payload["token"] = token
        return payload
    except JWTError as e:
        print("Gateway JWT ERROR:", e)
        raise HTTPException(status_code=401, detail="Invalid token")
