# -*- coding: utf-8 -*-

def main():
    # 1. Update config.js
    with open('js/data/config.js', 'r', encoding='utf-8') as f:
        cfg = f.read()

    cfg = cfg.replace(
        '"pritam-alfa-series-1way-switch": "pritam-alfa-series-1way-switch"',
        '"pritam-alfa-series-1way-switch": "pritam-alfa-1way-switch"'
    ).replace(
        '"pritam-pataya-series-1way-switch": "pritam-pataya-series-1way-switch"',
        '"pritam-pataya-series-1way-switch": "pritam-pataya-1way-switch"'
    )
    with open('js/data/config.js', 'w', encoding='utf-8', newline='') as f:
        f.write(cfg)
    print('config.js updated!')

    # 2. Update products.js
    with open('js/data/products.js', 'r', encoding='utf-8') as f:
        prods = f.read()

    old_alfa = (
        '        "image": "product-images/pritam-alfa-series-1way-switch.webp",\n'
        '        "images": [\n'
        '            "product-images/pritam-alfa-series-1way-switch.webp",\n'
        '            "product-images/pritam-alfa-1way-switch.webp"\n'
        '        ],'
    )

    new_alfa = (
        '        "image": "product-images/pritam-alfa-1way-switch.webp",\n'
        '        "images": [\n'
        '            "product-images/pritam-alfa-1way-switch.webp",\n'
        '            "product-images/pritam-alfa-series-1way-switch.webp"\n'
        '        ],'
    )

    old_pataya = (
        '        "image": "product-images/pritam-pataya-series-1way-switch.webp",\n'
        '        "images": [\n'
        '            "product-images/pritam-pataya-series-1way-switch.webp",\n'
        '            "product-images/pritam-pataya-1way-switch.webp"\n'
        '        ],'
    )

    new_pataya = (
        '        "image": "product-images/pritam-pataya-1way-switch.webp",\n'
        '        "images": [\n'
        '            "product-images/pritam-pataya-1way-switch.webp",\n'
        '            "product-images/pritam-pataya-series-1way-switch.webp"\n'
        '        ],'
    )

    if '\r\n' in prods:
        old_alfa = old_alfa.replace('\n', '\r\n')
        new_alfa = new_alfa.replace('\n', '\r\n')
        old_pataya = old_pataya.replace('\n', '\r\n')
        new_pataya = new_pataya.replace('\n', '\r\n')

    if old_alfa in prods:
        prods = prods.replace(old_alfa, new_alfa, 1)
        print('alfa updated in products.js!')
    else:
        print('Error: old_alfa not found in products.js')

    if old_pataya in prods:
        prods = prods.replace(old_pataya, new_pataya, 1)
        print('pataya updated in products.js!')
    else:
        print('Error: old_pataya not found in products.js')

    with open('js/data/products.js', 'w', encoding='utf-8', newline='') as f:
        f.write(prods)
    print('products.js written successfully!')

if __name__ == '__main__':
    main()

