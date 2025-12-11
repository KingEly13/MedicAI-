from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from datetime import datetime
from bson.objectid import ObjectId
import os, asyncio, json

from app.database import chat_history_collection, documents_collection, chunks_collection
from app.utils.text_splitter import chunk_text
from app.utils.embeddings import embed_text, embed_text_sync, embed_texts_batch
from app.utils.faiss_index import faiss_index
from app.utils.llm_client import get_ollama_model, get_openai_model

rag_routes = APIRouter()
BACKEND = os.getenv("MEDAI_BACKEND", "ollama")



class QueryRequest(BaseModel):
    sender_id: str
    query: str


class StoreRequest(BaseModel):
    text: str
    sender_id: str = "INGEST"
    file_name: str | None = None
    doc_type: str | None = None



@rag_routes.post("/store")
async def store_document(request: StoreRequest):
    try:
        sender_oid = ObjectId(request.sender_id)
    except Exception:
        sender_oid = request.sender_id

    raw_doc = {
        "sender_id": sender_oid,
        "file_name": request.file_name,
        "doc_type": request.doc_type,
        "full_text": request.text,
        "created_at": datetime.utcnow()
    }
    raw_res = documents_collection.insert_one(raw_doc)
    raw_id = raw_res.inserted_id

    # Chunk text
    chunks = chunk_text(request.text, max_chars=1600)
    if not chunks:
        return {"status": "error", "message": "No text found"}

    # Embed chunks (batch)
    try:
        embeddings = embed_texts_batch(chunks)
    except Exception:
        embeddings = [embed_text_sync(c) for c in chunks]

    # Save chunks in Mongo + FAISS
    docs_to_insert = []
    faiss_metas = []

    for i, (chunk, emb) in enumerate(zip(chunks, embeddings)):
        chunk_doc = {
            "raw_doc_id": raw_id,                   
            "sender_id": sender_oid,
            "file_name": request.file_name,
            "doc_type": request.doc_type,
            "chunk_index": i,
            "text": chunk,
            "embedding": emb,
            "created_at": datetime.utcnow()
        }
        docs_to_insert.append(chunk_doc)

        faiss_metas.append({
            "raw_doc_id": str(raw_id),              
            "chunk_index": i,
            "sender_id": str(sender_oid) if isinstance(sender_oid, ObjectId) else sender_oid
        })

    if docs_to_insert:
        chunks_collection.insert_many(docs_to_insert)
        faiss_index.add(embeddings, faiss_metas)

    return {"status": "ok", "raw_doc_id": str(raw_id), "chunks": len(chunks)}



@rag_routes.post("/query")
async def query(request: QueryRequest): 
    user_query = request.query

    # Convert sender_id to ObjectId if possible
    try:
        sender_oid = ObjectId(request.sender_id)
    except Exception:
        sender_oid = request.sender_id

    # Build chat history for user
    chat_docs = list(chat_history_collection.find({
        "$or": [
            {"sender_id": sender_oid},
            {"receiver_id": sender_oid}
        ]
    }).sort("created_at", 1))

    messages = []
    for d in chat_docs:
        role = "assistant" if d.get("is_ai_response") else "user"
        messages.append({"role": role, "content": d.get("content", "")})

    # Retrieve top-k relevant chunks from FAISS
    try:
        q_emb = embed_text_sync(user_query)
    except Exception:
        q_emb = await embed_text(user_query)

    topk = faiss_index.search(q_emb, top_k=5)
    retrieved_texts = []

    for meta, score in topk:
        raw_oid = ObjectId(meta["raw_doc_id"]) if meta.get("raw_doc_id") else None
        r = chunks_collection.find_one({
            "raw_doc_id": raw_oid,
            "chunk_index": meta.get("chunk_index")
        })
        if r:
            retrieved_texts.append((r["text"], score))

    # Add retrieved context as user messages
    for text, _ in retrieved_texts:
        messages.append({"role": "user", "content": text})

    # Add current user query
    messages.append({"role": "user", "content": user_query})

    # Save user's prompt
    chat_history_collection.insert_one({
        "sender_id": sender_oid,
        "receiver_id": "AI",
        "content": user_query,
        "is_ai_response": False,
        "created_at": datetime.utcnow()
    })

    # -----------------------------
    # Call LLM
    # -----------------------------
    if BACKEND.lower() == "openai":
        model = get_openai_model(streaming=True)
        stream_generator = model.stream(messages)

        async def event_stream():
            async for chunk in stream_generator:
                yield f"data: {json.dumps({'content': chunk.content})}\n\n"
                await asyncio.sleep(0)

        return StreamingResponse(event_stream(), media_type="text/event-stream")

    # Ollama sync
    model = get_ollama_model(streaming=False)
    full_prompt = "You are a precise medical assistant.\n"
    for msg in messages:
        full_prompt += f"{msg['role'].capitalize()}: {msg['content']}\n"
    full_prompt += "Assistant:"

    response = model.invoke(full_prompt)

    # Save AI response
    chat_history_collection.insert_one({
        "sender_id": "AI",
        "receiver_id": sender_oid,
        "content": response,
        "is_ai_response": True,
        "created_at": datetime.utcnow()
    })

    return {"content": response}
