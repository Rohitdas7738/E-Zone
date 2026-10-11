# ==========================================
# 1. Update js/data/products.js
# ==========================================
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    pjs = f.read()

old_ctrl = '''        "id": "jj-rgb-controller-rope-light-25m",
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
            "Compatibility": "25 Meter 60 LEDs/M & RGB Decorative Rope Lights",'''

new_ctrl = '''        "id": "jj-rgb-controller-rope-light-25m",
        "name": "RGB Rope Light Controller (15 Meter)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 299,
        "originalPrice": 499,
        "discountPercent": 40,
        "emoji": "🎛️",
        "spec": "JJ Ultra 220V AC Power Supply & 24-Key Wireless IR Remote Controller for 15 Meter RGB LED Rope Lights. 16+ vibrant color modes, speed & brightness dimming, flash, strobe, fade, and smooth effects with easy plug-and-play connector.",
        "image": "product-images/jj-rgb-controller-rope-25m.webp",
        "images": [
            "product-images/jj-rgb-controller-rope-25m.webp",
            "product-images/jj-rgb-controller-rope-features.webp"
        ],
        "specifications": {
            "Brand": "JJ Ultra",
            "Product": "RGB Rope Light Controller (15 Meter)",
            "Compatibility": "15 Meter 60 LEDs/M & RGB Decorative Rope Lights",'''

assert old_ctrl in pjs, "old_ctrl not found in products.js"
pjs = pjs.replace(old_ctrl, new_ctrl, 1)

# Also update jj-led-driver-rope-light subVariantPrices if RGB Controller 15 Meter is ??:
old_driver_sub = '''        "subVariantPrices": {
            "Rope Controller 25 Meter": "??",
            "RGB Controller 15 Meter": "??"
        },'''
new_driver_sub = '''        "subVariantPrices": {
            "Rope Controller 25 Meter": "??",
            "RGB Controller 15 Meter": 299
        },'''
if old_driver_sub in pjs:
    pjs = pjs.replace(old_driver_sub, new_driver_sub, 1)

with open('js/data/products.js', 'w', encoding='utf-8') as f:
    f.write(pjs)
print("Updated js/data/products.js successfully!")

# ==========================================
# 2. Update DOC-20260821-WA0010.html
# ==========================================
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()

old_doc_ctrl = '{"id":"jj-rgb-controller-rope-light-25m","name":"RGB Controller For Rope Lights (25 METER)","category":"lights and decoratives light","brand":"JJ Ultra","price":59,"originalPrice":99,"discountPercent":40,"emoji":"🎛️","spec":"JJ Ultra 220V AC Power Supply & 24-Key Wireless IR Remote Controller for 25 Meter RGB LED Rope Lights.","image":"product-images/jj-rgb-controller-rope-25m.webp","images":["product-images/jj-rgb-controller-rope-25m.webp","product-images/jj-rgb-controller-rope-features.webp"]}'
new_doc_ctrl = '{"id":"jj-rgb-controller-rope-light-25m","name":"RGB Rope Light Controller (15 Meter)","category":"lights and decoratives light","brand":"JJ Ultra","price":299,"originalPrice":499,"discountPercent":40,"emoji":"🎛️","spec":"JJ Ultra 220V AC Power Supply & 24-Key Wireless IR Remote Controller for 15 Meter RGB LED Rope Lights.","image":"product-images/jj-rgb-controller-rope-25m.webp","images":["product-images/jj-rgb-controller-rope-25m.webp","product-images/jj-rgb-controller-rope-features.webp"]}'

assert old_doc_ctrl in doc, "old_doc_ctrl not found in DOC"
doc = doc.replace(old_doc_ctrl, new_doc_ctrl, 1)

doc = doc.replace('"subVariantPrices":{"Rope Controller 25 Meter":"??","RGB Controller 15 Meter":"??"}',
                  '"subVariantPrices":{"Rope Controller 25 Meter":"??","RGB Controller 15 Meter":299}')

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc)
print("Updated DOC-20260821-WA0010.html successfully!")

# ==========================================
# 3. Update E-Zone_Products_Catalogue.html
# ==========================================
with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat = f.read()

old_cat_row = '''      <tr>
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
      </tr>'''

new_cat_row = '''      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">-</td>
        <td class="col-id">jj-rgb-controller-rope-light-25m</td>
        <td class="col-product">
          <div>RGB Rope Light Controller (15 Meter)</div>
          <div class="col-spec">JJ Ultra 220V AC Power Supply & 24-Key Wireless IR Remote Controller for 15 Meter RGB LED Rope Lights.</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">-</td>
        <td class="col-price">₹299</td>
      </tr>'''

assert old_cat_row in cat, "old_cat_row not found in catalogue"
cat = cat.replace(old_cat_row, new_cat_row, 1)

with open('E-Zone_Products_Catalogue.html', 'w', encoding='utf-8') as f:
    f.write(cat)
print("Updated E-Zone_Products_Catalogue.html successfully!")

# ==========================================
# 4. Update js/data/locales.js
# ==========================================
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc = f.read()

if '"RGB Rope Light Controller (15 Meter)"' not in loc:
    loc = loc.replace('"RGB Controller For Rope Lights (25 METER)": "রোপ লাইট ২৫ মিটারের জন্য আরজিবি কন্ট্রোলার",',
                      '"RGB Controller For Rope Lights (25 METER)": "রোপ লাইট ২৫ মিটারের জন্য আরজিবি কন্ট্রোলার",\n            "RGB Rope Light Controller (15 Meter)": "আরজিবি রোপ লাইট কন্ট্রোলার (১৫ মিটার)",')
    loc = loc.replace('"RGB Controller For Rope Lights (25 METER)": "रोप लाइट 25 मीटर के लिए आरजीबी कंट्रोलर",',
                      '"RGB Controller For Rope Lights (25 METER)": "रोप लाइट 25 मीटर के लिए आरजीबी कंट्रोलर",\n            "RGB Rope Light Controller (15 Meter)": "आरजीबी रोप लाइट कंट्रोलर (15 मीटर)",')
    with open('js/data/locales.js', 'w', encoding='utf-8') as f:
        f.write(loc)
    print("Updated js/data/locales.js successfully!")

# ==========================================
# 5. Update product.html
# ==========================================
with open('product.html', 'r', encoding='utf-8') as f:
    phtml = f.read()

# Update sub: '15M Multi-Color' -> '15M Multi-Color (₹299)'
phtml = phtml.replace("{ name: 'RGB Controller 15 Meter', title: 'RGB Controller', sub: '15M Multi-Color', isRecommended: true, isRgb: true }",
                      "{ name: 'RGB Controller 15 Meter', title: 'RGB Controller', sub: '15M Multi-Color (₹299)', isRecommended: true, isRgb: true }")

# Update getDriverVariantDescription
phtml = phtml.replace("return '<strong>RGB Controller 15 Meter:</strong> Multi-color RGB controller with lighting effect modes for decorative RGB rope lights (★ Recommended for RGB).';",
                      "return '<strong>RGB Controller 15 Meter:</strong> Multi-color RGB controller with lighting effect modes for decorative RGB rope lights (★ Recommended for RGB • ₹299).';")

with open('product.html', 'w', encoding='utf-8') as f:
    phtml = f.write(phtml)
print("Updated product.html successfully!")
