import httpx
from app.config import settings

async def get_all_patients(token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.get(f"{settings.PATIENT_SERVICE_URL}patients/", headers=headers)
        response.raise_for_status()
        return response.json()

async def get_patient_by_id(patient_id: str, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.get(f"{settings.PATIENT_SERVICE_URL}patients/{patient_id}", headers=headers)
        response.raise_for_status()
        return response.json()

async def create_patient(patient_data: dict, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.post(f"{settings.PATIENT_SERVICE_URL}patients/", json=patient_data, headers=headers)
        response.raise_for_status()
        return response.json()

async def update_patient(patient_id: str, patient_data: dict, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.put(f"{settings.PATIENT_SERVICE_URL}patients/{patient_id}", json=patient_data, headers=headers)
        response.raise_for_status()
        return response.json()

async def delete_patient(patient_id: str, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.delete(f"{settings.PATIENT_SERVICE_URL}patients/{patient_id}", headers=headers)
        response.raise_for_status()
        return response.json()

async def get_patient_by_user_id(user_id: str, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        url = f"{settings.PATIENT_SERVICE_URL}patients/by-user/{user_id}"
        response = await client.get(url, headers=headers)
        response.raise_for_status()
        return response.json()
