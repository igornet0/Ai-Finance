from sqlalchemy.orm import declarative_base

Base = declarative_base()

# Import models so that Alembic can discover them via Base.metadata
try:
    from app.models.user import User  # noqa: F401
    from app.models.transaction import Transaction  # noqa: F401
    from app.models.loan import Loan  # noqa: F401
    from app.models.category import Category  # noqa: F401
except Exception:
    # During certain tooling operations imports may fail; ignore
    pass


