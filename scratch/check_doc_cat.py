import re

with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()
matches = re.findall(r'"id":"([^"]*controller[^"]*)"', doc)
print('DOC matches:', matches)

with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat = f.read()
matches_cat = re.findall(r'col-id">([^<]*controller[^<]*)<', cat)
print('Catalogue matches:', matches_cat)
