# Ai Finance

Приложение для учета личных финансов: доходы/расходы, кредиты/долги, отчёты и интерактивные графики. Backend на FastAPI, frontend на React/Vite, БД — PostgreSQL. Контейнеризация через Docker Compose.

## Технологии
- Backend: FastAPI, SQLAlchemy, Alembic
- Frontend: React, Vite
- База данных: PostgreSQL
- Контейнеры: Docker, Docker Compose
- Прочее: Poetry, Uvicorn

## Структура проекта
```
Ai-Finance/
  backend/
    app/
    alembic/
    pyproject.toml
    Dockerfile
  frontend/
    src/
    Dockerfile
  docker-compose.yml
```

## Быстрый старт (локальная разработка)
1) Зависимости
```bash
# Backend
cd backend
poetry install
poetry env use python3.12

# Frontend
cd ../frontend
npm install
```

2) База данных (Docker)
```bash
cd ..
docker compose up -d db
```

3) Миграции
```bash
cd backend
DATABASE_URL=postgresql+psycopg2://user:password@localhost:5432/finance \
  poetry run alembic upgrade head
```

4) Запуск сервисов в dev-режиме
```bash
# Backend
poetry run uvicorn app.main:app --reload
# Проверка: http://127.0.0.1:8000/health

# Frontend (в другой вкладке)
cd ../frontend
npm run dev
```

## Запуск через Docker (backend + frontend)
```bash
docker compose up -d --build backend frontend
```

## Переменные окружения
- DATABASE_URL (пример): `postgresql+psycopg2://user:password@db:5432/finance`

## Лицензия
См. файл `LICENSE`.
