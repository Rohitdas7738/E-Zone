import json
import os
import re

products_js_path = r'js\data\products.js'

with open(products_js_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Match the const originalProducts = [ ... ];
match = re.search(r'const\s+originalProducts\s*=\s*(\[[\s\S]*\]);?', content)
if not match:
    raise ValueError("Could not find originalProducts array in products.js")

products = json.loads(match.group(1))
print(f"Current total products: {len(products)}")

new_mcb_products = [
    {
        "id": "aroma-single-pole-c-series-mcb",
        "name": "Aroma Plus Single Pole 'C' Series MCB 240/415V",
        "brand": "Aroma plus",
        "category": "accesories",
        "price": "??",
        "originalPrice": "??",
        "rating": 5.0,
        "reviews": 38,
        "badge": "AROMA PLUS MCB",
        "isBestSeller": True,
        "description": "Aroma Plus High-Performance Single Pole 'C' Series Miniature Circuit Breaker (MCB) engineered for reliable overload and short-circuit protection in residential and commercial electrical circuits.",
        "features": [
            "C-Curve Trip Characteristics (5-10 In) for domestic and inductive loads",
            "10kA High Breaking Capacity with heavy-duty arc quenching",
            "Bi-Connect terminal design with flame-retardant casing",
            "Available in current ratings from 6A to 63A"
        ],
        "specifications": {
            "Brand": "Aroma Plus",
            "Series": "AEON MAX / C Series",
            "Poles": "Single Pole (1P)",
            "Voltage Rating": "240 / 415V AC, 50 Hz",
            "Packaging": "12 Units / Box"
        },
        "images": [
            "product-images/aroma-mcb-2703.webp"
        ],
        "subVariantPrices": {
            "2701: 6 Amp Single Pole MCB (Pkg 12)": "??",
            "2702: 10 Amp Single Pole MCB (Pkg 12)": "??",
            "2703: 16 Amp Single Pole MCB (Pkg 12)": "??",
            "2704: 20 Amp Single Pole MCB (Pkg 12)": "??",
            "2705: 25 Amp Single Pole MCB (Pkg 12)": "??",
            "2706: 32 Amp Single Pole MCB (Pkg 12)": "??",
            "2707: 40 Amp Single Pole MCB (Pkg 12)": "??",
            "2708: 63 Amp Single Pole MCB (Pkg 12)": "??"
        },
        "variantImages": {
            "2701: 6 Amp Single Pole MCB (Pkg 12)": "product-images/aroma-mcb-2703.webp",
            "2702: 10 Amp Single Pole MCB (Pkg 12)": "product-images/aroma-mcb-2703.webp",
            "2703: 16 Amp Single Pole MCB (Pkg 12)": "product-images/aroma-mcb-2703.webp",
            "2704: 20 Amp Single Pole MCB (Pkg 12)": "product-images/aroma-mcb-2703.webp",
            "2705: 25 Amp Single Pole MCB (Pkg 12)": "product-images/aroma-mcb-2703.webp",
            "2706: 32 Amp Single Pole MCB (Pkg 12)": "product-images/aroma-mcb-2703.webp",
            "2707: 40 Amp Single Pole MCB (Pkg 12)": "product-images/aroma-mcb-2703.webp",
            "2708: 63 Amp Single Pole MCB (Pkg 12)": "product-images/aroma-mcb-2703.webp"
        }
    },
    {
        "id": "aroma-single-pole-neutral-spn-mcb",
        "name": "Aroma Plus Single Pole with Neutral (SPN) 'C' Series MCB",
        "brand": "Aroma plus",
        "category": "accesories",
        "price": "??",
        "originalPrice": "??",
        "rating": 4.9,
        "reviews": 29,
        "badge": "AROMA PLUS MCB",
        "isBestSeller": True,
        "description": "Aroma Plus Single Pole with Neutral (SPN) 2-Module Miniature Circuit Breaker designed for simultaneous phase and neutral isolation for maximum safety against short circuits and ground faults.",
        "features": [
            "Simultaneous Phase and Neutral Line Disconnection",
            "Standard 2-Module DIN-Rail snap-on mounting profile",
            "Instantaneous magnetic short-circuit response",
            "Available in current ratings from 6A to 63A"
        ],
        "specifications": {
            "Brand": "Aroma Plus",
            "Series": "AEON MAX / C Series",
            "Poles": "Single Pole + Neutral (SPN / 1P+N)",
            "Voltage Rating": "240 / 415V AC, 50 Hz",
            "Packaging": "6 Units / Box"
        },
        "images": [
            "product-images/aroma-mcb-2709.webp"
        ],
        "subVariantPrices": {
            "2709: 6 Amp SPN MCB (Pkg 6)": "??",
            "2710: 10 Amp SPN MCB (Pkg 6)": "??",
            "2711: 16 Amp SPN MCB (Pkg 6)": "??",
            "2712: 20 Amp SPN MCB (Pkg 6)": "??",
            "2713: 25 Amp SPN MCB (Pkg 6)": "??",
            "2714: 32 Amp SPN MCB (Pkg 6)": "??",
            "2715: 40 Amp SPN MCB (Pkg 6)": "??",
            "2716: 63 Amp SPN MCB (Pkg 6)": "??"
        },
        "variantImages": {
            "2709: 6 Amp SPN MCB (Pkg 6)": "product-images/aroma-mcb-2709.webp",
            "2710: 10 Amp SPN MCB (Pkg 6)": "product-images/aroma-mcb-2709.webp",
            "2711: 16 Amp SPN MCB (Pkg 6)": "product-images/aroma-mcb-2709.webp",
            "2712: 20 Amp SPN MCB (Pkg 6)": "product-images/aroma-mcb-2709.webp",
            "2713: 25 Amp SPN MCB (Pkg 6)": "product-images/aroma-mcb-2709.webp",
            "2714: 32 Amp SPN MCB (Pkg 6)": "product-images/aroma-mcb-2709.webp",
            "2715: 40 Amp SPN MCB (Pkg 6)": "product-images/aroma-mcb-2709.webp",
            "2716: 63 Amp SPN MCB (Pkg 6)": "product-images/aroma-mcb-2709.webp"
        }
    },
    {
        "id": "aroma-double-pole-dp-c-series-mcb",
        "name": "Aroma Plus Double Pole (DP) 'C' Series MCB 240/415V",
        "brand": "Aroma plus",
        "category": "accesories",
        "price": "??",
        "originalPrice": "??",
        "rating": 5.0,
        "reviews": 42,
        "badge": "AROMA PLUS MCB",
        "isBestSeller": True,
        "description": "Aroma Plus Double Pole (DP) 2-Pole Miniature Circuit Breaker for master incoming supply control and complete dual-line electrical fault isolation.",
        "features": [
            "Dual Protected Poles with synchronized trip handle",
            "Robust arc quenching chamber with high breaking capacity",
            "Ideal for main incoming supply control and heavy appliance isolation",
            "Available in current ratings from 6A to 63A"
        ],
        "specifications": {
            "Brand": "Aroma Plus",
            "Series": "AEON MAX / C Series",
            "Poles": "Double Pole (DP / 2P)",
            "Voltage Rating": "240 / 415V AC, 50 Hz",
            "Packaging": "6 Units / Box"
        },
        "images": [
            "product-images/aroma-mcb-2717.webp"
        ],
        "subVariantPrices": {
            "2717: 6 Amp Double Pole (DP) MCB (Pkg 6)": "??",
            "2718: 10 Amp Double Pole (DP) MCB (Pkg 6)": "??",
            "2719: 16 Amp Double Pole (DP) MCB (Pkg 6)": "??",
            "2720: 20 Amp Double Pole (DP) MCB (Pkg 6)": "??",
            "2721: 25 Amp Double Pole (DP) MCB (Pkg 6)": "??",
            "2722: 32 Amp Double Pole (DP) MCB (Pkg 6)": "??",
            "2723: 40 Amp Double Pole (DP) MCB (Pkg 6)": "??",
            "2724: 63 Amp Double Pole (DP) MCB (Pkg 6)": "??"
        },
        "variantImages": {
            "2717: 6 Amp Double Pole (DP) MCB (Pkg 6)": "product-images/aroma-mcb-2717.webp",
            "2718: 10 Amp Double Pole (DP) MCB (Pkg 6)": "product-images/aroma-mcb-2717.webp",
            "2719: 16 Amp Double Pole (DP) MCB (Pkg 6)": "product-images/aroma-mcb-2717.webp",
            "2720: 20 Amp Double Pole (DP) MCB (Pkg 6)": "product-images/aroma-mcb-2717.webp",
            "2721: 25 Amp Double Pole (DP) MCB (Pkg 6)": "product-images/aroma-mcb-2717.webp",
            "2722: 32 Amp Double Pole (DP) MCB (Pkg 6)": "product-images/aroma-mcb-2717.webp",
            "2723: 40 Amp Double Pole (DP) MCB (Pkg 6)": "product-images/aroma-mcb-2717.webp",
            "2724: 63 Amp Double Pole (DP) MCB (Pkg 6)": "product-images/aroma-mcb-2717.webp"
        }
    },
    {
        "id": "aroma-three-pole-tp-c-series-mcb",
        "name": "Aroma Plus Three Pole (TP) 'C' Series MCB 415V",
        "brand": "Aroma plus",
        "category": "accesories",
        "price": "??",
        "originalPrice": "??",
        "rating": 5.0,
        "reviews": 31,
        "badge": "AROMA PLUS MCB",
        "isBestSeller": True,
        "description": "Aroma Plus Three Pole (TP) 3-Pole 415V Miniature Circuit Breaker designed for 3-phase industrial motors, commercial distribution boards, and heavy power equipment protection.",
        "features": [
            "Triple Pole Synchronized Interlocked Tripping Mechanism",
            "Suitable for 415V AC 3-Phase Industrial & Commercial Distribution",
            "Superior thermal-magnetic trip unit with high endurance contacts",
            "Available in current ratings from 6A to 63A"
        ],
        "specifications": {
            "Brand": "Aroma Plus",
            "Series": "AEON MAX / C Series",
            "Poles": "Three Pole (TP / 3P)",
            "Voltage Rating": "415V AC, 50 Hz",
            "Packaging": "4 Units / Box"
        },
        "images": [
            "product-images/aroma-mcb-2725.webp"
        ],
        "subVariantPrices": {
            "2725: 6 Amp Three Pole (TP) MCB (Pkg 4)": "??",
            "2726: 10 Amp Three Pole (TP) MCB (Pkg 4)": "??",
            "2727: 16 Amp Three Pole (TP) MCB (Pkg 4)": "??",
            "2728: 20 Amp Three Pole (TP) MCB (Pkg 4)": "??",
            "2729: 25 Amp Three Pole (TP) MCB (Pkg 4)": "??",
            "2730: 32 Amp Three Pole (TP) MCB (Pkg 4)": "??",
            "2731: 40 Amp Three Pole (TP) MCB (Pkg 4)": "??",
            "2732: 63 Amp Three Pole (TP) MCB (Pkg 4)": "??"
        },
        "variantImages": {
            "2725: 6 Amp Three Pole (TP) MCB (Pkg 4)": "product-images/aroma-mcb-2725.webp",
            "2726: 10 Amp Three Pole (TP) MCB (Pkg 4)": "product-images/aroma-mcb-2725.webp",
            "2727: 16 Amp Three Pole (TP) MCB (Pkg 4)": "product-images/aroma-mcb-2725.webp",
            "2728: 20 Amp Three Pole (TP) MCB (Pkg 4)": "product-images/aroma-mcb-2725.webp",
            "2729: 25 Amp Three Pole (TP) MCB (Pkg 4)": "product-images/aroma-mcb-2725.webp",
            "2730: 32 Amp Three Pole (TP) MCB (Pkg 4)": "product-images/aroma-mcb-2725.webp",
            "2731: 40 Amp Three Pole (TP) MCB (Pkg 4)": "product-images/aroma-mcb-2725.webp",
            "2732: 63 Amp Three Pole (TP) MCB (Pkg 4)": "product-images/aroma-mcb-2725.webp"
        }
    }
]

# Remove existing if already present (to avoid duplicates)
new_ids = {p["id"] for p in new_mcb_products}
products = [p for p in products if p["id"] not in new_ids]

# Prepend new products at the top (top priority)
updated_products = new_mcb_products + products
print(f"Updated total products: {len(updated_products)}")

# Write back to products.js
formatted_json = json.dumps(updated_products, indent=4, ensure_ascii=False)
new_content = f"const originalProducts = {formatted_json};\n"

with open(products_js_path, 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Successfully updated products.js with Page 35 MCB products!")
