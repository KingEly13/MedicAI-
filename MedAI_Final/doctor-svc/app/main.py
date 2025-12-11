from fastapi import FastAPI
from app.routes.doctor_routes import router as doctor_router

app = FastAPI(title="Doctor Service")

app.include_router(doctor_router, prefix="/doctors", tags=["Doctors"])
