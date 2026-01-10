from typing import List, Optional
from datetime import date, datetime
from sqlmodel import Field, Relationship, SQLModel

class CustomerBase(SQLModel):
    name: str = Field(index=True)
    gender: Optional[str] = None
    tier: Optional[str] = "一般"
    email: Optional[str] = None
    source: Optional[str] = None
    preferences: Optional[str] = None
    notes: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Customer(CustomerBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    transactions: List["Transaction"] = Relationship(back_populates="customer")

class TransactionBase(SQLModel):
    visit_date: date
    amount: float
    people_count: int
    items: Optional[str] = None
    rating: Optional[int] = None
    customer_id: Optional[int] = Field(default=None, foreign_key="customer.id")

class Transaction(TransactionBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    customer: Optional[Customer] = Relationship(back_populates="transactions")

class EmailCampaignBase(SQLModel):
    subject: str
    content: str
    target_tier: Optional[str] = "所有"
    manual_target: Optional[str] = None  # For manual testing
    sent_at: datetime = Field(default_factory=datetime.utcnow)
    status: str = "Draft"  # Draft, Sent, Failed

class EmailCampaign(EmailCampaignBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
