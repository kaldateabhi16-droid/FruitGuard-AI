from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from typing import Optional
import json

from database.database import get_db
from database import crud, models
from api.auth import get_current_user
from services.weather import fetch_live_weather, search_location, DEFAULT_LAT, DEFAULT_LON, DEFAULT_CITY
from services.disease_forecast import calculate_disease_escalation_risk

router = APIRouter(prefix="/api/weather", tags=["Weather & Microclimate Advisory"])

@router.get("/current")
def get_current_weather(
    city: Optional[str] = Query(None),
    lat: Optional[float] = Query(None),
    lon: Optional[float] = Query(None)
):
    """
    Fetches live weather statistics from Open-Meteo API.
    """
    loc_name = DEFAULT_CITY
    target_lat = DEFAULT_LAT
    target_lon = DEFAULT_LON

    if city:
        geo = search_location(city)
        target_lat = geo["latitude"]
        target_lon = geo["longitude"]
        loc_name = f"{geo['name']}, {geo['country']}"
    elif lat is not None and lon is not None:
        target_lat = lat
        target_lon = lon
        loc_name = f"Location ({lat:.2f}, {lon:.2f})"

    weather_data = fetch_live_weather(target_lat, target_lon, loc_name)
    return weather_data

@router.get("/analyses-history")
def get_weather_analyses_history(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    """
    Retrieves user's saved diagnostic records for the Weather Advisory Portal.
    """
    items = crud.get_user_analyses(db=db, user_id=current_user.id)
    records = []
    for item in items:
        records.append({
            "id": item.id,
            "fruit": item.fruit,
            "disease": item.disease,
            "severity": item.severity,
            "severity_percentage": item.severity_percentage,
            "image_url": item.image_path,
            "created_at": item.created_at
        })
    return records

@router.get("/forecast")
def get_weather_forecast(
    analysis_id: Optional[int] = Query(None),
    fruit: Optional[str] = Query("Apple"),
    disease: Optional[str] = Query("Scab"),
    severity: Optional[float] = Query(15.0),
    city: Optional[str] = Query(None),
    db: Session = Depends(get_db),
    current_user: Optional[models.User] = Depends(get_current_user)
):
    """
    Fetches 7-day weather forecast and calculates transparent epidemiological risk assessment.
    """
    loc_name = DEFAULT_CITY
    target_lat = DEFAULT_LAT
    target_lon = DEFAULT_LON

    if city:
        geo = search_location(city)
        target_lat = geo["latitude"]
        target_lon = geo["longitude"]
        loc_name = f"{geo['name']}, {geo['country']}"

    target_fruit = fruit
    target_disease = disease
    target_severity = severity

    # If analysis_id is passed, fetch real ML diagnostic record from DB
    if analysis_id and current_user:
        item = crud.get_analysis_by_id(db, analysis_id=analysis_id, user_id=current_user.id)
        if item:
            target_fruit = item.fruit
            target_disease = item.disease
            target_severity = item.severity_percentage

    weather_data = fetch_live_weather(target_lat, target_lon, loc_name)
    daily_weather = weather_data.get("daily", [])

    risk_assessment = calculate_disease_escalation_risk(
        fruit=target_fruit,
        disease=target_disease,
        current_severity_pct=target_severity,
        weather_daily=daily_weather
    )

    return {
        "status": "success",
        "analysis_source": {
            "is_from_analysis": analysis_id is not None,
            "analysis_id": analysis_id,
            "fruit": target_fruit,
            "disease": target_disease,
            "measured_severity_pct": target_severity
        },
        "weather": weather_data,
        "risk_assessment": risk_assessment
    }
