import sys
sys.stdout.reconfigure(encoding='utf-8')
import json
import re

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Let's find all items with "bl-"
# Note: an item might have nested braces like subVariantPrices
items = re.findall(r'(\{\s*"id":\s*"bl-[^;]+?\n    \},)', text)
for item in items:
    print(item)
    print("=" * 60)
