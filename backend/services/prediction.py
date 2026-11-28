import numpy as np
from PIL import Image
import io
import os
import uuid

from services.model_loader import ModelManager, FRUIT_CLASSES, DISEASE_CLASSES
from services.treatment import get_treatment_recommendation
from services.image_segmentation import process_fruit_segmentation
from services.weather import fetch_live_weather
from services.disease_forecast import calculate_disease_escalation_risk

UPLOAD_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

def preprocess_image(image_bytes: bytes) -> tuple[np.ndarray, Image.Image]:
    image = Image.open(io.BytesIO(image_bytes))
    image_rgb = image.convert("RGB")
    image_resized = image_rgb.resize((224, 224))
    
    img_array = np.array(image_resized, dtype=np.float32)
    img_tensor = np.expand_dims(img_array, axis=0)
    return img_tensor, image_rgb

def run_pipeline(image_bytes: bytes) -> dict:
    """
    Executes the 7-step Model-Guided ML & Computer Vision Pathology Pipeline:
    1. Fruit vs Not-Fruit Gatekeeper validation
    2. Fruit Category Classification (6 commercial fruits)
    3. Disease Classification (Fruit-specific deep model)
    4. Disease-Aware Fruit Cropping, Surface Area Measurement & Lesion Mask Generation
    5. Surface Severity Ratio Calculation & Level Assignment
    6. Agronomic Treatment Advisory Generation
    7. Microclimate Weather Risk & 7-Day Disease Escalation Trajectory Prediction
    """
    manager = ModelManager.get_instance()
    img_tensor, _ = preprocess_image(image_bytes)

    # ----------------------------------------------------
    # STEP 1: Fruit / Not-Fruit Gatekeeper
    # ----------------------------------------------------
    fruit_gate_model = manager.get_model("fruit_or_not")
    if not fruit_gate_model:
        raise RuntimeError("fruit_or_not model is not loaded.")
    
    raw_gate_pred = fruit_gate_model.predict(img_tensor, verbose=0)[0][0]
    fruit_conf = float((1.0 - raw_gate_pred) * 100.0)
    nonfruit_conf = float(raw_gate_pred * 100.0)

    if raw_gate_pred > 0.5:
        return {
            "is_valid_fruit": False,
            "error_message": f"Invalid Fruit Image. Detected a non-fruit object ({nonfruit_conf:.1f}% confidence). Please upload a clear photo of a supported fruit specimen.",
            "fruit_confidence": fruit_conf,
            "nonfruit_confidence": nonfruit_conf
        }

    # ----------------------------------------------------
    # STEP 2: Fruit Type Classification
    # ----------------------------------------------------
    fruit_classifier = manager.get_model("fruit_classifier")
    if not fruit_classifier:
        raise RuntimeError("fruit_classifier model is not loaded.")

    fruit_preds = fruit_classifier.predict(img_tensor, verbose=0)[0]
    fruit_idx = int(np.argmax(fruit_preds))
    fruit_name = FRUIT_CLASSES[fruit_idx]
    fruit_confidence = float(fruit_preds[fruit_idx] * 100.0)

    # ----------------------------------------------------
    # STEP 3: Disease Classification
    # ----------------------------------------------------
    disease_model = manager.get_model(fruit_name)
    if not disease_model:
        raise RuntimeError(f"Disease model for {fruit_name} is not loaded.")

    disease_preds = disease_model.predict(img_tensor, verbose=0)[0]
    disease_idx = int(np.argmax(disease_preds))
    raw_disease_name = DISEASE_CLASSES[fruit_name][disease_idx]
    disease_display = raw_disease_name.replace("_", " ")
    disease_conf_raw = float(disease_preds[disease_idx])
    disease_conf_pct = round(disease_conf_raw * 100.0, 1)

    # Calculate all disease probabilities for breakdown
    disease_breakdown = []
    for idx, d_class in enumerate(DISEASE_CLASSES[fruit_name]):
        disease_breakdown.append({
            "disease": d_class.replace("_", " "),
            "probability": round(float(disease_preds[idx]) * 100.0, 1)
        })
    disease_breakdown.sort(key=lambda x: x["probability"], reverse=True)

    # ----------------------------------------------------
    # STEP 4: Disease-Aware Fruit Cropping & Lesion Segmentation
    # ----------------------------------------------------
    annotated_bytes, severity_pct, severity_level, lesion_conf, fruit_mask_url, disease_mask_url = process_fruit_segmentation(
        image_bytes, raw_disease_name, fruit_name
    )

    # Save annotated image locally to uploads folder
    ann_filename = f"ann_{uuid.uuid4().hex}.jpg"
    ann_local_path = os.path.join(UPLOAD_DIR, ann_filename)
    with open(ann_local_path, "wb") as f:
        f.write(annotated_bytes)
        
    annotated_image_url = f"/uploads/{ann_filename}"

    # ----------------------------------------------------
    # STEP 5: Treatment Advisory Recommendations
    # ----------------------------------------------------
    treatment_data = get_treatment_recommendation(fruit_name, raw_disease_name, severity_level)

    # ----------------------------------------------------
    # STEP 6: Microclimate Weather Risk & Escalation Forecast
    # ----------------------------------------------------
    weather_info = fetch_live_weather()
    weather_daily = weather_info.get("daily", [])
    weather_risk = calculate_disease_escalation_risk(
        fruit=fruit_name,
        disease=disease_display,
        current_severity_pct=severity_pct,
        weather_daily=weather_daily
    )

    return {
        "is_valid_fruit": True,
        "fruit": fruit_name,
        "fruit_confidence": round(fruit_confidence, 1),
        "disease": disease_display,
        "raw_disease": raw_disease_name,
        "is_healthy": (raw_disease_name.lower() == "healthy"),
        "confidence": disease_conf_pct,
        "severity": severity_level,
        "severity_percentage": severity_pct,
        "lesion_confidence": lesion_conf,
        "annotated_image_url": annotated_image_url,
        "fruit_mask_url": fruit_mask_url,
        "disease_mask_url": disease_mask_url,
        "disease_breakdown": disease_breakdown,
        "treatment": treatment_data,
        "weather_risk": weather_risk,
        "current_weather": weather_info.get("current")
    }
