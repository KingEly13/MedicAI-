# --- Dockerfile pour auth-svc ---
FROM python:3.12-slim

# Variables d'environnement pour pip
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Installer les dépendances système nécessaires
RUN apt-get update && \
    apt-get install -y build-essential libffi-dev libssl-dev curl && \
    rm -rf /var/lib/apt/lists/*

# Créer le dossier de l'app
WORKDIR /app

# Copier requirements.txt
COPY requirements.txt .

# Installer les dépendances Python avec versions compatibles
RUN pip install --upgrade pip
RUN pip install "bcrypt<4" passlib[bcrypt] fastapi uvicorn pydantic[email] pymongo python-dotenv pyjwt

# Copier le code source
COPY . .

# Exposer le port de l'API
EXPOSE 8001

# Commande pour lancer le service
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8001"]
