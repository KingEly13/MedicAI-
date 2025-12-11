from fastapi import FastAPI
from app.routes.ingest_routes import ingest_routes

app = FastAPI(title="Document Ingest Service")

app.include_router(ingest_routes)

