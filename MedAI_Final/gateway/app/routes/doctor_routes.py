import httpx
from fastapi import APIRouter, HTTPException, Depends, Body
from app.dependencies import verify_jwt
from app.config import settings

doctor_router = APIRouter(prefix="/doctors", tags=["Doctors"])


async def forward_request(method: str, url: str, token: str = None, data: dict = None):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient() as client:
        response = await client.request(method, url, json=data, headers=headers)
        try:
            response.raise_for_status()
        except httpx.HTTPStatusError:
            raise HTTPException(
                status_code=response.status_code,
                detail=response.json() if response.content else response.text
            )
        return response.json()


@doctor_router.get("/", dependencies=[Depends(verify_jwt)])
async def get_all_doctors(credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await forward_request("GET", f"{settings.DOCTOR_SERVICE_URL}doctors/", token=token)


@doctor_router.get("/{doctor_id}")
async def get_doctor(doctor_id: str, credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await forward_request("GET", f"{settings.DOCTOR_SERVICE_URL}doctors/{doctor_id}", token=token)


@doctor_router.post("/")
async def create_doctor(doctor: dict = Body(...), credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await forward_request("POST", f"{settings.DOCTOR_SERVICE_URL}doctors/", token=token, data=doctor)


@doctor_router.put("/{doctor_id}")
async def update_doctor(doctor_id: str, doctor: dict = Body(...), credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await forward_request("PUT", f"{settings.DOCTOR_SERVICE_URL}doctors/{doctor_id}", token=token, data=doctor)


@doctor_router.delete("/{doctor_id}")
async def delete_doctor(doctor_id: str, credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await forward_request("DELETE", f"{settings.DOCTOR_SERVICE_URL}doctors/{doctor_id}", token=token)

@doctor_router.get("/by-user/{user_id}", dependencies=[Depends(verify_jwt)])
async def get_doctor_by_user(user_id: str, credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await forward_request(
        "GET",
        f"{settings.DOCTOR_SERVICE_URL}doctors/by-user/{user_id}",
        token=token
    )