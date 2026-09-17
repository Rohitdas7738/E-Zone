with open('js/data/products.js', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = re.findall(r'id:\s*[\'"]([^\'"]+)[\'"].*?name:\s*[\'"]([^\'"]+)[\'"]', text, re.DOTALL)
print(f"Total products matched: {len(matches)}")

black_matches = [m for m in matches if 'black' in m[0].lower() or 'black' in m[1].lower()]
print(f"Black series products: {len(black_matches)}")
for m in black_matches[:10]:
    print(m)
print("...")
for m in black_matches[-10:]:
    print(m)
