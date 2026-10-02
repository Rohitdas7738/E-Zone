import re

# 1. Update js/data/products.js
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    products_text = f.read()

# Target for bl-30w-pr
target_30w = """    {
        "id": "bl-30w-pr",
        "name": "30 Watt High-Power Hammer Bulb",
        "category": "lights and decoratives light",
        "brand": "Pritam",
        "price": 689,
        "emoji": "🏮",
        "spec": "30W Shop front and outdoor commercial hammer lamp",
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 69,
            "5W": 109,
            "7W": 149,
            "9W": 299,
            "12W": 269,
            "16W": 319,
            "18W": 389,
            "22W": 479,
            "30W": 689,
            "50W": 999
        }
    },"""

replacement_30w = """    {
        "id": "bl-30w-pr",
        "name": "30 Watt High-Power Hammer Bulb",
        "category": "lights and decoratives light",
        "brand": "Pritam",
        "price": 300,
        "emoji": "🏮",
        "spec": "30W Shop front and outdoor commercial hammer lamp",
        "image": "product-images/bl-30w-pr.webp",
        "images": [
            "product-images/bl-30w-pr.webp"
        ]
    },"""

# Target for bl-50w-pr
target_50w = """    {
        "id": "bl-50w-pr",
        "name": "50 Watt Goliath Commercial Bulb",
        "category": "lights and decoratives light",
        "brand": "Pritam",
        "price": 999,
        "emoji": "👑",
        "spec": "50W Hyper throw industrial warehouse light pack",
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 69,
            "5W": 109,
            "7W": 149,
            "9W": 299,
            "12W": 269,
            "16W": 319,
            "18W": 389,
            "22W": 479,
            "30W": 689,
            "50W": 999
        }
    },"""

replacement_50w = """    {
        "id": "bl-50w-pr",
        "name": "50 Watt Commercial Bulb",
        "category": "lights and decoratives light",
        "brand": "Pritam",
        "price": 400,
        "emoji": "👑",
        "spec": "50W Hyper throw industrial warehouse light pack",
        "image": "product-images/bl-50w-pr.webp",
        "images": [
            "product-images/bl-50w-pr.webp"
        ]
    },"""

# Normalize CRLF/LF for replacement
products_norm = products_text.replace('\r\n', '\n')
target_30w_norm = target_30w.replace('\r\n', '\n')
target_50w_norm = target_50w.replace('\r\n', '\n')

assert target_30w_norm in products_norm, "target_30w not found in products.js"
assert target_50w_norm in products_norm, "target_50w not found in products.js"

products_norm = products_norm.replace(target_30w_norm, replacement_30w.replace('\r\n', '\n'))
products_norm = products_norm.replace(target_50w_norm, replacement_50w.replace('\r\n', '\n'))

with open('js/data/products.js', 'w', encoding='utf-8') as f:
    f.write(products_norm)
print("js/data/products.js updated successfully")

# 2. Update DOC-20260821-WA0010.html
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc_text = f.read()

doc_norm = doc_text.replace('\r\n', '\n')

doc_30w_old = '{"id":"bl-30w-pr","name":"30 Watt High-Power Hammer Bulb","category":"lights and decoratives light","brand":"Pritam","price":689,"emoji":"🏮","spec":"30W Shop front and outdoor commercial hammer lamp","isWattBulb":true,"subVariantPrices":{"3W":69,"5W":109,"7W":149,"9W":299,"12W":269,"16W":319,"18W":389,"22W":479,"30W":689,"50W":999}},'
doc_30w_new = '{"id":"bl-30w-pr","name":"30 Watt High-Power Hammer Bulb","category":"lights and decoratives light","brand":"Pritam","price":300,"emoji":"🏮","spec":"30W Shop front and outdoor commercial hammer lamp","image":"product-images/bl-30w-pr.webp","images":["product-images/bl-30w-pr.webp"]},'

doc_50w_old = '{"id":"bl-50w-pr","name":"50 Watt Goliath Commercial Bulb","category":"lights and decoratives light","brand":"Pritam","price":999,"emoji":"👑","spec":"50W Hyper throw industrial warehouse light pack","isWattBulb":true,"subVariantPrices":{"3W":69,"5W":109,"7W":149,"9W":299,"12W":269,"16W":319,"18W":389,"22W":479,"30W":689,"50W":999}},'
doc_50w_new = '{"id":"bl-50w-pr","name":"50 Watt Commercial Bulb","category":"lights and decoratives light","brand":"Pritam","price":400,"emoji":"👑","spec":"50W Hyper throw industrial warehouse light pack","image":"product-images/bl-50w-pr.webp","images":["product-images/bl-50w-pr.webp"]},'

assert doc_30w_old in doc_norm, "doc_30w_old not found in DOC HTML"
assert doc_50w_old in doc_norm, "doc_50w_old not found in DOC HTML"

doc_norm = doc_norm.replace(doc_30w_old, doc_30w_new)
doc_norm = doc_norm.replace(doc_50w_old, doc_50w_new)

if '"50 Watt Commercial Bulb"' not in doc_norm:
    doc_norm = doc_norm.replace(
        '"50 Watt Goliath Commercial Bulb": "৫০ ওয়াট গোলিয়াথ বাণিজ্যিক বাল্ব",',
        '"50 Watt Goliath Commercial Bulb": "৫০ ওয়াট গোলিয়াথ বাণিজ্যিক বাল্ব",\n            "50 Watt Commercial Bulb": "৫০ ওয়াট বাণিজ্যিক বাল্ব",'
    )
    doc_norm = doc_norm.replace(
        '"50 Watt Goliath Commercial Bulb": "50 वॉट गोलियाथ कमर्शियल बल्ब",',
        '"50 Watt Goliath Commercial Bulb": "50 वॉट गोलियाथ कमर्शियल बल्ब",\n            "50 Watt Commercial Bulb": "50 वॉट कमर्शियल बल्ब",'
    )

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc_norm)
print("DOC-20260821-WA0010.html updated successfully")

# 3. Update js/data/locales.js
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    locales_text = f.read()

locales_norm = locales_text.replace('\r\n', '\n')
if '"50 Watt Commercial Bulb"' not in locales_norm:
    locales_norm = locales_norm.replace(
        '"50 Watt Goliath Commercial Bulb": "৫০ ওয়াট গোলিয়াথ বাণিজ্যিক বাল্ব",',
        '"50 Watt Goliath Commercial Bulb": "৫০ ওয়াট গোলিয়াথ বাণিজ্যিক বাল্ব",\n            "50 Watt Commercial Bulb": "৫০ ওয়াট বাণিজ্যিক বাল্ব",'
    )
    locales_norm = locales_norm.replace(
        '"50 Watt Goliath Commercial Bulb": "50 वॉट गोलियाथ कमर्शियल बल्ब",',
        '"50 Watt Goliath Commercial Bulb": "50 वॉट गोलियाथ कमर्शियल बल्ब",\n            "50 Watt Commercial Bulb": "50 वॉट कमर्शियल बल्ब",'
    )
    with open('js/data/locales.js', 'w', encoding='utf-8') as f:
        f.write(locales_norm)
    print("js/data/locales.js updated successfully")
else:
    print("js/data/locales.js already updated")
