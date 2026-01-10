import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from app.database import create_db_and_tables
from app.routers import customers, data_import, marketing

app = FastAPI(title="Restaurant CRM API")

# Allow CORS for frontend (useful for local development)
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

# API Routes
app.include_router(customers.router, prefix="/api", tags=["customers"])
app.include_router(data_import.router, prefix="/api", tags=["data_import"])
app.include_router(marketing.router, prefix="/api", tags=["marketing"])

# Serve frontend static files in production
# Assuming the frontend build is in 'dist' directory at the root level or adjacent to backend
# We will create a symlink or copy it during Docker build
frontend_path = os.path.join(os.path.dirname(__file__), "..", "..", "frontend", "dist")
if os.path.exists(frontend_path):
    app.mount("/", StaticFiles(directory=frontend_path, html=True), name="frontend")
else:
    @app.get("/")
    def read_root():
        return {"message": "Welcome to Restaurant CRM System", "note": "Frontend 'dist' not found. Visit /api/docs for API."}
