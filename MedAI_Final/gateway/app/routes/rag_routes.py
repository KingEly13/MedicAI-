import httpx
from fastapi import APIRouter, HTTPException, Depends, Body
from app.dependencies import verify_jwt
from app.config import settings  

rag_router = APIRouter(prefix="/rag")



async def forward_request(method: str, endpoint: str, token: str = None, data: dict = None):
    base_url = settings.RAG_SERVICE_URL.rstrip("/")  
    url = f"{base_url}/{endpoint.lstrip('/')}"  

    headers = {"Authorization": f"Bearer {token}"} if token else {}

    timeout = httpx.Timeout(30.0, connect=10.0)

    async with httpx.AsyncClient(timeout=timeout) as client:
        response = await client.request(method, url, json=data, headers=headers)

        try:
            response.raise_for_status()
        except httpx.HTTPStatusError:
            raise HTTPException(
                status_code=response.status_code,
                detail=response.json() if response.content else response.text
            )

        return response.json()



@rag_router.post("/store")
async def store_document(request: dict = Body(...), credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await forward_request("POST", "store", token=token, data=request)



@rag_router.post("/query")
async def query_document(request: dict = Body(...), credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await forward_request("POST", "query", token=token, data=request)
