from datetime import date
from decimal import Decimal
from pydantic import BaseModel


class LoanBase(BaseModel):
    principal: Decimal
    interest_rate: Decimal
    start_date: date
    end_date: date | None = None
    status: str | None = None


class LoanCreate(LoanBase):
    pass


class LoanRead(LoanBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True


