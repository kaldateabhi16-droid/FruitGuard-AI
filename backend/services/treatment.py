# Comprehensive Agricultural Advisory & Integrated Pest Management (IPM) Knowledge Repository

TREATMENT_DATABASE = {
    "Apple": {
        "Healthy": {
            "immediate_action": "No chemical intervention needed. Specimen exhibits pristine crop health.",
            "treatment": "Maintain balanced fertigation: Nitrogen, Phosphorus, Potassium (NPK 10:10:10) along with foliar Calcium Chloride (0.3%) sprays to enhance peel cell wall rigidity.",
            "prevention": "Ensure optimal central-leader tree canopy pruning to maximize sunlight penetration and airflow. Apply winter dormant spray (Horticultural mineral oil @ 20 ml/L) to suffocate overwintering insect eggs.",
            "monitoring": "Conduct weekly visual scouting across orchard foliage for early leaf miner, aphid, or Venturia spore presence."
        },
        "Blotch": {
            "immediate_action": "Prune out dead twigs, spur wood, and visible bark cankers that harbor Phyllosticta solitaria fungal spores.",
            "treatment": "Spray Captan 50% WP @ 2.5g/L or Mancozeb 75% WP @ 2.0g/L starting at petal fall through 4-5 cover sprays at 12-day intervals. For organic orchards, apply Copper Hydroxide @ 2.0g/L.",
            "prevention": "Remove alternate wild host plants (e.g., wild crabapple) within 200 meters. Plant resistant cultivars such as Liberty or Enterprise.",
            "monitoring": "Scout fruit surfaces bi-weekly from mid-spring for small olive-green or dark irregular blotches with feathery margins."
        },
        "Rot": {
            "immediate_action": "CRITICAL: Immediately pick and destroy all mummified apples, fallen decayed fruits, and diseased fruit clusters from the orchard floor.",
            "treatment": "Apply targeted systemic fungicides: Difenoconazole 25% EC @ 0.5 ml/L or Fludioxonil @ 1.0g/L. Dip post-harvest fruits in certified Pyrimethanil solution before cold storage.",
            "prevention": "Prevent harvest injuries and insect punctures. Spray Calcium Nitrate @ 5g/L 3 weeks pre-harvest to prevent bitter rot breakdown.",
            "monitoring": "Inspect ripening fruit clusters twice weekly for expanding soft brown water-soaked lesions or concentric fungal spore rings."
        },
        "Scab": {
            "immediate_action": "Rake, shred, or disc under fallen autumn leaves to eliminate overwintering Venturia inaequalis perithecia.",
            "treatment": "Spray preventive Liquid Copper @ 3.0 ml/L at green tip stage. At petal fall, apply Difenoconazole 25% EC @ 0.5 ml/L or Myclobutanil 10% WP @ 0.4g/L in rotation with Mancozeb.",
            "prevention": "Prune dense inner canopy branches to accelerate leaf drying. Maintain tree spacing & avoid overhead sprinkler irrigation.",
            "monitoring": "Track leaf wetness hours and temperature; inspect young leaves and fruit rinds for velvety olive-green to black scabby spots."
        }
    },
    "Guava": {
        "Healthy": {
            "immediate_action": "Fruit exhibits pristine health. Continue standard orchard maintenance.",
            "treatment": "Apply foliar micronutrient spray containing Zinc Sulfate (0.5%), Boric Acid (0.2%), and Magnesium Sulfate (0.5%) during active vegetative growth.",
            "prevention": "Prune interior crisscross shoots post-harvest to maintain open canopy structure for light and air circulation.",
            "monitoring": "Inspect trees bi-weekly for fruit fly oviposition marks or mealybug colonies."
        },
        "Anthracnose": {
            "immediate_action": "Prune and burn infected dead twigs, withered blossoms, and mummified guava fruits.",
            "treatment": "Spray Copper Oxychloride 50% WP @ 3.0g/L or Carbendazim 50% WP @ 1.0g/L at 14-day intervals during rainy weather. Bio-control: Drench soil with Trichoderma viride @ 5g/L.",
            "prevention": "Avoid overhead sprinkler irrigation that splashes fungal conidia onto developing fruits. Maintain wider tree spacing (5x5m).",
            "monitoring": "Scout young shoots and developing fruits for dark circular sunken necrotic spots with pinkish spore masses."
        },
        "Fruitfly": {
            "immediate_action": "Install Methyl Eugenol Pheromone Traps @ 8-10 traps per acre to attract and eliminate male Bactrocera fruit flies.",
            "treatment": "Apply GF-120 NF Naturalyte Fruit Fly Bait (Spinosad 0.02%) or Protein Hydrolysate (20 ml) + Malathion 50% EC (2 ml) per liter of water as canopy spot sprays.",
            "prevention": "Bag individual guava fruits with micro-perforated polypropylene bags when fruits reach marble size. Collect and bury all dropped fruit at least 2 feet deep.",
            "monitoring": "Inspect traps weekly and check fruit skins for tiny puncture marks, oviposition depression holes, and premature localized yellowing."
        }
    },
    "Mango": {
        "Healthy": {
            "immediate_action": "Canopy and fruit display optimal vigor. Preserve natural beneficial predators.",
            "treatment": "Apply Soil NPK (1:1:2 ratio) along with organic neem cake @ 5 kg per tree prior to flowering; maintain drip irrigation during fruit expansion.",
            "prevention": "Paint tree trunks with Bordeaux paste (10%) up to 1 meter from soil to suppress soil-borne fungal pathogens.",
            "monitoring": "Routine weekly scouting for mango hopper (Idioscopus spp.) or powdery mildew during flowering."
        },
        "Anthracnose": {
            "immediate_action": "Remove affected panicles, blighted twigs, and fallen leaves immediately to lower inoculum load.",
            "treatment": "Spray Azoxystrobin 23% SC @ 1.0 ml/L or Chlorothalonil 75% WP @ 2.0g/L before flower opening and repeat post-fruit set at 14-day intervals. Organic: Spray Neem Oil 10,000 ppm @ 3 ml/L.",
            "prevention": "Perform post-harvest hot water treatment of mangoes at 52°C for 5 minutes to suppress latent Colletotrichum infections during transit.",
            "monitoring": "Check blossoms, young leaves, and fruit shoulder regions for tear-stain necrotic streaks and black sunken spots."
        },
        "Alternaria": {
            "immediate_action": "Prune congested inner branches to lower intra-canopy humidity and facilitate air movement.",
            "treatment": "Apply Mancozeb 75% WP @ 2.5g/L or Iprodione 50% WP @ 2.0g/L at initial symptom appearance.",
            "prevention": "Avoid mechanical skin abrasions during harvest and weeding operations. Maintain adequate soil calcium nutrition.",
            "monitoring": "Inspect mature fruits for circular dark brown to black lesions with distinct margins around lenticels."
        },
        "Black_Mould_Rot": {
            "immediate_action": "Isolate affected fruit immediately. Disinfect harvesting shears and transport crates with 1% sodium hypochlorite solution.",
            "treatment": "Spray bio-fungicide Trichoderma harzianum @ 5g/L or apply certified post-harvest protective food-grade wax coatings.",
            "prevention": "Handle mangoes with cotton gloves during harvest to prevent skin cuts. Store fruit in clean, ventilated cool rooms (12-13°C).",
            "monitoring": "Examine stem ends and harvest skin punctures for dark, sooty, powdery black fungal sporulation."
        },
        "Stem_and_Rot": {
            "immediate_action": "Clip mangoes with a 1-2 cm pedicel intact rather than snapping them off, preventing stem-end pathogen entry.",
            "treatment": "Spray pre-harvest Prochloraz 45% EC @ 1.0 ml/L 2 weeks prior to harvest. Dip harvested fruits in warm Carbendazim (0.1%) solution.",
            "prevention": "De-sap harvested mangoes upside down on specialized desapping racks to prevent stem latex burn.",
            "monitoring": "Examine stem-end area during ripening stage for dark brown water-soaked rot spreading downward."
        }
    },
    "Orange": {
        "Healthy": {
            "immediate_action": "Citrus canopy is healthy and flourishing. Maintain balanced fertigation.",
            "treatment": "Apply foliar micronutrient spray containing Zinc Sulfate (0.5%), Manganese Sulfate (0.2%), and Ferrous Sulfate (0.2%) during fresh flush growth.",
            "prevention": "Ensure field drainage to prevent Phytophthora root rot. Maintain weed-free tree basins.",
            "monitoring": "Bi-weekly scouting for Asian citrus psyllids, leafminers, and aphids."
        },
        "Black_Spot": {
            "immediate_action": "Rake and burn fallen citrus leaves or apply 0.5% urea spray on orchard floor to accelerate leaf decomposition.",
            "treatment": "Apply Copper Hydroxide @ 2.0g/L or Pyraclostrobin 20% WG @ 0.5g/L starting at petal fall through mid-summer at 21-day intervals.",
            "prevention": "Do not transport infected fruit or propagation budwood between groves. Prune lower canopy skirts to 1 meter above ground.",
            "monitoring": "Scout rinds for small round sunken spots with gray centers and black pycnidia dots surrounded by a reddish ring."
        },
        "Canker": {
            "immediate_action": "Prune out canker-infected twigs during dry weather and sanitize pruning tools with 70% isopropyl alcohol between cuts.",
            "treatment": "Apply Streptomycin Sulfate (90%) + Tetracycline Hydrochloride (10%) @ 0.5g/L combined with Copper Hydroxide @ 2.0g/L at 14-day intervals.",
            "prevention": "Plant fast-growing windbreak trees (e.g., Casuarina) around citrus grove to minimize windblown rain dissemination.",
            "monitoring": "Inspect leaves, twigs, and fruit rinds for raised corky crater-like pustules with oily water-soaked yellow halos."
        },
        "Greening": {
            "immediate_action": "Rigorously control Asian Citrus Psyllids (Diaphorina citri), the insect vector of Candidatus Liberibacter.",
            "treatment": "Apply systemic insecticides: Imidacloprid 17.8% SL @ 0.5 ml/L or Thiamethoxam 25% WG @ 0.3g/L. Drench soil with bio-fertilizers and foliar nutritional cocktails.",
            "prevention": "Plant certified disease-free grafted budwood from certified screenhouse nurseries. Rogue out severely declining trees.",
            "monitoring": "Scout for asymmetrical yellow mottling on leaves, vein corking, lopsided bitter fruit, and dark aborted seeds."
        },
        "Scab": {
            "immediate_action": "Prune dense canopies to maximize sunlight and airflow throughout the tree center.",
            "treatment": "Apply Copper Oxychloride @ 3.0g/L or Azoxystrobin @ 1.0 ml/L at 2/3 petal fall and repeat 3 weeks later under rainy conditions.",
            "prevention": "Avoid overhead sprinkler irrigation. Ensure nursery stock is completely disease-free.",
            "monitoring": "Inspect young leaves and developing fruitlets for corky, conical, wart-like raised projections."
        }
    },
    "Papaya": {
        "Healthy": {
            "immediate_action": "Papaya plant exhibits normal growth and clean fruit set.",
            "treatment": "Maintain regular weekly drip irrigation without waterlogging the root zone.",
            "prevention": "Mulch soil around plants with organic straw to conserve moisture and suppress weeds.",
            "monitoring": "Scout weekly for aphid activity and whitefly presence on leaf undersides."
        },
        "Anthracnose": {
            "immediate_action": "Harvest mature fruits promptly; remove overripe or infected fruits from the orchard floor.",
            "treatment": "Spray Mancozeb 75% WP @ 2.5g/L or Carbendazim 50% WP @ 1.0g/L targeting the fruit column at 14-day intervals.",
            "prevention": "Wash harvested fruits in hot water (48°C for 20 minutes) and wrap individually in clean protective paper sleeves.",
            "monitoring": "Inspect fruit surface for circular, water-soaked spots that enlarge and become sunken with salmon-pink spore masses."
        },
        "Black_Spot": {
            "immediate_action": "Prune severely spotted older bottom leaves and burn or bury them outside the orchard.",
            "treatment": "Apply protectant contact fungicides such as Chlorothalonil 75% WP @ 2.0g/L or Mancozeb @ 2.5g/L before monsoon showers.",
            "prevention": "Space papaya trees at least 2.5 x 2.5 meters apart to promote good air movement.",
            "monitoring": "Scout upper leaf surfaces and fruit rinds for tiny dark brown to black circular raised spots."
        },
        "Phytophthora": {
            "immediate_action": "Improve field drainage immediately. Create raised planting beds (30 cm high) to prevent water stagnation.",
            "treatment": "Drench root zone and spray stem bases with Metalaxyl 8% + Mancozeb 64% WP (Ridomil Gold) @ 2.5g/L or Potassium Phosphonate @ 3.0 ml/L.",
            "prevention": "Avoid injuring tree collar regions during weeding. Practice crop rotation with non-host crops like corn.",
            "monitoring": "Check tree collars and fruits for water-soaked dark lesions, white mycelial growth, and premature fruit drop."
        },
        "Powdery_Mildew": {
            "immediate_action": "Remove heavily infested lower leaves to improve canopy microclimate.",
            "treatment": "Apply Wettable Sulfur 80% WP @ 3.0g/L or systemic Hexaconazole 5% EC @ 1.0 ml/L at initial symptom appearance.",
            "prevention": "Ensure adequate tree spacing and avoid excessive nitrogenous fertilizers that encourage soft succulent tissue.",
            "monitoring": "Scout underside of leaves and fruit surfaces for white powdery fungal patches and yellowish discoloration."
        },
        "Ring_Spot": {
            "immediate_action": "Rogue out (uproot and incinerate) infected papaya trees immediately to prevent viral spread (PRSV) to surrounding trees.",
            "treatment": "Control aphid vectors using Neem Oil 10,000 ppm @ 3.0 ml/L or Dimethoate 30% EC @ 1.5 ml/L. Apply reflective silver plastic mulch.",
            "prevention": "Plant PRSV-tolerant or genetically resistant papaya varieties. Grow border barrier crops (maize/sorghum) around orchard.",
            "monitoring": "Look for distinct dark green ring-like concentric spots on fruits, vein-clearing on leaves, and shoe-string leaf distortion."
        }
    },
    "Pomegranate": {
        "Healthy": {
            "immediate_action": "Trees and fruit rinds are clean and vibrant.",
            "treatment": "Maintain regular drip irrigation and apply Potassium Nitrate (13:0:45 @ 5g/L) foliar sprays during fruit development.",
            "prevention": "Keep orchard clean of fallen leaves and pruned twigs. Paint tree trunks with 10% Bordeaux paste.",
            "monitoring": "Inspect arils and rinds weekly for stem borer exit holes or aphid colonies."
        },
        "Alternaria": {
            "immediate_action": "Collect and destroy dropped or diseased pomegranate fruits.",
            "treatment": "Spray Mancozeb 75% WP @ 2.5g/L or Difenoconazole 25% EC @ 0.5 ml/L during flowering and initial fruit development.",
            "prevention": "Avoid overhead watering. Maintain proper tree spacing and open center pruning.",
            "monitoring": "Inspect calyx cups and fruit skin for reddish-brown to black spots that expand into irregular patches."
        },
        "Anthracnose": {
            "immediate_action": "Prune dead twigs and remove infected fruits during winter resting stage.",
            "treatment": "Apply Copper Oxychloride 50% WP @ 3.0g/L or Carbendazim 50% WP @ 1.0g/L at 15-day intervals during warm humid weather.",
            "prevention": "Ensure good field drainage and spray preventive copper formulations prior to monsoon onset.",
            "monitoring": "Scout fruit surfaces for small circular sunken dark brown spots that crack as fruit expands."
        },
        "Bacterial_Blight": {
            "immediate_action": "Prune infected shoots 5 cm below infection point with shears sterilized in 1% sodium hypochlorite solution after every cut.",
            "treatment": "Spray Streptocycline (500 ppm @ 0.5g/L) combined with Copper Oxychloride 50% WP @ 2.0g/L or Copper Hydroxide @ 2.5g/L at 10-12 day intervals. Bio-control: Spray Pseudomonas fluorescens @ 5g/L.",
            "prevention": "Plant certified disease-free tissue-cultured saplings. Avoid taking cuttings from orchards with a history of Xanthomonas blight.",
            "monitoring": "Examine leaves, stems, and fruits for characteristic oily dark brown 'L' or 'Y' shaped nodal cracks and water-soaked spots."
        },
        "Cercospora": {
            "immediate_action": "Prune out diseased leaves and thin tree canopy to reduce humidity.",
            "treatment": "Spray Carbendazim 50% WP @ 1.0g/L or Thiophanate-methyl 70% WP @ 1.0g/L at first sign of leaf and fruit spotting.",
            "prevention": "Practice good sanitation by collecting fallen foliage. Ensure balanced fertilizing with adequate potash.",
            "monitoring": "Look for circular to irregular blackish-brown spots surrounded by a chlorotic halo on leaves and fruit peel."
        }
    }
}

def get_treatment_recommendation(fruit: str, disease: str, severity: str = "Moderate") -> dict:
    fruit_data = TREATMENT_DATABASE.get(fruit, {})
    disease_data = fruit_data.get(disease)
    
    if not disease_data:
        if disease.lower() == "healthy":
            return {
                "immediate_action": f"Fruit specimen is healthy. Maintain standard cultural care for {fruit}.",
                "treatment": "Balanced NPK fertigation and optimal drip irrigation.",
                "prevention": "Ensure canopy pruning, orchard sanitation, and winter horticultural sprays.",
                "monitoring": "Weekly visual scouting for early pest or disease signs."
            }
        return {
            "immediate_action": f"Isolate affected {fruit} fruits and prune diseased plant material.",
            "treatment": f"Apply registered fungicides/bactericides suitable for {disease} on {fruit}.",
            "prevention": "Ensure good air circulation, tool sterilization, and balanced crop nutrition.",
            "monitoring": "Scout twice weekly to assess disease progression."
        }
    
    rec = dict(disease_data)
    sev_lower = severity.lower()
    
    if "critical" in sev_lower or "severe" in sev_lower:
        rec["immediate_action"] = f"CRITICAL INTERVENTION (&gt;40% Severity): {rec['immediate_action']} Isolate infected trees and destroy fallen debris immediately to halt orchard outbreak."
        rec["treatment"] = f"EMERGENCY PROTOCOL: {rec['treatment']} Drench soil around trunk base with Trichoderma viride @ 5g/L."
    elif "mild" in sev_lower or "minimal" in sev_lower:
        rec["immediate_action"] = f"EARLY STAGE TREATMENT (&lt;20% Severity): {rec['immediate_action']} Prompt action at this early stage will arrest pathogen development."
        
    return rec
