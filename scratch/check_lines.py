import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    lines = f.readlines()

ids = ['capwasher-sec', 'bl-12w-sf', 'bl-12w-pr', 'bl-16w-pr']
for target in ids:
    for idx, line in enumerate(lines):
        if f'"id": "{target}"' in line:
            print(f'=== {target} at line {idx+1} ===')
            for j in range(max(0, idx-1), min(len(lines), idx+30)):
                print(f'{j+1}: {lines[j].rstrip()}')
                if lines[j].strip() == '},':
                    break
