# Update E-Zone_Products_Catalogue.html
with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace('<td class="col-price">₹499 - ₹649</td>', '<td class="col-price">₹499 - ₹599</td>')

with open('E-Zone_Products_Catalogue.html', 'w', encoding='utf-8') as f:
    f.write(text)
print("Updated E-Zone_Products_Catalogue.html successfully")

# Update DOC-20260821-WA0010.html
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc_text = f.read()

doc_text = doc_text.replace('"subVariantPrices":{"9W":499,"10W":549,"12W":649}', '"subVariantPrices":{"9W":499,"10W":549,"12W":599}')

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc_text)
print("Updated DOC-20260821-WA0010.html successfully")
