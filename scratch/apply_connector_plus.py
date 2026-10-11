import sys

sys.stdout.reconfigure(encoding='utf-8')

# ==============================================================
# 1. Update js/data/products.js
# ==============================================================
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    pjs = f.read()

connector_entry = '''    {
        "id": "jj-connector-plus-50m",
        "name": "Connector Plus (50 M)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 129,
        "originalPrice": 199,
        "discountPercent": 35,
        "emoji": "🔌",
        "spec": "JJ Ultra Plug to Socket LED Strip & Rope Light Power Connector Cord with Integrated Voltage Adapter (10mm Lock Fit Socket). Safe, durable, heat-resistant body with waterproof & dustproof snap lock for 50 Meter decorative lighting installations without tape.",
        "image": "product-images/jj-connector-plus-50m.webp",
        "images": [
            "product-images/jj-connector-plus-50m.webp",
            "product-images/jj-connector-plus-50m-socket.webp",
            "product-images/jj-connector-plus-50m-coil.webp",
            "product-images/jj-connector-plus-50m-strip.webp"
        ],
        "specifications": {
            "Brand": "JJ Ultra",
            "Product": "Connector Plus (50 M)",
            "Type": "Plug to Socket LED Power Connector with Voltage Adapter",
            "Input Plug": "Standard 2-Pin Male Plug (220V - 240V AC)",
            "Output Socket": "10 mm Snap Lock Female Socket (Lock Fit - No Tape Needed)",
            "Integrated Component": "Built-in Rectifier & Voltage Adapter Module",
            "Body Material": "High-Grade Fire Retardant & Heat Resistant Polymer",
            "Ingress Protection": "Waterproof & Dustproof Protective Enclosure",
            "Installation Type": "Easy 3-Step Plug & Play (Open Lock → Insert Strip → Snap Close)",
            "Compatibility": "Up to 50 Meter LED Strip Lights & Decorative Rope Lights",
            "Application": "Indoor & Outdoor False Ceiling, Festival & Architectural Decorative Lighting"
        }
    },
'''

heavy_target = '''        "id": "jj-heavy-rgb-controller",'''

assert heavy_target in pjs, "heavy_target not found in products.js"

if '"jj-connector-plus-50m"' not in pjs:
    # Insert right before jj-heavy-rgb-controller or right after it
    # Find the end of jj-heavy-rgb-controller block
    m = pjs.find('        "id": "jj-heavy-rgb-controller",')
    end_m = pjs.find('    },', m)
    if end_m != -1:
        insert_pos = end_m + len('    },')
        pjs = pjs[:insert_pos] + '\n' + connector_entry.rstrip('\n') + pjs[insert_pos:]
        with open('js/data/products.js', 'w', encoding='utf-8') as f:
            f.write(pjs)
        print("Updated js/data/products.js successfully!")
else:
    print("jj-connector-plus-50m already exists in products.js")

# ==============================================================
# 2. Update js/data/config.js
# ==============================================================
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg = f.read()

if '"jj-connector-plus-50m"' not in cfg:
    cfg = cfg.replace('"jj-heavy-rgb-controller": "jj-heavy-rgb-controller",',
                      '"jj-heavy-rgb-controller": "jj-heavy-rgb-controller",\n    "jj-connector-plus-50m": "jj-connector-plus-50m",')
    with open('js/data/config.js', 'w', encoding='utf-8') as f:
        f.write(cfg)
    print("Updated js/data/config.js successfully!")

# ==============================================================
# 3. Update js/data/locales.js
# ==============================================================
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc = f.read()

if '"Connector Plus (50 M)"' not in loc:
    loc = loc.replace('"Heavy RGB Controller": "হেভি আরজিবি কন্ট্রোলার",',
                      '"Heavy RGB Controller": "হেভি আরজিবি কন্ট্রোলার",\n            "Connector Plus (50 M)": "কানেক্টর প্লাস (৫০ মিটার)",\n            "Connector Plus": "কানেক্টর প্লাস",')
    loc = loc.replace('"Heavy RGB Controller": "हेवी आरजीबी कंट्रोलर",',
                      '"Heavy RGB Controller": "हेवी आरजीबी कंट्रोलर",\n            "Connector Plus (50 M)": "कनेक्टर प्लस (50 मीटर)",\n            "Connector Plus": "कनेक्टर प्लस",')
    with open('js/data/locales.js', 'w', encoding='utf-8') as f:
        f.write(loc)
    print("Updated js/data/locales.js successfully!")

# ==============================================================
# 4. Update DOC-20260821-WA0010.html
# ==============================================================
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()

doc_heavy_target = '{"id":"jj-heavy-rgb-controller","name":"Heavy RGB Controller","category":"lights and decoratives light","brand":"JJ Ultra","price":449,"originalPrice":699,"discountPercent":36,"emoji":"🎛️","spec":"JJ Ultra ARGB-3100 Heavy Duty 5V-24V DC 3×6A Dual Output IR Remote & Music/Sound Sensor RGB LED Controller with Wireless Remote.","image":"product-images/jj-heavy-rgb-controller.webp","images":["product-images/jj-heavy-rgb-controller.webp","product-images/jj-heavy-rgb-controller-installation.webp","product-images/jj-heavy-rgb-controller-wiring.webp","product-images/jj-heavy-rgb-controller-dimensions.webp"]}'
new_doc_connector = '{"id":"jj-connector-plus-50m","name":"Connector Plus (50 M)","category":"lights and decoratives light","brand":"JJ Ultra","price":129,"originalPrice":199,"discountPercent":35,"emoji":"🔌","spec":"JJ Ultra Plug to Socket LED Strip & Rope Light Power Connector Cord with Integrated Voltage Adapter (10mm Lock Fit Socket).","image":"product-images/jj-connector-plus-50m.webp","images":["product-images/jj-connector-plus-50m.webp","product-images/jj-connector-plus-50m-socket.webp","product-images/jj-connector-plus-50m-coil.webp","product-images/jj-connector-plus-50m-strip.webp"]}'

if '"jj-connector-plus-50m"' not in doc and doc_heavy_target in doc:
    doc = doc.replace(doc_heavy_target, doc_heavy_target + ',\n            ' + new_doc_connector)
    with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
        f.write(doc)
    print("Updated DOC-20260821-WA0010.html successfully!")

# ==============================================================
# 5. Update E-Zone_Products_Catalogue.html
# ==============================================================
with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat = f.read()

cat_heavy_target = '''      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">jj-heavy-rgb-controller</td>
        <td class="col-product">
          <div>Heavy RGB Controller</div>
          <div class="col-spec">JJ Ultra ARGB-3100 Heavy Duty 5V-24V DC 3×6A Dual Output IR Remote & Music/Sound Sensor RGB LED Controller. 16+ Color Modes, dimming, dual 4-pin strip connectors.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">-</td>
        <td class="col-price">₹449</td>
      </tr>'''

new_cat_connector = '''      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">jj-connector-plus-50m</td>
        <td class="col-product">
          <div>Connector Plus (50 M)</div>
          <div class="col-spec">JJ Ultra Plug to Socket LED Strip & Rope Light Power Connector Cord with Integrated Voltage Adapter (10mm Lock Fit Socket). Safe, durable, waterproof & dustproof for 50 Meter runs.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">-</td>
        <td class="col-price">₹129</td>
      </tr>'''

if 'jj-connector-plus-50m' not in cat and cat_heavy_target in cat:
    cat = cat.replace(cat_heavy_target, cat_heavy_target + '\n' + new_cat_connector)
    with open('E-Zone_Products_Catalogue.html', 'w', encoding='utf-8') as f:
        f.write(cat)
    print("Updated E-Zone_Products_Catalogue.html successfully!")

# ==============================================================
# 6. Update js/modules/search.js (Search Synonyms for Connector Plus)
# ==============================================================
with open('js/modules/search.js', 'r', encoding='utf-8') as f:
    sjs = f.read()

if "'connector':" not in sjs:
    sjs = sjs.replace("'wire': [",
                      "'connector': ['connector plus', 'plug to socket', 'power connector', 'strip connector', 'rope connector', 'adapter'],\n            'connectors': ['connector plus', 'plug to socket', 'connector'],\n            'wire': [")
    with open('js/modules/search.js', 'w', encoding='utf-8') as f:
        f.write(sjs)
    print("Updated js/modules/search.js successfully!")

print("ALL CONNECTOR PLUS UPDATES EXECUTED!")
