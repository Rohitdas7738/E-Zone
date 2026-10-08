import json
import shutil
import os

# 1. Update product image alias files
print("1. Updating product image alias files...")
shutil.copyfile('product-images/jj-strip-light-pink.webp', 'product-images/jj-ultra-strip-lights-120-leds.webp')
shutil.copyfile('product-images/jj-strip-light-ice-blue.webp', 'product-images/jj-ultra-strips-240-leds.webp')
shutil.copyfile('product-images/jj-rope-light-green.webp', 'product-images/jj-rope-light-25m.webp')
print("Alias files updated successfully.")

# 2. Update js/data/config.js
print("2. Updating js/data/config.js...")
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg = f.read()

cfg = cfg.replace('"jj-rope-light-25m": "jj-rope-light-warm-white"', '"jj-rope-light-25m": "jj-rope-light-green"')
cfg = cfg.replace('"jj-ultra-strip-lights-120-leds": "jj-strip-light-warm-white"', '"jj-ultra-strip-lights-120-leds": "jj-strip-light-pink"')
cfg = cfg.replace('"jj-ultra-strips-240-leds": "jj-strip-light-warm-white"', '"jj-ultra-strips-240-leds": "jj-strip-light-ice-blue"')

with open('js/data/config.js', 'w', encoding='utf-8') as f:
    f.write(cfg)
print("config.js updated successfully.")

# 3. Update js/data/products.js
print("3. Updating js/data/products.js...")
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    prod_text = f.read()

# Load products via Node or JSON parse by slicing
# Let's inspect replacing specifically in js/data/products.js
# For jj-rope-light-25m:
old_rope_25m = '''    {
        "id": "jj-rope-light-25m",
        "name": "Rope Light (120 LEDS) 25 METER",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 800,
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
            "Warm white": 800,
            "White": 800,
            "Blue": 800,
            "Green": 800,
            "Pink": 800,
            "Amber": 800,
            "Ice blue": 800
        }
    },'''

new_rope_25m = '''    {
        "id": "jj-rope-light-25m",
        "name": "Rope Light (120 LEDS) 25 METER",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 800,
        "emoji": "✨",
        "spec": "25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative rope light.",
        "isColorBulb": true,
        "image": "product-images/jj-rope-light-green.webp",
        "images": [
            "product-images/jj-rope-light-green.webp",
            "product-images/jj-rope-light-warm-white.webp",
            "product-images/jj-rope-light-white.webp",
            "product-images/jj-rope-light-blue.webp",
            "product-images/jj-rope-light-pink.webp",
            "product-images/jj-rope-light-amber.webp",
            "product-images/jj-rope-light-ice-blue.webp"
        ],
        "variantImages": {
            "Green": "product-images/jj-rope-light-green.webp",
            "green": "product-images/jj-rope-light-green.webp",
            "Warm white": "product-images/jj-rope-light-warm-white.webp",
            "Warm White": "product-images/jj-rope-light-warm-white.webp",
            "white": "product-images/jj-rope-light-white.webp",
            "White": "product-images/jj-rope-light-white.webp",
            "blue": "product-images/jj-rope-light-blue.webp",
            "Blue": "product-images/jj-rope-light-blue.webp",
            "pink": "product-images/jj-rope-light-pink.webp",
            "Pink": "product-images/jj-rope-light-pink.webp",
            "amber": "product-images/jj-rope-light-amber.webp",
            "Amber": "product-images/jj-rope-light-amber.webp",
            "ice blue": "product-images/jj-rope-light-ice-blue.webp",
            "Ice blue": "product-images/jj-rope-light-ice-blue.webp",
            "Ice Blue": "product-images/jj-rope-light-ice-blue.webp"
        },
        "subVariantPrices": {
            "Green": 800,
            "Warm white": 800,
            "White": 800,
            "Blue": 800,
            "Pink": 800,
            "Amber": 800,
            "Ice blue": 800
        }
    },'''

# For jj-ultra-strip-lights-120-leds:
old_strip_120 = '''    {
        "id": "jj-ultra-strip-lights-120-leds",
        "name": "Strip Lights (120 LEDS)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 240,
        "emoji": "✨",
        "spec": "25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative strip light.",
        "isColorBulb": true,
        "image": "product-images/jj-strip-light-warm-white.webp",
        "images": [
            "product-images/jj-strip-light-warm-white.webp",
            "product-images/jj-strip-light-white.webp",
            "product-images/jj-strip-light-blue.webp",
            "product-images/jj-strip-light-green.webp",
            "product-images/jj-strip-light-pink.webp",
            "product-images/jj-strip-light-amber.webp",
            "product-images/jj-strip-light-ice-blue.webp"
        ],
        "variantImages": {
            "Warm white": "product-images/jj-strip-light-warm-white.webp",
            "Warm White": "product-images/jj-strip-light-warm-white.webp",
            "white": "product-images/jj-strip-light-white.webp",
            "White": "product-images/jj-strip-light-white.webp",
            "blue": "product-images/jj-strip-light-blue.webp",
            "Blue": "product-images/jj-strip-light-blue.webp",
            "green": "product-images/jj-strip-light-green.webp",
            "Green": "product-images/jj-strip-light-green.webp",
            "pink": "product-images/jj-strip-light-pink.webp",
            "Pink": "product-images/jj-strip-light-pink.webp",
            "amber": "product-images/jj-strip-light-amber.webp",
            "Amber": "product-images/jj-strip-light-amber.webp",
            "ice blue": "product-images/jj-strip-light-ice-blue.webp",
            "Ice blue": "product-images/jj-strip-light-ice-blue.webp",
            "Ice Blue": "product-images/jj-strip-light-ice-blue.webp"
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
    },'''

new_strip_120 = '''    {
        "id": "jj-ultra-strip-lights-120-leds",
        "name": "Strip Lights (120 LEDS)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 240,
        "emoji": "✨",
        "spec": "25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative strip light.",
        "isColorBulb": true,
        "image": "product-images/jj-strip-light-pink.webp",
        "images": [
            "product-images/jj-strip-light-pink.webp",
            "product-images/jj-strip-light-warm-white.webp",
            "product-images/jj-strip-light-white.webp",
            "product-images/jj-strip-light-blue.webp",
            "product-images/jj-strip-light-green.webp",
            "product-images/jj-strip-light-amber.webp",
            "product-images/jj-strip-light-ice-blue.webp"
        ],
        "variantImages": {
            "Pink": "product-images/jj-strip-light-pink.webp",
            "pink": "product-images/jj-strip-light-pink.webp",
            "Warm white": "product-images/jj-strip-light-warm-white.webp",
            "Warm White": "product-images/jj-strip-light-warm-white.webp",
            "white": "product-images/jj-strip-light-white.webp",
            "White": "product-images/jj-strip-light-white.webp",
            "blue": "product-images/jj-strip-light-blue.webp",
            "Blue": "product-images/jj-strip-light-blue.webp",
            "green": "product-images/jj-strip-light-green.webp",
            "Green": "product-images/jj-strip-light-green.webp",
            "amber": "product-images/jj-strip-light-amber.webp",
            "Amber": "product-images/jj-strip-light-amber.webp",
            "ice blue": "product-images/jj-strip-light-ice-blue.webp",
            "Ice blue": "product-images/jj-strip-light-ice-blue.webp",
            "Ice Blue": "product-images/jj-strip-light-ice-blue.webp"
        },
        "subVariantPrices": {
            "Pink": 240,
            "Warm white": 240,
            "White": 240,
            "Blue": 240,
            "Green": 240,
            "Amber": 240,
            "Ice blue": 240
        }
    },'''

# For jj-ultra-strips-240-leds:
old_strip_240 = '''    {
        "id": "jj-ultra-strips-240-leds",
        "name": "Strip Lights (240 LEDS)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 240,
        "emoji": "✨",
        "spec": "25 Meter 240 LEDs/m flexible waterproof plug & play copper wire decorative strip light.",
        "isColorBulb": true,
        "image": "product-images/jj-strip-light-warm-white.webp",
        "images": [
            "product-images/jj-strip-light-warm-white.webp",
            "product-images/jj-strip-light-white.webp",
            "product-images/jj-strip-light-blue.webp",
            "product-images/jj-strip-light-green.webp",
            "product-images/jj-strip-light-pink.webp",
            "product-images/jj-strip-light-amber.webp",
            "product-images/jj-strip-light-ice-blue.webp"
        ],
        "variantImages": {
            "Warm white": "product-images/jj-strip-light-warm-white.webp",
            "Warm White": "product-images/jj-strip-light-warm-white.webp",
            "white": "product-images/jj-strip-light-white.webp",
            "White": "product-images/jj-strip-light-white.webp",
            "blue": "product-images/jj-strip-light-blue.webp",
            "Blue": "product-images/jj-strip-light-blue.webp",
            "green": "product-images/jj-strip-light-green.webp",
            "Green": "product-images/jj-strip-light-green.webp",
            "pink": "product-images/jj-strip-light-pink.webp",
            "Pink": "product-images/jj-strip-light-pink.webp",
            "amber": "product-images/jj-strip-light-amber.webp",
            "Amber": "product-images/jj-strip-light-amber.webp",
            "ice blue": "product-images/jj-strip-light-ice-blue.webp",
            "Ice blue": "product-images/jj-strip-light-ice-blue.webp",
            "Ice Blue": "product-images/jj-strip-light-ice-blue.webp"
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
    },'''

new_strip_240 = '''    {
        "id": "jj-ultra-strips-240-leds",
        "name": "Strip Lights (240 LEDS)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 240,
        "emoji": "✨",
        "spec": "25 Meter 240 LEDs/m flexible waterproof plug & play copper wire decorative strip light.",
        "isColorBulb": true,
        "image": "product-images/jj-strip-light-ice-blue.webp",
        "images": [
            "product-images/jj-strip-light-ice-blue.webp",
            "product-images/jj-strip-light-warm-white.webp",
            "product-images/jj-strip-light-white.webp",
            "product-images/jj-strip-light-blue.webp",
            "product-images/jj-strip-light-green.webp",
            "product-images/jj-strip-light-pink.webp",
            "product-images/jj-strip-light-amber.webp"
        ],
        "variantImages": {
            "Ice blue": "product-images/jj-strip-light-ice-blue.webp",
            "Ice Blue": "product-images/jj-strip-light-ice-blue.webp",
            "ice blue": "product-images/jj-strip-light-ice-blue.webp",
            "Warm white": "product-images/jj-strip-light-warm-white.webp",
            "Warm White": "product-images/jj-strip-light-warm-white.webp",
            "white": "product-images/jj-strip-light-white.webp",
            "White": "product-images/jj-strip-light-white.webp",
            "blue": "product-images/jj-strip-light-blue.webp",
            "Blue": "product-images/jj-strip-light-blue.webp",
            "green": "product-images/jj-strip-light-green.webp",
            "Green": "product-images/jj-strip-light-green.webp",
            "pink": "product-images/jj-strip-light-pink.webp",
            "Pink": "product-images/jj-strip-light-pink.webp",
            "amber": "product-images/jj-strip-light-amber.webp",
            "Amber": "product-images/jj-strip-light-amber.webp"
        },
        "subVariantPrices": {
            "Ice blue": 240,
            "Warm white": 240,
            "White": 240,
            "Blue": 240,
            "Green": 240,
            "Pink": 240,
            "Amber": 240
        }
    },'''

prod_norm = prod_text.replace('\r\n', '\n')
assert old_rope_25m in prod_norm, "old_rope_25m not found in products.js"
prod_norm = prod_norm.replace(old_rope_25m, new_rope_25m)

assert old_strip_120 in prod_norm, "old_strip_120 not found in products.js"
prod_norm = prod_norm.replace(old_strip_120, new_strip_120)

assert old_strip_240 in prod_norm, "old_strip_240 not found in products.js"
prod_norm = prod_norm.replace(old_strip_240, new_strip_240)

with open('js/data/products.js', 'w', encoding='utf-8') as f:
    f.write(prod_norm)
print("products.js updated successfully.")

# 4. Update DOC-20260821-WA0010.html
print("4. Updating DOC-20260821-WA0010.html...")
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()

doc = doc.replace('"jj-rope-light-25m": "jj-rope-light-warm-white"', '"jj-rope-light-25m": "jj-rope-light-green"')
doc = doc.replace('"jj-ultra-strip-lights-120-leds": "jj-strip-light-warm-white"', '"jj-ultra-strip-lights-120-leds": "jj-strip-light-pink"')
doc = doc.replace('"jj-ultra-strips-240-leds": "jj-strip-light-warm-white"', '"jj-ultra-strips-240-leds": "jj-strip-light-ice-blue"')

# Update in originalProducts in doc if present
doc_rope_old = '{"id":"jj-rope-light-25m","name":"Rope Light (120 LEDS) 25 METER","category":"lights and decoratives light","brand":"JJ Ultra","price":800,"emoji":"✨","spec":"25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative rope light.","isColorBulb":true,"image":"product-images/jj-rope-light-warm-white.webp"'
doc_rope_new = '{"id":"jj-rope-light-25m","name":"Rope Light (120 LEDS) 25 METER","category":"lights and decoratives light","brand":"JJ Ultra","price":800,"emoji":"✨","spec":"25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative rope light.","isColorBulb":true,"image":"product-images/jj-rope-light-green.webp"'
doc = doc.replace(doc_rope_old, doc_rope_new)

doc_strip120_old = '{"id":"jj-ultra-strip-lights-120-leds","name":"Strip Lights (120 LEDS)","category":"lights and decoratives light","brand":"JJ Ultra","price":240,"emoji":"✨","spec":"25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative strip light.","isColorBulb":true,"image":"product-images/jj-strip-light-warm-white.webp"'
doc_strip120_new = '{"id":"jj-ultra-strip-lights-120-leds","name":"Strip Lights (120 LEDS)","category":"lights and decoratives light","brand":"JJ Ultra","price":240,"emoji":"✨","spec":"25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative strip light.","isColorBulb":true,"image":"product-images/jj-strip-light-pink.webp"'
doc = doc.replace(doc_strip120_old, doc_strip120_new)

doc_strip240_old = '{"id":"jj-ultra-strips-240-leds","name":"Strip Lights (240 LEDS)","category":"lights and decoratives light","brand":"JJ Ultra","price":240,"emoji":"✨","spec":"25 Meter 240 LEDs/m flexible waterproof plug & play copper wire decorative strip light.","isColorBulb":true,"image":"product-images/jj-strip-light-warm-white.webp"'
doc_strip240_new = '{"id":"jj-ultra-strips-240-leds","name":"Strip Lights (240 LEDS)","category":"lights and decoratives light","brand":"JJ Ultra","price":240,"emoji":"✨","spec":"25 Meter 240 LEDs/m flexible waterproof plug & play copper wire decorative strip light.","isColorBulb":true,"image":"product-images/jj-strip-light-ice-blue.webp"'
doc = doc.replace(doc_strip240_old, doc_strip240_new)

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc)
print("DOC HTML updated successfully.")

print("All updates completed successfully!")
