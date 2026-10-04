import re

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    text = f.read()

matches = re.findall(r'"subVariantPrices":\s*(\{[^}]+\})', text)
for m in matches[:10]:
    clean = ' '.join(m.split())
    print(clean[:120])
