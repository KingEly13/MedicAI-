import httpx
from app.config import settings

async def login_user(email: str, password: str):
    async with httpx.AsyncClient() as client:
    
        response = await client.post(
            f"{settings.AUTH_SERVICE_URL}auth/login",
            json={"email": email, "password": password},
            timeout=10
        )
        response.raise_for_status()
        return response.json()


async def register_user(email: str, password: str, role: str):
    async with httpx.AsyncClient() as client:
     
        response = await client.post(
            f"{settings.AUTH_SERVICE_URL}auth/register",
            json={"email": email, "password": password, "role": role},
            timeout=10
        )
        response.raise_for_status()
        data = response.json()


        return {
            "success": data.get("success"),
            "message": data.get("message"),
            "user": data.get("user") 
        }
