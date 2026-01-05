from fastapi import APIRouter, Depends, HTTPException, Query
from sqlmodel import Session, select, func
from app.database import get_session
from app.models import Customer, Transaction
from typing import List, Optional

router = APIRouter()

@router.get("/customers", response_model=List[Customer])
def read_customers(
    offset: int = 0,
    limit: int = 20,
    name: Optional[str] = Query(None, description="Search by name"),
    session: Session = Depends(get_session)
):
    query = select(Customer)
    if name:
        query = query.where(Customer.name.contains(name))
    customers = session.exec(query.offset(offset).limit(limit)).all()
    return customers

@router.get("/customers/{customer_id}")
def read_customer(customer_id: int, session: Session = Depends(get_session)):
    customer = session.get(Customer, customer_id)
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    
    # Calculate aggregate data
    # Note: simple calculation here, for complex query use SQL aggregation
    total_spent = sum(t.amount for t in customer.transactions)
    visit_count = len(customer.transactions)
    avg_spent = total_spent / visit_count if visit_count > 0 else 0
    last_visit = max([t.visit_date for t in customer.transactions]) if customer.transactions else None
    
    return {
        "customer": customer,
        "stats": {
            "total_spent": total_spent,
            "visit_count": visit_count,
            "avg_spent": round(avg_spent, 2),
            "last_visit": last_visit
        },
        "transactions": customer.transactions
    }

@router.get("/analysis/sleepers")
def get_sleepers(days: int = 30, session: Session = Depends(get_session)):
    # Find customers who haven't visited in 'days'
    # This is a bit complex in SQLModel/SQLAlchemy query construction without raw SQL
    # For now, fetching all and filtering in python for MVP simplicity or using simple max date check
    
    # Proper SQL approach:
    # SELECT customer_id, MAX(visit_date) as last_visit FROM transaction GROUP BY customer_id HAVING last_visit < (now - days)
    # Merging this logic for now:
    
    customers = session.exec(select(Customer)).all()
    sleepers = []
    
    from datetime import date, timedelta
    threshold_date = date.today() - timedelta(days=days)
    
    for customer in customers:
        last_visit = max([t.visit_date for t in customer.transactions]) if customer.transactions else None
        if last_visit and last_visit < threshold_date:
            sleepers.append({
                "customer": customer,
                "days_since_last_visit": (date.today() - last_visit).days
            })
            
    return sleepers
