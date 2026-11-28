from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager
import os

from database.database import engine, Base
from api import auth, analysis, dashboard, diseases, profile, report, weather_router
from services.model_loader import ModelManager

# Initialize database schema
Base.metadata.create_all(bind=engine)

UPLOAD_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Preload ML models during backend startup
    print("[FruitGuard Backend] Initializing ML models...")
    ModelManager.get_instance()
    print("[FruitGuard Backend] Ready to serve predictions.")
    yield
    print("[FruitGuard Backend] Shutting down.")

app = FastAPI(
    title="FruitGuard AI Backend",
    description="Advanced Fruit Disease Diagnostic & Agricultural Advisory API with Microclimate Weather Risk Forecast",
    version="2.0.0",
    lifespan=lifespan
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static uploads
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

# Include API routers
app.include_router(auth.router)
app.include_router(analysis.router)
app.include_router(dashboard.router)
app.include_router(diseases.router)
app.include_router(profile.router)
app.include_router(report.router)
app.include_router(weather_router.router)

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "FruitGuard AI Backend",
        "supported_fruits": ["Apple", "Guava", "Mango", "Orange", "Papaya", "Pomegranate"]
    }
