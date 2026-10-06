import json

# Product definitions to insert
strip_light_120 = """    {
        "id": "jj-ultra-strip-lights-120-leds",
        "name": "JJ ultra Strip Lights (120 LEDS)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 240,
        "emoji": "✨",
        "spec": "25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative strip light.",
        "isColorBulb": true,
        "image": "product-images/jj-rope-light-warm-white.webp",
        "images": [
            "product-images/jj-rope-light-warm-white.webp",
            "product-images/jj-rope-light-white.webp",
            "product-images/jj-rope-light-blue.webp",
            "product-images/jj-rope-light-green.webp",
            "product-images/jj-rope-light-pink.webp",
            "product-images/jj-rope-light-amber.webp",
            "product-images/jj-rope-light-ice-blue.webp"
        ],
        "variantImages": {
            "Warm white": "product-images/jj-rope-light-warm-white.webp",
            "Warm White": "product-images/jj-rope-light-warm-white.webp",
            "white": "product-images/jj-rope-light-white.webp",
            "White": "product-images/jj-rope-light-white.webp",
            "blue": "product-images/jj-rope-light-blue.webp",
            "Blue": "product-images/jj-rope-light-blue.webp",
            "green": "product-images/jj-rope-light-green.webp",
            "Green": "product-images/jj-rope-light-green.webp",
            "pink": "product-images/jj-rope-light-pink.webp",
            "Pink": "product-images/jj-rope-light-pink.webp",
            "amber": "product-images/jj-rope-light-amber.webp",
            "Amber": "product-images/jj-rope-light-amber.webp",
            "ice blue": "product-images/jj-rope-light-ice-blue.webp",
            "Ice blue": "product-images/jj-rope-light-ice-blue.webp",
            "Ice Blue": "product-images/jj-rope-light-ice-blue.webp"
        },
        "subVariantPrices": {
            "Warm white": 240,
            "White": 240,
            "Blue": 240,
            "Green": 240,
            "Pink": 240,
            "Amber": 240,
            "Ice blue": 240
        }
    },
    {
        "id": "jj-ultra-strips-240-leds",
        "name": "JJ ultra Strips 240 leds",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 240,
        "emoji": "✨",
        "spec": "25 Meter 240 LEDs/m flexible waterproof plug & play copper wire decorative strip light.",
        "isColorBulb": true,
        "image": "product-images/jj-rope-light-warm-white.webp",
        "images": [
            "product-images/jj-rope-light-warm-white.webp",
            "product-images/jj-rope-light-white.webp",
            "product-images/jj-rope-light-blue.webp",
            "product-images/jj-rope-light-green.webp",
            "product-images/jj-rope-light-pink.webp",
            "product-images/jj-rope-light-amber.webp",
            "product-images/jj-rope-light-ice-blue.webp"
        ],
        "variantImages": {
            "Warm white": "product-images/jj-rope-light-warm-white.webp",
            "Warm White": "product-images/jj-rope-light-warm-white.webp",
            "white": "product-images/jj-rope-light-white.webp",
            "White": "product-images/jj-rope-light-white.webp",
            "blue": "product-images/jj-rope-light-blue.webp",
            "Blue": "product-images/jj-rope-light-blue.webp",
            "green": "product-images/jj-rope-light-green.webp",
            "Green": "product-images/jj-rope-light-green.webp",
            "pink": "product-images/jj-rope-light-pink.webp",
            "Pink": "product-images/jj-rope-light-pink.webp",
            "amber": "product-images/jj-rope-light-amber.webp",
            "Amber": "product-images/jj-rope-light-amber.webp",
            "ice blue": "product-images/jj-rope-light-ice-blue.webp",
            "Ice blue": "product-images/jj-rope-light-ice-blue.webp",
            "Ice Blue": "product-images/jj-rope-light-ice-blue.webp"
        },
        "subVariantPrices": {
            "Warm white": 240,
            "White": 240,
            "Blue": 240,
            "Green": 240,
            "Pink": 240,
            "Amber": 240,
            "Ice blue": 240
        }
    },
"""

# 1. Update js/data/products.js
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    prod_text = f.read()

prod_norm = prod_text.replace('\r\n', '\n')
target_prod = '    {\n        "id": "jj-rope-60leds-50m",'
assert target_prod in prod_norm, "Target jj-rope-60leds-50m not found in products.js"

if 'jj-ultra-strip-lights-120-leds' not in prod_norm:
    prod_norm = prod_norm.replace(target_prod, strip_light_120 + target_prod)
    with open('js/data/products.js', 'w', encoding='utf-8') as f:
        f.write(prod_norm)
    print("Updated js/data/products.js successfully!")
else:
    print("jj-ultra-strip-lights-120-leds already in products.js")

# 2. Update js/data/config.js
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg_text = f.read()

cfg_norm = cfg_text.replace('\r\n', '\n')
target_cfg = '    "jj-rope-60leds-50m": "jj-rope-60leds-50m",'
insert_cfg = '    "jj-ultra-strip-lights-120-leds": "jj-rope-light-warm-white",\n    "jj-ultra-strips-240-leds": "jj-rope-light-warm-white",\n'

assert target_cfg in cfg_norm, "Target jj-rope-60leds-50m not found in config.js"
if 'jj-ultra-strip-lights-120-leds' not in cfg_norm:
    cfg_norm = cfg_norm.replace(target_cfg, insert_cfg + target_cfg)
    with open('js/data/config.js', 'w', encoding='utf-8') as f:
        f.write(cfg_norm)
    print("Updated js/data/config.js successfully!")
else:
    print("jj-ultra-strip-lights-120-leds already in config.js")

# 3. Update DOC-20260821-WA0010.html
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc_text = f.read()

doc_norm = doc_text.replace('\r\n', '\n')

doc_target_prod = '            {"id":"jj-rope-60leds-50m","name":"Rope 60 leds 50 meter",'
doc_insert_prod = """            {"id":"jj-ultra-strip-lights-120-leds","name":"JJ ultra Strip Lights (120 LEDS)","category":"lights and decoratives light","brand":"JJ Ultra","price":240,"emoji":"✨","spec":"25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative strip light.","isColorBulb":true,"image":"product-images/jj-rope-light-warm-white.webp","images":["product-images/jj-rope-light-warm-white.webp","product-images/jj-rope-light-white.webp","product-images/jj-rope-light-blue.webp","product-images/jj-rope-light-green.webp","product-images/jj-rope-light-pink.webp","product-images/jj-rope-light-amber.webp","product-images/jj-rope-light-ice-blue.webp"],"variantImages":{"Warm white":"product-images/jj-rope-light-warm-white.webp","Warm White":"product-images/jj-rope-light-warm-white.webp","white":"product-images/jj-rope-light-white.webp","White":"product-images/jj-rope-light-white.webp","blue":"product-images/jj-rope-light-blue.webp","Blue":"product-images/jj-rope-light-blue.webp","green":"product-images/jj-rope-light-green.webp","Green":"product-images/jj-rope-light-green.webp","pink":"product-images/jj-rope-light-pink.webp","Pink":"product-images/jj-rope-light-pink.webp","amber":"product-images/jj-rope-light-amber.webp","Amber":"product-images/jj-rope-light-amber.webp","ice blue":"product-images/jj-rope-light-ice-blue.webp","Ice blue":"product-images/jj-rope-light-ice-blue.webp","Ice Blue":"product-images/jj-rope-light-ice-blue.webp"},"subVariantPrices":{"Warm white":240,"White":240,"Blue":240,"Green":240,"Pink":240,"Amber":240,"Ice blue":240}},
            {"id":"jj-ultra-strips-240-leds","name":"JJ ultra Strips 240 leds","category":"lights and decoratives light","brand":"JJ Ultra","price":240,"emoji":"✨","spec":"25 Meter 240 LEDs/m flexible waterproof plug & play copper wire decorative strip light.","isColorBulb":true,"image":"product-images/jj-rope-light-warm-white.webp","images":["product-images/jj-rope-light-warm-white.webp","product-images/jj-rope-light-white.webp","product-images/jj-rope-light-blue.webp","product-images/jj-rope-light-green.webp","product-images/jj-rope-light-pink.webp","product-images/jj-rope-light-amber.webp","product-images/jj-rope-light-ice-blue.webp"],"variantImages":{"Warm white":"product-images/jj-rope-light-warm-white.webp","Warm White":"product-images/jj-rope-light-warm-white.webp","white":"product-images/jj-rope-light-white.webp","White":"product-images/jj-rope-light-white.webp","blue":"product-images/jj-rope-light-blue.webp","Blue":"product-images/jj-rope-light-blue.webp","green":"product-images/jj-rope-light-green.webp","Green":"product-images/jj-rope-light-green.webp","pink":"product-images/jj-rope-light-pink.webp","Pink":"product-images/jj-rope-light-pink.webp","amber":"product-images/jj-rope-light-amber.webp","Amber":"product-images/jj-rope-light-amber.webp","ice blue":"product-images/jj-rope-light-ice-blue.webp","Ice blue":"product-images/jj-rope-light-ice-blue.webp","Ice Blue":"product-images/jj-rope-light-ice-blue.webp"},"subVariantPrices":{"Warm white":240,"White":240,"Blue":240,"Green":240,"Pink":240,"Amber":240,"Ice blue":240}},
"""

assert doc_target_prod in doc_norm, "doc_target_prod not found in DOC HTML"
if 'jj-ultra-strip-lights-120-leds' not in doc_norm:
    doc_norm = doc_norm.replace(doc_target_prod, doc_insert_prod + doc_target_prod)

# In DOC PRODUCT_IMAGES
doc_cfg_target = '            "jj-rope-60leds-50m": "jj-rope-60leds-50m",'
doc_cfg_insert = '            "jj-ultra-strip-lights-120-leds": "jj-rope-light-warm-white",\n            "jj-ultra-strips-240-leds": "jj-rope-light-warm-white",\n'
assert doc_cfg_target in doc_norm, "doc_cfg_target not found in DOC HTML"
if '"jj-ultra-strip-lights-120-leds"' not in doc_norm:
    doc_norm = doc_norm.replace(doc_cfg_target, doc_cfg_insert + doc_cfg_target)

# In DOC translationsBn
doc_bn_target = '            "COB Light": "সিওবি লাইট",'
doc_bn_insert = '            "JJ ultra Strip Lights (120 LEDS)": "জেজে আল্ট্রা স্ট্রিপ লাইটস (১২০ এলইডি)",\n            "JJ ultra Strips 240 leds": "জেজে আল্ট্রা স্ট্রিপস ২৪০ এলইডি",\n'
if doc_bn_target in doc_norm and 'JJ ultra Strip Lights (120 LEDS)' not in doc_norm:
    doc_norm = doc_norm.replace(doc_bn_target, doc_bn_insert + doc_bn_target)

# In DOC translationsHi
doc_hi_target = '            "COB Light": "COB लाइट",'
doc_hi_insert = '            "JJ ultra Strip Lights (120 LEDS)": "जेजे अल्ट्रा स्ट्रिप लाइट्स (120 एलईडी)",\n            "JJ ultra Strips 240 leds": "जेजे अल्ट्रा स्ट्रिप्स 240 एलईडी",\n'
if doc_hi_target in doc_norm and 'जेजे अल्ट्रा स्ट्रिप लाइट्स' not in doc_norm:
    doc_norm = doc_norm.replace(doc_hi_target, doc_hi_insert + doc_hi_target)

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc_norm)
print("Updated DOC-20260821-WA0010.html successfully!")

# 4. Update js/data/locales.js
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc_text = f.read()

loc_norm = loc_text.replace('\r\n', '\n')

loc_bn_target = '            "COB Light": "সিওবি লাইট",'
loc_bn_insert = '            "JJ ultra Strip Lights (120 LEDS)": "জেজে আল্ট্রা স্ট্রিপ লাইটস (১২০ এলইডি)",\n            "JJ ultra Strips 240 leds": "জেজে আল্ট্রা স্ট্রিপস ২৪০ এলইডি",\n'
assert loc_bn_target in loc_norm, "loc_bn_target not found in locales.js"
if 'JJ ultra Strip Lights (120 LEDS)' not in loc_norm:
    loc_norm = loc_norm.replace(loc_bn_target, loc_bn_insert + loc_bn_target)

loc_hi_target = '            "COB Light": "COB लाइट",'
loc_hi_insert = '            "JJ ultra Strip Lights (120 LEDS)": "जेजे अल्ट्रा स्ट्रिप लाइट्स (120 एलईडी)",\n            "JJ ultra Strips 240 leds": "जेजे अल्ट्रा स्ट्रिप्स 240 एलईडी",\n'
assert loc_hi_target in loc_norm, "loc_hi_target not found in locales.js"
if 'जेजे अल्ट्रा स्ट्रिप लाइट्स' not in loc_norm:
    loc_norm = loc_norm.replace(loc_hi_target, loc_hi_insert + loc_hi_target)

with open('js/data/locales.js', 'w', encoding='utf-8') as f:
    f.write(loc_norm)
print("Updated js/data/locales.js successfully!")
