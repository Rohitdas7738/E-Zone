import os
import re

for js_file in ['js/index.js', 'js/product.js', 'js/modules/cart.js', 'product.html']:
    if os.path.exists(js_file):
        with open(js_file, 'r', encoding='utf-8') as f:
            content = f.read()
        print(f"=== {js_file} ===")
        for keyword in ['subVariantPrices', 'variantImages', 'handleCardClickForVariants', 'selectedVariant']:
            count = content.count(keyword)
            print(f"  {keyword}: {count} occurrences")
