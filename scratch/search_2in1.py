import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    text = f.read()

# search for 2 in 1 or 2in1
for m in re.finditer(r'\{[^{}]*"id":\s*"([^"]*(?:2in1|2\s*in\s*1)[^"]*)"', text, re.IGNORECASE):
    pos = m.start()
    end = text.find('\n    },', pos)
    print(text[pos:end+6])
    print('='*50)

# also search for 25 MTR or 10MTR in 2 in 1
for m in re.finditer(r'2 in 1', text, re.IGNORECASE):
    pos = max(0, m.start() - 100)
    end = min(len(text), m.end() + 200)
    print("SURROUNDING:", text[pos:end])
    print('-'*50)
