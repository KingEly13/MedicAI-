from pydantic import BaseModel

class IngestResponse(BaseModel):
    message: str
    rag_result: dict
