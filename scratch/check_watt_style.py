import re

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    text = f.read()

matches = re.findall(r'"subVariantPrices":\s*(\{[^}]+\})', text)
watt_count = 0
w_count = 0
watt_samples = []
w_samples = []

for m in matches:
    if 'Watt' in m:
        watt_count += 1
        watt_samples.append(' '.join(m.split())[:80])
    if re.search(r'"\d+W":', m):
        w_count += 1
        w_samples.append(' '.join(m.split())[:80])

print(f"Watt count: {watt_count}")
print("Watt samples:", watt_samples[:3])
print(f"W count: {w_count}")
print("W samples:", w_samples[:3])
