import httpx
from app.config import settings

async def get_all_chats(token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.get(f"{settings.CHAT_SERVICE_URL}chats/", headers=headers)
        response.raise_for_status()
        return response.json()

async def get_chat_by_id(chat_id: str, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.get(f"{settings.CHAT_SERVICE_URL}chats/{chat_id}", headers=headers)
        response.raise_for_status()
        return response.json()

async def create_chat(chat_data: dict, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.post(f"{settings.CHAT_SERVICE_URL}chats/", json=chat_data, headers=headers)
        response.raise_for_status()
        return response.json()

async def update_chat(chat_id: str, chat_data: dict, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.put(f"{settings.CHAT_SERVICE_URL}chats/{chat_id}", json=chat_data, headers=headers)
        response.raise_for_status()
        return response.json()

async def delete_chat(chat_id: str, token: str):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.delete(f"{settings.CHAT_SERVICE_URL}chats/{chat_id}", headers=headers)
        response.raise_for_status()
        return response.json()


async def get_chats_by_user(user_id: str = None, token: str = None):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    params = {"user_id": user_id} if user_id else {}
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.get(f"{settings.CHAT_SERVICE_URL}chats/", headers=headers, params=params)
        response.raise_for_status()
        return response.json()
