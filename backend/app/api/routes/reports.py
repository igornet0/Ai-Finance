from datetime import date
from typing import Dict, List, Optional

from fastapi import APIRouter, Depends, Query
from sqlalchemy import func, select, case
from sqlalchemy.orm import Session

from app.api.routes.auth import get_current_user, get_db
from app.models.transaction import Transaction, TransactionType
from app.models.user import User


router = APIRouter()


@router.get("/by-category")
def report_by_category(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
    start_date: Optional[date] = Query(default=None),
    end_date: Optional[date] = Query(default=None),
):
    q = select(Transaction.category, func.sum(Transaction.amount)) \
        .where(Transaction.user_id == current_user.id) \
        .group_by(Transaction.category)
    if start_date:
        q = q.where(Transaction.date >= start_date)
    if end_date:
        q = q.where(Transaction.date <= end_date)
    rows = db.execute(q).all()
    return {"data": [{"category": r[0], "total": float(r[1])} for r in rows]}


@router.get("/monthly")
def report_monthly(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
    year: int | None = None,
):
    # Group by year-month
    q = select(
        func.date_trunc('month', Transaction.date).label('month'),
        func.sum(
            case(
                (Transaction.type == TransactionType.income, Transaction.amount),
                else_=-Transaction.amount,
            )
        ).label('net')
    ).where(Transaction.user_id == current_user.id).group_by('month').order_by('month')
    if year:
        q = q.where(func.extract('year', Transaction.date) == year)
    rows = db.execute(q).all()
    return {"data": [{"month": r[0].date().isoformat(), "net": float(r[1])} for r in rows]}


