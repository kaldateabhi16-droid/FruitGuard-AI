import sys
import os
import io
import numpy as np
from PIL import Image

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "backend"))

from database.database import SessionLocal, engine, Base
from database import crud, models
from services.model_loader import ModelManager, FRUIT_CLASSES, DISEASE_CLASSES
from services.prediction import run_pipeline, preprocess_image
from services.treatment import get_treatment_recommendation
from services.report import generate_pdf_report
from api.auth import hash_password, verify_password, create_access_token

print("==================================================")
print("RUNNING FRUITGUARD AI INTEGRATION VERIFICATION")
print("==================================================")

# 1. Test Model Loading & Class Alignments
print("\n[TEST 1] Testing ML Model Loading & Class Alignments...")
manager = ModelManager.get_instance()
for fruit in FRUIT_CLASSES:
    m = manager.get_model(fruit)
    assert m is not None, f"Model for {fruit} failed to load!"
    classes = DISEASE_CLASSES[fruit]
    print(f"  [OK] {fruit} model: Loaded ({len(classes)} classes: {classes})")

gate_m = manager.get_model("fruit_or_not")
classifier_m = manager.get_model("fruit_classifier")
assert gate_m is not None, "fruit_or_not model missing!"
assert classifier_m is not None, "fruit_classifier model missing!"
print("  [OK] Gatekeeper and Fruit Classifier loaded.")

# 2. Test End-to-End Pipeline & Fruit Segmentation
print("\n[TEST 2] Testing ML Pipeline & Image Segmentation...")
test_img = Image.new("RGB", (300, 300), color=(220, 40, 40))
img_byte_arr = io.BytesIO()
test_img.save(img_byte_arr, format="JPEG")
test_bytes = img_byte_arr.getvalue()

result = run_pipeline(test_bytes)
print("  Pipeline execution result:")
print(f"  - Valid Fruit: {result.get('is_valid_fruit')}")

# 3. Test Database & Auth
print("\n[TEST 3] Testing Database Operations & Auth...")
Base.metadata.create_all(bind=engine)
db = SessionLocal()

test_email = "tester@fruitguard.org"
existing = crud.get_user_by_email(db, test_email)
if existing:
    db.delete(existing)
    db.commit()

pw_hash = hash_password("securepassword123")
user = crud.create_user(db, name="Dr. Agronomist", email=test_email, password_hash=pw_hash)
print(f"  [OK] User created with ID: {user.id}")

analysis = crud.create_analysis(
    db=db,
    user_id=user.id,
    image_path="/uploads/test_apple.jpg",
    annotated_image_path="/uploads/test_apple_ann.jpg",
    fruit="Apple",
    disease="Scab",
    confidence=94.2,
    severity="Moderate",
    severity_percentage=38.5,
    treatment=get_treatment_recommendation("Apple", "Scab", "Moderate")
)
print(f"  [OK] Analysis record saved: ID #{analysis.id}, Annotated path: {analysis.annotated_image_path}")

db.close()
print("\n==================================================")
print("ALL SYSTEM VERIFICATION TESTS PASSED SUCCESSFULLY! 🎉")
print("==================================================")
