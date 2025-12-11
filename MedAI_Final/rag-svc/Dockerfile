FROM python:3.11-slim

WORKDIR /app

COPY requirements_rag.txt .  

RUN pip install --upgrade pip
RUN pip install --no-cache-dir -r requirements_rag.txt

COPY app /app/app
COPY storage/ ./storage
COPY data/ ./data
COPY app/.env /app/.env

EXPOSE 1551

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "1551"]
