from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
import os

from database.database import get_db
from database import crud, models
from api.auth import get_current_user
from services.report import generate_pdf_report

router = APIRouter(prefix="/api", tags=["Reports"])
UPLOAD_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "uploads")

@router.get("/analyses/{analysis_id}/report")
def download_pdf_report(
    analysis_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    analysis = crud.get_analysis_by_id(db, analysis_id=analysis_id, user_id=current_user.id)
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis record not found.")

    pdf_buffer = generate_pdf_report(analysis, user_name=current_user.name, base_upload_dir=UPLOAD_DIR)
    
    filename = f"FruitGuard_Report_{analysis.fruit}_{analysis.id}.pdf"
    return StreamingResponse(
        pdf_buffer,
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )
