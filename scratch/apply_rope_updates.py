import json, re

# ==========================================
# 1. Update js/data/products.js
# ==========================================
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    pjs = f.read()

# 1.1 Update jj-rope-light-25m
old_r25 = '''        "id": "jj-rope-light-25m",
        "name": "Rope Light (120 LEDS) 25 METER",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 800,'''
new_r25 = '''        "id": "jj-rope-light-25m",
        "name": "Rope Light (120 LEDS) 25 METER",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 1299,'''
assert old_r25 in pjs, "old_r25 not found in products.js"
pjs = pjs.replace(old_r25, new_r25, 1)

old_r25_sub = '''        "subVariantPrices": {
            "Green": 800,
            "Warm white": 800,
            "White": 800,
            "Blue": 800,
            "Pink": 800,
            "Amber": 800,
            "Ice blue": 800
        }'''
new_r25_sub = '''        "subVariantPrices": {
            "Green": 1299,
            "Warm white": 1299,
            "White": 1299,
            "Blue": 1299,
            "Pink": 1299,
            "Amber": 1299,
            "Ice blue": 1299
        }'''
assert old_r25_sub in pjs, "old_r25_sub not found in products.js"
pjs = pjs.replace(old_r25_sub, new_r25_sub, 1)

# 1.2 Update jj-rope-light-50m
old_r50 = '''        "id": "jj-rope-light-50m",
        "name": "Rope Light (120 LEDS) 50 METER",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 2800,'''
new_r50 = '''        "id": "jj-rope-light-50m",
        "name": "Rope Light (120 LEDS) 50 METER",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 2999,'''
assert old_r50 in pjs, "old_r50 not found in products.js"
pjs = pjs.replace(old_r50, new_r50, 1)

old_r50_sub = '''        "subVariantPrices": {
            "Warm white": 2800,
            "White": 2800,
            "Blue": 2800,
            "Green": 2800,
            "Pink": 2800,
            "Amber": 2800,
            "Ice blue": 2800
        }'''
new_r50_sub = '''        "subVariantPrices": {
            "Warm white": 2999,
            "White": 2999,
            "Blue": 2999,
            "Green": 2999,
            "Pink": 2999,
            "Amber": 2999,
            "Ice blue": 2999
        }'''
assert old_r50_sub in pjs, "old_r50_sub not found in products.js"
pjs = pjs.replace(old_r50_sub, new_r50_sub, 1)

# 1.3 Update jj-rope-60leds-50m
old_r60 = '''        "id": "jj-rope-60leds-50m",
        "name": "Rope Light RGB 60 LEDs 50 meter",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 4600,'''
new_r60 = '''        "id": "jj-rope-60leds-50m",
        "name": "Rope Light RGB 60 LEDs 50 meter",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 4999,'''
assert old_r60 in pjs, "old_r60 not found in products.js"
pjs = pjs.replace(old_r60, new_r60, 1)

# 1.4 Add new product: jj-rgb-controller-rope-light-25m
new_rope_controller_card = '''    {
        "id": "jj-rgb-controller-rope-light-25m",
        "name": "RGB Controller For Rope Lights (25 METER)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 59,
        "originalPrice": 99,
        "discountPercent": 40,
        "emoji": "🎛️",
        "spec": "JJ Ultra 220V AC Power Supply & 24-Key Wireless IR Remote Controller for 25 Meter RGB LED Rope Lights. 16+ vibrant color modes, speed & brightness dimming, flash, strobe, fade, and smooth effects with easy plug-and-play connector.",
        "image": "product-images/jj-rgb-controller-rope-25m.webp",
        "images": [
            "product-images/jj-rgb-controller-rope-25m.webp",
            "product-images/jj-rgb-controller-rope-features.webp"
        ],
        "specifications": {
            "Brand": "JJ Ultra",
            "Product": "RGB Controller For Rope Lights (25 METER)",
            "Compatibility": "25 Meter 60 LEDs/M & RGB Decorative Rope Lights",
            "Input Voltage": "AC 220V - 240V 50Hz",
            "Control Mode": "24-Key IR Wireless Remote Control",
            "Modes & Features": "16+ Preset Color Modes, Brightness Dimming, 4 Dynamic Modes (Flash, Strobe, Fade, Smooth)",
            "Connector Type": "Standard 4-Pin RGB Needle Header with 2-Pin AC Mains Plug",
            "Working Temperature": "-20°C to +60°C",
            "Application": "Indoor & Outdoor RGB Decorative Rope Light Installations"
        }
    },
'''

# Insert new product right after jj-led-driver-rope-light
driver_rope_target = '''        "specifications": {
            "Brand": "JJ Ultra",
            "Product": "LED Driver for Rope Light",
            "Type": "Rope Light Controller & Power Supply",
            "Input Voltage": "AC 220-240V 50Hz",
            "Available Variants": "Rope Controller 25 Meter, RGB Controller 15 Meter",
            "Body Material": "Heavy Duty Industrial Enclosure",
            "Protection": "Overload, Short Circuit & Surge Protection",
            "Application": "Single Color & RGB Decorative Rope Lights"
        }
    },'''
replacement_driver_rope = driver_rope_target + '\n' + new_rope_controller_card.rstrip('\n')
assert driver_rope_target in pjs, "driver_rope_target not found in products.js"
pjs = pjs.replace(driver_rope_target, replacement_driver_rope, 1)

with open('js/data/products.js', 'w', encoding='utf-8') as f:
    f.write(pjs)
print("Updated js/data/products.js successfully!")

# ==========================================
# 2. Update js/data/config.js
# ==========================================
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg = f.read()

if '"jj-rgb-controller-rope-light-25m"' not in cfg:
    cfg = cfg.replace('"jj-rgb-controller": "jj-rgb-controller",',
                      '"jj-rgb-controller": "jj-rgb-controller",\n    "jj-rgb-controller-rope-light-25m": "jj-rgb-controller-rope-light-25m",')
    with open('js/data/config.js', 'w', encoding='utf-8') as f:
        f.write(cfg)
    print("Updated js/data/config.js successfully!")

# ==========================================
# 3. Update js/data/locales.js
# ==========================================
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc = f.read()

if '"RGB Controller For Rope Lights (25 METER)"' not in loc:
    loc = loc.replace('"RGB Controller for RGB Strip Lights": "আরজিবি স্ট্রিপ লাইটের জন্য আরজিবি কন্ট্রোলার",',
                      '"RGB Controller for RGB Strip Lights": "আরজিবি স্ট্রিপ লাইটের জন্য আরজিবি কন্ট্রোলার",\n            "RGB Controller For Rope Lights (25 METER)": "রোপ লাইট ২৫ মিটারের জন্য আরজিবি কন্ট্রোলার",')
    loc = loc.replace('"RGB Controller for RGB Strip Lights": "आरजीबी स्ट्रिप लाइट्स के लिए आरजीबी कंट्रोलर",',
                      '"RGB Controller for RGB Strip Lights": "आरजीबी स्ट्रिप लाइट्स के लिए आरजीबी कंट्रोलर",\n            "RGB Controller For Rope Lights (25 METER)": "रोप लाइट 25 मीटर के लिए आरजीबी कंट्रोलर",')
    with open('js/data/locales.js', 'w', encoding='utf-8') as f:
        f.write(loc)
    print("Updated js/data/locales.js successfully!")

# ==========================================
# 4. Update DOC-20260821-WA0010.html
# ==========================================
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()

# 4.1 Update jj-rope-light-25m
doc = doc.replace('{"id":"jj-rope-light-25m","name":"Rope Light (120 LEDS) 25 METER","category":"lights and decoratives light","brand":"JJ Ultra","price":800,',
                  '{"id":"jj-rope-light-25m","name":"Rope Light (120 LEDS) 25 METER","category":"lights and decoratives light","brand":"JJ Ultra","price":1299,', 1)
doc = doc.replace('"subVariantPrices":{"Warm white":800,"White":800,"Blue":800,"Green":800,"Pink":800,"Amber":800,"Ice blue":800}}',
                  '"subVariantPrices":{"Warm white":1299,"White":1299,"Blue":1299,"Green":1299,"Pink":1299,"Amber":1299,"Ice blue":1299}}', 1)

# 4.2 Update jj-rope-light-50m
doc = doc.replace('{"id":"jj-rope-light-50m","name":"Rope Light (120 LEDS) 50 METER","category":"lights and decoratives light","brand":"JJ Ultra","price":2800,',
                  '{"id":"jj-rope-light-50m","name":"Rope Light (120 LEDS) 50 METER","category":"lights and decoratives light","brand":"JJ Ultra","price":2999,', 1)
doc = doc.replace('"subVariantPrices":{"Warm white":2800,"White":2800,"Blue":2800,"Green":2800,"Pink":2800,"Amber":2800,"Ice blue":2800}}',
                  '"subVariantPrices":{"Warm white":2999,"White":2999,"Blue":2999,"Green":2999,"Pink":2999,"Amber":2999,"Ice blue":2999}}', 1)

# 4.3 Update jj-rope-60leds-50m
doc = doc.replace('{"id":"jj-rope-60leds-50m","name":"Rope Light RGB 60 LEDs 50 meter","category":"lights and decoratives light","brand":"JJ Ultra","price":4600,',
                  '{"id":"jj-rope-60leds-50m","name":"Rope Light RGB 60 LEDs 50 meter","category":"lights and decoratives light","brand":"JJ Ultra","price":4999,', 1)

# 4.4 Add new product entry in DOC
doc_new_rope_ctrl = '{"id":"jj-rgb-controller-rope-light-25m","name":"RGB Controller For Rope Lights (25 METER)","category":"lights and decoratives light","brand":"JJ Ultra","price":59,"originalPrice":99,"discountPercent":40,"emoji":"🎛️","spec":"JJ Ultra 220V AC Power Supply & 24-Key Wireless IR Remote Controller for 25 Meter RGB LED Rope Lights.","image":"product-images/jj-rgb-controller-rope-25m.webp","images":["product-images/jj-rgb-controller-rope-25m.webp","product-images/jj-rgb-controller-rope-features.webp"]},'

if '"id":"jj-rgb-controller-rope-light-25m"' not in doc:
    doc = doc.replace('{"id":"jj-led-driver-rope-light"', doc_new_rope_ctrl + '{"id":"jj-led-driver-rope-light"')

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc)
print("Updated DOC-20260821-WA0010.html successfully!")

# ==========================================
# 5. Update E-Zone_Products_Catalogue.html
# ==========================================
with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat = f.read()

# 5.1 Update jj-rope-light-25m
cat_r25_old = '''        <td class="col-variants"><span class="variant-tag"><b>Warm white:</b> ₹800</span> <span class="variant-tag"><b>White:</b> ₹800</span> <span class="variant-tag"><b>Blue:</b> ₹800</span> <span class="variant-tag"><b>Green:</b> ₹800</span> <span class="variant-tag"><b>Pink:</b> ₹800</span> <span class="variant-tag"><b>Amber:</b> ₹800</span> <span class="variant-tag"><b>Ice blue:</b> ₹800</span></td>
        <td class="col-price">₹800</td>'''
cat_r25_new = '''        <td class="col-variants"><span class="variant-tag"><b>Warm white:</b> ₹1,299</span> <span class="variant-tag"><b>White:</b> ₹1,299</span> <span class="variant-tag"><b>Blue:</b> ₹1,299</span> <span class="variant-tag"><b>Green:</b> ₹1,299</span> <span class="variant-tag"><b>Pink:</b> ₹1,299</span> <span class="variant-tag"><b>Amber:</b> ₹1,299</span> <span class="variant-tag"><b>Ice blue:</b> ₹1,299</span></td>
        <td class="col-price">₹1,299</td>'''
assert cat_r25_old in cat, "cat_r25_old not found in catalogue"
cat = cat.replace(cat_r25_old, cat_r25_new, 1)

# 5.2 Update jj-rope-light-50m
cat_r50_old = '''        <td class="col-variants"><span class="variant-tag"><b>Warm white:</b> ₹2800</span> <span class="variant-tag"><b>White:</b> ₹2800</span> <span class="variant-tag"><b>Blue:</b> ₹2800</span> <span class="variant-tag"><b>Green:</b> ₹2800</span> <span class="variant-tag"><b>Pink:</b> ₹2800</span> <span class="variant-tag"><b>Amber:</b> ₹2800</span> <span class="variant-tag"><b>Ice blue:</b> ₹2800</span></td>
        <td class="col-price">₹2,800</td>'''
cat_r50_new = '''        <td class="col-variants"><span class="variant-tag"><b>Warm white:</b> ₹2,999</span> <span class="variant-tag"><b>White:</b> ₹2,999</span> <span class="variant-tag"><b>Blue:</b> ₹2,999</span> <span class="variant-tag"><b>Green:</b> ₹2,999</span> <span class="variant-tag"><b>Pink:</b> ₹2,999</span> <span class="variant-tag"><b>Amber:</b> ₹2,999</span> <span class="variant-tag"><b>Ice blue:</b> ₹2,999</span></td>
        <td class="col-price">₹2,999</td>'''
assert cat_r50_old in cat, "cat_r50_old not found in catalogue"
cat = cat.replace(cat_r50_old, cat_r50_new, 1)

# 5.3 Update jj-rope-60leds-50m
cat_r60_old = '''        <td class="col-id">jj-rope-60leds-50m</td>
        <td class="col-product">
          <div>Rope Light RGB 60 LEDs 50 meter</div>
          <div class="col-spec">50 Meter 60 LEDs/m flexible waterproof plug & play copper wire decorative RGB multi-color rope light.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">-</td>
        <td class="col-price">₹4,600</td>'''
cat_r60_new = '''        <td class="col-id">jj-rope-60leds-50m</td>
        <td class="col-product">
          <div>Rope Light RGB 60 LEDs 50 meter</div>
          <div class="col-spec">50 Meter 60 LEDs/m flexible waterproof plug & play copper wire decorative RGB multi-color rope light.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">-</td>
        <td class="col-price">₹4,999</td>'''
assert cat_r60_old in cat, "cat_r60_old not found in catalogue"
cat = cat.replace(cat_r60_old, cat_r60_new, 1)

# 5.4 Add row for new RGB controller for rope lights
cat_new_row = '''      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">jj-rgb-controller-rope-light-25m</td>
        <td class="col-product">
          <div>RGB Controller For Rope Lights (25 METER)</div>
          <div class="col-spec">JJ Ultra 220V AC Power Supply & 24-Key Wireless IR Remote Controller for 25 Meter RGB LED Rope Lights.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">-</td>
        <td class="col-price">₹59</td>
      </tr>
'''
if 'jj-rgb-controller-rope-light-25m' not in cat:
    target_idx = cat.find('<td class="col-id">jj-led-driver-rope-light</td>')
    tr_start = cat.rfind('<tr>', 0, target_idx)
    cat = cat[:tr_start] + cat_new_row + cat[tr_start:]

with open('E-Zone_Products_Catalogue.html', 'w', encoding='utf-8') as f:
    f.write(cat)
print("Updated E-Zone_Products_Catalogue.html successfully!")
