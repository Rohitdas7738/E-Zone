import sys

with open('js/data/config.js', 'r', encoding='utf-8') as f:
    config_content = f.read()

config_target = 'const PRODUCT_IMAGES = {\n'
config_replacement = 'const PRODUCT_IMAGES = {\n    "pritam-color-series-1way-switch": "pritam-color-series-1way-switch",\n'

if config_target in config_content:
    config_content = config_content.replace(config_target, config_replacement, 1)
else:
    config_target_crlf = 'const PRODUCT_IMAGES = {\r\n'
    config_replacement_crlf = 'const PRODUCT_IMAGES = {\r\n    "pritam-color-series-1way-switch": "pritam-color-series-1way-switch",\r\n'
    config_content = config_content.replace(config_target_crlf, config_replacement_crlf, 1)

with open('js/data/config.js', 'w', encoding='utf-8') as f:
    f.write(config_content)
print("[OK] Updated config.js")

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
print("[OK] Updated product.html")

