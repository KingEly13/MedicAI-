import httpx
from app.config import settings
from urllib.parse import urljoin

async def get_all_sessions(token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    url = urljoin(str(settings.TELECONSULT_SERVICE_URL), "consultations/")
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.get(url, headers=headers)
        response.raise_for_status()
        return response.json()

async def get_session_by_id(consult_id: str, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    url = urljoin(str(settings.TELECONSULT_SERVICE_URL), f"consultations/{consult_id}")
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.get(url, headers=headers)
        response.raise_for_status()
        return response.json()

async def create_session_with_appointment(session_data: dict, token: str):
    """
    Crée une consultation ET un appointment automatiquement
    """
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    url = urljoin(str(settings.TELECONSULT_SERVICE_URL), "consultations/with-appointment")
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.post(url, json=session_data, headers=headers)
        response.raise_for_status()
        return response.json()
    

async def update_session(consult_id: str, session_data: dict, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    url = urljoin(str(settings.TELECONSULT_SERVICE_URL), f"consultations/{consult_id}")
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.put(url, json=session_data, headers=headers)
        response.raise_for_status()
        return response.json()

async def delete_session(consult_id: str, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    url = urljoin(str(settings.TELECONSULT_SERVICE_URL), f"consultations/{consult_id}")
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.delete(url, headers=headers)
        response.raise_for_status()
        return response.json()

async def get_sessions_by_user(user_id: str, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    url = urljoin(str(settings.TELECONSULT_SERVICE_URL), f"consultations/user/{user_id}")

    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.get(url, headers=headers)
        response.raise_for_status()
        return response.json()
