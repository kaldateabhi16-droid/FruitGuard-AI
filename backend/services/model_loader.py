import os
import tensorflow as tf

MODELS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "models")

FRUIT_CLASSES = [
    "Apple",
    "Guava",
    "Mango",
    "Orange",
    "Papaya",
    "Pomegranate"
]

# Alphabetically aligned class labels matching Keras dataset loader output tensors
DISEASE_CLASSES = {
    "Apple": [
        "Blotch",
        "Healthy",
        "Rot",
        "Scab"
    ],
    "Guava": [
        "Anthracnose",
        "Fruitfly",
        "Healthy"
    ],
    "Mango": [
        "Alternaria",
        "Anthracnose",
        "Black_Mould_Rot",
        "Healthy",
        "Stem_and_Rot"
    ],
    "Orange": [
        "Black_Spot",
        "Canker",
        "Greening",
        "Healthy",
        "Scab"
    ],
    "Papaya": [
        "Anthracnose",
        "Black_Spot",
        "Healthy",
        "Phytophthora",
        "Powdery_Mildew",
        "Ring_Spot"
    ],
    "Pomegranate": [
        "Alternaria",
        "Anthracnose",
        "Bacterial_Blight",
        "Cercospora",
        "Healthy"
    ]
}

class ModelManager:
    _instance = None
    _models = {}

    @classmethod
    def get_instance(cls):
        if cls._instance is None:
            cls._instance = cls()
            cls._instance.load_all_models()
        return cls._instance

    def load_all_models(self):
        print("[ML Model Manager] Loading all 8 Keras models into memory...")
        model_paths = {
            "fruit_or_not": os.path.join(MODELS_DIR, "fruit_or_not.keras"),
            "fruit_classifier": os.path.join(MODELS_DIR, "fruit_classifier.keras"),
            "Apple": os.path.join(MODELS_DIR, "apple_disease.keras"),
            "Guava": os.path.join(MODELS_DIR, "guava_disease.keras"),
            "Mango": os.path.join(MODELS_DIR, "mango_disease.keras"),
            "Orange": os.path.join(MODELS_DIR, "orange_disease.keras"),
            "Papaya": os.path.join(MODELS_DIR, "papaya_disease.keras"),
            "Pomegranate": os.path.join(MODELS_DIR, "pomegranate_disease.keras")
        }

        for key, path in model_paths.items():
            if os.path.exists(path):
                try:
                    self._models[key] = tf.keras.models.load_model(path)
                    print(f"  [OK] Loaded model: {key} from {os.path.basename(path)}")
                except Exception as e:
                    print(f"  [ERR] Error loading {key}: {e}")
            else:
                print(f"  [ERR] Model file missing: {path}")
        print("[ML Model Manager] All models loaded successfully.")

    def get_model(self, key: str):
        return self._models.get(key)
