from datetime import date
from decimal import Decimal
from pydantic import BaseModel


class TransactionBase(BaseModel):
    date: date
    amount: Decimal
    category: str
    description: str | None = None
    type: str


class TransactionCreate(TransactionBase):
    pass


class TransactionRead(TransactionBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True


