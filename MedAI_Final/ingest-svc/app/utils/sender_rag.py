import requests
from app.config import settings

def send_to_rag(text: str):
    """Envoie un texte générique au RAG (peut être utilisé pour tests)."""
    payload = {"text": text, "sender_id": "INGEST"}
    r = requests.post(f"{settings.RAG_SVC_URL}/rag/store", json=payload)
    r.raise_for_status()
    return r.json()

def store_text_for_user(user_id: str, text: str):
    """Envoie le texte ingéré pour un utilisateur spécifique au RAG via HTTP."""
    payload = {
        "sender_id": user_id,
        "text": text
    }
    r = requests.post(f"{settings.RAG_SVC_URL}/rag/store", json=payload)
    r.raise_for_status()
    return r.json()
