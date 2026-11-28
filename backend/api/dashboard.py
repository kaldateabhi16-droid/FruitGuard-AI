from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
import json

from database.database import get_db
from database import crud, models
from api.auth import get_current_user

router = APIRouter(prefix="/api", tags=["Dashboard"])

@router.get("/dashboard")
def get_dashboard_data(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    stats = crud.get_dashboard_metrics(db, current_user.id)
    
    formatted_recent = []
    for item in stats["recent_analyses"]:
        formatted_recent.append({
            "id": item.id,
            "image_url": item.image_path,
            "fruit": item.fruit,
            "disease": item.disease,
            "is_healthy": (item.disease.lower() == "healthy"),
            "confidence": item.confidence,
            "severity": item.severity,
            "severity_percentage": item.severity_percentage,
            "created_at": item.created_at
        })
    stats["recent_analyses"] = formatted_recent
    stats["user_name"] = current_user.name
    return stats
