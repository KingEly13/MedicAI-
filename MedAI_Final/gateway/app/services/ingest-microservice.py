import httpx
from app.config import settings

async def upload_document_ingest(file, user_id: str, token: str = None):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    files = {"file": (file.filename, await file.read(), file.content_type)}
    data = {"user_id": user_id}

    ingest_url = f"{settings.INGEST_SERVICE_URL.rstrip('/')}/ingest/upload"

    async with httpx.AsyncClient(timeout=60) as client:
        response = await client.post(ingest_url, files=files, data=data, headers=headers)
        response.raise_for_status()
        return response.json()
