import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

# ==============================================================
# 1. Update js/data/products.js
# ==============================================================
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    pjs = f.read()

# 1.1 Update 2in1 Strip Light
old_2in1 = '''    {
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
    },'''

new_2in1 = '''    {
        "id": "jj-2in1-strip-light-25m",
        "aliasId": "jj-2in1-strip-light-10m",
        "name": "2in1 Strip Light (25 MTR)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 699,
        "originalPrice": 1099,
        "discountPercent": 36,
        "emoji": "✨",
        "spec": "25 Meter 2 in 1 flexible waterproof IP65 plug & play 100% copper wire decorative strip light (50,000 working hours, 80% energy saving, eco friendly, Model W1601).",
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
            "Warm white": 699,
            "White": 699,
            "Green": 699,
            "Blue": 699,
            "Pink": 699,
            "Amber": 699,
            "Ice blue": 699
        },
        "specifications": {
            "Brand": "JJ Ultra",
            "Series": "JJ Ultra Gold 2 in 1 Strip Light",
            "Length": "25 Metre (25MTR)",
            "Waterproof": "IP65 Waterproof",
            "Wire": "100% Copper Wire",
            "Life": "50,000 Working Hours",
            "Efficiency": "80% Energy Saving, Eco Friendly",
            "Model": "W1601",
            "Category": "Decoratives & Lights"
        }
    },'''

assert old_2in1 in pjs, "old_2in1 not found in products.js"
pjs = pjs.replace(old_2in1, new_2in1, 1)

# 1.2 Add Joint Clip
joint_clip_entry = '''    {
        "id": "jj-joint-clip",
        "name": "Joint Clip",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 39,
        "originalPrice": 69,
        "discountPercent": 43,
        "emoji": "🔗",
        "spec": "JJ Ultra 10mm Solderless Joint Clip & 90° Corner Connector for LED Strip Lights (Straight & L-Shape). Fast, solder-free snap lock fit — features high-conductivity copper pins, slide-in wire connections, and durable transparent heat-resistant polycarbonate body.",
        "image": "product-images/jj-joint-clip.webp",
        "images": [
            "product-images/jj-joint-clip.webp",
            "product-images/jj-joint-clip-installation.webp",
            "product-images/jj-joint-clip-wire.webp",
            "product-images/jj-joint-clip-l-shape.webp",
            "product-images/jj-joint-clip-l-shape-installation.webp"
        ],
        "variantImages": {
            "Straight (10mm)": "product-images/jj-joint-clip.webp",
            "L-Shape 90° Corner": "product-images/jj-joint-clip-l-shape.webp"
        },
        "subVariantPrices": {
            "Straight (10mm)": 39,
            "L-Shape 90° Corner": 39
        },
        "specifications": {
            "Brand": "JJ Ultra",
            "Product": "Joint Clip",
            "Type": "Solderless LED Strip Joint Clip & Corner Connector",
            "Compatibility": "10mm (and 8mm) LED Strip Lights & COB Strips",
            "Connection Style": "Snap-Lock Solderless Pins (No Soldering, No Tape Needed)",
            "Available Types": "Straight Joint Connector & L-Shape 90° Corner Connector",
            "Material": "High-Grade Transparent Polycarbonate & High-Conductivity Copper Pins",
            "Wire Connection": "Slide-In Positive (+) and Negative (-) Wire Terminals",
            "Installation": "Easy 4-Step: Cut at copper dots → Lift clip → Insert strip → Press to lock",
            "Safety": "Strong Locking Clip, Heat-Resistant & Safe Connection",
            "Application": "False Ceiling Corners, Cove Lighting, Architectural & Festival LED Strip Connections"
        }
    },
'''

if '"jj-joint-clip"' not in pjs:
    target_pos = pjs.find(new_2in1) + len(new_2in1)
    pjs = pjs[:target_pos] + '\n' + joint_clip_entry.rstrip('\n') + pjs[target_pos:]
    with open('js/data/products.js', 'w', encoding='utf-8') as f:
        f.write(pjs)
    print("Updated js/data/products.js with 2in1 699 price and Joint Clip successfully!")
else:
    with open('js/data/products.js', 'w', encoding='utf-8') as f:
        f.write(pjs)
    print("Updated 2in1 strip light pricing in products.js")

# ==============================================================
# 2. Update js/data/config.js
# ==============================================================
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg = f.read()

if '"jj-joint-clip"' not in cfg:
    cfg = cfg.replace('"jj-connector-plus-50m": "jj-connector-plus-50m",',
                      '"jj-connector-plus-50m": "jj-connector-plus-50m",\n    "jj-joint-clip": "jj-joint-clip",\n    "jj-2in1-strip-light-25m": "jj-2in1-strip-light-10m-warm-white",')
    with open('js/data/config.js', 'w', encoding='utf-8') as f:
        f.write(cfg)
    print("Updated js/data/config.js successfully!")

# ==============================================================
# 3. Update js/data/locales.js
# ==============================================================
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc = f.read()

if '"Joint Clip"' not in loc:
    loc = loc.replace('"Connector Plus": "কানেক্টর প্লাস",',
                      '"Connector Plus": "কানেক্টর প্লাস",\n            "Joint Clip": "জয়েন্ট ক্লিপ",\n            "2in1 Strip Light (25 MTR)": "২ ইন ১ স্ট্রিপ লাইট (২৫ মিটার)",\n            "JJ Ultra 2 in 1 Strip Light (25 MTR)": "জেজে আল্ট্রা ২ ইন ১ স্ট্রিপ লাইট (২৫ মিটার)",\n            "Straight (10mm)": "সোজা (১০ মিমি)",\n            "L-Shape 90° Corner": "এল-শেপ ৯০° কর্নার",')
    loc = loc.replace('"Connector Plus": "कनेक्टर प्लस",',
                      '"Connector Plus": "कनेक्टर प्लस",\n            "Joint Clip": "जॉइंट क्लिप",\n            "2in1 Strip Light (25 MTR)": "2 इन 1 स्ट्रिप लाइट (25 मीटर)",\n            "JJ Ultra 2 in 1 Strip Light (25 MTR)": "जेजे अल्ट्रा 2 इन 1 स्ट्रिप लाइट (25 मीटर)",\n            "Straight (10mm)": "स्ट्रेट (10 मिमी)",\n            "L-Shape 90° Corner": "एल-शेप 90° कॉर्नर",')
    with open('js/data/locales.js', 'w', encoding='utf-8') as f:
        f.write(loc)
    print("Updated js/data/locales.js successfully!")

# ==============================================================
# 4. Update DOC-20260821-WA0010.html
# ==============================================================
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()

old_doc_2in1 = '{"id":"jj-2in1-strip-light-10m","name":"2in1 Strip Light (10MTR)","category":"lights and decoratives light","brand":"JJ Ultra","price":"??","emoji":"✨","spec":"10 Meter 2 in 1 flexible waterproof IP65 plug & play 100% copper wire decorative strip light.","isColorBulb":true,"image":"product-images/jj-2in1-strip-light-10m-warm-white.webp","images":["product-images/jj-2in1-strip-light-10m-warm-white.webp","product-images/jj-2in1-strip-light-10m-white.webp","product-images/jj-2in1-strip-light-10m-green.webp","product-images/jj-2in1-strip-light-10m-blue.webp","product-images/jj-2in1-strip-light-10m-pink.webp","product-images/jj-2in1-strip-light-10m-amber.webp","product-images/jj-2in1-strip-light-10m-ice-blue.webp"],"variantImages":{"Warm white":"product-images/jj-2in1-strip-light-10m-warm-white.webp","White":"product-images/jj-2in1-strip-light-10m-white.webp","Green":"product-images/jj-2in1-strip-light-10m-green.webp","Blue":"product-images/jj-2in1-strip-light-10m-blue.webp","Pink":"product-images/jj-2in1-strip-light-10m-pink.webp","Amber":"product-images/jj-2in1-strip-light-10m-amber.webp","Ice blue":"product-images/jj-2in1-strip-light-10m-ice-blue.webp"},"subVariantPrices":{"Warm white":"??","White":"??","Green":"??","Blue":"??","Pink":"??","Amber":"??","Ice blue":"??"}}'
new_doc_2in1 = '{"id":"jj-2in1-strip-light-25m","name":"2in1 Strip Light (25 MTR)","category":"lights and decoratives light","brand":"JJ Ultra","price":699,"originalPrice":1099,"discountPercent":36,"emoji":"✨","spec":"25 Meter 2 in 1 flexible waterproof IP65 plug & play 100% copper wire decorative strip light.","isColorBulb":true,"image":"product-images/jj-2in1-strip-light-10m-warm-white.webp","images":["product-images/jj-2in1-strip-light-10m-warm-white.webp","product-images/jj-2in1-strip-light-10m-white.webp","product-images/jj-2in1-strip-light-10m-green.webp","product-images/jj-2in1-strip-light-10m-blue.webp","product-images/jj-2in1-strip-light-10m-pink.webp","product-images/jj-2in1-strip-light-10m-amber.webp","product-images/jj-2in1-strip-light-10m-ice-blue.webp"],"variantImages":{"Warm white":"product-images/jj-2in1-strip-light-10m-warm-white.webp","White":"product-images/jj-2in1-strip-light-10m-white.webp","Green":"product-images/jj-2in1-strip-light-10m-green.webp","Blue":"product-images/jj-2in1-strip-light-10m-blue.webp","Pink":"product-images/jj-2in1-strip-light-10m-pink.webp","Amber":"product-images/jj-2in1-strip-light-10m-amber.webp","Ice blue":"product-images/jj-2in1-strip-light-10m-ice-blue.webp"},"subVariantPrices":{"Warm white":699,"White":699,"Green":699,"Blue":699,"Pink":699,"Amber":699,"Ice blue":699}}'

doc_joint_clip = '{"id":"jj-joint-clip","name":"Joint Clip","category":"lights and decoratives light","brand":"JJ Ultra","price":39,"originalPrice":69,"discountPercent":43,"emoji":"🔗","spec":"JJ Ultra 10mm Solderless Joint Clip & 90° Corner Connector for LED Strip Lights (Straight & L-Shape).","image":"product-images/jj-joint-clip.webp","images":["product-images/jj-joint-clip.webp","product-images/jj-joint-clip-installation.webp","product-images/jj-joint-clip-wire.webp","product-images/jj-joint-clip-l-shape.webp","product-images/jj-joint-clip-l-shape-installation.webp"]}'

if old_doc_2in1 in doc:
    doc = doc.replace(old_doc_2in1, new_doc_2in1 + ',\n            ' + doc_joint_clip, 1)
    with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
        f.write(doc)
    print("Updated DOC-20260821-WA0010.html successfully!")

# ==============================================================
# 5. Update E-Zone_Products_Catalogue.html
# ==============================================================
with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat = f.read()

old_cat_2in1 = '''      <tr>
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
      </tr>'''

new_cat_2in1 = '''      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">jj-2in1-strip-light-25m</td>
        <td class="col-product">
          <div>2in1 Strip Light (25 MTR)</div>
          <div class="col-spec">25 Meter 2 in 1 flexible waterproof IP65 plug &amp; play 100% copper wire decorative strip light (Model W1601).</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">Warm white, White, Green, Blue, Pink, Amber, Ice blue</td>
        <td class="col-price">₹699</td>
      </tr>'''

new_cat_joint_clip = '''      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">jj-joint-clip</td>
        <td class="col-product">
          <div>Joint Clip</div>
          <div class="col-spec">JJ Ultra 10mm Solderless Joint Clip &amp; 90° Corner Connector for LED Strip Lights (Straight &amp; L-Shape). Fast, solder-free snap lock fit.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">Straight (10mm), L-Shape 90° Corner</td>
        <td class="col-price">₹39</td>
      </tr>'''

if old_cat_2in1 in cat:
    cat = cat.replace(old_cat_2in1, new_cat_2in1 + '\n' + new_cat_joint_clip, 1)
    with open('E-Zone_Products_Catalogue.html', 'w', encoding='utf-8') as f:
        f.write(cat)
    print("Updated E-Zone_Products_Catalogue.html successfully!")

# ==============================================================
# 6. Update js/modules/search.js
# ==============================================================
with open('js/modules/search.js', 'r', encoding='utf-8') as f:
    sjs = f.read()

if "'joint clip':" not in sjs:
    sjs = sjs.replace("'connector': [",
                      "'joint clip': ['joint clip', 'strip connector', 'corner connector', 'l-shape connector', '10mm connector', 'clip'],\n            'clip': ['joint clip', 'connector', 'strip clip'],\n            'connector': [")
    with open('js/modules/search.js', 'w', encoding='utf-8') as f:
        f.write(sjs)
    print("Updated js/modules/search.js successfully!")

print("ALL PRICING AND JOINT CLIP UPDATES COMPLETED!")
