from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlmodel import Session, select
from app.database import get_session
from app.models import Customer, Transaction
import pandas as pd
from typing import List
import io

router = APIRouter()

@router.post("/upload/customers")
async def upload_customers(file: UploadFile = File(...), session: Session = Depends(get_session)):
    if not file.filename.endswith('.xlsx'):
        raise HTTPException(status_code=400, detail="Invalid file format. Please upload .xlsx")
    
    contents = await file.read()
    try:
        df = pd.read_excel(io.BytesIO(contents))
        # Expected columns: ['Unnamed: 0', '性別', '等級', '偏好口味', '管道', '郵箱', '備註']
        # Rename 'Unnamed: 0' to 'name'
        if 'Unnamed: 0' in df.columns:
            df.rename(columns={'Unnamed: 0': 'name'}, inplace=True)
            
        count = 0
        for _, row in df.iterrows():
            name = row.get('name')
            if not name:
                continue
                
            # Check if exists
            statement = select(Customer).where(Customer.name == name)
            existing_customer = session.exec(statement).first()
            
            if not existing_customer:
                customer = Customer(
                    name=name,
                    gender=row.get('性別'),
                    tier=row.get('等級'),
                    preferences=row.get('偏好口味'),
                    source=row.get('管道'),
                    email=row.get('郵箱'),
                    notes=row.get('備註')
                )
                session.add(customer)
                count += 1
        
        session.commit()
        return {"message": f"Successfully imported {count} new customers"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/upload/transactions")
async def upload_transactions(file: UploadFile = File(...), session: Session = Depends(get_session)):
    if not file.filename.endswith('.xlsx'):
        raise HTTPException(status_code=400, detail="Invalid file format. Please upload .xlsx")
    
    contents = await file.read()
    try:
        df = pd.read_excel(io.BytesIO(contents))
        # Expected: ['顧客姓名', '到訪日期', '消費金額', '人數', '購買主餐/套餐', '滿意度評分']
        
        count = 0
        for _, row in df.iterrows():
            customer_name = row.get('顧客姓名')
            if not customer_name:
                continue
            
            # Find customer
            statement = select(Customer).where(Customer.name == customer_name)
            customer = session.exec(statement).first()
            
            if customer:
                transaction = Transaction(
                    customer_id=customer.id,
                    visit_date=row.get('到訪日期').date() if hasattr(row.get('到訪日期'), 'date') else row.get('到訪日期'),
                    amount=row.get('消費金額'),
                    people_count=row.get('人數'),
                    items=row.get('購買主餐/套餐'),
                    rating=row.get('滿意度評分')
                )
                session.add(transaction)
                count += 1
            else:
                # Optionally handle missing customer (skip or create)
                pass
                
        session.commit()
        return {"message": f"Successfully imported {count} transactions"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
