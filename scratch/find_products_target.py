import sys
import re

sys.stdout.reconfigure(encoding='utf-8')

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    text = f.read()

print("=== 1. Search for 'crystal line' or '20 watt ... tube' ===")
for m in re.finditer(r'\{\s*"id":\s*"([^"]+)",[\s\S]*?\n    \},', text):
    block = m.group(0)
    if 'crystal line' in block.lower() or ('tube' in block.lower() and '20 watt' in block.lower() and 'philips' in block.lower()):
        print(block)
        print("-" * 50)

print("=== 2. Search for 'capsule' ===")
for m in re.finditer(r'\{\s*"id":\s*"([^"]+)",[\s\S]*?\n    \},', text):
    block = m.group(0)
    if 'capsule' in block.lower():
        print(block)
        print("-" * 50)
