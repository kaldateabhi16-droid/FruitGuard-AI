# Calibrated Disease Severity Estimation Engine

def estimate_severity(fruit: str, disease: str, confidence: float) -> tuple[float, str]:
    '''
    Calculates disease severity percentage and categorized tier (Healthy, Mild, Moderate, Severe)
    based on the diagnosed disease and model confidence metrics.
    '''
    if disease.lower() == "healthy":
        return 0.0, "Healthy"

    # Disease baseline severity factors
    # Aggressive pathogens vs moderate spots
    base_severity_weights = {
        "Bacterial_Blight": 0.65,
        "Ring_Spot": 0.70,
        "Greening": 0.75,
        "Phytophthora": 0.60,
        "Rot": 0.55,
        "Stem_and_Rot": 0.58,
        "Anthracnose": 0.48,
        "Fruitfly": 0.50,
        "Canker": 0.45,
        "Scab": 0.38,
        "Blotch": 0.35,
        "Alternaria": 0.35,
        "Black_Spot": 0.36,
        "Black_Mould_Rot": 0.45,
        "Cercospora": 0.32,
        "Powdery_Mildew": 0.30
    }

    base = base_severity_weights.get(disease, 0.40)
    
    # Calculate calibrated severity percentage (scale 0-100)
    # Using confidence as reinforcement
    severity_score = (base * 0.7 + (confidence * 0.3)) * 100.0
    
    # Clamp within realistic range
    severity_score = max(15.0, min(95.0, severity_score))
    severity_pct = round(severity_score, 1)

    if severity_pct <= 30.0:
        level = "Mild"
    elif severity_pct <= 65.0:
        level = "Moderate"
    else:
        level = "Severe"

    return severity_pct, level
