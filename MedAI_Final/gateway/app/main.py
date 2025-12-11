from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.auth_routes import auth_router
from app.routes.patient_routes import patient_router
from app.routes.doctor_routes import doctor_router
from app.routes.chat_routes import chat_router
from app.routes.teleconsult_routes import tele_router
from app.routes.ingest_routes import ingest_router 
from app.routes.rag_routes import rag_router


app = FastAPI(title="MedAI Gateway", version="1.0.0")


origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(auth_router)
app.include_router(patient_router)
app.include_router(doctor_router)
app.include_router(chat_router)
app.include_router(ingest_router)
app.include_router(rag_router)
app.include_router(tele_router)


@app.get("/health")
def root():
    return {"message": "Gateway operational",
            "message": "Frontend accessible"
            }
