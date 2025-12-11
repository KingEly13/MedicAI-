import httpx
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.config import settings  

auth_router = APIRouter(prefix="/auth", tags=["Gateway-Auth"])


class LoginRequest(BaseModel):
    email: str
    password: str

class RegisterRequest(BaseModel):
    email: str
    password: str
    role: str 




@auth_router.post("/login")
async def login_via_gateway(data: LoginRequest):
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{settings.AUTH_SERVICE_URL}auth/login",
                json=data.dict()
            )

        response.raise_for_status()
        return response.json()

    except httpx.HTTPStatusError as e:
        raise HTTPException(
            status_code=e.response.status_code,
            detail=e.response.json()
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))




@auth_router.post("/register")
async def register_via_gateway(data: RegisterRequest):
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{settings.AUTH_SERVICE_URL}auth/register",
                json=data.dict()
            )

        response.raise_for_status()
        return response.json()

    except httpx.HTTPStatusError as e:
        raise HTTPException(
            status_code=e.response.status_code,
            detail=e.response.json()
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
