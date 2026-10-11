import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

# ==============================================================
# 1. Update js/data/products.js
# ==============================================================
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    pjs = f.read()

new_product_entry = '''    {
        "id": "jj-heavy-rgb-controller",
        "name": "Heavy RGB Controller",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 449,
        "originalPrice": 699,
        "discountPercent": 36,
        "emoji": "🎛️",
        "spec": "JJ Ultra ARGB-3100 Heavy Duty 5V-24V DC 3×6A Dual Output IR Remote & Music/Sound Sensor RGB LED Controller (Heavy RBG Controller) with Wireless Remote. 16+ vibrant color modes, adjustable brightness dimming, flash, jump, fade, auto effects, and dual plug-and-play strip connector cables.",
        "image": "product-images/jj-heavy-rgb-controller.webp",
        "images": [
            "product-images/jj-heavy-rgb-controller.webp",
            "product-images/jj-heavy-rgb-controller-installation.webp",
            "product-images/jj-heavy-rgb-controller-wiring.webp",
            "product-images/jj-heavy-rgb-controller-dimensions.webp"
        ],
        "specifications": {
            "Brand": "JJ Ultra",
            "Product": "Heavy RGB Controller",
            "Model": "ARGB-3100 Heavy Duty Series",
            "Input Voltage": "DC 5V - 24V Wide Voltage",
            "Output Current": "3 × 6A (Max 18A High Load Capacity)",
            "Control Mode": "24-Key IR Wireless Remote Control & Sound Sensor",
            "Color Modes": "16+ Preset Color Modes, Dynamic Modes (Jump, Fade, Flash, Auto)",
            "Brightness Control": "Adjustable Brightness Dimming (Dim to Bright)",
            "Outputs": "Dual 4-Pin RGB Output Connectors (Runs 2 Strips Simultaneously)",
            "Power Input": "DC 5.5mm Barrel Power Plug",
            "Dimensions": "Controller: 56 mm × 34 mm × 12.5 mm | Remote: 124 mm × 56 mm",
            "What's Included": "Remote Control, LED Controller Box, Connector Cables",
            "Certification": "RoHS, CE, FCC Compliant",
            "Application": "5V / 12V / 24V RGB LED Strip Lights & Decorative Installations"
        }
    },
'''

target_marker = '''        "id": "jj-rgb-controller",
        "name": "RGB Controller for RGB Strip Lights",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 149,
        "originalPrice": 249,
        "discountPercent": 40,
        "emoji": "🎛️",
        "spec": "JJ Ultra 12V DC 6A IR Remote RGB Control Box with 24-Key Wireless Remote Controller for RGB LED Strip Lights. Multi-color selection, speed & brightness control, flash, strobe, fade, and smooth lighting modes.",
        "image": "product-images/jj-rgb-controller.webp",
        "images": [
            "product-images/jj-rgb-controller.webp",
            "product-images/jj-rgb-controller-ports.webp",
            "product-images/jj-rgb-controller-strip.webp"
        ],
        "specifications": {
            "Brand": "JJ Ultra",
            "Product": "RGB Controller for Strip Lights",
            "Input Voltage": "DC 12V",
            "Output Current": "6A (Max)",
            "Control Mode": "24-Key IR Wireless Remote Control",
            "Features": "Brightness Control, 16 Preset Colors, 4 Dynamic Modes (Flash, Strobe, Fade, Smooth)",
            "Output Channels": "3 Channels (RGB)",
            "Connection Type": "Common Anode (+), 4-Pin Output Header, DC 5.5mm Barrel Power Input",
            "Application": "12V 5050 / 3528 RGB LED Strip Lights"
        }
    },'''

assert target_marker in pjs, "target_marker not found in products.js"
if '"jj-heavy-rgb-controller"' not in pjs:
    pjs = pjs.replace(target_marker, target_marker + '\n' + new_product_entry.rstrip('\n'), 1)
    with open('js/data/products.js', 'w', encoding='utf-8') as f:
        f.write(pjs)
    print("Updated js/data/products.js successfully!")
else:
    print("jj-heavy-rgb-controller already exists in products.js")

# ==============================================================
# 2. Update js/data/config.js
# ==============================================================
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg = f.read()

if '"jj-heavy-rgb-controller"' not in cfg:
    cfg = cfg.replace('"jj-rgb-controller": "jj-rgb-controller",',
                      '"jj-rgb-controller": "jj-rgb-controller",\n    "jj-heavy-rgb-controller": "jj-heavy-rgb-controller",')
    with open('js/data/config.js', 'w', encoding='utf-8') as f:
        f.write(cfg)
    print("Updated js/data/config.js successfully!")

# ==============================================================
# 3. Update js/data/locales.js
# ==============================================================
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc = f.read()

if '"Heavy RGB Controller"' not in loc:
    loc = loc.replace('"RGB Controller for RGB Strip Lights": "আরজিবি স্ট্রিপ লাইটের জন্য আরজিবি কন্ট্রোলার",',
                      '"RGB Controller for RGB Strip Lights": "আরজিবি স্ট্রিপ লাইটের জন্য আরজিবি কন্ট্রোলার",\n            "Heavy RGB Controller": "হেভি আরজিবি কন্ট্রোলার",\n            "Heavy RBG Controller": "হেভি আরজিবি কন্ট্রোলার",')
    loc = loc.replace('"RGB Controller for RGB Strip Lights": "आरजीबी स्ट्रिप लाइट्स के लिए आरजीबी कंट्रोलर",',
                      '"RGB Controller for RGB Strip Lights": "आरजीबी स्ट्रिप लाइट्स के लिए आरजीबी कंट्रोलर",\n            "Heavy RGB Controller": "हेवी आरजीबी कंट्रोलर",\n            "Heavy RBG Controller": "हेवी आरजीबी कंट्रोलर",')
    with open('js/data/locales.js', 'w', encoding='utf-8') as f:
        f.write(loc)
    print("Updated js/data/locales.js successfully!")

# ==============================================================
# 4. Update DOC-20260821-WA0010.html
# ==============================================================
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()

doc_target = '{"id":"jj-rgb-controller","name":"RGB Controller for RGB Strip Lights","category":"lights and decoratives light","brand":"JJ Ultra","price":149,"originalPrice":249,"discountPercent":40,"emoji":"🎛️","spec":"JJ Ultra 12V DC 6A IR Remote RGB Control Box with 24-Key Wireless Remote Controller for RGB LED Strip Lights.","image":"product-images/jj-rgb-controller.webp","images":["product-images/jj-rgb-controller.webp","product-images/jj-rgb-controller-ports.webp","product-images/jj-rgb-controller-strip.webp"]}'
new_doc_entry = '{"id":"jj-heavy-rgb-controller","name":"Heavy RGB Controller","category":"lights and decoratives light","brand":"JJ Ultra","price":449,"originalPrice":699,"discountPercent":36,"emoji":"🎛️","spec":"JJ Ultra ARGB-3100 Heavy Duty 5V-24V DC 3×6A Dual Output IR Remote & Music/Sound Sensor RGB LED Controller with Wireless Remote.","image":"product-images/jj-heavy-rgb-controller.webp","images":["product-images/jj-heavy-rgb-controller.webp","product-images/jj-heavy-rgb-controller-installation.webp","product-images/jj-heavy-rgb-controller-wiring.webp","product-images/jj-heavy-rgb-controller-dimensions.webp"]}'

if '"jj-heavy-rgb-controller"' not in doc and doc_target in doc:
    doc = doc.replace(doc_target, doc_target + ',\n            ' + new_doc_entry)
    with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
        f.write(doc)
    print("Updated DOC-20260821-WA0010.html successfully!")

# ==============================================================
# 5. Update E-Zone_Products_Catalogue.html
# ==============================================================
with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat = f.read()

cat_target = '''            <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">jj-rgb-controller</td>
        <td class="col-product">
          <div>RGB Controller for RGB Strip Lights</div>
          <div class="col-spec">JJ Ultra 12V DC 6A IR Remote RGB Control Box with 24-Key Wireless Remote Controller for RGB LED Strip Lights.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">-</td>
        <td class="col-price">₹149</td>
      </tr>'''

new_cat_row = '''      <tr>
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

if 'jj-heavy-rgb-controller' not in cat and cat_target in cat:
    cat = cat.replace(cat_target, cat_target + '\n    ' + new_cat_row)
    with open('E-Zone_Products_Catalogue.html', 'w', encoding='utf-8') as f:
        f.write(cat)
    print("Updated E-Zone_Products_Catalogue.html successfully!")

# ==============================================================
# 6. Update js/modules/search.js (Phonetic & Synonym support for rbg -> rgb)
# ==============================================================
with open('js/modules/search.js', 'r', encoding='utf-8') as f:
    sjs = f.read()

if "'rbg': 'rgb'" not in sjs:
    sjs = sjs.replace("'pankha': 'fan'",
                      "'pankha': 'fan',\n            'rbg': 'rgb'")
    sjs = sjs.replace("'swich': 'switch',",
                      "'swich': 'switch',\n            'rbg': 'rgb',")
    with open('js/modules/search.js', 'w', encoding='utf-8') as f:
        f.write(sjs)
    print("Updated js/modules/search.js successfully!")

print("ALL UPDATES EXECUTED!")
