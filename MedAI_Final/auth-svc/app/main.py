from fastapi import FastAPI
from app.routes.auth_routes import auth_router

app = FastAPI(
    title="MedAI - Auth Service",
    version="1.0.0"
)

app.include_router(auth_router)

@app.get("/")
def root():
    return {"message": "Auth service operational"}
