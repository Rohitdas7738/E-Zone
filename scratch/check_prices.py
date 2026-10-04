import re

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    text = f.read()

# check if any products have price as "??" or null or 0
qmarks = re.findall(r'"price":\s*"(\?\?)"', text)
print(f"Products with ??: {len(qmarks)}")

# check lights and decoratives light prices
lights = re.findall(r'\{\s*"id":\s*"([^"]+)",\s*"name":\s*"([^"]+)",\s*"category":\s*"lights and decoratives light",[\s\S]*?"price":\s*([0-9\.]+)', text)
for l in lights[:10]:
    print(l)
