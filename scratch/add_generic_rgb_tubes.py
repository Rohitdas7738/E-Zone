import json
import re

# 1. Update js/data/products.js
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    prod_content = f.read()

prod_norm = prod_content.replace('\r\n', '\n')

products_to_add = """    {
        "id": "moving-rgb-rainbow-tube",
        "name": "Moving RGB Rainbow tube",
        "category": "lights and decoratives light",
        "brand": "Generic",
        "price": 179,
        "originalPrice": 299,
        "discountPercent": 40,
        "emoji": "🌈",
        "spec": "Moving RGB Rainbow Tube featuring 96 auto-changing colorful light patterns, IP65 waterproof rating, unbreakable & durable design.",
        "image": "product-images/moving-rgb-rainbow-tube.webp",
        "images": [
            "product-images/moving-rgb-rainbow-tube.webp"
        ],
        "specifications": {
            "Brand": "Generic",
            "Model": "Moving RGB Rainbow Tube",
            "Patterns": "96 Auto-Changing Colorful Light Patterns",
            "Waterproof": "IP65 Waterproof",
            "Durability": "Unbreakable & Durable",
            "Category": "Decoratives & Lights"
        }
    },
    {
        "id": "rgb-tube-light",
        "name": "RGB Tube Light",
        "category": "lights and decoratives light",
        "brand": "Generic",
        "price": 199,
        "originalPrice": 349,
        "discountPercent": 43,
        "emoji": "💡",
        "spec": "RGB Tube Light linear batten fixture with multicolor ambient glow, sleek profile, energy saving decorative illumination.",
        "image": "product-images/rgb-tube-light.webp",
        "images": [
            "product-images/rgb-tube-light.webp"
        ],
        "specifications": {
            "Brand": "Generic",
            "Model": "RGB Tube Light",
            "Lighting Type": "Multicolor Linear Batten Light",
            "Category": "Decoratives & Lights"
        }
    },
"""

target_marker = '    {\n        "id": "jj-rope-60leds-50m",'
assert target_marker in prod_norm, "Target marker jj-rope-60leds-50m not found in js/data/products.js"

if 'moving-rgb-rainbow-tube' not in prod_norm:
    prod_norm = prod_norm.replace(target_marker, products_to_add + target_marker)
    with open('js/data/products.js', 'w', encoding='utf-8') as f:
        f.write(prod_norm)
    print("Successfully updated js/data/products.js")
else:
    print("moving-rgb-rainbow-tube already present in js/data/products.js")

# 2. Update js/data/config.js
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg_content = f.read()

cfg_norm = cfg_content.replace('\r\n', '\n')
cfg_target = '    "jj-rope-60leds-50m": "jj-rope-60leds-50m",\n'
cfg_insert = '    "moving-rgb-rainbow-tube": "moving-rgb-rainbow-tube",\n    "rgb-tube-light": "rgb-tube-light",\n'

assert cfg_target in cfg_norm, "Target jj-rope-60leds-50m not found in config.js"
if 'moving-rgb-rainbow-tube' not in cfg_norm:
    cfg_norm = cfg_norm.replace(cfg_target, cfg_target + cfg_insert)
    with open('js/data/config.js', 'w', encoding='utf-8') as f:
        f.write(cfg_norm)
    print("Successfully updated js/data/config.js")
else:
    print("moving-rgb-rainbow-tube already present in config.js")

# 3. Update js/data/locales.js
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc_content = f.read()

loc_norm = loc_content.replace('\r\n', '\n')
loc_bn_target = '            "COB Light": "সিওবি লাইট",\n'
loc_bn_insert = '            "Moving RGB Rainbow tube": "মুভিং আরজিবি রেইনবো টিউব",\n            "RGB Tube Light": "আরজিবি টিউব লাইট",\n'

if loc_bn_target in loc_norm and 'Moving RGB Rainbow tube' not in loc_norm:
    loc_norm = loc_norm.replace(loc_bn_target, loc_bn_insert + loc_bn_target)

loc_hi_target = '            "COB Light": "COB लाइट",\n'
loc_hi_insert = '            "Moving RGB Rainbow tube": "मूविंग आरजीबी रेनबो ट्यूब",\n            "RGB Tube Light": "आरजीबी ट्यूब लाइट",\n'

if loc_hi_target in loc_norm and 'मूविंग आरजीबी रेनबो ट्यूब' not in loc_norm:
    loc_norm = loc_norm.replace(loc_hi_target, loc_hi_insert + loc_hi_target)

with open('js/data/locales.js', 'w', encoding='utf-8') as f:
    f.write(loc_norm)
print("Successfully updated js/data/locales.js")

# 4. Update DOC-20260821-WA0010.html
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc_content = f.read()

doc_norm = doc_content.replace('\r\n', '\n')

doc_prod_target = '            {"id":"jj-rope-60leds-50m","name":"Rope 60 leds 50 meter",'
doc_prod_insert = '            {"id":"moving-rgb-rainbow-tube","name":"Moving RGB Rainbow tube","category":"lights and decoratives light","brand":"Generic","price":179,"originalPrice":299,"discountPercent":40,"emoji":"🌈","spec":"Moving RGB Rainbow Tube featuring 96 auto-changing colorful light patterns, IP65 waterproof rating, unbreakable & durable design.","image":"product-images/moving-rgb-rainbow-tube.webp","images":["product-images/moving-rgb-rainbow-tube.webp"]},\n            {"id":"rgb-tube-light","name":"RGB Tube Light","category":"lights and decoratives light","brand":"Generic","price":199,"originalPrice":349,"discountPercent":43,"emoji":"💡","spec":"RGB Tube Light linear batten fixture with multicolor ambient glow, sleek profile, energy saving decorative illumination.","image":"product-images/rgb-tube-light.webp","images":["product-images/rgb-tube-light.webp"]},\n'

if doc_prod_target in doc_norm and 'moving-rgb-rainbow-tube' not in doc_norm:
    doc_norm = doc_norm.replace(doc_prod_target, doc_prod_insert + doc_prod_target)

doc_img_target = '            "jj-rope-60leds-50m": "jj-rope-60leds-50m",\n'
doc_img_insert = '            "moving-rgb-rainbow-tube": "moving-rgb-rainbow-tube",\n            "rgb-tube-light": "rgb-tube-light",\n'
if doc_img_target in doc_norm and 'moving-rgb-rainbow-tube' not in doc_norm:
    doc_norm = doc_norm.replace(doc_img_target, doc_img_target + doc_img_insert)

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc_norm)
print("Successfully updated DOC-20260821-WA0010.html")
