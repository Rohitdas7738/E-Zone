import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

for fn in ['js/data/products.js', 'DOC-20260821-WA0010.html']:
    with open(fn, 'r', encoding='utf-8') as f:
        text = f.read()
    print(f'=== {fn} ===')
    for tid in ['bl-22w-sf', 'bl-16w-pr']:
        if fn.endswith('.js'):
            pattern = r'(\{\s*"id":\s*"' + tid + r'",[\s\S]*?\n    \},)'
        else:
            pattern = r'(\{"id":"' + tid + r'".*?subVariantPrices.*?\}\},?)'
        m = re.search(pattern, text)
        if m:
            print(f'[{tid}]:')
            print(m.group(1))
        else:
            print(f'[{tid}] NOT FOUND')
