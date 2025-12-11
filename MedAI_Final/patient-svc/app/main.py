from fastapi import FastAPI
from app.routes.patient_routes import router as patient_router

app = FastAPI(title="Patient Service")

app.include_router(patient_router, prefix="/patients", tags=["patients"])
