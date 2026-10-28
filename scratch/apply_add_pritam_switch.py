import json
import re
import os

print("=== SCRIPT: ADD PRITAM COLOR SERIES 1 WAY SWITCH AT FRONT OF CATALOG ===\n")

# 1. READ AND VALIDATE js/data/products.js
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    products_content = f.read()

# Verify header
header_match = re.search(r'const\s+originalProducts\s*=\s*\[\r?\n', products_content)
if not header_match:
    raise ValueError("FAIL: Could not locate 'const originalProducts = [' header in products.js")

new_product_obj = {
    "id": "pritam-color-series-1way-switch",
    "name": "1 Way Switch",
    "brand": "Pritam",
    "category": "switch and sockets",
    "price": 17,
    "originalPrice": 25,
    "discountPercent": 32,
    "emoji": "🔘",
    "isColorBulb": True,
    "spec": "Pritam Color Series 1 Way Non-Modular Switch • Available in 5 Colors: Orange, Green, Black, Brown, Red • Price: ₹17/piece • Box Pack: 20 Pcs (₹300) • Packaging: 20 pcs",
    "image": "product-images/pritam-color-series-1way-switch.webp",
    "images": [
        "product-images/pritam-color-series-1way-switch.webp",
        "product-images/pritam-1way-switch-orange.webp",
        "product-images/pritam-1way-switch-green.webp",
        "product-images/pritam-1way-switch-black.webp",
        "product-images/pritam-1way-switch-brown.webp",
        "product-images/pritam-1way-switch-red.webp"
    ],
    "variantImages": {
        "Orange": "product-images/pritam-1way-switch-orange.webp",
        "orange": "product-images/pritam-1way-switch-orange.webp",
        "Green": "product-images/pritam-1way-switch-green.webp",
        "green": "product-images/pritam-1way-switch-green.webp",
        "Black": "product-images/pritam-1way-switch-black.webp",
        "black": "product-images/pritam-1way-switch-black.webp",
        "Brown": "product-images/pritam-1way-switch-brown.webp",
        "brown": "product-images/pritam-1way-switch-brown.webp",
        "Red": "product-images/pritam-1way-switch-red.webp",
        "red": "product-images/pritam-1way-switch-red.webp"
    },
    "subVariantPrices": {
        "Orange": 17,
        "Green": 17,
        "Black": 17,
        "Brown": 17,
        "Red": 17
    },
    "specifications": {
        "Brand": "Pritam",
        "Series": "Color Series (Non-Modular)",
        "Type": "1 Way Switch",
        "Available Colors": "Orange, Green, Black, Brown, Red",
        "Rated Current": "6A / 10A, 240V AC",
        "Price Per Piece": "₹17.00",
        "Packaging": "20 Pcs / Box",
        "Box Price": "₹300.00"
    }
}

new_product_json = json.dumps(new_product_obj, indent=4)
# Indent with 4 spaces to match style
indented_json = '\n'.join('    ' + line for line in new_product_json.split('\n')) + ',\n'

# Insert right after header
insert_pos = header_match.end()
updated_products_content = products_content[:insert_pos] + indented_json + products_content[insert_pos:]

with open('js/data/products.js', 'w', encoding='utf-8') as f:
    f.write(updated_products_content)

print("✔ Inserted new product at index 0 in js/data/products.js")

# 2. UPDATE js/data/config.js
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    config_content = f.read()

config_target = 'const PRODUCT_IMAGES = {\n'
config_replacement = 'const PRODUCT_IMAGES = {\n    "pritam-color-series-1way-switch": "pritam-color-series-1way-switch",\n'

if config_target in config_content:
    config_content = config_content.replace(config_target, config_replacement, 1)
else:
    # Try CRLF
    config_target_crlf = 'const PRODUCT_IMAGES = {\r\n'
    config_replacement_crlf = 'const PRODUCT_IMAGES = {\r\n    "pritam-color-series-1way-switch": "pritam-color-series-1way-switch",\r\n'
    config_content = config_content.replace(config_target_crlf, config_replacement_crlf, 1)

with open('js/data/config.js', 'w', encoding='utf-8') as f:
    f.write(config_content)
print("✔ Added pritam-color-series-1way-switch to js/data/config.js")

# 3. UPDATE product.html (add orange & brown swatches)
with open('product.html', 'r', encoding='utf-8') as f:
    prod_html = f.read()

red_swatch = """            if (n.includes('red')) {
                return {
                    bg: 'bg-red-500',
                    border: 'border-red-600',
                    ring: 'ring-red-500',
                    checkColor: 'text-white'
                };
            }"""

extended_swatches = """            if (n.includes('red')) {
                return {
                    bg: 'bg-red-500',
                    border: 'border-red-600',
                    ring: 'ring-red-500',
                    checkColor: 'text-white'
                };
            }
            if (n.includes('orange')) {
                return {
                    bg: 'bg-orange-500',
                    border: 'border-orange-600',
                    ring: 'ring-orange-500',
                    checkColor: 'text-white'
                };
            }
            if (n.includes('brown')) {
                return {
                    bg: 'bg-amber-800',
                    border: 'border-amber-900',
                    ring: 'ring-amber-800',
                    checkColor: 'text-white'
                };
            }"""

if red_swatch in prod_html:
    prod_html = prod_html.replace(red_swatch, extended_swatches, 1)
else:
    red_swatch_crlf = red_swatch.replace('\n', '\r\n')
    extended_swatches_crlf = extended_swatches.replace('\n', '\r\n')
    prod_html = prod_html.replace(red_swatch_crlf, extended_swatches_crlf, 1)

with open('product.html', 'w', encoding='utf-8') as f:
    f.write(prod_html)
print("✔ Added Orange and Brown color swatches to product.html")

print("\n🎉 ALL UPDATES APPLIED!")

