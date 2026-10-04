import re

# 1. Update js/data/products.js
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    text = f.read()

text_norm = text.replace('\r\n', '\n')

old_block = """    {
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
    },"""

new_block = """    {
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
    },"""

assert old_block in text_norm, "Old block not found in products.js"
text_norm = text_norm.replace(old_block, new_block)

with open('js/data/products.js', 'w', encoding='utf-8') as f:
    f.write(text_norm)
print("Updated js/data/products.js with price 800!")

# 2. Update DOC-20260821-WA0010.html
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc_text = f.read()

doc_text_norm = doc_text.replace('\r\n', '\n')

old_doc_block = '{"id":"jj-rope-light-25m","name":"Rope Light (120 LEDS) 25 METER","category":"lights and decoratives light","brand":"JJ Ultra","price":899,"emoji":"✨","spec":"25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative rope light.","isColorBulb":true,"image":"product-images/jj-rope-light-warm-white.webp","images":["product-images/jj-rope-light-warm-white.webp","product-images/jj-rope-light-white.webp","product-images/jj-rope-light-blue.webp","product-images/jj-rope-light-green.webp","product-images/jj-rope-light-pink.webp","product-images/jj-rope-light-amber.webp","product-images/jj-rope-light-ice-blue.webp"],"variantImages":{"Warm white":"product-images/jj-rope-light-warm-white.webp","Warm White":"product-images/jj-rope-light-warm-white.webp","white":"product-images/jj-rope-light-white.webp","White":"product-images/jj-rope-light-white.webp","blue":"product-images/jj-rope-light-blue.webp","Blue":"product-images/jj-rope-light-blue.webp","green":"product-images/jj-rope-light-green.webp","Green":"product-images/jj-rope-light-green.webp","pink":"product-images/jj-rope-light-pink.webp","Pink":"product-images/jj-rope-light-pink.webp","amber":"product-images/jj-rope-light-amber.webp","Amber":"product-images/jj-rope-light-amber.webp","ice blue":"product-images/jj-rope-light-ice-blue.webp","Ice blue":"product-images/jj-rope-light-ice-blue.webp","Ice Blue":"product-images/jj-rope-light-ice-blue.webp"},"subVariantPrices":{"Warm white":899,"White":899,"Blue":899,"Green":899,"Pink":899,"Amber":899,"Ice blue":899}},'

new_doc_block = '{"id":"jj-rope-light-25m","name":"Rope Light (120 LEDS) 25 METER","category":"lights and decoratives light","brand":"JJ Ultra","price":800,"emoji":"✨","spec":"25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative rope light.","isColorBulb":true,"image":"product-images/jj-rope-light-warm-white.webp","images":["product-images/jj-rope-light-warm-white.webp","product-images/jj-rope-light-white.webp","product-images/jj-rope-light-blue.webp","product-images/jj-rope-light-green.webp","product-images/jj-rope-light-pink.webp","product-images/jj-rope-light-amber.webp","product-images/jj-rope-light-ice-blue.webp"],"variantImages":{"Warm white":"product-images/jj-rope-light-warm-white.webp","Warm White":"product-images/jj-rope-light-warm-white.webp","white":"product-images/jj-rope-light-white.webp","White":"product-images/jj-rope-light-white.webp","blue":"product-images/jj-rope-light-blue.webp","Blue":"product-images/jj-rope-light-blue.webp","green":"product-images/jj-rope-light-green.webp","Green":"product-images/jj-rope-light-green.webp","pink":"product-images/jj-rope-light-pink.webp","Pink":"product-images/jj-rope-light-pink.webp","amber":"product-images/jj-rope-light-amber.webp","Amber":"product-images/jj-rope-light-amber.webp","ice blue":"product-images/jj-rope-light-ice-blue.webp","Ice blue":"product-images/jj-rope-light-ice-blue.webp","Ice Blue":"product-images/jj-rope-light-ice-blue.webp"},"subVariantPrices":{"Warm white":800,"White":800,"Blue":800,"Green":800,"Pink":800,"Amber":800,"Ice blue":800}},'

assert old_doc_block in doc_text_norm, "Old doc block not found in DOC HTML"
doc_text_norm = doc_text_norm.replace(old_doc_block, new_doc_block)

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc_text_norm)
print("Updated DOC-20260821-WA0010.html with price 800!")
