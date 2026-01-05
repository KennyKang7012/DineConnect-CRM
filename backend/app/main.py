from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import create_db_and_tables
from app.routers import customers, data_import

app = FastAPI(title="Restaurant CRM API")

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

app.include_router(customers.router, prefix="/api", tags=["customers"])
app.include_router(data_import.router, prefix="/api", tags=["data_import"])

@app.get("/")
def read_root():
    return {"message": "Welcome to Restaurant CRM System"}
