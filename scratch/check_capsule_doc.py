import sys
sys.stdout.reconfigure(encoding='utf-8')
import re

with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    text = f.read()

m = re.search(r'\{"id":"lt-capsule".*?subVariantPrices.*?\}\},?', text)
if m:
    print(m.group(0))
