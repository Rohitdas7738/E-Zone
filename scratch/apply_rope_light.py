import re

# 1. Update js/data/products.js
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    prod_text = f.read()

new_product_entry = """    {
        "id": "jj-rope-light-25m",
        "name": "Rope Light (120 LEDS) 25 METER",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 899,
        "emoji": "✨",
        "spec": "25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative rope light.",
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
            "Warm white": 899,
            "White": 899,
            "Blue": 899,
            "Green": 899,
            "Pink": 899,
            "Amber": 899,
            "Ice blue": 899
        }
    },
"""

cob_target = '    {\n        "id": "new-cob-light",'
prod_text_norm = prod_text.replace('\r\n', '\n')
assert cob_target in prod_text_norm, "COB light target not found in products.js"
prod_text_norm = prod_text_norm.replace(cob_target, new_product_entry + cob_target)

with open('js/data/products.js', 'w', encoding='utf-8') as f:
    f.write(prod_text_norm)
print("Updated js/data/products.js successfully!")

# 2. Update js/data/config.js
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    config_text = f.read()

config_text_norm = config_text.replace('\r\n', '\n')
config_target = '    "new-cob-light": "new-cob-light",'
config_insert = '    "jj-rope-light-25m": "jj-rope-light-warm-white",\n'
assert config_target in config_text_norm, "Config target not found in config.js"
config_text_norm = config_text_norm.replace(config_target, config_insert + config_target)

with open('js/data/config.js', 'w', encoding='utf-8') as f:
    f.write(config_text_norm)
print("Updated js/data/config.js successfully!")

# 3. Update DOC-20260821-WA0010.html
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc_text = f.read()

doc_text_norm = doc_text.replace('\r\n', '\n')

doc_product = '            {"id":"jj-rope-light-25m","name":"Rope Light (120 LEDS) 25 METER","category":"lights and decoratives light","brand":"JJ Ultra","price":899,"emoji":"✨","spec":"25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative rope light.","isColorBulb":true,"image":"product-images/jj-rope-light-warm-white.webp","images":["product-images/jj-rope-light-warm-white.webp","product-images/jj-rope-light-white.webp","product-images/jj-rope-light-blue.webp","product-images/jj-rope-light-green.webp","product-images/jj-rope-light-pink.webp","product-images/jj-rope-light-amber.webp","product-images/jj-rope-light-ice-blue.webp"],"variantImages":{"Warm white":"product-images/jj-rope-light-warm-white.webp","Warm White":"product-images/jj-rope-light-warm-white.webp","white":"product-images/jj-rope-light-white.webp","White":"product-images/jj-rope-light-white.webp","blue":"product-images/jj-rope-light-blue.webp","Blue":"product-images/jj-rope-light-blue.webp","green":"product-images/jj-rope-light-green.webp","Green":"product-images/jj-rope-light-green.webp","pink":"product-images/jj-rope-light-pink.webp","Pink":"product-images/jj-rope-light-pink.webp","amber":"product-images/jj-rope-light-amber.webp","Amber":"product-images/jj-rope-light-amber.webp","ice blue":"product-images/jj-rope-light-ice-blue.webp","Ice blue":"product-images/jj-rope-light-ice-blue.webp","Ice Blue":"product-images/jj-rope-light-ice-blue.webp"},"subVariantPrices":{"Warm white":899,"White":899,"Blue":899,"Green":899,"Pink":899,"Amber":899,"Ice blue":899}},\n'
doc_target_cob = '            {"id":"new-cob-light","name":"COB Light",'

assert doc_target_cob in doc_text_norm, "Target cob light not found in DOC HTML"
doc_text_norm = doc_text_norm.replace(doc_target_cob, doc_product + doc_target_cob)

# In DOC HTML PRODUCT_IMAGES
doc_config_target = '            "new-cob-light": "new-cob-light",'
doc_config_insert = '            "jj-rope-light-25m": "jj-rope-light-warm-white",\n'
assert doc_config_target in doc_text_norm, "Doc config target not found"
doc_text_norm = doc_text_norm.replace(doc_config_target, doc_config_insert + doc_config_target)

# In DOC HTML translations
doc_bn_target = '            "COB Light": "সিওবি লাইট",'
doc_bn_insert = '            "Rope Light (120 LEDS) 25 METER": "রোপ লাইট (১২০ এলইডি) ২৫ মিটার",\n'
if doc_bn_target in doc_text_norm:
    doc_text_norm = doc_text_norm.replace(doc_bn_target, doc_bn_insert + doc_bn_target)

doc_hi_target = '            "COB Light": "सीओबी लाइट",'
doc_hi_insert = '            "Rope Light (120 LEDS) 25 METER": "रोप लाइट (120 एलईडी) 25 मीटर",\n'
if doc_hi_target in doc_text_norm:
    doc_text_norm = doc_text_norm.replace(doc_hi_target, doc_hi_insert + doc_hi_target)

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc_text_norm)
print("Updated DOC-20260821-WA0010.html successfully!")

# 4. Update js/data/locales.js
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc_text = f.read()

loc_text_norm = loc_text.replace('\r\n', '\n')
loc_bn_target = '            "COB Light": "সিওবি লাইট",'
loc_bn_insert = '            "Rope Light (120 LEDS) 25 METER": "রোপ লাইট (১২০ এলইডি) ২৫ মিটার",\n'
assert loc_bn_target in loc_text_norm, "BN target not found in locales.js"
loc_text_norm = loc_text_norm.replace(loc_bn_target, loc_bn_insert + loc_bn_target)

loc_hi_target = '            "COB Light": "सीओबी लाइट",'
loc_hi_insert = '            "Rope Light (120 LEDS) 25 METER": "रोप लाइट (120 एलईडी) 25 मीटर",\n'
if loc_hi_target in loc_text_norm:
    loc_text_norm = loc_text_norm.replace(loc_hi_target, loc_hi_insert + loc_hi_target)

with open('js/data/locales.js', 'w', encoding='utf-8') as f:
    f.write(loc_text_norm)
print("Updated js/data/locales.js successfully!")
