import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, l in enumerate(lines, 1):
    if 'lt-capsule' in l:
        print(f'Line {i}: {l.strip()}')
        for j in range(max(0, i-3), min(len(lines), i+8)):
            print(f'  {j+1}: {lines[j].strip()}')
        print('='*50)
