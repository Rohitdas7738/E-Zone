with open('product.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if 'subVariantPrices' in line or 'variantImages' in line:
        start = max(0, i - 5)
        end = min(len(lines), i + 20)
        print(f"--- Line {i+1} ---")
        print(''.join(lines[start:end]))
        print("="*40)
