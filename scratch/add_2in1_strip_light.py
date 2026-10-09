import json

# 1. Update js/data/products.js
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    prod_content = f.read()

prod_norm = prod_content.replace('\r\n', '\n')

product_to_add = """    {
        "id": "jj-2in1-strip-light-10m",
        "name": "2in1 Strip Light (10MTR)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": "??",
        "emoji": "✨",
        "spec": "10 Meter 2 in 1 flexible waterproof IP65 plug & play 100% copper wire decorative strip light (50,000 working hours, 80% energy saving, eco friendly, Model W1601).",
        "isColorBulb": true,
        "image": "product-images/jj-2in1-strip-light-10m-warm-white.webp",
        "images": [
            "product-images/jj-2in1-strip-light-10m-warm-white.webp",
            "product-images/jj-2in1-strip-light-10m-white.webp",
            "product-images/jj-2in1-strip-light-10m-green.webp",
            "product-images/jj-2in1-strip-light-10m-blue.webp",
            "product-images/jj-2in1-strip-light-10m-pink.webp",
            "product-images/jj-2in1-strip-light-10m-amber.webp",
            "product-images/jj-2in1-strip-light-10m-ice-blue.webp"
        ],
        "variantImages": {
            "Warm white": "product-images/jj-2in1-strip-light-10m-warm-white.webp",
            "Warm White": "product-images/jj-2in1-strip-light-10m-warm-white.webp",
            "warm white": "product-images/jj-2in1-strip-light-10m-warm-white.webp",
            "White": "product-images/jj-2in1-strip-light-10m-white.webp",
            "white": "product-images/jj-2in1-strip-light-10m-white.webp",
            "Green": "product-images/jj-2in1-strip-light-10m-green.webp",
            "green": "product-images/jj-2in1-strip-light-10m-green.webp",
            "Blue": "product-images/jj-2in1-strip-light-10m-blue.webp",
            "blue": "product-images/jj-2in1-strip-light-10m-blue.webp",
            "Pink": "product-images/jj-2in1-strip-light-10m-pink.webp",
            "pink": "product-images/jj-2in1-strip-light-10m-pink.webp",
            "Amber": "product-images/jj-2in1-strip-light-10m-amber.webp",
            "amber": "product-images/jj-2in1-strip-light-10m-amber.webp",
            "Ice blue": "product-images/jj-2in1-strip-light-10m-ice-blue.webp",
            "Ice Blue": "product-images/jj-2in1-strip-light-10m-ice-blue.webp",
            "ice blue": "product-images/jj-2in1-strip-light-10m-ice-blue.webp"
        },
        "subVariantPrices": {
            "Warm white": "??",
            "White": "??",
            "Green": "??",
            "Blue": "??",
            "Pink": "??",
            "Amber": "??",
            "Ice blue": "??"
        },
        "specifications": {
            "Brand": "JJ Ultra",
            "Series": "JJ Ultra Gold 2 in 1 Strip Light",
            "Length": "10 Metre (10MTR)",
            "Waterproof": "IP65 Waterproof",
            "Wire": "100% Copper Wire",
            "Life": "50,000 Working Hours",
            "Efficiency": "80% Energy Saving, Eco Friendly",
            "Model": "W1601",
            "Category": "Decoratives & Lights"
        }
    },
"""

marker = '    {\n        "id": "moving-rgb-rainbow-tube",'
assert marker in prod_norm, "Target marker moving-rgb-rainbow-tube not found in products.js"

if 'jj-2in1-strip-light-10m' not in prod_norm:
    prod_norm = prod_norm.replace(marker, product_to_add + marker)
    with open('js/data/products.js', 'w', encoding='utf-8') as f:
        f.write(prod_norm)
    print("Successfully added jj-2in1-strip-light-10m to js/data/products.js")
else:
    print("jj-2in1-strip-light-10m already in js/data/products.js")

# 2. Update js/data/config.js
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg_content = f.read()

cfg_norm = cfg_content.replace('\r\n', '\n')
cfg_target = '    "jj-strip-light-rgb-25m": "jj-strip-light-rgb-25m",\n'
cfg_insert = '    "jj-2in1-strip-light-10m": "jj-2in1-strip-light-10m-warm-white",\n'

assert cfg_target in cfg_norm, "Target jj-strip-light-rgb-25m not found in config.js"
if 'jj-2in1-strip-light-10m' not in cfg_norm:
    cfg_norm = cfg_norm.replace(cfg_target, cfg_target + cfg_insert)
    with open('js/data/config.js', 'w', encoding='utf-8') as f:
        f.write(cfg_norm)
    print("Successfully added jj-2in1-strip-light-10m to js/data/config.js")
else:
    print("jj-2in1-strip-light-10m already in config.js")

# 3. Update js/data/locales.js
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc_content = f.read()

loc_norm = loc_content.replace('\r\n', '\n')

bn_target = '            "Moving RGB Rainbow tube": "মুভিং আরজিবি রেইনবো টিউব",\n'
bn_insert = '            "2in1 Strip Light (10MTR)": "২ইন১ স্ট্রিপ লাইট (১০ মিটার)",\n'

if bn_target in loc_norm and '2in1 Strip Light (10MTR)' not in loc_norm:
    loc_norm = loc_norm.replace(bn_target, bn_insert + bn_target)

hi_target = '            "Moving RGB Rainbow tube": "मूविंग आरजीबी रेनबो ट्यूब",\n'
hi_insert = '            "2in1 Strip Light (10MTR)": "2इन1 स्ट्रिप लाइट (10 मीटर)",\n'

if hi_target in loc_norm and '2इन1 स्ट्रिप लाइट' not in loc_norm:
    loc_norm = loc_norm.replace(hi_target, hi_insert + hi_target)

with open('js/data/locales.js', 'w', encoding='utf-8') as f:
    f.write(loc_norm)
print("Successfully updated js/data/locales.js")

# 4. Update E-Zone_Products_Catalogue.html
with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat_content = f.read()

cat_target = '<td class="col-id">jj-strip-light-rgb-25m</td>'
if cat_target in cat_content and 'jj-2in1-strip-light-10m' not in cat_content:
    cat_insert = """      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">jj-2in1-strip-light-10m</td>
        <td class="col-product">
          <div>2in1 Strip Light (10MTR)</div>
          <div class="col-spec">10 Meter 2 in 1 flexible waterproof IP65 plug &amp; play 100% copper wire decorative strip light (Model W1601).</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">Warm white, White, Green, Blue, Pink, Amber, Ice blue</td>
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
doc_insert = '            {"id":"jj-2in1-strip-light-10m","name":"2in1 Strip Light (10MTR)","category":"lights and decoratives light","brand":"JJ Ultra","price":"??","emoji":"✨","spec":"10 Meter 2 in 1 flexible waterproof IP65 plug & play 100% copper wire decorative strip light.","isColorBulb":true,"image":"product-images/jj-2in1-strip-light-10m-warm-white.webp","images":["product-images/jj-2in1-strip-light-10m-warm-white.webp","product-images/jj-2in1-strip-light-10m-white.webp","product-images/jj-2in1-strip-light-10m-green.webp","product-images/jj-2in1-strip-light-10m-blue.webp","product-images/jj-2in1-strip-light-10m-pink.webp","product-images/jj-2in1-strip-light-10m-amber.webp","product-images/jj-2in1-strip-light-10m-ice-blue.webp"],"variantImages":{"Warm white":"product-images/jj-2in1-strip-light-10m-warm-white.webp","White":"product-images/jj-2in1-strip-light-10m-white.webp","Green":"product-images/jj-2in1-strip-light-10m-green.webp","Blue":"product-images/jj-2in1-strip-light-10m-blue.webp","Pink":"product-images/jj-2in1-strip-light-10m-pink.webp","Amber":"product-images/jj-2in1-strip-light-10m-amber.webp","Ice blue":"product-images/jj-2in1-strip-light-10m-ice-blue.webp"},"subVariantPrices":{"Warm white":"??","White":"??","Green":"??","Blue":"??","Pink":"??","Amber":"??","Ice blue":"??"}},\n'

if doc_target in doc_content and 'jj-2in1-strip-light-10m' not in doc_content:
    doc_content = doc_content.replace(doc_target, doc_insert + doc_target)

doc_img_target = '            "jj-strip-light-rgb-25m": "jj-strip-light-rgb-25m",\n'
doc_img_insert = '            "jj-2in1-strip-light-10m": "jj-2in1-strip-light-10m-warm-white",\n'
if doc_img_target in doc_content and 'jj-2in1-strip-light-10m' not in doc_content:
    doc_content = doc_content.replace(doc_img_target, doc_img_target + doc_img_insert)

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc_content)
print("Successfully updated DOC-20260821-WA0010.html")
