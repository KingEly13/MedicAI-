import httpx
from app.config import settings

async def get_all_doctors(token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.get(f"{settings.DOCTOR_SERVICE_URL}doctors/", headers=headers)
        response.raise_for_status()
        return response.json()

async def get_doctor_by_id(doctor_id: str, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.get(f"{settings.DOCTOR_SERVICE_URL}doctors/{doctor_id}", headers=headers)
        response.raise_for_status()
        return response.json()

async def create_doctor(doctor_data: dict, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.post(
            f"{settings.DOCTOR_SERVICE_URL}doctors/",
            json=doctor_data,
            headers=headers
        )
        response.raise_for_status()
        return response.json()

async def update_doctor(doctor_id: str, doctor_data: dict, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.put(
            f"{settings.DOCTOR_SERVICE_URL}doctors/{doctor_id}",
            json=doctor_data,
            headers=headers
        )
        response.raise_for_status()
        return response.json()

async def delete_doctor(doctor_id: str, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.delete(
            f"{settings.DOCTOR_SERVICE_URL}doctors/{doctor_id}",
            headers=headers
        )
        response.raise_for_status()
        return response.json()

async def get_doctor_by_user_id(user_id: str, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        url = f"{settings.DOCTOR_SERVICE_URL}doctors/by-user/{user_id}"
        response = await client.get(url, headers=headers)
        response.raise_for_status()
        return response.json()