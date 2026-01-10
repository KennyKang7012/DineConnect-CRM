import os
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlmodel import Session, select
from app.database import get_session
from app.models import Customer, EmailCampaign, EmailCampaignBase
import resend
from jinja2 import Template
from datetime import datetime

router = APIRouter(prefix="/marketing", tags=["marketing"])

# Initialize Resend
RESEND_API_KEY = os.getenv("RESEND_API_KEY")
EMAIL_FROM = os.getenv("EMAIL_FROM_ADDRESS", "onboarding@resend.dev")

if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

@router.post("/campaigns", response_model=EmailCampaign)
def create_campaign(campaign: EmailCampaignBase, session: Session = Depends(get_session)):
    db_campaign = EmailCampaign.from_orm(campaign)
    session.add(db_campaign)
    session.commit()
    session.refresh(db_campaign)
    return db_campaign

@router.get("/campaigns", response_model=List[EmailCampaign])
def list_campaigns(session: Session = Depends(get_session)):
    campaigns = session.exec(select(EmailCampaign).order_by(EmailCampaign.sent_at.desc())).all()
    return campaigns

def send_bulk_emails(campaign_id: int):
    # Ensure env is loaded
    api_key = os.getenv("RESEND_API_KEY")
    email_from = os.getenv("EMAIL_FROM_ADDRESS", "onboarding@resend.dev")
    
    if api_key:
        resend.api_key = api_key

    # Manual session management for background tasks to avoid closed session errors
    from app.database import engine
    with Session(engine) as session:
        campaign = session.get(EmailCampaign, campaign_id)
        if not campaign:
            print(f"DEBUG: Campaign {campaign_id} not found")
            return

        # Determine recipients
        recipients = []
        if campaign.manual_target:
            print(f"DEBUG: Manual target detected: {campaign.manual_target}")
            # Create a mock customer-like object for rendering
            recipients = [{"name": "測試對象", "email": campaign.manual_target}]
        else:
            # Filter customers by tier
            query = select(Customer).where(Customer.email != None)
            if campaign.target_tier and campaign.target_tier != "所有":
                query = query.where(Customer.tier == campaign.target_tier)
            
            db_customers = session.exec(query).all()
            recipients = [{"name": c.name, "email": c.email} for c in db_customers]
        
        print(f"DEBUG: Found {len(recipients)} recipients for campaign {campaign_id}")
        
        # Create Jinja2 templates for both subject and content
        subject_template = Template(campaign.subject)
        content_template = Template(campaign.content)
        
        success_count = 0
        fail_count = 0
        
        import time
        for recipient in recipients:
            try:
                # Render templates with customer/test name
                personalized_subject = subject_template.render(name=recipient["name"])
                personalized_content = content_template.render(name=recipient["name"])
                
                if api_key:
                    print(f"DEBUG: Attempting to send email to {recipient['email']} via Resend")
                    resend.Emails.send({
                        "from": email_from,
                        "to": recipient["email"],
                        "subject": personalized_subject,
                        "html": personalized_content
                    })
                    success_count += 1
                    # Respect Resend's free tier limit: 2 requests per second
                    time.sleep(0.6)
                else:
                    print(f"Dry Run: Sending email to {recipient['email']}")
                    success_count += 1
            except Exception as e:
                print(f"ERROR: Failed to send to {recipient['email']}: {str(e)}")
                fail_count += 1

        print(f"DEBUG: Campaign {campaign_id} finished. Success: {success_count}, Fail: {fail_count}")
        campaign.status = "Sent" if success_count > 0 else "Failed"
        campaign.sent_at = datetime.utcnow()
        session.add(campaign)
        session.commit()

@router.post("/campaigns/{campaign_id}/send")
async def send_campaign(campaign_id: int, background_tasks: BackgroundTasks, session: Session = Depends(get_session)):
    campaign = session.get(EmailCampaign, campaign_id)
    if not campaign:
        raise HTTPException(status_code=404, detail="Campaign not found")
    
    if campaign.status == "Sent":
        raise HTTPException(status_code=400, detail="Campaign already sent")

    background_tasks.add_task(send_bulk_emails, campaign_id)
    return {"message": "Email sending task started in background"}
