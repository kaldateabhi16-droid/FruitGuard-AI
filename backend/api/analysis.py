from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Query
from sqlalchemy.orm import Session
import os
import uuid
import json

from database.database import get_db
from database import crud, models
from api.auth import get_current_user
from services.prediction import run_pipeline
from services.weather import fetch_live_weather
from services.disease_forecast import calculate_disease_escalation_risk

router = APIRouter(prefix="/api", tags=["Analysis"])

UPLOAD_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/analyze")
async def analyze_image(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Uploaded file must be a valid image (PNG/JPG/JPEG).")

    image_bytes = await file.read()
    if len(image_bytes) == 0:
        raise HTTPException(status_code=400, detail="Empty image file received.")

    ext = os.path.splitext(file.filename)[1]
    if not ext or ext.lower() not in [".jpg", ".jpeg", ".png", ".bmp", ".webp"]:
        ext = ".jpg"
    unique_filename = f"{uuid.uuid4().hex}{ext}"
    local_path = os.path.join(UPLOAD_DIR, unique_filename)
    
    with open(local_path, "wb") as f:
        f.write(image_bytes)
    
    relative_img_url = f"/uploads/{unique_filename}"

    try:
        result = run_pipeline(image_bytes)
    except Exception as e:
        if os.path.exists(local_path):
            os.remove(local_path)
        raise HTTPException(status_code=500, detail=f"ML Pipeline execution failed: {str(e)}")

    if not result.get("is_valid_fruit"):
        if os.path.exists(local_path):
            os.remove(local_path)
        return {
            "status": "invalid_fruit",
            "message": result.get("error_message"),
            "fruit_confidence": result.get("fruit_confidence"),
            "nonfruit_confidence": result.get("nonfruit_confidence")
        }

    db_analysis = crud.create_analysis(
        db=db,
        user_id=current_user.id,
        image_path=relative_img_url,
        annotated_image_path=result.get("annotated_image_url", relative_img_url),
        fruit=result["fruit"],
        disease=result["disease"],
        confidence=result["confidence"],
        severity=result["severity"],
        severity_percentage=result["severity_percentage"],
        treatment=result["treatment"]
    )

    return {
        "status": "success",
        "analysis_id": db_analysis.id,
        "image_url": relative_img_url,
        "annotated_image_url": result.get("annotated_image_url", relative_img_url),
        "fruit_mask_url": result.get("fruit_mask_url", relative_img_url),
        "disease_mask_url": result.get("disease_mask_url", relative_img_url),
        "fruit": result["fruit"],
        "fruit_confidence": result["fruit_confidence"],
        "disease": result["disease"],
        "is_healthy": result["is_healthy"],
        "confidence": result["confidence"],
        "severity": result["severity"],
        "severity_percentage": result["severity_percentage"],
        "lesion_confidence": result.get("lesion_confidence", 92.0),
        "disease_breakdown": result["disease_breakdown"],
        "treatment": result["treatment"],
        "weather_risk": result.get("weather_risk"),
        "current_weather": result.get("current_weather"),
        "created_at": db_analysis.created_at
    }

@router.get("/analyses")
def list_analyses(
    fruit: str = Query(None),
    severity: str = Query(None),
    disease: str = Query(None),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    items = crud.get_user_analyses(
        db=db,
        user_id=current_user.id,
        fruit=fruit,
        severity=severity,
        disease=disease
    )
    
    result_list = []
    for item in items:
        treatment_data = {}
        try:
            treatment_data = json.loads(item.treatment)
        except Exception:
            pass
            
        result_list.append({
            "id": item.id,
            "image_url": item.image_path,
            "annotated_image_url": item.annotated_image_path or item.image_path,
            "fruit": item.fruit,
            "disease": item.disease,
            "is_healthy": (item.disease.lower() == "healthy"),
            "confidence": item.confidence,
            "severity": item.severity,
            "severity_percentage": item.severity_percentage,
            "treatment": treatment_data,
            "created_at": item.created_at
        })
    return result_list

@router.get("/analyses/{analysis_id}")
def get_analysis_detail(
    analysis_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    item = crud.get_analysis_by_id(db, analysis_id=analysis_id, user_id=current_user.id)
    if not item:
        raise HTTPException(status_code=404, detail="Analysis record not found.")

    treatment_data = {}
    try:
        treatment_data = json.loads(item.treatment)
    except Exception:
        pass

    # Compute live weather risk assessment for this historical record
    weather_info = fetch_live_weather()
    weather_daily = weather_info.get("daily", [])
    weather_risk = calculate_disease_escalation_risk(
        fruit=item.fruit,
        disease=item.disease,
        current_severity_pct=item.severity_percentage,
        weather_daily=weather_daily
    )

    return {
        "id": item.id,
        "image_url": item.image_path,
        "annotated_image_url": item.annotated_image_path or item.image_path,
        "fruit": item.fruit,
        "disease": item.disease,
        "is_healthy": (item.disease.lower() == "healthy"),
        "confidence": item.confidence,
        "severity": item.severity,
        "severity_percentage": item.severity_percentage,
        "treatment": treatment_data,
        "weather_risk": weather_risk,
        "current_weather": weather_info.get("current"),
        "created_at": item.created_at
    }

@router.delete("/analyses/{analysis_id}")
def remove_analysis(
    analysis_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    success = crud.delete_analysis(db, analysis_id=analysis_id, user_id=current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Analysis record not found.")
    return {"message": "Analysis deleted successfully."}
