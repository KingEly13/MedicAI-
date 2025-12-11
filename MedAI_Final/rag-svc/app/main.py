from fastapi import FastAPI
from app.routes.rag_routes import rag_routes

app = FastAPI(
    title="MedAI - Rag Service",
    version="1.0.0"
)

app.include_router(rag_routes,prefix="/rag")


@app.get("/")
def root():
    return {"message": "RAG service operational"}
