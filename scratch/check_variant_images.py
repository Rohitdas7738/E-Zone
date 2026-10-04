import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    text = f.read()

m = re.search(r'\{\s*"id":\s*"[^"]+",[\s\S]*?"variantImages":\s*\{[\s\S]*?\},[\s\S]*?\n    \},', text)
if m:
    print(m.group(0))
