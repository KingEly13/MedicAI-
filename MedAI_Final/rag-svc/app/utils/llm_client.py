import os
from dotenv import load_dotenv
from langchain_ollama import OllamaLLM
from langchain_community.chat_models import ChatOpenAI
from langchain.messages import SystemMessage, HumanMessage

load_dotenv()


OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "llama3:latest")
OPENAI_MODEL = os.getenv("OPENAI_MODEL")
SYSTEM_PROMPT = "You are a precise medical assistant. Keep answers short and clear."


def get_ollama_model(streaming=True):
    """Initialise Ollama pour streaming ou non"""
    ollama_url = os.getenv("OLLAMA_URL", "http://localhost:11434")
    return OllamaLLM(model=OLLAMA_MODEL, streaming=streaming, base_url=ollama_url)



def get_openai_model(streaming=True, temperature=0.3):
    """Initialise OpenAI pour streaming ou non"""
    return ChatOpenAI(model=OPENAI_MODEL, streaming=streaming, temperature=temperature)


def query_ollama_stream(prompt: str):
    """Renvoie un générateur de chunks Ollama"""
    model = get_ollama_model(streaming=True)
    return model.stream(prompt)

def query_openai_stream(prompt: str):
    """Renvoie un générateur de chunks OpenAI"""
    chat_model = get_openai_model(streaming=True)
    messages = [
        SystemMessage(content=SYSTEM_PROMPT),
        HumanMessage(content=prompt)
    ]
    return chat_model.stream(messages)
