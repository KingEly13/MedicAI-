from fastapi import FastAPI
from app.routes import consultation_routes

app = FastAPI(title="Teleconsult Service")

app.include_router(consultation_routes.router)

@app.get("/")
def root():
    return {"message": "Teleconsult API is running"}
