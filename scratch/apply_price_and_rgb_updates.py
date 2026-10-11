import re
import json

print("Starting update script...")

# 1. Update js/data/products.js
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    pjs = f.read()

# 1.1 Update jj-ultra-strip-lights-120-leds price to 299
old_120_block = '''        "id": "jj-ultra-strip-lights-120-leds",
        "name": "Strip Lights (120 LEDS)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 240,'''
new_120_block = '''        "id": "jj-ultra-strip-lights-120-leds",
        "name": "Strip Lights (120 LEDS)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 299,'''
assert old_120_block in pjs, "old_120_block not found"
pjs = pjs.replace(old_120_block, new_120_block, 1)

old_120_sub = '''        "subVariantPrices": {
            "Pink": 240,
            "Warm white": 240,
            "White": 240,
            "Blue": 240,
            "Green": 240,
            "Amber": 240,
            "Ice blue": 240
        }'''
new_120_sub = '''        "subVariantPrices": {
            "Pink": 299,
            "Warm white": 299,
            "White": 299,
            "Blue": 299,
            "Green": 299,
            "Amber": 299,
            "Ice blue": 299
        }'''
assert old_120_sub in pjs, "old_120_sub not found"
pjs = pjs.replace(old_120_sub, new_120_sub, 1)

# 1.2 Update jj-ultra-strips-240-leds price to 389
old_240_block = '''        "id": "jj-ultra-strips-240-leds",
        "name": "Strip Lights (240 LEDS)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 240,'''
new_240_block = '''        "id": "jj-ultra-strips-240-leds",
        "name": "Strip Lights (240 LEDS)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 389,'''
assert old_240_block in pjs, "old_240_block not found"
pjs = pjs.replace(old_240_block, new_240_block, 1)

old_240_sub = '''        "subVariantPrices": {
            "Ice blue": 240,
            "Warm white": 240,
            "White": 240,
            "Blue": 240,
            "Green": 240,
            "Pink": 240,
            "Amber": 240
        }'''
new_240_sub = '''        "subVariantPrices": {
            "Ice blue": 389,
            "Warm white": 389,
            "White": 389,
            "Blue": 389,
            "Green": 389,
            "Pink": 389,
            "Amber": 389
        }'''
assert old_240_sub in pjs, "old_240_sub not found"
pjs = pjs.replace(old_240_sub, new_240_sub, 1)

# 1.3 Update jj-strip-light-rgb-25m price to 529
old_rgb_strip = '''        "id": "jj-strip-light-rgb-25m",
        "name": "Strip Lights RGB 25 MTR",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": "??",'''
new_rgb_strip = '''        "id": "jj-strip-light-rgb-25m",
        "name": "Strip Lights RGB 25 MTR",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 529,'''
assert old_rgb_strip in pjs, "old_rgb_strip not found"
pjs = pjs.replace(old_rgb_strip, new_rgb_strip, 1)

# 1.4 Update jj-led-driver-strip-lights price to 249 and subVariantPrices: 3A: 249, 5A: 399, 10A: 529
old_driver_block = '''        "id": "jj-led-driver-strip-lights",
        "name": "LED Driver for Strip Lights",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": "??",'''
new_driver_block = '''        "id": "jj-led-driver-strip-lights",
        "name": "LED Driver for Strip Lights",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 249,'''
assert old_driver_block in pjs, "old_driver_block not found"
pjs = pjs.replace(old_driver_block, new_driver_block, 1)

old_driver_variants = '''        "variantImages": {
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
            "Available Variants": "3 AMP Driver, 5 AMP Driver, 10 AMP Driver, RGB Driver",'''

new_driver_variants = '''        "variantImages": {
            "3 AMP Driver": "product-images/jj-led-driver-strip.webp",
            "3 amp driver": "product-images/jj-led-driver-strip.webp",
            "5 AMP Driver": "product-images/jj-led-driver-strip.webp",
            "5 amp driver": "product-images/jj-led-driver-strip.webp",
            "10 AMP Driver": "product-images/jj-led-driver-strip.webp",
            "10 amp driver": "product-images/jj-led-driver-strip.webp"
        },
        "subVariantPrices": {
            "3 AMP Driver": 249,
            "5 AMP Driver": 399,
            "10 AMP Driver": 529
        },
        "specifications": {
            "Brand": "JJ Ultra",
            "Product": "LED Driver for Strip Lights",
            "Type": "SMPS Power Supply Adapter",
            "Input Voltage": "AC 100-240V 50/60Hz",
            "Output Voltage": "DC 12V",
            "Available Variants": "3 AMP Driver, 5 AMP Driver, 10 AMP Driver",'''
assert old_driver_variants in pjs, "old_driver_variants not found"
pjs = pjs.replace(old_driver_variants, new_driver_variants, 1)

# 1.5 Add new product card for RGB controller
rgb_controller_card = '''    {
        "id": "jj-rgb-controller",
        "name": "RGB Controller",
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
    },
'''

target_rgb_strip_end = '''        "images": [
            "product-images/jj-strip-light-rgb-25m.webp"
        ]
    },'''
replacement_rgb_strip_end = '''        "images": [
            "product-images/jj-strip-light-rgb-25m.webp"
        ]
    },
''' + rgb_controller_card.rstrip('\n')
assert target_rgb_strip_end in pjs, "target_rgb_strip_end not found"
pjs = pjs.replace(target_rgb_strip_end, replacement_rgb_strip_end, 1)

with open('js/data/products.js', 'w', encoding='utf-8') as f:
    f.write(pjs)
print("js/data/products.js updated successfully!")

# 2. Update js/data/config.js
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg = f.read()

if '"jj-rgb-controller"' not in cfg:
    cfg = cfg.replace('"jj-strip-light-rgb-25m": "jj-strip-light-rgb-25m",',
                      '"jj-strip-light-rgb-25m": "jj-strip-light-rgb-25m",\n    "jj-rgb-controller": "jj-rgb-controller",')
    with open('js/data/config.js', 'w', encoding='utf-8') as f:
        f.write(cfg)
    print("js/data/config.js updated successfully!")

# 3. Update js/data/locales.js
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc = f.read()

if '"RGB Controller"' not in loc:
    loc = loc.replace('"Strip Lights RGB 25 MTR": "স্ট্রিপ লাইটস আরজিবি ২৫ মিটার",',
                      '"Strip Lights RGB 25 MTR": "স্ট্রিপ লাইটস আরজিবি ২৫ মিটার",\n            "RGB Controller": "আরজিবি কন্ট্রোলার",')
    loc = loc.replace('"Strip Lights RGB 25 MTR": "स्ट्रिप लाइट्स आरजीबी 25 मीटर",',
                      '"Strip Lights RGB 25 MTR": "स्ट्रिप लाइट्स आरजीबी 25 मीटर",\n            "RGB Controller": "आरजीबी कंट्रोलर",')
    with open('js/data/locales.js', 'w', encoding='utf-8') as f:
        f.write(loc)
    print("js/data/locales.js updated successfully!")

# 4. Update checkout.html
with open('checkout.html', 'r', encoding='utf-8') as f:
    co = f.read()
co = co.replace('''                id: "jj-ultra-strip-lights-120-leds",
                name: "Strip Lights (120 LEDS)",
                brand: "JJ Ultra",
                category: "lights and decoratives light",
                price: 240,''',
                '''                id: "jj-ultra-strip-lights-120-leds",
                name: "Strip Lights (120 LEDS)",
                brand: "JJ Ultra",
                category: "lights and decoratives light",
                price: 299,''')
with open('checkout.html', 'w', encoding='utf-8') as f:
    f.write(co)
print("checkout.html updated successfully!")

# 5. Update DOC-20260821-WA0010.html
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()

# Update 120 leds
doc = doc.replace('{"id":"jj-ultra-strip-lights-120-leds","name":"Strip Lights (120 LEDS)","category":"lights and decoratives light","brand":"JJ Ultra","price":240,',
                  '{"id":"jj-ultra-strip-lights-120-leds","name":"Strip Lights (120 LEDS)","category":"lights and decoratives light","brand":"JJ Ultra","price":299,')
doc = doc.replace('"subVariantPrices":{"Warm white":240,"White":240,"Blue":240,"Green":240,"Pink":240,"Amber":240,"Ice blue":240}}',
                  '"subVariantPrices":{"Warm white":299,"White":299,"Blue":299,"Green":299,"Pink":299,"Amber":299,"Ice blue":299}}', 1)

# Update 240 leds
doc = doc.replace('{"id":"jj-ultra-strips-240-leds","name":"Strip Lights (240 LEDS)","category":"lights and decoratives light","brand":"JJ Ultra","price":240,',
                  '{"id":"jj-ultra-strips-240-leds","name":"Strip Lights (240 LEDS)","category":"lights and decoratives light","brand":"JJ Ultra","price":389,')
doc = doc.replace('"subVariantPrices":{"Warm white":240,"White":240,"Blue":240,"Green":240,"Pink":240,"Amber":240,"Ice blue":240}}',
                  '"subVariantPrices":{"Warm white":389,"White":389,"Blue":389,"Green":389,"Pink":389,"Amber":389,"Ice blue":389}}', 1)

# Update RGB strip 25m
doc = doc.replace('{"id":"jj-strip-light-rgb-25m","name":"Strip Lights RGB 25 MTR","category":"lights and decoratives light","brand":"JJ Ultra","price":"??",',
                  '{"id":"jj-strip-light-rgb-25m","name":"Strip Lights RGB 25 MTR","category":"lights and decoratives light","brand":"JJ Ultra","price":529,')

# Update driver
doc = doc.replace('{"id":"jj-led-driver-strip-lights","name":"LED Driver for Strip Lights","category":"lights and decoratives light","brand":"JJ Ultra","price":"??","emoji":"⚡","spec":"JJ Ultra Heavy Duty Metal SMPS Power Supply LED Driver for 12V LED Strip Lights.","image":"product-images/jj-led-driver-strip.webp","images":["product-images/jj-led-driver-strip.webp"],"variantImages":{"3 AMP Driver":"product-images/jj-led-driver-strip.webp","5 AMP Driver":"product-images/jj-led-driver-strip.webp","10 AMP Driver":"product-images/jj-led-driver-strip.webp","RGB Driver":"product-images/jj-led-driver-strip.webp"},"subVariantPrices":{"3 AMP Driver":"??","5 AMP Driver":"??","10 AMP Driver":"??","RGB Driver":"??"}}',
                  '{"id":"jj-led-driver-strip-lights","name":"LED Driver for Strip Lights","category":"lights and decoratives light","brand":"JJ Ultra","price":249,"emoji":"⚡","spec":"JJ Ultra Heavy Duty Metal SMPS Power Supply LED Driver for 12V LED Strip Lights.","image":"product-images/jj-led-driver-strip.webp","images":["product-images/jj-led-driver-strip.webp"],"variantImages":{"3 AMP Driver":"product-images/jj-led-driver-strip.webp","5 AMP Driver":"product-images/jj-led-driver-strip.webp","10 AMP Driver":"product-images/jj-led-driver-strip.webp"},"subVariantPrices":{"3 AMP Driver":249,"5 AMP Driver":399,"10 AMP Driver":529}}')

# Add RGB controller to DOC if not present
doc_card = '{"id":"jj-rgb-controller","name":"RGB Controller","category":"lights and decoratives light","brand":"JJ Ultra","price":149,"originalPrice":249,"discountPercent":40,"emoji":"🎛️","spec":"JJ Ultra 12V DC 6A IR Remote RGB Control Box with 24-Key Wireless Remote Controller for RGB LED Strip Lights.","image":"product-images/jj-rgb-controller.webp","images":["product-images/jj-rgb-controller.webp","product-images/jj-rgb-controller-ports.webp","product-images/jj-rgb-controller-strip.webp"]},'
if '"id":"jj-rgb-controller"' not in doc:
    doc = doc.replace('{"id":"jj-strip-light-rgb-25m"', doc_card + '{"id":"jj-strip-light-rgb-25m"')

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc)
print("DOC-20260821-WA0010.html updated successfully!")

# 6. Update E-Zone_Products_Catalogue.html
with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat = f.read()

# 120 leds in catalog
cat_120_old = '''        <td class="col-variants"><span class="variant-tag"><b>Warm white:</b> ₹240</span> <span class="variant-tag"><b>White:</b> ₹240</span> <span class="variant-tag"><b>Blue:</b> ₹240</span> <span class="variant-tag"><b>Green:</b> ₹240</span> <span class="variant-tag"><b>Pink:</b> ₹240</span> <span class="variant-tag"><b>Amber:</b> ₹240</span> <span class="variant-tag"><b>Ice blue:</b> ₹240</span></td>
        <td class="col-price">₹240</td>'''
cat_120_new = '''        <td class="col-variants"><span class="variant-tag"><b>Warm white:</b> ₹299</span> <span class="variant-tag"><b>White:</b> ₹299</span> <span class="variant-tag"><b>Blue:</b> ₹299</span> <span class="variant-tag"><b>Green:</b> ₹299</span> <span class="variant-tag"><b>Pink:</b> ₹299</span> <span class="variant-tag"><b>Amber:</b> ₹299</span> <span class="variant-tag"><b>Ice blue:</b> ₹299</span></td>
        <td class="col-price">₹299</td>'''
if cat_120_old in cat:
    cat = cat.replace(cat_120_old, cat_120_new, 1)

# 240 leds in catalog
cat_240_old = '''        <td class="col-variants"><span class="variant-tag"><b>Warm white:</b> ₹240</span> <span class="variant-tag"><b>White:</b> ₹240</span> <span class="variant-tag"><b>Blue:</b> ₹240</span> <span class="variant-tag"><b>Green:</b> ₹240</span> <span class="variant-tag"><b>Pink:</b> ₹240</span> <span class="variant-tag"><b>Amber:</b> ₹240</span> <span class="variant-tag"><b>Ice blue:</b> ₹240</span></td>
        <td class="col-price">₹240</td>'''
cat_240_new = '''        <td class="col-variants"><span class="variant-tag"><b>Warm white:</b> ₹389</span> <span class="variant-tag"><b>White:</b> ₹389</span> <span class="variant-tag"><b>Blue:</b> ₹389</span> <span class="variant-tag"><b>Green:</b> ₹389</span> <span class="variant-tag"><b>Pink:</b> ₹389</span> <span class="variant-tag"><b>Amber:</b> ₹389</span> <span class="variant-tag"><b>Ice blue:</b> ₹389</span></td>
        <td class="col-price">₹389</td>'''
if cat_240_old in cat:
    cat = cat.replace(cat_240_old, cat_240_new, 1)

# RGB strip 25m in catalog
cat = cat.replace('''        <td class="col-id">jj-strip-light-rgb-25m</td>
        <td class="col-product">
          <div>Strip Lights RGB 25 MTR</div>
          <div class="col-spec">25 Meter flexible waterproof Plug N Light decorative RGB multi-color strip light (50,000 working hours, 80% energy saving, eco-friendly, Model W1601).</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">-</td>
        <td class="col-price">??</td>''',
'''        <td class="col-id">jj-strip-light-rgb-25m</td>
        <td class="col-product">
          <div>Strip Lights RGB 25 MTR</div>
          <div class="col-spec">25 Meter flexible waterproof Plug N Light decorative RGB multi-color strip light (50,000 working hours, 80% energy saving, eco-friendly, Model W1601).</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">-</td>
        <td class="col-price">₹529</td>''')

# LED Driver in catalog
cat = cat.replace('''        <td class="col-id">jj-led-driver-strip-lights</td>
        <td class="col-product">
          <div>LED Driver for Strip Lights</div>
          <div class="col-spec">JJ Ultra Heavy Duty Metal SMPS Power Supply LED Driver for 12V LED Strip Lights.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">3 AMP Driver, 5 AMP Driver, 10 AMP Driver, RGB Driver</td>
        <td class="col-price">??</td>''',
'''        <td class="col-id">jj-led-driver-strip-lights</td>
        <td class="col-product">
          <div>LED Driver for Strip Lights</div>
          <div class="col-spec">JJ Ultra Heavy Duty Metal SMPS Power Supply LED Driver for 12V LED Strip Lights.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants"><span class="variant-tag"><b>3 AMP Driver:</b> ₹249</span> <span class="variant-tag"><b>5 AMP Driver:</b> ₹399</span> <span class="variant-tag"><b>10 AMP Driver:</b> ₹529</span></td>
        <td class="col-price">₹249</td>''')

# Add RGB controller row in catalog if not present
cat_rgb_row = '''      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">jj-rgb-controller</td>
        <td class="col-product">
          <div>RGB Controller</div>
          <div class="col-spec">JJ Ultra 12V DC 6A IR Remote RGB Control Box with 24-Key Wireless Remote Controller for RGB LED Strip Lights.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">-</td>
        <td class="col-price">₹149</td>
      </tr>
'''
if 'jj-rgb-controller' not in cat:
    cat = cat.replace('<td class="col-id">jj-strip-light-rgb-25m</td>', '<td class="col-id">jj-strip-light-rgb-25m</td>')
    target_pos = cat.find('</tr>\n      <tr>\n        <td style="color: #94a3b8; font-size: 8.5px;">*</td>\n        <td class="col-id">jj-strip-light-rgb-25m</td>')
    if target_pos != -1:
        cat = cat[:target_pos+5] + '\n' + cat_rgb_row + cat[target_pos+5:]
    else:
        # Fallback insert before jj-strip-light-rgb-25m
        idx = cat.find('<td class="col-id">jj-strip-light-rgb-25m</td>')
        r_idx = cat.rfind('<tr>', 0, idx)
        cat = cat[:r_idx] + cat_rgb_row + cat[r_idx:]

with open('E-Zone_Products_Catalogue.html', 'w', encoding='utf-8') as f:
    f.write(cat)
print("E-Zone_Products_Catalogue.html updated successfully!")
