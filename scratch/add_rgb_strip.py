import json

# 1. Update js/data/products.js
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    p = f.read()

target = '    {\n        "id": "jj-rope-60leds-50m",'
new_item = '''    {
        "id": "jj-strip-light-rgb-25m",
        "name": "Strip Lights RGB 25 MTR",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": "??",
        "emoji": "✨",
        "spec": "25 Meter flexible waterproof Plug N Light decorative RGB multi-color strip light (50,000 working hours, 80% energy saving, eco-friendly, Model W1601).",
        "image": "product-images/jj-strip-light-rgb-25m.webp",
        "images": [
            "product-images/jj-strip-light-rgb-25m.webp"
        ]
    },
'''

p_norm = p.replace('\r\n', '\n')
if 'jj-strip-light-rgb-25m' in p_norm:
    print('Already in products.js')
else:
    assert target in p_norm, 'Target not found in products.js'
    p_norm = p_norm.replace(target, new_item + target)
    with open('js/data/products.js', 'w', encoding='utf-8') as f:
        f.write(p_norm)
    print('Inserted into products.js successfully')

# 2. Update js/data/config.js
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg = f.read()

cfg_norm = cfg.replace('\r\n', '\n')
target_cfg = '    "jj-rope-60leds-50m": "jj-rope-60leds-50m",'
insert_cfg = '    "jj-strip-light-rgb-25m": "jj-strip-light-rgb-25m",\n'

if 'jj-strip-light-rgb-25m' in cfg_norm:
    print('Already in config.js')
else:
    assert target_cfg in cfg_norm, 'Target not found in config.js'
    cfg_norm = cfg_norm.replace(target_cfg, insert_cfg + target_cfg)
    with open('js/data/config.js', 'w', encoding='utf-8') as f:
        f.write(cfg_norm)
    print('Inserted into config.js successfully')

# 3. Update js/data/locales.js
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    loc = f.read()

loc_norm = loc.replace('\r\n', '\n')
bn_target = '            "COB Light": "সিওবি লাইট",'
bn_insert = '            "Strip Lights RGB 25 MTR": "স্ট্রিপ লাইটস আরজিবি ২৫ মিটার",\n'

hi_target = '            "COB Light": "COB लाइट",'
hi_insert = '            "Strip Lights RGB 25 MTR": "स्ट्रिप लाइट्स आरजीबी 25 मीटर",\n'

if 'Strip Lights RGB 25 MTR' in loc_norm:
    print('Already in locales.js')
else:
    if bn_target in loc_norm:
        loc_norm = loc_norm.replace(bn_target, bn_insert + bn_target)
    if hi_target in loc_norm:
        loc_norm = loc_norm.replace(hi_target, hi_insert + hi_target)
    with open('js/data/locales.js', 'w', encoding='utf-8') as f:
        f.write(loc_norm)
    print('Inserted into locales.js successfully')

# 4. Update DOC-20260821-WA0010.html
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()

doc_norm = doc.replace('\r\n', '\n')
doc_prod_target = '            {"id":"jj-rope-60leds-50m","name":"Rope 60 leds 50 meter",'
doc_prod_insert = '            {"id":"jj-strip-light-rgb-25m","name":"Strip Lights RGB 25 MTR","category":"lights and decoratives light","brand":"JJ Ultra","price":"??","emoji":"✨","spec":"25 Meter flexible waterproof Plug N Light decorative RGB multi-color strip light (50,000 working hours, 80% energy saving, eco-friendly, Model W1601).","image":"product-images/jj-strip-light-rgb-25m.webp","images":["product-images/jj-strip-light-rgb-25m.webp"]},\n'

doc_cfg_target = '            "jj-rope-60leds-50m": "jj-rope-60leds-50m",'
doc_cfg_insert = '            "jj-strip-light-rgb-25m": "jj-strip-light-rgb-25m",\n'

if 'jj-strip-light-rgb-25m' in doc_norm:
    print('Already in DOC HTML')
else:
    if doc_prod_target in doc_norm:
        doc_norm = doc_norm.replace(doc_prod_target, doc_prod_insert + doc_prod_target)
    if doc_cfg_target in doc_norm:
        doc_norm = doc_norm.replace(doc_cfg_target, doc_cfg_insert + doc_cfg_target)
    with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
        f.write(doc_norm)
    print('Inserted into DOC HTML successfully')

# 5. Update E-Zone_Products_Catalogue.html
with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat = f.read()

cat_norm = cat.replace('\r\n', '\n')
cat_target = '        <td class="col-id">jj-rope-60leds-50m</td>'
cat_row_target = '''      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">5</td>
        <td class="col-id">jj-rope-60leds-50m</td>'''

cat_row_insert = '''      <tr>
        <td style="color: #94a3b8; font-size: 8.5px;">*</td>
        <td class="col-id">jj-strip-light-rgb-25m</td>
        <td class="col-product">
          <div>Strip Lights RGB 25 MTR</div>
          <div class="col-spec">25 Meter flexible waterproof Plug N Light decorative RGB multi-color strip light (50,000 working hours, 80% energy saving, eco-friendly, Model W1601).</div>
        </td>
        <td class="col-brand">
          <span class="brand-badge">JJ Ultra</span>
        </td>
        <td class="col-variants">-</td>
        <td class="col-price">??</td>
      </tr>
    
'''

if 'jj-strip-light-rgb-25m' in cat_norm:
    print('Already in Catalogue HTML')
else:
    if cat_row_target in cat_norm:
        cat_norm = cat_norm.replace(cat_row_target, cat_row_insert + cat_row_target)
        with open('E-Zone_Products_Catalogue.html', 'w', encoding='utf-8') as f:
            f.write(cat_norm)
        print('Inserted into Catalogue HTML successfully')
    else:
        print('Warning: cat_row_target not found in Catalogue HTML')

print('All updates completed!')
