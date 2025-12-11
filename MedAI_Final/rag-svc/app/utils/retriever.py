from app.database import embeddings_collection, documents_collection
from app.utils.embeddings import embed_text
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

def get_answer_from_query(query: str, top_k: int = 5):
    query_vector = embed_text(query) 
    all_docs = list(documents_collection.find())
    doc_vectors = [doc["embedding"] for doc in all_docs]
    
    if not doc_vectors:
        return "Aucune donnée disponible.", []

    similarities = cosine_similarity([query_vector], doc_vectors)[0]
    top_indices = np.argsort(similarities)[-top_k:][::-1]
    
    sources = [all_docs[i]["title"] for i in top_indices]
    answer = " ".join([all_docs[i]["content"] for i in top_indices])
    return answer, sources
