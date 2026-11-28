from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr
from datetime import datetime

from database.database import get_db
from database import crud, models
from api.auth import get_current_user

router = APIRouter(prefix="/api", tags=["Profile"])

class ProfileUpdate(BaseModel):
    name: str

@router.get("/profile")
def get_user_profile(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    total_analyses = db.query(models.Analysis).filter(models.Analysis.user_id == current_user.id).count()
    return {
        "id": current_user.id,
        "name": current_user.name,
        "email": current_user.email,
        "created_at": current_user.created_at,
        "total_analyses": total_analyses
    }

@router.put("/profile")
def update_user_profile(
    req: ProfileUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    if not req.name.strip():
        raise HTTPException(status_code=400, detail="Name cannot be empty.")
    
    current_user.name = req.name.strip()
    db.commit()
    db.refresh(current_user)
    return {
        "id": current_user.id,
        "name": current_user.name,
        "email": current_user.email,
        "created_at": current_user.created_at
    }
