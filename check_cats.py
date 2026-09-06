import json
import re

with open(r'js\data\products.js', 'r', encoding='utf-8') as f:
    text = f.read()

cats = set(re.findall(r'"category":\s*"([^"]+)"', text))
print('Existing Categories:', sorted(list(cats)))

# Let's inspect brands
brands = set(re.findall(r'"brand":\s*"([^"]+)"', text))
print('Existing Brands:', sorted(list(brands)))
