import re
from collections import Counter

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    text = f.read()

# find all products in lights and decoratives light
items = re.findall(r'"category":\s*"lights and decoratives light"[\s\S]*?"brand":\s*"([^"]+)"', text)
print('Brand counts in lights and decoratives light:', Counter(items))
