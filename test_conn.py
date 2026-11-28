import urllib.request
import json

try:
    req = urllib.request.urlopen("http://127.0.0.1:8000/api/weather/current", timeout=5)
    print("Backend HTTP Status:", req.status)
    data = json.loads(req.read().decode())
    print("Backend Data Location:", data.get("current", {}).get("location_name"))
except Exception as e:
    print("Backend Error:", e)

try:
    req2 = urllib.request.urlopen("http://127.0.0.1:5173/", timeout=5)
    print("Frontend HTTP Status:", req2.status)
except Exception as e:
    print("Frontend Error:", e)
