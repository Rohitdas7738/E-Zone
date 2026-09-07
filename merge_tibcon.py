import json
import re

# 1. Update products.js
products_file = 'js/data/products.js'
with open(products_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Load array using regex
match = re.search(r'const\s+originalProducts\s*=\s*(\[[\s\S]*?\n\s*\];)', content)
if not match:
    raise ValueError("Could not match originalProducts in products.js")

# In products.js, replace the block for ac-t1 and ac-t2
old_pattern = r'\{\s*"id":\s*"ac-t1",[\s\S]*?"id":\s*"ac-t2",[\s\S]*?\},'
new_product_str = '''{
        "id": "ac-t1",
        "name": "Tibcon Fan Capacitor",
        "category": "accesories",
        "brand": "Pritam",
        "price": 30,
        "emoji": "🔋",
        "spec": "Genuine Tibcon stable velocity long life fan motor run capacitor",
        "subVariantPrices": {
            "1.80 MFD": 30,
            "2.00 MFD": 30,
            "2.25 MFD": 30,
            "2.50 MFD": 30,
            "4.00 MFD": 45
        }
    },'''

new_content, count = re.subn(old_pattern, new_product_str, content)
if count == 0:
    print("Warning: regex replacement count was 0, trying direct replacement")
    # Let's do exact block replacement
    target = '''    {
        "id": "ac-t1",
        "name": "Tibcon Fan Capacitor 2.25 MFD",
        "category": "accesories",
        "brand": "Pritam",
        "price": 30,
        "emoji": "🔋",
        "spec": "Genuine Tibcon stable velocity long life run cell"
    },
    {
        "id": "ac-t2",
        "name": "Tibcon Fan Capacitor 2.50 MFD",
        "category": "accesories",
        "brand": "Pritam",
        "price": 30,
        "emoji": "🔋",
        "spec": "High speed drop correction capacitive motor part"
    },'''
    replacement = '''    {
        "id": "ac-t1",
        "name": "Tibcon Fan Capacitor",
        "category": "accesories",
        "brand": "Pritam",
        "price": 30,
        "emoji": "🔋",
        "spec": "Genuine Tibcon stable velocity long life fan motor run capacitor",
        "subVariantPrices": {
            "1.80 MFD": 30,
            "2.00 MFD": 30,
            "2.25 MFD": 30,
            "2.50 MFD": 30,
            "4.00 MFD": 45
        }
    },'''
    if target in content:
        new_content = content.replace(target, replacement)
        print("Replaced target block successfully.")
    else:
        print("Error: Could not locate target block in products.js")

with open(products_file, 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Updated js/data/products.js successfully.")

# 2. Update locales.js
locales_file = 'js/data/locales.js'
with open(locales_file, 'r', encoding='utf-8') as f:
    loc_content = f.read()

# Add translation for "Tibcon Fan Capacitor"
if '"Tibcon Fan Capacitor": "টিবকন ফ্যান ক্যাপাসিটর",' not in loc_content:
    loc_content = loc_content.replace(
        '"Tibcon Fan Capacitor 2.25 MFD": "টিবকন ফ্যান ক্যাপাসিটর ২.২৫ এমএফডি",',
        '"Tibcon Fan Capacitor": "টিবকন ফ্যান ক্যাপাসিটর",\n            "Tibcon Fan Capacitor 2.25 MFD": "টিবকন ফ্যান ক্যাপাসিটর ২.২৫ এমএফডি",'
    )

if '"Tibcon Fan Capacitor": "टिब्कॉन फैन कैपेसिटर",' not in loc_content:
    loc_content = loc_content.replace(
        '"Tibcon Fan Capacitor 2.25 MFD": "टिब्कॉन फैन कैपेसिटर 2.25 MFD",',
        '"Tibcon Fan Capacitor": "टिब्कॉन फैन कैपेसिटर",\n            "Tibcon Fan Capacitor 2.25 MFD": "टिब्कॉन फैन कैपेसिटर 2.25 MFD",'
    )

with open(locales_file, 'w', encoding='utf-8') as f:
    f.write(loc_content)

print("Updated js/data/locales.js successfully.")
