# Epidemiological Microclimate & Environmental Disease Risk Forecasting Engine

from services.treatment import TREATMENT_DATABASE

# Microclimate Pathogen Thresholds Database for 6 Commercial Fruits
EPIDEMIOLOGICAL_THRESHOLDS = {
    "Apple": {
        "Scab": {
            "pathogen": "Venturia inaequalis",
            "spore_type": "Ascospores & Conidia",
            "temp_opt_min": 12.0, "temp_opt_max": 24.0,
            "humidity_min": 75.0, "rain_required": True,
            "weight": 1.4
        },
        "Rot": {
            "pathogen": "Botryosphaeria obtusa / Glomerella",
            "spore_type": "Pycnidiospores",
            "temp_opt_min": 20.0, "temp_opt_max": 30.0,
            "humidity_min": 80.0, "rain_required": True,
            "weight": 1.3
        },
        "Blotch": {
            "pathogen": "Phyllosticta solitaria",
            "spore_type": "Pycnidiospores",
            "temp_opt_min": 18.0, "temp_opt_max": 28.0,
            "humidity_min": 70.0, "rain_required": True,
            "weight": 1.2
        }
    },
    "Guava": {
        "Anthracnose": {
            "pathogen": "Colletotrichum gloeosporioides",
            "spore_type": "Conidia",
            "temp_opt_min": 22.0, "temp_opt_max": 32.0,
            "humidity_min": 80.0, "rain_required": True,
            "weight": 1.5
        },
        "Fruitfly": {
            "pathogen": "Bactrocera dorsalis",
            "spore_type": "Oviposition Larvae",
            "temp_opt_min": 20.0, "temp_opt_max": 34.0,
            "humidity_min": 60.0, "rain_required": False,
            "weight": 1.3
        }
    },
    "Mango": {
        "Anthracnose": {
            "pathogen": "Colletotrichum gloeosporioides",
            "spore_type": "Conidial splash",
            "temp_opt_min": 24.0, "temp_opt_max": 32.0,
            "humidity_min": 80.0, "rain_required": True,
            "weight": 1.5
        },
        "Alternaria": {
            "pathogen": "Alternaria alternata",
            "spore_type": "Airborne Conidia",
            "temp_opt_min": 20.0, "temp_opt_max": 30.0,
            "humidity_min": 75.0, "rain_required": False,
            "weight": 1.25
        },
        "Black_Mould_Rot": {
            "pathogen": "Aspergillus niger",
            "spore_type": "Fungal Conidia",
            "temp_opt_min": 25.0, "temp_opt_max": 35.0,
            "humidity_min": 85.0, "rain_required": False,
            "weight": 1.3
        },
        "Stem_and_Rot": {
            "pathogen": "Lasiodiplodia theobromae",
            "spore_type": "Pycnidiospores",
            "temp_opt_min": 22.0, "temp_opt_max": 32.0,
            "humidity_min": 80.0, "rain_required": True,
            "weight": 1.4
        }
    },
    "Orange": {
        "Black_Spot": {
            "pathogen": "Phyllosticta citricarpa",
            "spore_type": "Ascospores & Pycnidiospores",
            "temp_opt_min": 20.0, "temp_opt_max": 32.0,
            "humidity_min": 75.0, "rain_required": True,
            "weight": 1.35
        },
        "Canker": {
            "pathogen": "Xanthomonas citri subsp. citri",
            "spore_type": "Bacterial Splash Dispersal",
            "temp_opt_min": 25.0, "temp_opt_max": 35.0,
            "humidity_min": 80.0, "rain_required": True,
            "weight": 1.6
        },
        "Greening": {
            "pathogen": "Candidatus Liberibacter asiaticus",
            "spore_type": "Diaphorina citri Vector",
            "temp_opt_min": 22.0, "temp_opt_max": 32.0,
            "humidity_min": 60.0, "rain_required": False,
            "weight": 1.8
        },
        "Scab": {
            "pathogen": "Elsinoë fawcettii",
            "spore_type": "Conidia splash",
            "temp_opt_min": 20.0, "temp_opt_max": 28.0,
            "humidity_min": 80.0, "rain_required": True,
            "weight": 1.3
        }
    },
    "Papaya": {
        "Anthracnose": {
            "pathogen": "Colletotrichum brevisporum",
            "spore_type": "Conidia splash",
            "temp_opt_min": 22.0, "temp_opt_max": 32.0,
            "humidity_min": 80.0, "rain_required": True,
            "weight": 1.45
        },
        "Black_Spot": {
            "pathogen": "Asperisporium caricae",
            "spore_type": "Airborne Conidia",
            "temp_opt_min": 20.0, "temp_opt_max": 30.0,
            "humidity_min": 75.0, "rain_required": True,
            "weight": 1.3
        },
        "Phytophthora": {
            "pathogen": "Phytophthora palmivora",
            "spore_type": "Zoospores in standing moisture",
            "temp_opt_min": 24.0, "temp_opt_max": 34.0,
            "humidity_min": 85.0, "rain_required": True,
            "weight": 1.65
        },
        "Powdery_Mildew": {
            "pathogen": "Oidium caricae",
            "spore_type": "Dry Airborne Conidia",
            "temp_opt_min": 18.0, "temp_opt_max": 28.0,
            "humidity_min": 55.0, "rain_required": False,
            "weight": 1.2
        },
        "Ring_Spot": {
            "pathogen": "Papaya ringspot potyvirus (PRSV)",
            "spore_type": "Aphid vector transmission",
            "temp_opt_min": 22.0, "temp_opt_max": 33.0,
            "humidity_min": 60.0, "rain_required": False,
            "weight": 1.75
        }
    },
    "Pomegranate": {
        "Bacterial_Blight": {
            "pathogen": "Xanthomonas axonopodis pv. punicae",
            "spore_type": "Bacterial Splash & Nodal Cracks",
            "temp_opt_min": 25.0, "temp_opt_max": 36.0,
            "humidity_min": 70.0, "rain_required": True,
            "weight": 1.7
        },
        "Alternaria": {
            "pathogen": "Alternaria alternata",
            "spore_type": "Airborne Conidia",
            "temp_opt_min": 20.0, "temp_opt_max": 30.0,
            "humidity_min": 75.0, "rain_required": True,
            "weight": 1.3
        },
        "Anthracnose": {
            "pathogen": "Colletotrichum gloeosporioides",
            "spore_type": "Conidia",
            "temp_opt_min": 22.0, "temp_opt_max": 32.0,
            "humidity_min": 80.0, "rain_required": True,
            "weight": 1.4
        },
        "Cercospora": {
            "pathogen": "Cercospora punicae",
            "spore_type": "Conidia",
            "temp_opt_min": 20.0, "temp_opt_max": 32.0,
            "humidity_min": 75.0, "rain_required": True,
            "weight": 1.25
        }
    }
}

def evaluate_daily_microclimate(day_weather: dict, threshold_rules: dict) -> dict:
    """
    Evaluates rule-based environmental risk score (0-100) for a single day.
    """
    if not threshold_rules:
        return {"status": "Moderate Risk", "score": 50.0, "reasons": ["Standard meteorological parameters."]}

    temp = day_weather.get("temp_avg", (day_weather.get("temp_max", 25) + day_weather.get("temp_min", 15)) / 2.0)
    humidity = day_weather.get("humidity", 65.0)
    precip = day_weather.get("precipitation_sum", 0.0)
    rain_prob = day_weather.get("rain_probability", 0.0)

    t_min = threshold_rules["temp_opt_min"]
    t_max = threshold_rules["temp_opt_max"]
    h_min = threshold_rules["humidity_min"]
    req_rain = threshold_rules["rain_required"]

    score = 0.0
    reasons = []

    # 1. Temperature Contribution (Max 40 Points)
    if t_min <= temp <= t_max:
        score += 40.0
        reasons.append(f"Temperature ({temp}°C) is in optimal pathogen growth range ({t_min}-{t_max}°C).")
    elif abs(temp - t_min) <= 4 or abs(temp - t_max) <= 4:
        score += 20.0
        reasons.append(f"Temperature ({temp}°C) is near favorable boundary.")
    else:
        score += 5.0
        reasons.append(f"Temperature ({temp}°C) is outside optimal growth window.")

    # 2. Relative Humidity Contribution (Max 40 Points)
    if humidity >= h_min:
        score += 40.0
        reasons.append(f"High relative humidity ({humidity}%) meets spore germination threshold (≥{h_min}%).")
    elif humidity >= (h_min - 15):
        score += 20.0
        reasons.append(f"Moderate relative humidity ({humidity}%).")
    else:
        score += 5.0
        reasons.append(f"Low relative humidity ({humidity}%). Dry air suppresses fungal sporulation.")

    # 3. Precipitation Contribution (Max 20 Points)
    if req_rain:
        if precip > 0.5 or rain_prob >= 50:
            score += 20.0
            reasons.append(f"Rainfall ({precip} mm, {rain_prob}% prob) triggers water-splash spore dispersal.")
        elif precip > 0.0 or rain_prob >= 30:
            score += 10.0
            reasons.append(f"Trace moisture/rain ({precip} mm).")
        else:
            reasons.append("No precipitation forecasted.")
    else:
        score += 20.0
        reasons.append("Pathogen spreads actively under dry/windy conditions.")

    if score >= 75.0:
        status = "High Risk"
    elif score >= 45.0:
        status = "Moderate Risk"
    else:
        status = "Low Risk"

    return {
        "status": status,
        "score": round(score, 1),
        "reasons": reasons
    }

def determine_treatment_window(
    is_healthy: bool,
    current_severity_pct: float,
    daily_evals: list
) -> tuple[str, str, dict]:
    """
    Selects one of the 5 standard outcomes:
    - 'Consider treatment now'
    - 'Monitor closely'
    - 'Treatment window approaching'
    - 'No immediate treatment signal'
    - 'Insufficient data'
    """
    if not daily_evals or len(daily_evals) == 0:
        return (
            "Insufficient data",
            "Meteorological forecast data is unavailable to determine treatment window.",
            {"has_ideal_day": False, "ideal_day_name": "N/A", "day_number": 0}
        )

    if is_healthy or current_severity_pct <= 0.0:
        return (
            "No immediate treatment signal",
            "Crop specimen exhibits healthy fruit skin. Environmental conditions pose no immediate threat.",
            {"has_ideal_day": False, "ideal_day_name": "None Needed", "day_number": 0}
        )

    high_risk_days = [i for i, d in enumerate(daily_evals) if d["favorability"] == "High Risk"]
    mod_risk_days = [i for i, d in enumerate(daily_evals) if d["favorability"] == "Moderate Risk"]

    # Rule 1: High current severity (>= 25%) or Day 1 is High Risk -> Consider treatment now
    if current_severity_pct >= 25.0 or (len(high_risk_days) > 0 and high_risk_days[0] == 0):
        return (
            "Consider treatment now",
            f"Measured infection severity is {current_severity_pct}% or immediate weather is high risk. Prompt intervention is recommended to halt pathogen spread.",
            {"has_ideal_day": True, "ideal_day_name": daily_evals[0]["day_name"], "day_number": 1}
        )

    # Rule 2: High risk approaching in 1-3 days -> Treatment window approaching
    if len(high_risk_days) > 0 and high_risk_days[0] > 0:
        target_idx = high_risk_days[0] - 1
        ideal_day = daily_evals[target_idx]
        event_day = daily_evals[high_risk_days[0]]
        return (
            "Treatment window approaching",
            f"High environmental risk is expected on {event_day['day_name']}. The optimal treatment window is {ideal_day['day_name']} (Day {target_idx+1}) before rainfall/moisture onset.",
            {"has_ideal_day": True, "ideal_day_name": ideal_day["day_name"], "day_number": target_idx + 1}
        )

    # Rule 3: Moderate risk throughout -> Monitor closely
    if len(mod_risk_days) >= 2 or current_severity_pct >= 10.0:
        return (
            "Monitor closely",
            f"Current severity is {current_severity_pct}% with moderate environmental favorability. Perform regular orchard scouting and prepare spray equipment.",
            {"has_ideal_day": True, "ideal_day_name": daily_evals[0]["day_name"], "day_number": 1}
        )

    # Rule 4: Low risk throughout -> No immediate treatment signal
    return (
        "No immediate treatment signal",
        "Upcoming 7-day weather parameters suppress spore germination. Maintain routine cultural management.",
        {"has_ideal_day": False, "ideal_day_name": "Routine Monitoring", "day_number": 0}
    )

def calculate_disease_escalation_risk(
    fruit: str,
    disease: str,
    current_severity_pct: float,
    weather_daily: list
) -> dict:
    """
    Calculates 7-day Environmental Risk Forecast, Expanded Multi-Action Treatment Plan, & Explainable Factors.
    """
    raw_disease = disease.replace(" ", "_")
    is_healthy = (raw_disease.lower() == "healthy") or (current_severity_pct <= 0.0)

    fruit_rules = EPIDEMIOLOGICAL_THRESHOLDS.get(fruit, {})
    rules = fruit_rules.get(raw_disease)
    
    if not rules:
        rules = {
            "pathogen": f"{disease} pathogen",
            "spore_type": "Fungal spores",
            "temp_opt_min": 18.0, "temp_opt_max": 32.0,
            "humidity_min": 75.0, "rain_required": True,
            "weight": 1.3
        }

    daily_evals = []
    total_score = 0.0
    high_risk_count = 0

    for d in weather_daily[:7]:
        eval_res = evaluate_daily_microclimate(d, rules)
        daily_evals.append({
            "date": d.get("date"),
            "day_name": d.get("day_name"),
            "temp_max": d.get("temp_max"),
            "temp_min": d.get("temp_min"),
            "temp_avg": d.get("temp_avg"),
            "humidity": d.get("humidity"),
            "precipitation": d.get("precipitation_sum"),
            "weather_desc": d.get("weather_desc"),
            "favorability": eval_res["status"],
            "score": eval_res["score"],
            "reasons": eval_res["reasons"]
        })
        total_score += eval_res["score"]
        if eval_res["status"] == "High Risk":
            high_risk_count += 1

    avg_score = total_score / max(1, len(daily_evals))
    pathogen_weight = rules["weight"]

    outcome_title, outcome_exp, ideal_info = determine_treatment_window(
        is_healthy=is_healthy,
        current_severity_pct=current_severity_pct,
        daily_evals=daily_evals
    )

    daily_risk_trend = []
    for i, dev in enumerate(daily_evals):
        daily_risk_trend.append({
            "day_number": i + 1,
            "date": dev["date"],
            "day_name": dev["day_name"],
            "temp": f"{dev['temp_min']}°C - {dev['temp_max']}°C",
            "humidity": f"{dev['humidity']}%",
            "precipitation": f"{dev['precipitation']} mm",
            "environmental_risk_score": dev["score"],
            "risk_category": dev["favorability"],
            "explanation": " ".join(dev["reasons"])
        })

    # Overall Risk Category
    if is_healthy:
        overall_risk_cat = "Low Environmental Risk"
        risk_index = 10.0
    elif avg_score >= 70.0 or high_risk_count >= 3:
        overall_risk_cat = "High Environmental Risk"
        risk_index = min(98.0, round(avg_score * pathogen_weight * 0.8, 1))
    elif avg_score >= 45.0 or high_risk_count >= 1:
        overall_risk_cat = "Moderate Environmental Risk"
        risk_index = round(avg_score * 0.9, 1)
    else:
        overall_risk_cat = "Low Environmental Risk"
        risk_index = round(avg_score * 0.7, 1)

    # Explainable Risk Factors Breakdown
    curr_weather = weather_daily[0] if weather_daily else {}
    avg_temp = curr_weather.get("temp_avg", 25.0)
    curr_hum = curr_weather.get("humidity", 65.0)
    curr_rain = curr_weather.get("precipitation_sum", 0.0)

    explainable_factors = [
        {
            "factor": "Diagnosed Pathology",
            "measured_value": f"{fruit} - {disease}",
            "impact": f"Pathogen ({rules['pathogen']}) has optimal growth window at {rules['temp_opt_min']}°C - {rules['temp_opt_max']}°C.",
            "status": "High" if not is_healthy else "Minimal"
        },
        {
            "factor": "Measured Surface Severity",
            "measured_value": f"{current_severity_pct}% (Image Analysis)",
            "impact": "Higher current lesion coverage increases spore reservoir available for microclimate escalation.",
            "status": "High" if current_severity_pct >= 25.0 else ("Moderate" if current_severity_pct >= 10.0 else "Low")
        },
        {
            "factor": "Ambient Temperature",
            "measured_value": f"{avg_temp}°C",
            "impact": "In optimal range" if rules["temp_opt_min"] <= avg_temp <= rules["temp_opt_max"] else "Outside optimal range",
            "status": "High" if rules["temp_opt_min"] <= avg_temp <= rules["temp_opt_max"] else "Low"
        },
        {
            "factor": "Relative Humidity",
            "measured_value": f"{curr_hum}%",
            "impact": f"Germination threshold is ≥{rules['humidity_min']}%.",
            "status": "High" if curr_hum >= rules["humidity_min"] else "Low"
        },
        {
            "factor": "Precipitation & Splash",
            "measured_value": f"{curr_rain} mm",
            "impact": "Triggers water-splash spore transport across fruit surface." if curr_rain > 0.0 else "Dry conditions limit water-splash spread.",
            "status": "High" if curr_rain > 0.5 else "Low"
        }
    ]

    # Detailed Treatment & Agricultural Advisory Recommendations
    fruit_treatments = TREATMENT_DATABASE.get(fruit, {})
    treatment_info = fruit_treatments.get(raw_disease, {})
    if not treatment_info:
        treatment_info = {
            "immediate_action": "Inspect orchard trees and prune out visibly blighted twigs or necrotic fruits.",
            "treatment": "Apply protective Copper Hydroxide (2.0g/L) or broad-spectrum Mancozeb (2.5g/L) at 14-day intervals.",
            "prevention": "Ensure good sunlight penetration and orchard floor sanitation. Avoid overhead sprinkler wetting.",
            "monitoring": "Scout fruit rinds and leaves weekly for new lesion development."
        }

    # Enhanced multi-action recommendations
    enhanced_treatments = {
        "immediate_action": treatment_info.get("immediate_action"),
        "chemical_control": treatment_info.get("treatment"),
        "organic_biocontrol": treatment_info.get("organic_biocontrol") or (
            "Spray Trichoderma harzianum @ 5g/L or cold-pressed Neem Oil (10,000 ppm) @ 3.0 ml/L with liquid spreader."
            if not is_healthy else "Apply bio-fertilizer mycorrhizal inoculation to enhance natural root immunity."
        ),
        "cultural_practices": treatment_info.get("prevention"),
        "monitoring_protocol": treatment_info.get("monitoring"),
        "spray_timing_guide": (
            f"Apply sprays in early morning (6:00-9:00 AM) or late evening (4:30-6:30 PM) when wind speed is < 10 km/h and temperature is below 30°C."
            if not is_healthy else "Maintain routine seasonal orchard inspection."
        ),
        "safety_dosage_warning": (
            "Always wear personal protective equipment (PPE) including chemical mask and nitrile gloves. Observe minimum 14-day Pre-Harvest Interval (PHI)."
            if not is_healthy else "No chemical safety restrictions apply."
        )
    }

    return {
        "status": "success",
        "fruit": fruit,
        "disease": disease,
        "pathogen_name": rules["pathogen"],
        "spore_type": rules["spore_type"],
        "is_healthy": is_healthy,
        "measured_severity_pct": current_severity_pct,
        "overall_risk_category": overall_risk_cat,
        "environmental_risk_index": risk_index,
        "treatment_window": outcome_title,
        "treatment_window_explanation": outcome_exp,
        "ideal_treatment_day": ideal_info,
        "daily_risk_forecast": daily_risk_trend,
        "explainable_risk_factors": explainable_factors,
        "treatment_advisory": enhanced_treatments
    }
