# Variables
PROJECT_ROOT := $(abspath .)
BACKEND_DIR := backend
FRONTEND_DIR := frontend

DOCKER_COMPOSE := docker compose

# Default target
.PHONY: help
help:
	@echo "Available targets:"
	@echo "  docker-up           - Start all services (db, backend, frontend)"
	@echo "  docker-up-dev       - Start db only"
	@echo "  docker-build        - Build images for backend and frontend"
	@echo "  docker-rebuild      - Rebuild images without cache"
	@echo "  docker-down         - Stop all services and remove containers"
	@echo "  docker-logs         - Tail logs for all services"
	@echo "  docker-ps           - Show running containers"
	@echo "  db-up               - Start PostgreSQL via Docker"
	@echo "  db-down             - Stop PostgreSQL container"
	@echo "  migrate             - Run Alembic migrations locally via Poetry"
	@echo "  backend-install     - Install backend deps via Poetry"
	@echo "  backend-start       - Start backend locally (Uvicorn reload)"
	@echo "  frontend-install    - Install frontend deps via npm"
	@echo "  frontend-start      - Start frontend locally (Vite dev server)"
	@echo "  dev                 - Start backend and frontend locally"
	@echo "  clean               - Remove __pycache__ and node_modules"

# -----------------------------
# Docker targets
# -----------------------------
.PHONY: docker-up docker-up-dev docker-build docker-rebuild docker-down docker-logs docker-ps
docker-up:
	$(DOCKER_COMPOSE) up -d --build

docker-up-dev:
	$(DOCKER_COMPOSE) up -d db

docker-build:
	$(DOCKER_COMPOSE) build

docker-rebuild:
	$(DOCKER_COMPOSE) build --no-cache

docker-down:
	$(DOCKER_COMPOSE) down

docker-logs:
	$(DOCKER_COMPOSE) logs -f

docker-ps:
	$(DOCKER_COMPOSE) ps

# -----------------------------
# Local development targets
# -----------------------------
.PHONY: db-up db-down migrate backend-install backend-start frontend-install frontend-start dev

db-up:
	$(DOCKER_COMPOSE) up -d db

db-down:
	$(DOCKER_COMPOSE) rm -sf db

# Ensure Poetry uses Python 3.12 if available; ignore errors if not needed
backend-install:
	cd $(BACKEND_DIR) && poetry env use python3.12 || true
	cd $(BACKEND_DIR) && poetry install

migrate:
	cd $(BACKEND_DIR) && DATABASE_URL=postgresql+psycopg2://user:password@localhost:5432/finance \
		poetry run alembic upgrade head

backend-start:
	cd $(BACKEND_DIR) && poetry run uvicorn app.main:app --reload

frontend-install:
	cd $(FRONTEND_DIR) && npm install

frontend-start:
	cd $(FRONTEND_DIR) && npm run dev

# Run backend and frontend concurrently for local dev
dev: backend-install frontend-install db-up
	# Start backend and frontend in background subshells
	( cd $(BACKEND_DIR) && poetry run uvicorn app.main:app --reload ) & \
	( cd $(FRONTEND_DIR) && npm run dev )

# -----------------------------
# Housekeeping
# -----------------------------
.PHONY: clean
clean:
	find . -type d -name "__pycache__" -prune -exec rm -rf {} +
	cd $(FRONTEND_DIR) && rm -rf node_modules 2>/dev/null || true


