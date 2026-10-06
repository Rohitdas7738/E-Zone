import os
import shutil
from PIL import Image, ImageFilter, ImageEnhance
import numpy as np

# 1. Process 7 strip light images from user uploaded collage
upload_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\7d51411a-b1de-4000-9c21-5ae17f8b7120\.user_uploaded\media_1791220892030.jpg'
if not os.path.exists(upload_path):
    upload_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\7d51411a-b1de-4000-9c21-5ae17f8b7120\.user_uploaded\media_1791217142348.jpg'

im = Image.open(upload_path).convert('RGB')
out_dir = 'product-images'
os.makedirs(out_dir, exist_ok=True)

# Precise boundaries in the collage:
# Row 1 (4 items):
# Warm White: x=0..257, y=6..318
# White: x=257..511, y=6..318
# Blue: x=511..764, y=6..318
# Green: x=764..1024, y=6..318
# Row 2 (3 items):
# Pink: x=15..345, y=325..654
# Amber: x=345..675, y=325..654
# Ice Blue: x=675..1005, y=325..654

raw_crops = {
    'warm-white': (0, 6, 257, 318),
    'white': (257, 6, 511, 318),
    'blue': (511, 6, 764, 318),
    'green': (764, 6, 1024, 318),
    'pink': (15, 325, 345, 654),
    'amber': (345, 325, 675, 654),
    'ice-blue': (675, 325, 1005, 654)
}

TARGET_SIZE = 800

for name, box in raw_crops.items():
    cr = im.crop(box)
    cw, ch = cr.size
    
    # Scale proportionally to fit within 730x730
    scale = min(730.0 / cw, 730.0 / ch)
    new_w = int(cw * scale)
    new_h = int(ch * scale)
    
    resized = cr.resize((new_w, new_h), Image.Resampling.LANCZOS)
    enh = resized.filter(ImageFilter.UnsharpMask(radius=1.2, percent=125, threshold=2))
    enh = ImageEnhance.Contrast(enh).enhance(1.03)
    enh = ImageEnhance.Color(enh).enhance(1.02)
    
    canvas = Image.new('RGB', (TARGET_SIZE, TARGET_SIZE), (255, 255, 255))
    off_x = (TARGET_SIZE - new_w) // 2
    off_y = (TARGET_SIZE - new_h) // 2
    canvas.paste(enh, (off_x, off_y))
    
    file_name = f'jj-strip-light-{name}.webp'
    target_path = os.path.join(out_dir, file_name)
    canvas.save(target_path, 'WEBP', quality=95, method=6)
    print(f'Generated {target_path} (size {canvas.size})')

# Default/flagship image copies for product IDs
shutil.copy(os.path.join(out_dir, 'jj-strip-light-warm-white.webp'), os.path.join(out_dir, 'jj-ultra-strip-lights-120-leds.webp'))
shutil.copy(os.path.join(out_dir, 'jj-strip-light-warm-white.webp'), os.path.join(out_dir, 'jj-ultra-strips-240-leds.webp'))
print('Saved flagship ID image copies.')

# 2. Update js/data/products.js
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    prod_text = f.read()

prod_text = prod_text.replace('"image": "product-images/jj-rope-light-warm-white.webp"', '"image": "product-images/jj-strip-light-warm-white.webp"')
# In images array and variantImages for the strip lights:
# Replace "product-images/jj-rope-light-*" specifically inside jj-ultra-strip-lights-120-leds and jj-ultra-strips-240-leds
# We can regex or block replace:

old_strip_120 = '''    {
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
    },'''

new_strip_120 = '''    {
        "id": "jj-ultra-strip-lights-120-leds",
        "name": "JJ ultra Strip Lights (120 LEDS)",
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

prod_norm = prod_text.replace('\r\n', '\n')
old_norm = old_strip_120.replace('\r\n', '\n')
assert old_norm in prod_norm, "Old strip light block not found in products.js"
prod_norm = prod_norm.replace(old_norm, new_strip_120)

with open('js/data/products.js', 'w', encoding='utf-8') as f:
    f.write(prod_norm)
print("Updated js/data/products.js with new strip light images!")

# 3. Update js/data/config.js
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg_text = f.read()

cfg_norm = cfg_text.replace('\r\n', '\n')
cfg_norm = cfg_norm.replace(
    '"jj-ultra-strip-lights-120-leds": "jj-rope-light-warm-white"',
    '"jj-ultra-strip-lights-120-leds": "jj-strip-light-warm-white"'
)
cfg_norm = cfg_norm.replace(
    '"jj-ultra-strips-240-leds": "jj-rope-light-warm-white"',
    '"jj-ultra-strips-240-leds": "jj-strip-light-warm-white"'
)

with open('js/data/config.js', 'w', encoding='utf-8') as f:
    f.write(cfg_norm)
print("Updated js/data/config.js with new strip light image mapping!")

# 4. Update DOC-20260821-WA0010.html
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc_text = f.read()

doc_norm = doc_text.replace('\r\n', '\n')

old_doc_strip = '''            {"id":"jj-ultra-strip-lights-120-leds","name":"JJ ultra Strip Lights (120 LEDS)","category":"lights and decoratives light","brand":"JJ Ultra","price":240,"emoji":"✨","spec":"25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative strip light.","isColorBulb":true,"image":"product-images/jj-rope-light-warm-white.webp","images":["product-images/jj-rope-light-warm-white.webp","product-images/jj-rope-light-white.webp","product-images/jj-rope-light-blue.webp","product-images/jj-rope-light-green.webp","product-images/jj-rope-light-pink.webp","product-images/jj-rope-light-amber.webp","product-images/jj-rope-light-ice-blue.webp"],"variantImages":{"Warm white":"product-images/jj-rope-light-warm-white.webp","Warm White":"product-images/jj-rope-light-warm-white.webp","white":"product-images/jj-rope-light-white.webp","White":"product-images/jj-rope-light-white.webp","blue":"product-images/jj-rope-light-blue.webp","Blue":"product-images/jj-rope-light-blue.webp","green":"product-images/jj-rope-light-green.webp","Green":"product-images/jj-rope-light-green.webp","pink":"product-images/jj-rope-light-pink.webp","Pink":"product-images/jj-rope-light-pink.webp","amber":"product-images/jj-rope-light-amber.webp","Amber":"product-images/jj-rope-light-amber.webp","ice blue":"product-images/jj-rope-light-ice-blue.webp","Ice blue":"product-images/jj-rope-light-ice-blue.webp","Ice Blue":"product-images/jj-rope-light-ice-blue.webp"},"subVariantPrices":{"Warm white":240,"White":240,"Blue":240,"Green":240,"Pink":240,"Amber":240,"Ice blue":240}},
            {"id":"jj-ultra-strips-240-leds","name":"JJ ultra Strips 240 leds","category":"lights and decoratives light","brand":"JJ Ultra","price":240,"emoji":"✨","spec":"25 Meter 240 LEDs/m flexible waterproof plug & play copper wire decorative strip light.","isColorBulb":true,"image":"product-images/jj-rope-light-warm-white.webp","images":["product-images/jj-rope-light-warm-white.webp","product-images/jj-rope-light-white.webp","product-images/jj-rope-light-blue.webp","product-images/jj-rope-light-green.webp","product-images/jj-rope-light-pink.webp","product-images/jj-rope-light-amber.webp","product-images/jj-rope-light-ice-blue.webp"],"variantImages":{"Warm white":"product-images/jj-rope-light-warm-white.webp","Warm White":"product-images/jj-rope-light-warm-white.webp","white":"product-images/jj-rope-light-white.webp","White":"product-images/jj-rope-light-white.webp","blue":"product-images/jj-rope-light-blue.webp","Blue":"product-images/jj-rope-light-blue.webp","green":"product-images/jj-rope-light-green.webp","Green":"product-images/jj-rope-light-green.webp","pink":"product-images/jj-rope-light-pink.webp","Pink":"product-images/jj-rope-light-pink.webp","amber":"product-images/jj-rope-light-amber.webp","Amber":"product-images/jj-rope-light-amber.webp","ice blue":"product-images/jj-rope-light-ice-blue.webp","Ice blue":"product-images/jj-rope-light-ice-blue.webp","Ice Blue":"product-images/jj-rope-light-ice-blue.webp"},"subVariantPrices":{"Warm white":240,"White":240,"Blue":240,"Green":240,"Pink":240,"Amber":240,"Ice blue":240}},'''

new_doc_strip = '''            {"id":"jj-ultra-strip-lights-120-leds","name":"JJ ultra Strip Lights (120 LEDS)","category":"lights and decoratives light","brand":"JJ Ultra","price":240,"emoji":"✨","spec":"25 Meter 120 LEDs/m flexible waterproof plug & play copper wire decorative strip light.","isColorBulb":true,"image":"product-images/jj-strip-light-warm-white.webp","images":["product-images/jj-strip-light-warm-white.webp","product-images/jj-strip-light-white.webp","product-images/jj-strip-light-blue.webp","product-images/jj-strip-light-green.webp","product-images/jj-strip-light-pink.webp","product-images/jj-strip-light-amber.webp","product-images/jj-strip-light-ice-blue.webp"],"variantImages":{"Warm white":"product-images/jj-strip-light-warm-white.webp","Warm White":"product-images/jj-strip-light-warm-white.webp","white":"product-images/jj-strip-light-white.webp","White":"product-images/jj-strip-light-white.webp","blue":"product-images/jj-strip-light-blue.webp","Blue":"product-images/jj-strip-light-blue.webp","green":"product-images/jj-strip-light-green.webp","Green":"product-images/jj-strip-light-green.webp","pink":"product-images/jj-strip-light-pink.webp","Pink":"product-images/jj-strip-light-pink.webp","amber":"product-images/jj-strip-light-amber.webp","Amber":"product-images/jj-strip-light-amber.webp","ice blue":"product-images/jj-strip-light-ice-blue.webp","Ice blue":"product-images/jj-strip-light-ice-blue.webp","Ice Blue":"product-images/jj-strip-light-ice-blue.webp"},"subVariantPrices":{"Warm white":240,"White":240,"Blue":240,"Green":240,"Pink":240,"Amber":240,"Ice blue":240}},
            {"id":"jj-ultra-strips-240-leds","name":"JJ ultra Strips 240 leds","category":"lights and decoratives light","brand":"JJ Ultra","price":240,"emoji":"✨","spec":"25 Meter 240 LEDs/m flexible waterproof plug & play copper wire decorative strip light.","isColorBulb":true,"image":"product-images/jj-strip-light-warm-white.webp","images":["product-images/jj-strip-light-warm-white.webp","product-images/jj-strip-light-white.webp","product-images/jj-strip-light-blue.webp","product-images/jj-strip-light-green.webp","product-images/jj-strip-light-pink.webp","product-images/jj-strip-light-amber.webp","product-images/jj-strip-light-ice-blue.webp"],"variantImages":{"Warm white":"product-images/jj-strip-light-warm-white.webp","Warm White":"product-images/jj-strip-light-warm-white.webp","white":"product-images/jj-strip-light-white.webp","White":"product-images/jj-strip-light-white.webp","blue":"product-images/jj-strip-light-blue.webp","Blue":"product-images/jj-strip-light-blue.webp","green":"product-images/jj-strip-light-green.webp","Green":"product-images/jj-strip-light-green.webp","pink":"product-images/jj-strip-light-pink.webp","Pink":"product-images/jj-strip-light-pink.webp","amber":"product-images/jj-strip-light-amber.webp","Amber":"product-images/jj-strip-light-amber.webp","ice blue":"product-images/jj-strip-light-ice-blue.webp","Ice blue":"product-images/jj-strip-light-ice-blue.webp","Ice Blue":"product-images/jj-strip-light-ice-blue.webp"},"subVariantPrices":{"Warm white":240,"White":240,"Blue":240,"Green":240,"Pink":240,"Amber":240,"Ice blue":240}},'''

assert old_doc_strip in doc_norm, "Old doc strip block not found in DOC HTML"
doc_norm = doc_norm.replace(old_doc_strip, new_doc_strip)

doc_norm = doc_norm.replace(
    '"jj-ultra-strip-lights-120-leds": "jj-rope-light-warm-white"',
    '"jj-ultra-strip-lights-120-leds": "jj-strip-light-warm-white"'
)
doc_norm = doc_norm.replace(
    '"jj-ultra-strips-240-leds": "jj-rope-light-warm-white"',
    '"jj-ultra-strips-240-leds": "jj-strip-light-warm-white"'
)

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc_norm)
print("Updated DOC-20260821-WA0010.html with new strip light images!")
