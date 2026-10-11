import sys

sys.stdout.reconfigure(encoding='utf-8')

# ==============================================================
# 1. Update js/data/products.js
# ==============================================================
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    pjs = f.read()

profile_product_entry = '''    {
        "id": "jj-metal-concealed-profile-17mm-2m",
        "name": "Metal Concealed Profile 17MM (With End Cap and Clip) 2 Meter",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 149,
        "originalPrice": 249,
        "discountPercent": 40,
        "emoji": "💡",
        "spec": "JJ Ultra 17MM Metal Concealed Profile Light (2 Meter Length) with Frosted Polycarbonate Diffuser, End Caps & Mounting Clips. High-grade extruded aluminium channel (17.66mm × 15.53mm × 6.52mm) for flush false ceiling, cove, wall, corridor, office and cabinet recessed LED strip lighting. Available in Concealed (₹149) and Surface (₹179) variants.",
        "image": "product-images/jj-metal-concealed-profile-17mm-2m.webp",
        "images": [
            "product-images/jj-metal-concealed-profile-17mm-2m.webp",
            "product-images/jj-metal-concealed-profile-17mm-2m-app.webp",
            "product-images/jj-metal-concealed-profile-17mm-2m-dims.webp",
            "product-images/jj-metal-concealed-profile-17mm-2m-cross.webp",
            "product-images/jj-metal-concealed-profile-17mm-2m-pack.webp"
        ],
        "variantImages": {
            "Concealed": "product-images/jj-metal-concealed-profile-17mm-2m.webp"
        },
        "variantGalleries": {
            "Concealed": [
                "product-images/jj-metal-concealed-profile-17mm-2m.webp",
                "product-images/jj-metal-concealed-profile-17mm-2m-app.webp",
                "product-images/jj-metal-concealed-profile-17mm-2m-dims.webp",
                "product-images/jj-metal-concealed-profile-17mm-2m-cross.webp",
                "product-images/jj-metal-concealed-profile-17mm-2m-pack.webp"
            ]
        },
        "subVariantPrices": {
            "Concealed": 149,
            "Surface": 179
        },
        "specifications": {
            "Brand": "JJ Ultra",
            "Product": "Metal Concealed Profile 17MM (With End Cap and Clip) 2 Meter",
            "Available Variants": "Concealed (Recessed / Concil) & Surface Mount",
            "Length": "2 Meter (2000 mm)",
            "Total Width": "17.66 mm (Nominal 18 mm)",
            "Inner Width": "15.53 mm (Fits standard 8mm, 10mm & 12mm LED / COB Strips)",
            "Height / Depth": "6.52 mm (Slim 6mm profile design)",
            "Material": "Heavy-Duty Extruded Aircraft Aluminium Channel",
            "Diffuser Cover": "Milky White Curved Polycarbonate (PC) Frosted Diffuser",
            "Included Accessories": "2 × End Caps, 2 × End Caps with Wire Hole, 2 × Metal Mounting Clips",
            "Heat Dissipation": "High-Efficiency Passive Aluminium Heat Sink Protection",
            "Application": "False Ceiling Concealed Grooves, Cove Lighting, Office Corridors, Under-Cabinet, Wardrobes & Architectural Accent Lighting"
        }
    },
'''

marker = '''        "id": "jj-strip-connector-wire",'''
assert marker in pjs, "jj-strip-connector-wire marker not found in products.js"

if '"jj-metal-concealed-profile-17mm-2m"' not in pjs:
    pos = pjs.find(marker)
    end_pos = pjs.find('    },', pos)
    insert_pos = end_pos + len('    },')
    pjs = pjs[:insert_pos] + '\n' + profile_product_entry.rstrip('\n') + pjs[insert_pos:]
    with open('js/data/products.js', 'w', encoding='utf-8') as f:
        f.write(pjs)
    print("Updated js/data/products.js with Metal Concealed Profile successfully!")
else:
    print("jj-metal-concealed-profile-17mm-2m already exists in products.js")

# ==============================================================
# 2. Update js/data/config.js
# ==============================================================
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg = f.read()

if '"jj-metal-concealed-profile-17mm-2m"' not in cfg:
    cfg = cfg.replace('"jj-strip-connector-wire": "jj-strip-connector-wire",',
                      '"jj-strip-connector-wire": "jj-strip-connector-wire",\n    "jj-metal-concealed-profile-17mm-2m": "jj-metal-concealed-profile-17mm-2m",')
    with open('js/data/config.js', 'w', encoding='utf-8') as f:
        f.write(cfg)
    print("Updated js/data/config.js successfully!")

# ==============================================================
# 3. Update js/data/locales.js
# ==============================================================
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc = f.read()

if '"Metal Concealed Profile 17MM (With End Cap and Clip) 2 Meter"' not in loc:
    loc = loc.replace('"Strip Connector with Wire": "তার সহ স্ট্রিপ কানেক্টর",',
                      '"Strip Connector with Wire": "তার সহ স্ট্রিপ কানেক্টর",\n            "Metal Concealed Profile 17MM (With End Cap and Clip) 2 Meter": "মেটাল কনসিলড প্রোফাইল ১৭ মিমি (এন্ড ক্যাপ ও ক্লিপ সহ) ২ মিটার",\n            "Concealed": "কনসিলড",\n            "Surface": "সারফেস",')
    loc = loc.replace('"Strip Connector with Wire": "वायर के साथ स्ट्रिप कनेक्टर",',
                      '"Strip Connector with Wire": "वायर के साथ स्ट्रिप कनेक्टर",\n            "Metal Concealed Profile 17MM (With End Cap and Clip) 2 Meter": "मेटल कंसील्ड प्रोफाइल 17MM (एंड कैप और क्लिप सहित) 2 मीटर",\n            "Concealed": "कंसील्ड",\n            "Surface": "सरफेस",')
    with open('js/data/locales.js', 'w', encoding='utf-8') as f:
        f.write(loc)
    print("Updated js/data/locales.js successfully!")

# ==============================================================
# 4. Update DOC-20260821-WA0010.html
# ==============================================================
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()

doc_strip_connector = '{"id":"jj-strip-connector-wire","name":"Strip Connector","category":"lights and decoratives light","brand":"JJ Ultra","price":39,"originalPrice":69,"discountPercent":43,"emoji":"⚡","spec":"JJ Ultra Solderless LED Strip Connector with Pre-Wired Red & Black Terminal Leads (8mm / 10mm).","image":"product-images/jj-strip-connector-wire.webp","images":["product-images/jj-strip-connector-wire.webp","product-images/jj-strip-connector-wire-strip.webp","product-images/jj-strip-connector-wire-pack.webp"]}'
doc_profile = '{"id":"jj-metal-concealed-profile-17mm-2m","name":"Metal Concealed Profile 17MM (With End Cap and Clip) 2 Meter","category":"lights and decoratives light","brand":"JJ Ultra","price":149,"originalPrice":249,"discountPercent":40,"emoji":"💡","spec":"JJ Ultra 17MM Metal Concealed Profile Light (2 Meter Length) with Frosted Polycarbonate Diffuser, End Caps & Mounting Clips (17.66mm × 15.53mm × 6.52mm).","image":"product-images/jj-metal-concealed-profile-17mm-2m.webp","images":["product-images/jj-metal-concealed-profile-17mm-2m.webp","product-images/jj-metal-concealed-profile-17mm-2m-app.webp","product-images/jj-metal-concealed-profile-17mm-2m-dims.webp","product-images/jj-metal-concealed-profile-17mm-2m-cross.webp","product-images/jj-metal-concealed-profile-17mm-2m-pack.webp"],"variantImages":{"Concealed":"product-images/jj-metal-concealed-profile-17mm-2m.webp"},"subVariantPrices":{"Concealed":149,"Surface":179}}'

if '"jj-metal-concealed-profile-17mm-2m"' not in doc and doc_strip_connector in doc:
    doc = doc.replace(doc_strip_connector, doc_strip_connector + ',\n            ' + doc_profile)
    with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
        f.write(doc)
    print("Updated DOC-20260821-WA0010.html successfully!")

# ==============================================================
# 5. Update E-Zone_Products_Catalogue.html
# ==============================================================
with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat = f.read()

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

cat_profile = '''      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">jj-metal-concealed-profile-17mm-2m</td>
        <td class="col-product">
          <div>Metal Concealed Profile 17MM (With End Cap and Clip) 2 Meter</div>
          <div class="col-spec">JJ Ultra 17MM Metal Concealed Profile Light (2 Meter Length) with Frosted Polycarbonate Diffuser, End Caps &amp; Mounting Clips (17.66mm × 15.53mm × 6.52mm).</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">Concealed (₹149), Surface (₹179)</td>
        <td class="col-price">₹149</td>
      </tr>'''

if 'jj-metal-concealed-profile-17mm-2m' not in cat and cat_strip_connector in cat:
    cat = cat.replace(cat_strip_connector, cat_strip_connector + '\n' + cat_profile)
    with open('E-Zone_Products_Catalogue.html', 'w', encoding='utf-8') as f:
        f.write(cat)
    print("Updated E-Zone_Products_Catalogue.html successfully!")

# ==============================================================
# 6. Update js/modules/search.js
# ==============================================================
with open('js/modules/search.js', 'r', encoding='utf-8') as f:
    sjs = f.read()

if "'metal concealed profile':" not in sjs:
    sjs = sjs.replace("'strip connector':",
                      "'metal concealed profile': ['metal concealed profile', 'concealed profile', 'profile light', '17mm profile', 'surface profile', 'led profile'],\n            'profile': ['metal concealed profile', 'concealed profile', 'profile light', 'aluminum profile', 'surface profile', '17mm profile'],\n            'profile light': ['metal concealed profile', 'concealed profile', 'profile light', 'aluminum profile', 'surface profile'],\n            'strip connector':")
    with open('js/modules/search.js', 'w', encoding='utf-8') as f:
        f.write(sjs)
    print("Updated js/modules/search.js successfully!")

print("ALL PROFILE PRODUCT UPDATES EXECUTED!")
