import json
import os

# 1. Update js/data/products.js
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    prod_content = f.read()

prod_norm = prod_content.replace('\r\n', '\n')

products_to_add = """    {
        "id": "jj-led-driver-strip-lights",
        "name": "LED Driver for Strip Lights",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": "??",
        "emoji": "⚡",
        "spec": "JJ Ultra Heavy Duty Metal SMPS Power Supply LED Driver for 12V LED Strip Lights. High efficiency power output with built-in short circuit, overload, and surge protection.",
        "image": "product-images/jj-led-driver-strip.webp",
        "images": [
            "product-images/jj-led-driver-strip.webp"
        ],
        "variantImages": {
            "3 AMP Driver": "product-images/jj-led-driver-strip.webp",
            "3 amp driver": "product-images/jj-led-driver-strip.webp",
            "5 AMP Driver": "product-images/jj-led-driver-strip.webp",
            "5 amp driver": "product-images/jj-led-driver-strip.webp",
            "10 AMP Driver": "product-images/jj-led-driver-strip.webp",
            "10 amp driver": "product-images/jj-led-driver-strip.webp",
            "RGB Driver": "product-images/jj-led-driver-strip.webp",
            "rgb driver": "product-images/jj-led-driver-strip.webp"
        },
        "subVariantPrices": {
            "3 AMP Driver": "??",
            "5 AMP Driver": "??",
            "10 AMP Driver": "??",
            "RGB Driver": "??"
        },
        "specifications": {
            "Brand": "JJ Ultra",
            "Product": "LED Driver for Strip Lights",
            "Type": "SMPS Power Supply Adapter",
            "Input Voltage": "AC 100-240V 50/60Hz",
            "Output Voltage": "DC 12V",
            "Available Variants": "3 AMP Driver, 5 AMP Driver, 10 AMP Driver, RGB Driver",
            "Body Material": "Perforated Metal Shell for Optimal Heat Dissipation",
            "Protection": "Short Circuit, Overload, Over Voltage",
            "Application": "LED Strip Lights & Decorative Lighting"
        }
    },
    {
        "id": "jj-led-driver-rope-light",
        "name": "LED Driver for Rope Light",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": "??",
        "emoji": "⚡",
        "spec": "JJ Ultra Heavy Duty Controller & Power Supply Driver for LED Rope Lights. Stable power output with high performance surge and overload protection.",
        "image": "product-images/jj-led-driver-rope.webp",
        "images": [
            "product-images/jj-led-driver-rope.webp"
        ],
        "variantImages": {
            "Rope Controller 25 Meter": "product-images/jj-led-driver-rope.webp",
            "rope controller 25 meter": "product-images/jj-led-driver-rope.webp",
            "RGB Controller 15 Meter": "product-images/jj-led-driver-rope.webp",
            "rgb controller 15 meter": "product-images/jj-led-driver-rope.webp"
        },
        "subVariantPrices": {
            "Rope Controller 25 Meter": "??",
            "RGB Controller 15 Meter": "??"
        },
        "specifications": {
            "Brand": "JJ Ultra",
            "Product": "LED Driver for Rope Light",
            "Type": "Rope Light Controller & Power Supply",
            "Input Voltage": "AC 220-240V 50Hz",
            "Available Variants": "Rope Controller 25 Meter, RGB Controller 15 Meter",
            "Body Material": "Heavy Duty Industrial Enclosure",
            "Protection": "Overload, Short Circuit & Surge Protection",
            "Application": "Single Color & RGB Decorative Rope Lights"
        }
    },
"""

marker = '    {\n        "id": "moving-rgb-rainbow-tube",'
assert marker in prod_norm, "Target marker moving-rgb-rainbow-tube not found in products.js"

if 'jj-led-driver-strip-lights' not in prod_norm:
    prod_norm = prod_norm.replace(marker, products_to_add + marker)
    with open('js/data/products.js', 'w', encoding='utf-8') as f:
        f.write(prod_norm)
    print("Successfully added new products to js/data/products.js")
else:
    print("New products already in js/data/products.js")

# 2. Update js/data/config.js
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg_content = f.read()

cfg_norm = cfg_content.replace('\r\n', '\n')
cfg_target = '    "jj-2in1-strip-light-10m": "jj-2in1-strip-light-10m-warm-white",\n'
cfg_insert = '    "jj-led-driver-strip-lights": "jj-led-driver-strip",\n    "jj-led-driver-rope-light": "jj-led-driver-rope",\n'

assert cfg_target in cfg_norm, "Target jj-2in1-strip-light-10m not found in config.js"
if 'jj-led-driver-strip-lights' not in cfg_norm:
    cfg_norm = cfg_norm.replace(cfg_target, cfg_target + cfg_insert)
    with open('js/data/config.js', 'w', encoding='utf-8') as f:
        f.write(cfg_norm)
    print("Successfully updated js/data/config.js")
else:
    print("New products already in config.js")

# 3. Update js/data/locales.js
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc_content = f.read()

loc_norm = loc_content.replace('\r\n', '\n')

bn_target = '            "Moving RGB Rainbow tube": "মুভিং আরজিবি রেইনবো টিউব",\n'
bn_insert = '            "LED Driver for Strip Lights": "এলইডি ড্রাইভার ফর স্ট্রিপ লাইটস",\n            "LED Driver for Rope Light": "এলইডি ড্রাইভার ফর রোপ লাইট",\n'

if bn_target in loc_norm and 'LED Driver for Strip Lights' not in loc_norm:
    loc_norm = loc_norm.replace(bn_target, bn_insert + bn_target)

hi_target = '            "Moving RGB Rainbow tube": "मूविंग आरजीबी रेनबो ट्यूब",\n'
hi_insert = '            "LED Driver for Strip Lights": "एलईडी ड्राइवर फॉर स्ट्रिप लाइट्स",\n            "LED Driver for Rope Light": "एलईडी ड्राइवर फॉर रोप लाइट",\n'

if hi_target in loc_norm and 'एलईडी ड्राइवर फॉर स्ट्रिप लाइट्स' not in loc_norm:
    loc_norm = loc_norm.replace(hi_target, hi_insert + hi_target)

with open('js/data/locales.js', 'w', encoding='utf-8') as f:
    f.write(loc_norm)
print("Successfully updated js/data/locales.js")

# 4. Update E-Zone_Products_Catalogue.html
with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat_content = f.read()

cat_target = '<td class="col-id">jj-2in1-strip-light-10m</td>'
if cat_target in cat_content and 'jj-led-driver-strip-lights' not in cat_content:
    cat_insert = """      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">jj-led-driver-strip-lights</td>
        <td class="col-product">
          <div>LED Driver for Strip Lights</div>
          <div class="col-spec">JJ Ultra Heavy Duty Metal SMPS Power Supply LED Driver for 12V LED Strip Lights.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">3 AMP Driver, 5 AMP Driver, 10 AMP Driver, RGB Driver</td>
        <td class="col-price">??</td>
      </tr>
      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">jj-led-driver-rope-light</td>
        <td class="col-product">
          <div>LED Driver for Rope Light</div>
          <div class="col-spec">JJ Ultra Heavy Duty Controller &amp; Power Supply Driver for LED Rope Lights.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">Rope Controller 25 Meter, RGB Controller 15 Meter</td>
        <td class="col-price">??</td>
      </tr>
"""
    idx = cat_content.find(cat_target)
    tr_end = cat_content.find('</tr>', idx)
    if tr_end != -1:
        cat_content = cat_content[:tr_end+5] + '\n' + cat_insert + cat_content[tr_end+5:]
        with open('E-Zone_Products_Catalogue.html', 'w', encoding='utf-8') as f:
            f.write(cat_content)
        print("Successfully updated E-Zone_Products_Catalogue.html")

# 5. Update DOC-20260821-WA0010.html
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc_content = f.read()

doc_target = '            {"id":"moving-rgb-rainbow-tube","name":"Moving RGB Rainbow tube",'
doc_insert = """            {"id":"jj-led-driver-strip-lights","name":"LED Driver for Strip Lights","category":"lights and decoratives light","brand":"JJ Ultra","price":"??","emoji":"⚡","spec":"JJ Ultra Heavy Duty Metal SMPS Power Supply LED Driver for 12V LED Strip Lights.","image":"product-images/jj-led-driver-strip.webp","images":["product-images/jj-led-driver-strip.webp"],"variantImages":{"3 AMP Driver":"product-images/jj-led-driver-strip.webp","5 AMP Driver":"product-images/jj-led-driver-strip.webp","10 AMP Driver":"product-images/jj-led-driver-strip.webp","RGB Driver":"product-images/jj-led-driver-strip.webp"},"subVariantPrices":{"3 AMP Driver":"??","5 AMP Driver":"??","10 AMP Driver":"??","RGB Driver":"??"}},
            {"id":"jj-led-driver-rope-light","name":"LED Driver for Rope Light","category":"lights and decoratives light","brand":"JJ Ultra","price":"??","emoji":"⚡","spec":"JJ Ultra Heavy Duty Controller & Power Supply Driver for LED Rope Lights.","image":"product-images/jj-led-driver-rope.webp","images":["product-images/jj-led-driver-rope.webp"],"variantImages":{"Rope Controller 25 Meter":"product-images/jj-led-driver-rope.webp","RGB Controller 15 Meter":"product-images/jj-led-driver-rope.webp"},"subVariantPrices":{"Rope Controller 25 Meter":"??","RGB Controller 15 Meter":"??"}},
"""

if doc_target in doc_content and 'jj-led-driver-strip-lights' not in doc_content:
    doc_content = doc_content.replace(doc_target, doc_insert + doc_target)
    with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
        f.write(doc_content)
    print("Successfully updated DOC-20260821-WA0010.html")
