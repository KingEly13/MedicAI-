from fastapi import APIRouter, UploadFile, File, Form
import os
from app.utils.file_parser import extract_text_from_pdf, extract_text_from_txt
from app.utils.ocr import extract_text_from_image
from app.utils.sender_rag import store_text_for_user

ingest_routes = APIRouter(prefix="/ingest", tags=["Document Ingestion"])

UPLOAD_FOLDER = "uploaded_docs"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@ingest_routes.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
    user_id: str = Form(...)
):
    file_path = f"{UPLOAD_FOLDER}/{file.filename}"

    with open(file_path, "wb") as f:
        f.write(await file.read())

    # Détection du type
    if file.filename.lower().endswith(".pdf"):
        text = extract_text_from_pdf(file_path)
    elif file.filename.lower().endswith((".png", ".jpg", ".jpeg")):
        text = extract_text_from_image(file_path)
    else:
        text = extract_text_from_txt(file_path)

    # Stocker dans RAG
    store_text_for_user(user_id, text)

    return {
        "message": "Document ingéré avec succès",
        "rag_result": "Texte stocké pour le RAG"
    }
