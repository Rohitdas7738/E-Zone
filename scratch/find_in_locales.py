import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    for idx, line in enumerate(f, 1):
        if 'rgb controller' in line.lower() or 'controller' in line.lower():
            print(f'{idx}: {line.strip()[:100]}')
