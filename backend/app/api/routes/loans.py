from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.routes.auth import get_current_user, get_db
from app.models.loan import Loan, LoanStatus
from app.models.user import User
from app.schemas.loan import LoanCreate, LoanRead


router = APIRouter()


@router.post("/", response_model=LoanRead)
def create_loan(payload: LoanCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    status = LoanStatus.active if (payload.status or LoanStatus.active.value) == LoanStatus.active.value else LoanStatus.closed
    loan = Loan(
        user_id=current_user.id,
        principal=payload.principal,
        interest_rate=payload.interest_rate,
        start_date=payload.start_date,
        end_date=payload.end_date,
        status=status,
    )
    db.add(loan)
    db.commit()
    db.refresh(loan)
    return loan


@router.get("/", response_model=List[LoanRead])
def list_loans(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return db.query(Loan).filter(Loan.user_id == current_user.id).order_by(Loan.id.desc()).all()


@router.delete("/{loan_id}", status_code=204)
def delete_loan(loan_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    loan = db.get(Loan, loan_id)
    if not loan or loan.user_id != current_user.id:
        raise HTTPException(status_code=404, detail="Loan not found")
    db.delete(loan)
    db.commit()
    return None


