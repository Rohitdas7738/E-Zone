import re

with open('product.html', 'r', encoding='utf-8') as f:
    text = f.read()

m = re.search(r'<img[^>]+id="mainImage"[^>]*>', text)
if m:
    print(m.group(0))
