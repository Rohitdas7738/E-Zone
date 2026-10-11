import re
import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()
m = re.search(r'\{[^{}]*"id":"jj-rgb-controller"[^{}]*\}', doc)
if m:
    print('DOC jj-rgb-controller:')
    print(m.group(0))

with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat = f.read()
m2 = re.search(r'<tr>[\s\S]*?jj-rgb-controller[\s\S]*?</tr>', cat)
if m2:
    print('Cat jj-rgb-controller:')
    print(m2.group(0))
