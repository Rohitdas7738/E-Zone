import re

# 1. Update js/data/products.js
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    products_text = f.read()

old_products_target = """    {
        "id": "lt-capsule",
        "name": "LED Capsule Light Bulb (Bright)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 79,
        "emoji": "💡",
        "spec": "Mini compact high lumen crystal clear capsule lamp fitting",
        "image": "product-images/lt-capsule.webp",
        "images": [
            "product-images/lt-capsule.webp"
        ],
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 79,
            "5W": 119,
            "7W": 139,
            "9W": 169,
            "12W": 199,
            "15W": 229,
            "18W": 299,
            "20W": 339,
            "30W": 449,
            "50W": 599
        }
    },"""

new_products_replacement = """    {
        "id": "lt-capsule",
        "name": "LED Capsule Light Bulb (Bright)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 279,
        "emoji": "💡",
        "spec": "Mini compact high lumen crystal clear capsule lamp fitting",
        "image": "product-images/lt-capsule-20w.webp",
        "images": [
            "product-images/lt-capsule-20w.webp",
            "product-images/lt-capsule-12w.webp"
        ],
        "isWattBulb": true,
        "variantImages": {
            "20W": "product-images/lt-capsule-20w.webp",
            "12W": "product-images/lt-capsule-12w.webp",
            "20 Watt": "product-images/lt-capsule-20w.webp",
            "12 Watt": "product-images/lt-capsule-12w.webp"
        },
        "subVariantPrices": {
            "20W": 279,
            "12W": 219
        }
    },"""

products_text_norm = products_text.replace('\r\n', '\n')
old_products_target_norm = old_products_target.replace('\r\n', '\n')
new_products_replacement_norm = new_products_replacement.replace('\r\n', '\n')

assert old_products_target_norm in products_text_norm, "Target for lt-capsule not found in js/data/products.js!"
products_text_norm = products_text_norm.replace(old_products_target_norm, new_products_replacement_norm)

with open('js/data/products.js', 'w', encoding='utf-8') as f:
    f.write(products_text_norm)
print("Updated js/data/products.js successfully!")

# 2. Update DOC-20260821-WA0010.html
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc_text = f.read()

old_doc_target = '{"id":"lt-capsule","name":"LED Capsule Light Bulb (Bright)","category":"lights and decoratives light","brand":"JJ Ultra","price":79,"emoji":"💡","spec":"Mini compact high lumen crystal clear capsule lamp fitting","image":"product-images/lt-capsule.webp","images":["product-images/lt-capsule.webp"],"isWattBulb":true,"subVariantPrices":{"3W":79,"5W":119,"7W":139,"9W":169,"12W":199,"15W":229,"18W":299,"20W":339,"30W":449,"50W":599}},'
new_doc_replacement = '{"id":"lt-capsule","name":"LED Capsule Light Bulb (Bright)","category":"lights and decoratives light","brand":"JJ Ultra","price":279,"emoji":"💡","spec":"Mini compact high lumen crystal clear capsule lamp fitting","image":"product-images/lt-capsule-20w.webp","images":["product-images/lt-capsule-20w.webp","product-images/lt-capsule-12w.webp"],"isWattBulb":true,"variantImages":{"20W":"product-images/lt-capsule-20w.webp","12W":"product-images/lt-capsule-12w.webp","20 Watt":"product-images/lt-capsule-20w.webp","12 Watt":"product-images/lt-capsule-12w.webp"},"subVariantPrices":{"20W":279,"12W":219}},'

doc_text_norm = doc_text.replace('\r\n', '\n')
assert old_doc_target in doc_text_norm, "Target for lt-capsule not found in DOC-20260821-WA0010.html!"
doc_text_norm = doc_text_norm.replace(old_doc_target, new_doc_replacement)

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc_text_norm)
print("Updated DOC-20260821-WA0010.html successfully!")
