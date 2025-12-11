# app/utils/embeddings.py
import os
import asyncio
import httpx
import requests
from typing import List
from sentence_transformers import SentenceTransformer

OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434")
+OLLAMA_EMBED_MODEL = os.getenv("OLLAMA_EMBED_MODEL", "mxbai-embed-large")

LOCAL_EMBED_MODEL_NAME = os.getenv("LOCAL_EMBED_MODEL", "sentence-transformers/all-MiniLM-L6-v2")
_local_model = None

def get_local_model():
    global _local_model
    if _local_model is None:
        _local_model = SentenceTransformer(LOCAL_EMBED_MODEL_NAME)
    return _local_model

def embed_text_sync(text: str) -> List[float]:
    """Sync embedding: try Ollama /embed (or API) then fallback to local SBERT."""
    try:
        url = f"{OLLAMA_URL}/api/embeddings"
        payload = {"model": OLLAMA_EMBED_MODEL, "prompt": text}
        resp = requests.post(url, json=payload, timeout=30)
        if resp.status_code == 200:
            j = resp.json()
            if "embedding" in j:
                return j["embedding"]
            if isinstance(j, dict) and "data" in j and len(j["data"])>0:
                return j["data"][0].get("embedding")
        url2 = f"{OLLAMA_URL}/embed"
        resp2 = requests.post(url2, json={"text": text}, timeout=30)
        if resp2.status_code == 200:
            out = resp2.json()
            if isinstance(out, dict) and "embedding" in out:
                return out["embedding"]
            return out
    except Exception:
        pass

    model = get_local_model()
    emb = model.encode(text, convert_to_numpy=True)
    return emb.tolist()

async def embed_text(text: str) -> List[float]:
    try:
        url = f"{OLLAMA_URL}/api/embeddings"
        payload = {"model": OLLAMA_EMBED_MODEL, "prompt": text}
        async with httpx.AsyncClient(timeout=30.0) as client:
            r = await client.post(url, json=payload)
            if r.status_code == 200:
                j = r.json()
                if "embedding" in j:
                    return j["embedding"]
                if isinstance(j, dict) and "data" in j and len(j["data"])>0:
                    return j["data"][0].get("embedding")
    except Exception:
        pass

    loop = asyncio.get_running_loop()
    return await loop.run_in_executor(None, embed_text_sync, text)

def embed_texts_batch(texts: List[str]) -> List[List[float]]:
    model = get_local_model()
    embs = model.encode(texts, convert_to_numpy=True, show_progress_bar=False)
    return [e.tolist() for e in embs]
