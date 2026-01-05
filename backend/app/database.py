from sqlmodel import SQLModel, create_engine, Session

# Using SQLite for local development simplicity. 
# Can be switched to PostgreSQL by changing the DATABASE_URL.
DATABASE_URL = "sqlite:///crm.db"

engine = create_engine(DATABASE_URL, echo=True)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session
