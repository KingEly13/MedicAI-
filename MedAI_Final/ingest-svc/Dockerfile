# Image Python
FROM python:3.14-slim

# Installer Tesseract et utilitaires Linux
RUN apt-get update && \
    apt-get install -y tesseract-ocr libtesseract-dev libleptonica-dev pkg-config && \
    apt-get clean && rm -rf /var/lib/apt/lists/*

# Dossier de travail
WORKDIR /app

# Copier et installer les dépendances
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copier tout le code du service
COPY app/ ./app

# Variable d'environnement pour Tesseract dans Linux
ENV TESSERACT_PATH=/usr/bin/tesseract

# Lancer le service
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "6776"]
