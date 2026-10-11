import re

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    text = f.read()

matches = re.findall(r'"id":\s*"([^"]*controller[^"]*)"', text, re.IGNORECASE)
print('Found controller IDs:', matches)

import sys
sys.stdout.reconfigure(encoding='utf-8')
for mid in matches:
    m = re.search(r'\{\s*"id":\s*"' + re.escape(mid) + r'"[\s\S]*?\n    \}', text)
    if m:
        print('=' * 40)
        print(m.group(0))
