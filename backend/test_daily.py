import urllib.request, json
url = "http://localhost:8000/api/weather/forecast?fruit=Apple&disease=Scab&severity=14.5&city=Shimla"
resp = urllib.request.urlopen(url)
data = json.loads(resp.read().decode())["disease_risk_assessment"]
print("=== TEST FORECAST OUTPUT ===")
print("Urgency:", data["ideal_treatment_window"]["urgency_status"])
print("Ideal Day:", data["ideal_treatment_window"]["ideal_day_name"])
print("Reason:", data["ideal_treatment_window"]["reason"])
print("Expert Advisory:", data["fruitguard_expert_advisory"])
print("Per-Day Progression:")
for d in data["daily_severity_progression"]:
    star = "[IDEAL DAY TO TREAT]" if d["is_ideal_treatment_day"] else ""
    print(f"  Day {d['day_number']} ({d['day_name']}): Favorability={d['favorability']}, Growth=+{d['daily_growth_pct']}%, Total={d['cumulative_severity_pct']}% ({d['severity_level']}) {star}")
