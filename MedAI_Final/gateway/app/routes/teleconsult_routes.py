import httpx
from fastapi import APIRouter, HTTPException, Depends
from app.dependencies import verify_jwt
from app.config import settings
from urllib.parse import urljoin

tele_router = APIRouter(prefix="/teleconsult", tags=["Teleconsult"])

def get_headers(token: str | None):
    return {"Authorization": f"Bearer {token}"} if token else {}

@tele_router.get("/", dependencies=[Depends(verify_jwt)])
async def get_all_sessions(credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    url = urljoin(str(settings.TELECONSULT_SERVICE_URL), "consultations/")
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(url, headers=get_headers(token))
            response.raise_for_status()
            return response.json()
        except httpx.HTTPStatusError as e:
            raise HTTPException(status_code=e.response.status_code, detail=e.response.text)
        except httpx.RequestError as e:
            raise HTTPException(status_code=500, detail=f"Erreur connexion teleconsult-svc: {e}")

@tele_router.get("/{consult_id}", dependencies=[Depends(verify_jwt)])
async def get_session(consult_id: str, credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    url = urljoin(str(settings.TELECONSULT_SERVICE_URL), f"consultations/{consult_id}")
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(url, headers=get_headers(token))
            response.raise_for_status()
            return response.json()
        except httpx.HTTPStatusError as e:
            raise HTTPException(status_code=e.response.status_code, detail=e.response.text)

@tele_router.get("/", dependencies=[Depends(verify_jwt)])
async def get_all_sessions(credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    url = urljoin(str(settings.TELECONSULT_SERVICE_URL), "consultations/")
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(url, headers=get_headers(token))
            response.raise_for_status()
            return response.json()
        except httpx.HTTPStatusError as e:
            raise HTTPException(status_code=e.response.status_code, detail=e.response.text)
        except httpx.RequestError as e:
            raise HTTPException(status_code=500, detail=f"Erreur connexion teleconsult-svc: {e}")

@tele_router.put("/{consult_id}", dependencies=[Depends(verify_jwt)])
async def update_session(consult_id: str, data: dict, credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    url = urljoin(str(settings.TELECONSULT_SERVICE_URL), f"consultations/{consult_id}")
    async with httpx.AsyncClient() as client:
        try:
            response = await client.put(url, json=data, headers=get_headers(token))
            response.raise_for_status()
            return response.json()
        except httpx.HTTPStatusError as e:
            raise HTTPException(status_code=e.response.status_code, detail=e.response.text)

@tele_router.delete("/{consult_id}", dependencies=[Depends(verify_jwt)])
async def delete_session(consult_id: str, credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    url = urljoin(str(settings.TELECONSULT_SERVICE_URL), f"consultations/{consult_id}")
    async with httpx.AsyncClient() as client:
        try:
            response = await client.delete(url, headers=get_headers(token))
            response.raise_for_status()
            return response.json()
        except httpx.HTTPStatusError as e:
            raise HTTPException(status_code=e.response.status_code, detail=e.response.text)

@tele_router.get("/user/{user_id}", dependencies=[Depends(verify_jwt)])
async def get_consultations_by_user(user_id: str, credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    url = urljoin(str(settings.TELECONSULT_SERVICE_URL), f"consultations/user/{user_id}")

    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(url, headers=get_headers(token))
            response.raise_for_status()
            return response.json()

        except httpx.HTTPStatusError as e:
            raise HTTPException(status_code=e.response.status_code, detail=e.response.text)

        except httpx.RequestError as e:
            raise HTTPException(status_code=500, detail=f"Erreur connexion teleconsult-svc: {e}")
