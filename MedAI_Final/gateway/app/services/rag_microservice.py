import httpx
from app.config import settings

async def store_document_rag(document: dict, token: str = None):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=30) as client:
        url = f"{settings.RAG_SERVICE_URL.rstrip('/')}/rag/store"
        response = await client.post(url, json=document, headers=headers)
        response.raise_for_status()
        return response.json()

async def query_rag(query_data: dict, token: str = None):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    async with httpx.AsyncClient(timeout=60) as client:
        url = f"{settings.RAG_SERVICE_URL.rstrip('/')}/rag/query"
        response = await client.post(url, json=query_data, headers=headers)
        response.raise_for_status()
        return response.json()
