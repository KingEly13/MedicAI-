import httpx
from fastapi import APIRouter, HTTPException, Depends, UploadFile, Form
from app.dependencies import verify_jwt
from app.config import settings

ingest_router = APIRouter(prefix="/ingest", tags=["Document Ingestion"])

async def forward_file_to_ingest(file: UploadFile, user_id: str, token: str = None):
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    files = {"file": (file.filename, await file.read(), file.content_type)}
    data = {"user_id": user_id}

    async with httpx.AsyncClient() as client:
        response = await client.post(f"{settings.INGEST_SERVICE_URL}ingest/upload", files=files, data=data, headers=headers)
        try:
            response.raise_for_status()
        except httpx.HTTPStatusError:
            raise HTTPException(
                status_code=response.status_code,
                detail=response.json() if response.content else response.text
            )
        return response.json()

@ingest_router.post("/upload", dependencies=[Depends(verify_jwt)])
async def upload_to_ingest(file: UploadFile = Form(...), user_id: str = Form(...), credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await forward_file_to_ingest(file, user_id, token)
