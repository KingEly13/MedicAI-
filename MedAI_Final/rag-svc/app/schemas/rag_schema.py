from pydantic import BaseModel
from typing import List, Optional

class RAGQuerySchema(BaseModel):
    query: str
    top_k: Optional[int] = 5  

class RAGResponseSchema(BaseModel):
    answer: str
    sources: List[str] = [] 
