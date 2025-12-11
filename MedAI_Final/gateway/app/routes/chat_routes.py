import httpx
from fastapi import APIRouter, HTTPException, Depends, Body,Query
from app.dependencies import verify_jwt
from app.config import settings
from app.services import chat_microservice
chat_router = APIRouter(prefix="/chats", tags=["Chats"])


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


@chat_router.get("/", dependencies=[Depends(verify_jwt)])
async def get_all_chats(credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await forward_request("GET", f"{settings.CHAT_SERVICE_URL}chats/", token=token)


@chat_router.get("/{chat_id}")
async def get_chat(chat_id: str, credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await forward_request("GET", f"{settings.CHAT_SERVICE_URL}chats/{chat_id}", token=token)


@chat_router.post("/")
async def create_chat(chat: dict = Body(...), credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await forward_request("POST", f"{settings.CHAT_SERVICE_URL}chats/", token=token, data=chat)


@chat_router.put("/{chat_id}")
async def update_chat(chat_id: str, chat: dict = Body(...), credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await forward_request("PUT", f"{settings.CHAT_SERVICE_URL}chats/{chat_id}", token=token, data=chat)


@chat_router.delete("/{chat_id}")
async def delete_chat(chat_id: str, credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await forward_request("DELETE", f"{settings.CHAT_SERVICE_URL}chats/{chat_id}", token=token)




@chat_router.get("/user", dependencies=[Depends(verify_jwt)])
async def get_chats(user_id: str = Query(None, description="ID de l'utilisateur"), credentials: dict = Depends(verify_jwt)):
    token = credentials.get("token")
    return await chat_microservice.get_chats_by_user(user_id=user_id, token=token)
