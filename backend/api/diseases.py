from fastapi import APIRouter
from services.treatment import TREATMENT_DATABASE

router = APIRouter(prefix="/api", tags=["Diseases"])

SYMPTOMS_DATABASE = {
    "Apple": {
        "Healthy": "Flesh is firm, skin is uniform and unblemished, free from discolored spots or fungal growth.",
        "Blotch": "Dark, olive-green to black irregular star-shaped or feathery blotches on fruit surface; twigs develop small cankers.",
        "Rot": "Rapidly expanding circular brown water-soaked soft lesions, often covered with concentric rings of fungal fruiting bodies.",
        "Scab": "Velvety olive-green to dark brown spots on leaves and fruit that become corky, cracked, and misshapen."
    },
    "Guava": {
        "Healthy": "Vibrant skin, firm texture, clean peel free from punctures or necrotic sunken spots.",
        "Anthracnose": "Small circular brownish sunken necrotic spots that coalesce into larger lesions, often producing pinkish spore slimy masses in wet conditions.",
        "Fruitfly": "Minute oviposition puncture wounds on fruit surface, followed by localized soft rotting, larval tunneling, and premature drop."
    },
    "Mango": {
        "Healthy": "Smooth glossy peel, intact pedicel, uniform natural coloration with no black blemishes or rot.",
        "Anthracnose": "Irregular black necrotic tear-stains, circular sunken spots that coalesce, blossom blight, and leaf anthracnose.",
        "Alternaria": "Small circular brown spots surrounded by a dark brown margin developing around the fruit lenticels during ripening.",
        "Black_Mould_Rot": "Soft watery decay with prominent sooty black powdery fungal growth covering wounds or stem ends.",
        "Stem_and_Rot": "Dark brown to black discoloration originating around the stem pedicel and moving down through the fruit flesh."
    },
    "Orange": {
        "Healthy": "Pristine peel texture, bright citrus rind, no corky lesions, pustules, or asymmetrical leaf yellowing.",
        "Black_Spot": "Round sunken spots with gray-white centers and pronounced black borders dotted with tiny pycnidia.",
        "Canker": "Raised corky blister-like pustules with oily or water-soaked margins, surrounded by prominent yellow chlorotic halos.",
        "Greening": "Asymmetrical leaf blotchy mottle, small lopsided bitter fruits that remain green at the bottom and contain aborted seeds.",
        "Scab": "Wart-like, corky elevated conical projections or crusty scabs on the peel and young foliage."
    },
    "Papaya": {
        "Healthy": "Even green to yellow ripening, smooth firm surface without water-soaked rings or powdery mold.",
        "Anthracnose": "Small round water-soaked spots that become sunken and brown, forming concentric rings with salmon-colored spore deposits.",
        "Black_Spot": "Numerous small circular black raised spots on outer rind and petioles that detract from cosmetic quality.",
        "Phytophthora": "Water-soaked lesions covered by dense white mold; causes root rot, trunk decay, and severe fruit drop.",
        "Powdery_Mildew": "White talcum-powder-like fungal patches on leaf undersides and young developing fruit rinds.",
        "Ring_Spot": "Prominent dark green water-soaked rings and concentric C-shaped patterns on fruits with severe leaf distortion."
    },
    "Pomegranate": {
        "Healthy": "Deep ruby or golden skin, smooth tough pericarp, no angular necrotic cracking or nodal blights.",
        "Alternaria": "Dark reddish-brown to black spots near the calyx, expanding into rotting irregular patches under humid conditions.",
        "Anthracnose": "Circular sunken spots with dark margins that crack open as the fruit expands on the tree.",
        "Bacterial_Blight": "Dark oily water-soaked spots on leaves and fruit that develop characteristic 'L' or 'Y' shaped cracks with bacterial ooze.",
        "Cercospora": "Numerous small circular blackish spots with yellow halos scattered over fruit surface and leaf margins."
    }
}

@router.get("/diseases")
def get_disease_knowledge():
    catalog = {}
    for fruit, diseases in TREATMENT_DATABASE.items():
        catalog[fruit] = []
        for disease_name, info in diseases.items():
            symptom = SYMPTOMS_DATABASE.get(fruit, {}).get(disease_name, "Visual lesions and discoloration on fruit surface.")
            catalog[fruit].append({
                "name": disease_name.replace("_", " "),
                "raw_name": disease_name,
                "is_healthy": (disease_name.lower() == "healthy"),
                "symptoms": symptom,
                "immediate_action": info["immediate_action"],
                "treatment": info["treatment"],
                "prevention": info["prevention"],
                "monitoring": info["monitoring"]
            })
    return catalog
