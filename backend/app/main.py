from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import get_settings

from app.api.routes.auth import router as auth_router
from app.api.routes.users import router as users_router
from app.api.routes.transactions import router as transactions_router
from app.api.routes.loans import router as loans_router
from app.api.routes.categories import router as categories_router
from app.api.routes.reports import router as reports_router


settings = get_settings()
app = FastAPI(title="AI Finance API")

# CORS (allow all for now; tighten in production)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


# Routers
app.include_router(auth_router, prefix="/auth", tags=["auth"])
app.include_router(users_router, prefix="/users", tags=["users"])
app.include_router(transactions_router, prefix="/transactions", tags=["transactions"])
app.include_router(loans_router, prefix="/loans", tags=["loans"])
app.include_router(categories_router, prefix="/categories", tags=["categories"])
app.include_router(reports_router, prefix="/reports", tags=["reports"])
