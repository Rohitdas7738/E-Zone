import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    p_text = f.read()

with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    d_text = f.read()

targets = ['bl-42w-sf', 'bl-50w-jj', 'bl-52w-sf', 'bl-52w-pr']

print("=== PRODUCTS.JS ===")
for t in targets:
    # Match product object
    pattern = r'(\{\s*"id":\s*"' + t + r'",[\s\S]*?\n    \},)'
    m = re.search(pattern, p_text)
    if m:
        print(f"[{t}]:")
        print(m.group(1))
    else:
        print(f"[{t}] NOT FOUND")

print("\n=== DOC-20260821-WA0010.HTML ===")
for t in targets:
    pattern = r'(\{"id":"' + t + r'"[^\}]*?\}(?:,\n|,\s*|\}))'
    # wait, could have nested braces for subVariantPrices
    pattern_nested = r'(\{"id":"' + t + r'".*?subVariantPrices.*?\}\},?)'
    m = re.search(pattern_nested, d_text)
    if not m:
        m = re.search(pattern, d_text)
    if m:
        print(f"[{t}]:")
        print(m.group(1))
    else:
        print(f"[{t}] NOT FOUND in DOC")
