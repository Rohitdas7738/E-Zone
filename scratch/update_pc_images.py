# -*- coding: utf-8 -*-

def main():
    # 1. Update config.js
    with open('js/data/config.js', 'r', encoding='utf-8') as f:
        cfg = f.read()

    cfg = cfg.replace(
        '"pritam-pc-series-1way-switch": "pritam-pc-series-1way-switch"',
        '"pritam-pc-series-1way-switch": "pritam-pc-1way-switch"'
    )
    with open('js/data/config.js', 'w', encoding='utf-8', newline='') as f:
        f.write(cfg)
    print('config.js updated!')

    # 2. Update products.js
    with open('js/data/products.js', 'r', encoding='utf-8') as f:
        prods = f.read()

    old_block = (
        '        "image": "product-images/pritam-pc-series-1way-switch.webp",\n'
        '        "images": [\n'
        '            "product-images/pritam-pc-series-1way-switch.webp",\n'
        '            "product-images/pritam-pc-1way-switch.webp"\n'
        '        ],'
    )

    new_block = (
        '        "image": "product-images/pritam-pc-1way-switch.webp",\n'
        '        "images": [\n'
        '            "product-images/pritam-pc-1way-switch.webp",\n'
        '            "product-images/pritam-pc-oval-switch.webp",\n'
        '            "product-images/pritam-pc-series-1way-switch.webp"\n'
        '        ],'
    )

    if '\r\n' in prods:
        old_block = old_block.replace('\n', '\r\n')
        new_block = new_block.replace('\n', '\r\n')

    if old_block in prods:
        prods = prods.replace(old_block, new_block, 1)
        with open('js/data/products.js', 'w', encoding='utf-8', newline='') as f:
            f.write(prods)
        print('products.js updated successfully!')
    else:
        print('Error: old_block not found in products.js')

if __name__ == '__main__':
    main()

