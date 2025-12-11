from fastapi import FastAPI
from app.routes import chat_routes

app = FastAPI(title="Chat Service")

app.include_router(chat_routes.router)
