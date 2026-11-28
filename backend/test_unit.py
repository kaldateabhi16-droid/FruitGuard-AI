from services.disease_forecast import calculate_disease_escalation_risk

sample_weather = [
    {'date': '2026-09-27', 'day_name': 'Sunday', 'temp_max': 28.0, 'temp_min': 18.0, 'temp_avg': 23.0, 'humidity': 85.0, 'precipitation_sum': 4.5, 'rain_probability': 80, 'weather_desc': 'Rainy'},
    {'date': '2026-09-28', 'day_name': 'Monday', 'temp_max': 27.0, 'temp_min': 17.0, 'temp_avg': 22.0, 'humidity': 82.0, 'precipitation_sum': 1.2, 'rain_probability': 65, 'weather_desc': 'Light Rain'},
    {'date': '2026-09-29', 'day_name': 'Tuesday', 'temp_max': 29.0, 'temp_min': 19.0, 'temp_avg': 24.0, 'humidity': 78.0, 'precipitation_sum': 0.0, 'rain_probability': 20, 'weather_desc': 'Partly Cloudy'},
    {'date': '2026-09-30', 'day_name': 'Wednesday', 'temp_max': 30.0, 'temp_min': 20.0, 'temp_avg': 25.0, 'humidity': 70.0, 'precipitation_sum': 0.0, 'rain_probability': 10, 'weather_desc': 'Clear'},
    {'date': '2026-10-01', 'day_name': 'Thursday', 'temp_max': 31.0, 'temp_min': 21.0, 'temp_avg': 26.0, 'humidity': 68.0, 'precipitation_sum': 0.0, 'rain_probability': 10, 'weather_desc': 'Clear'},
    {'date': '2026-10-02', 'day_name': 'Friday', 'temp_max': 30.0, 'temp_min': 20.0, 'temp_avg': 25.0, 'humidity': 65.0, 'precipitation_sum': 0.0, 'rain_probability': 10, 'weather_desc': 'Clear'},
    {'date': '2026-10-03', 'day_name': 'Saturday', 'temp_max': 29.0, 'temp_min': 19.0, 'temp_avg': 24.0, 'humidity': 62.0, 'precipitation_sum': 0.0, 'rain_probability': 10, 'weather_desc': 'Clear'},
]

res = calculate_disease_escalation_risk(fruit='Apple', disease='Scab', current_severity_pct=15.0, weather_daily=sample_weather)
print('Treatment Window:', res['treatment_window'])
print('Ideal Day:', res['ideal_treatment_day'])
print('Risk Category:', res['overall_risk_category'])
print('Factors Count:', len(res['explainable_risk_factors']))
print('Daily Items Count:', len(res['daily_risk_forecast']))
print('SUCCESS')
