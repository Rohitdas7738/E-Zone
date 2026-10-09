import json

# 1. Update js/data/products.js
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    prod_content = f.read()

prod_norm = prod_content.replace('\r\n', '\n')

product_to_add = """    {
        "id": "philips-smart-led-bulb",
        "name": "Philips Smart LED Bulb",
        "category": "lights and decoratives light",
        "brand": "Philips",
        "price": 499,
        "originalPrice": 899,
        "discountPercent": 44,
        "emoji": "💡",
        "spec": "Philips Smart LED Bulb (Wi-Fi Enabled, Connected by WiZ) featuring 16 million colors, warm-to-cool tuneable white light, dimmable controls, scheduling & timers, and voice assistant support (Alexa, Google Assistant, Siri).",
        "isWattBulb": true,
        "image": "product-images/philips-smart-bulb-9w.webp",
        "images": [
            "product-images/philips-smart-bulb-9w.webp",
            "product-images/philips-smart-bulb-10w.webp",
            "product-images/philips-smart-bulb-12w.webp"
        ],
        "variantImages": {
            "9W": "product-images/philips-smart-bulb-9w.webp",
            "10W": "product-images/philips-smart-bulb-10w.webp",
            "12W": "product-images/philips-smart-bulb-12w.webp",
            "9 Watt": "product-images/philips-smart-bulb-9w.webp",
            "10 Watt": "product-images/philips-smart-bulb-10w.webp",
            "12 Watt": "product-images/philips-smart-bulb-12w.webp"
        },
        "subVariantPrices": {
            "9W": 499,
            "10W": 549,
            "12W": 649
        },
        "specifications": {
            "Brand": "Philips",
            "Model": "Smart LED Bulb",
            "Smart Platform": "WiZ Connected (Wi-Fi + Bluetooth)",
            "Available Wattage": "9W, 10W, 12W",
            "Cap Fitting": "E27 / B22 Standard Base",
            "Color Output": "16 Million Colors (Full RGB + Tuneable White)",
            "Voice Control": "Works with Amazon Alexa, Google Assistant & Siri",
            "Dimmable": "Yes via WiZ App and Voice",
            "Category": "Decoratives & Lights"
        }
    },
"""

marker = '    {\n        "id": "rgb-tube-light",'
assert marker in prod_norm, "Target marker rgb-tube-light not found in products.js"

if 'philips-smart-led-bulb' not in prod_norm:
    prod_norm = prod_norm.replace(marker, product_to_add + marker)
    with open('js/data/products.js', 'w', encoding='utf-8') as f:
        f.write(prod_norm)
    print("Successfully updated js/data/products.js with Philips Smart LED Bulb")
else:
    print("philips-smart-led-bulb already in js/data/products.js")

# 2. Update js/data/config.js
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg_content = f.read()

cfg_norm = cfg_content.replace('\r\n', '\n')
cfg_target = '    "rgb-tube-light": "rgb-tube-light",\n'
cfg_insert = '    "philips-smart-led-bulb": "philips-smart-bulb-9w",\n'

assert cfg_target in cfg_norm, "Target rgb-tube-light not found in config.js"
if 'philips-smart-led-bulb' not in cfg_norm:
    cfg_norm = cfg_norm.replace(cfg_target, cfg_target + cfg_insert)
    with open('js/data/config.js', 'w', encoding='utf-8') as f:
        f.write(cfg_norm)
    print("Successfully updated js/data/config.js")
else:
    print("philips-smart-led-bulb already in config.js")

# 3. Update js/data/locales.js
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc_content = f.read()

loc_norm = loc_content.replace('\r\n', '\n')

bn_target = '            "RGB Tube Light": "আরজিবি টিউব লাইট",\n'
bn_insert = '            "Philips Smart LED Bulb": "ফিলিপস স্মার্ট এলইডি বাল্ব",\n'

if bn_target in loc_norm and 'Philips Smart LED Bulb' not in loc_norm:
    loc_norm = loc_norm.replace(bn_target, bn_target + bn_insert)

hi_target = '            "RGB Tube Light": "आरजीबी ट्यूब लाइट",\n'
hi_insert = '            "Philips Smart LED Bulb": "फिलिप्स स्मार्ट एलईडी बल्ब",\n'

if hi_target in loc_norm and 'फिलिप्स स्मार्ट এলইডি बल्ब' not in loc_norm:
    loc_norm = loc_norm.replace(hi_target, hi_target + hi_insert)

with open('js/data/locales.js', 'w', encoding='utf-8') as f:
    f.write(loc_norm)
print("Successfully updated js/data/locales.js")

# 4. Update E-Zone_Products_Catalogue.html
with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat_content = f.read()

cat_target = '<td class="col-id">rgb-tube-light</td>'
if cat_target in cat_content and 'philips-smart-led-bulb' not in cat_content:
    cat_insert = """      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">philips-smart-led-bulb</td>
        <td class="col-product">
          <div>Philips Smart LED Bulb</div>
          <div class="col-spec">Wi-Fi Connected by WiZ, 16M Colors, Voice &amp; App Control (9W, 10W, 12W)</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">Philips</span>
        </td>
        <td class="col-variants">9W, 10W, 12W</td>
        <td class="col-price">₹499 - ₹649</td>
      </tr>
"""
    # Insert after the closing tr of rgb-tube-light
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

doc_target = '            {"id":"rgb-tube-light","name":"RGB Tube Light",'
doc_insert = '            {"id":"philips-smart-led-bulb","name":"Philips Smart LED Bulb","category":"lights and decoratives light","brand":"Philips","price":499,"originalPrice":899,"discountPercent":44,"emoji":"💡","spec":"Philips Smart LED Bulb (Wi-Fi Enabled, Connected by WiZ) with 16 million colors and voice control.","isWattBulb":true,"image":"product-images/philips-smart-bulb-9w.webp","images":["product-images/philips-smart-bulb-9w.webp","product-images/philips-smart-bulb-10w.webp","product-images/philips-smart-bulb-12w.webp"],"variantImages":{"9W":"product-images/philips-smart-bulb-9w.webp","10W":"product-images/philips-smart-bulb-10w.webp","12W":"product-images/philips-smart-bulb-12w.webp"},"subVariantPrices":{"9W":499,"10W":549,"12W":649}},\n'

if doc_target in doc_content and 'philips-smart-led-bulb' not in doc_content:
    doc_content = doc_content.replace(doc_target, doc_insert + doc_target)

doc_img_target = '            "rgb-tube-light": "rgb-tube-light",\n'
doc_img_insert = '            "philips-smart-led-bulb": "philips-smart-bulb-9w",\n'
if doc_img_target in doc_content and 'philips-smart-led-bulb' not in doc_content:
    doc_content = doc_content.replace(doc_img_target, doc_img_target + doc_img_insert)

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc_content)
print("Successfully updated DOC-20260821-WA0010.html")
