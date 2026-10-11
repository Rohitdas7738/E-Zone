import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    for idx, line in enumerate(f, 1):
        if 'connector' in line.lower() and ('"id"' in line or '"name"' in line):
            print(f'{idx}: {line.strip()}')
