import sys

sys.stdout.reconfigure(encoding='utf-8')

# ==============================================================
# 1. Update js/data/products.js
# ==============================================================
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    pjs = f.read()

strip_connector_entry = '''    {
        "id": "jj-strip-connector-wire",
        "name": "Strip Connector",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 39,
        "originalPrice": 69,
        "discountPercent": 43,
        "emoji": "⚡",
        "spec": "JJ Ultra Solderless LED Strip Connector with Pre-Wired Red & Black Terminal Leads (8mm / 10mm Compatibility). Fast, solder-free snap lock fit — features strong copper contact pins, high-conductivity flexible wire leads, and compact transparent heat-resistant polycarbonate housing (15mm × 8mm) for easy DC 12V strip light installations without tape.",
        "image": "product-images/jj-strip-connector-wire.webp",
        "images": [
            "product-images/jj-strip-connector-wire.webp",
            "product-images/jj-strip-connector-wire-strip.webp",
            "product-images/jj-strip-connector-wire-pack.webp"
        ],
        "specifications": {
            "Brand": "JJ Ultra",
            "Product": "Strip Connector with Wire",
            "Type": "Solderless LED Strip Connector with Wire Leads",
            "Connector Dimensions": "15 mm (Length) × 8 mm (Width)",
            "Strip Compatibility": "8mm & 10mm Single Color / 2-Pin LED Strips & COB Lights",
            "Wire Leads": "High-Quality Red (+) and Black (-) Flexible Copper Wires",
            "Operating Voltage": "DC 5V / 12V / 24V Safe Operation",
            "Connection Style": "Solder-Free Snap Lock (Piercing Metal Contact Pins)",
            "Housing Material": "High-Grade Transparent Heat-Resistant Polycarbonate",
            "Features": "Strong Connection, No Loose Contact, No Soldering, No Tape Needed",
            "Application": "Power Supply Connection, Jumper Extension, False Ceiling Coves & Shelf Lighting"
        }
    },
'''

joint_clip_marker = '''        "id": "jj-joint-clip",'''
assert joint_clip_marker in pjs, "jj-joint-clip not found in products.js"

if '"jj-strip-connector-wire"' not in pjs:
    # Find the end of jj-joint-clip block
    pos = pjs.find(joint_clip_marker)
    end_pos = pjs.find('    },', pos)
    insert_pos = end_pos + len('    },')
    pjs = pjs[:insert_pos] + '\n' + strip_connector_entry.rstrip('\n') + pjs[insert_pos:]
    with open('js/data/products.js', 'w', encoding='utf-8') as f:
        f.write(pjs)
    print("Updated js/data/products.js with Strip Connector successfully!")
else:
    print("jj-strip-connector-wire already in products.js")

# ==============================================================
# 2. Update js/data/config.js
# ==============================================================
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg = f.read()

if '"jj-strip-connector-wire"' not in cfg:
    cfg = cfg.replace('"jj-joint-clip": "jj-joint-clip",',
                      '"jj-joint-clip": "jj-joint-clip",\n    "jj-strip-connector-wire": "jj-strip-connector-wire",')
    with open('js/data/config.js', 'w', encoding='utf-8') as f:
        f.write(cfg)
    print("Updated js/data/config.js successfully!")

# ==============================================================
# 3. Update js/data/locales.js
# ==============================================================
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc = f.read()

if '"Strip Connector"' not in loc:
    loc = loc.replace('"Joint Clip": "জয়েন্ট ক্লিপ",',
                      '"Joint Clip": "জয়েন্ট ক্লিপ",\n            "Strip Connector": "স্ট্রিপ কানেক্টর",\n            "Strip Connector with Wire": "তার সহ স্ট্রিপ কানেক্টর",')
    loc = loc.replace('"Joint Clip": "जॉइंट क्लिप",',
                      '"Joint Clip": "जॉइंट क्लिप",\n            "Strip Connector": "स्ट्रिप कनेक्टर",\n            "Strip Connector with Wire": "वायर के साथ स्ट्रिप कनेक्टर",')
    with open('js/data/locales.js', 'w', encoding='utf-8') as f:
        f.write(loc)
    print("Updated js/data/locales.js successfully!")

# ==============================================================
# 4. Update DOC-20260821-WA0010.html
# ==============================================================
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()

doc_joint_clip = '{"id":"jj-joint-clip","name":"Joint Clip","category":"lights and decoratives light","brand":"JJ Ultra","price":39,"originalPrice":69,"discountPercent":43,"emoji":"🔗","spec":"JJ Ultra 10mm Solderless Joint Clip & 90° Corner Connector for LED Strip Lights (Straight & L-Shape).","image":"product-images/jj-joint-clip.webp","images":["product-images/jj-joint-clip.webp","product-images/jj-joint-clip-straight.webp","product-images/jj-joint-clip-installation.webp","product-images/jj-joint-clip-wire.webp","product-images/jj-joint-clip-l-shape.webp","product-images/jj-joint-clip-l-shape-installation.webp"]}'
doc_strip_connector = '{"id":"jj-strip-connector-wire","name":"Strip Connector","category":"lights and decoratives light","brand":"JJ Ultra","price":39,"originalPrice":69,"discountPercent":43,"emoji":"⚡","spec":"JJ Ultra Solderless LED Strip Connector with Pre-Wired Red & Black Terminal Leads (8mm / 10mm).","image":"product-images/jj-strip-connector-wire.webp","images":["product-images/jj-strip-connector-wire.webp","product-images/jj-strip-connector-wire-strip.webp","product-images/jj-strip-connector-wire-pack.webp"]}'

if '"jj-strip-connector-wire"' not in doc and doc_joint_clip in doc:
    doc = doc.replace(doc_joint_clip, doc_joint_clip + ',\n            ' + doc_strip_connector)
    with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
        f.write(doc)
    print("Updated DOC-20260821-WA0010.html successfully!")

# ==============================================================
# 5. Update E-Zone_Products_Catalogue.html
# ==============================================================
with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat = f.read()

cat_joint_clip = '''      <tr>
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

cat_strip_connector = '''      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">jj-strip-connector-wire</td>
        <td class="col-product">
          <div>Strip Connector</div>
          <div class="col-spec">JJ Ultra Solderless LED Strip Connector with Pre-Wired Red &amp; Black Terminal Leads (8mm / 10mm). Solder-free snap lock fit (15mm × 8mm).</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">-</td>
        <td class="col-price">₹39</td>
      </tr>'''

if 'jj-strip-connector-wire' not in cat and cat_joint_clip in cat:
    cat = cat.replace(cat_joint_clip, cat_joint_clip + '\n' + cat_strip_connector)
    with open('E-Zone_Products_Catalogue.html', 'w', encoding='utf-8') as f:
        f.write(cat)
    print("Updated E-Zone_Products_Catalogue.html successfully!")

# ==============================================================
# 6. Update js/modules/search.js
# ==============================================================
with open('js/modules/search.js', 'r', encoding='utf-8') as f:
    sjs = f.read()

if "'strip connector':" not in sjs:
    sjs = sjs.replace("'joint clip':",
                      "'strip connector': ['strip connector', 'strip connector with wire', 'wire connector', 'strip clip'],\n            'joint clip':")
    with open('js/modules/search.js', 'w', encoding='utf-8') as f:
        f.write(sjs)
    print("Updated js/modules/search.js successfully!")

print("ALL STRIP CONNECTOR UPDATES EXECUTED!")
