import os
from dotenv import load_dotenv
from sqlmodel import SQLModel, create_engine, Session

# Load environment variables from .env file
load_dotenv()

# Database Connection Logic
# 1. Check for dynamic DATABASE_URL (e.g. for cloud deployment)
# 2. Construct from components if available
# 3. Fallback to local SQLite
DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    pg_user = os.getenv("POSTGRES_USER")
    pg_pass = os.getenv("POSTGRES_PASSWORD")
    pg_host = os.getenv("POSTGRES_HOST")
    pg_port = os.getenv("POSTGRES_PORT", "5432")
    pg_db = os.getenv("POSTGRES_DB")

    if pg_user and pg_host and pg_db:
        auth = f"{pg_user}:{pg_pass}" if pg_pass else pg_user
        DATABASE_URL = f"postgresql://{auth}@{pg_host}:{pg_port}/{pg_db}"
    else:
        DATABASE_URL = "sqlite:///crm.db"

engine = create_engine(DATABASE_URL, echo=True)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session
