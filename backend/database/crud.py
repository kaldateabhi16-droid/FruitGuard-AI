from sqlalchemy.orm import Session
from sqlalchemy import desc
from database import models
import json

def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.email == email.lower().strip()).first()

def get_user_by_id(db: Session, user_id: int):
    return db.query(models.User).filter(models.User.id == user_id).first()

def create_user(db: Session, name: str, email: str, password_hash: str):
    user = models.User(
        name=name.strip(),
        email=email.lower().strip(),
        password_hash=password_hash
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

def create_analysis(
    db: Session,
    user_id: int,
    image_path: str,
    annotated_image_path: str,
    fruit: str,
    disease: str,
    confidence: float,
    severity: str,
    severity_percentage: float,
    treatment: dict
):
    analysis = models.Analysis(
        user_id=user_id,
        image_path=image_path,
        annotated_image_path=annotated_image_path,
        fruit=fruit,
        disease=disease,
        confidence=confidence,
        severity=severity,
        severity_percentage=severity_percentage,
        treatment=json.dumps(treatment)
    )
    db.add(analysis)
    db.commit()
    db.refresh(analysis)
    return analysis

def get_user_analyses(
    db: Session,
    user_id: int,
    fruit: str = None,
    severity: str = None,
    disease: str = None,
    limit: int = 100,
    offset: int = 0
):
    query = db.query(models.Analysis).filter(models.Analysis.user_id == user_id)
    if fruit and fruit != "all":
        query = query.filter(models.Analysis.fruit.ilike(f"%{fruit}%"))
    if severity and severity != "all":
        query = query.filter(models.Analysis.severity.ilike(f"%{severity}%"))
    if disease and disease != "all":
        query = query.filter(models.Analysis.disease.ilike(f"%{disease}%"))
    
    return query.order_by(desc(models.Analysis.created_at)).offset(offset).limit(limit).all()

def get_analysis_by_id(db: Session, analysis_id: int, user_id: int):
    return db.query(models.Analysis).filter(
        models.Analysis.id == analysis_id,
        models.Analysis.user_id == user_id
    ).first()

def delete_analysis(db: Session, analysis_id: int, user_id: int):
    analysis = get_analysis_by_id(db, analysis_id, user_id)
    if analysis:
        db.delete(analysis)
        db.commit()
        return True
    return False

def get_dashboard_metrics(db: Session, user_id: int):
    user_analyses = db.query(models.Analysis).filter(models.Analysis.user_id == user_id).all()
    total = len(user_analyses)
    if total == 0:
        return {
            "total_analyses": 0,
            "healthy_fruits": 0,
            "diseased_fruits": 0,
            "average_severity": 0.0,
            "fruit_distribution": [],
            "severity_distribution": [],
            "recent_analyses": []
        }
    
    healthy = sum(1 for a in user_analyses if a.disease.lower() == "healthy")
    diseased = total - healthy
    avg_severity = sum(a.severity_percentage for a in user_analyses) / total
    
    fruit_counts = {}
    severity_counts = {"Healthy": 0, "Mild": 0, "Moderate": 0, "Severe": 0}
    for a in user_analyses:
        fruit_counts[a.fruit] = fruit_counts.get(a.fruit, 0) + 1
        sev = a.severity.capitalize()
        if sev in severity_counts:
            severity_counts[sev] += 1
        else:
            severity_counts[sev] = 1
            
    fruit_dist = [{"name": k, "value": v} for k, v in fruit_counts.items()]
    sev_dist = [{"name": k, "value": v} for k, v in severity_counts.items()]
    
    recent = db.query(models.Analysis).filter(
        models.Analysis.user_id == user_id
    ).order_by(desc(models.Analysis.created_at)).limit(5).all()

    return {
        "total_analyses": total,
        "healthy_fruits": healthy,
        "diseased_fruits": diseased,
        "average_severity": round(avg_severity, 1),
        "fruit_distribution": fruit_dist,
        "severity_distribution": sev_dist,
        "recent_analyses": recent
    }
