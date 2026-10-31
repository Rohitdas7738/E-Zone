# -*- coding: utf-8 -*-
import sys

def main():
    # 1. Update js/data/config.js
    with open('js/data/config.js', 'r', encoding='utf-8') as f:
        config_content = f.read()

    eol = '\r\n' if '\r\n' in config_content else '\n'
    target_config = 'const PRODUCT_IMAGES = {' + eol
    new_config_entries = (
        '    "pritam-pc-series-1way-switch": "pritam-pc-series-1way-switch",' + eol +
        '    "pritam-alfa-series-1way-switch": "pritam-alfa-series-1way-switch",' + eol +
        '    "pritam-pataya-series-1way-switch": "pritam-pataya-series-1way-switch",' + eol
    )

    if target_config in config_content and 'pritam-pc-series-1way-switch' not in config_content:
        config_content = config_content.replace(target_config, target_config + new_config_entries, 1)
        with open('js/data/config.js', 'w', encoding='utf-8', newline='') as f:
            f.write(config_content)
        print('config.js updated successfully!')
    else:
        print('config.js already updated or target not found.')

    # 2. Update js/data/products.js
    with open('js/data/products.js', 'r', encoding='utf-8') as f:
        prods_content = f.read()

    eol_prods = '\r\n' if '\r\n' in prods_content else '\n'
    prod_target = 'const originalProducts = [' + eol_prods

    new_products_code = (
        '    {\n'
        '        "id": "pritam-pc-series-1way-switch",\n'
        '        "name": "1 Way Switch PC Non Modular",\n'
        '        "brand": "Pritam",\n'
        '        "category": "switch and sockets",\n'
        '        "price": 17,\n'
        '        "originalPrice": 25,\n'
        '        "discountPercent": 32,\n'
        '        "emoji": "🔘",\n'
        '        "spec": "Pritam PC Series 1 Way Non-Modular Switch • High-Grade Pure White Polycarbonate Body • Price: ₹17/piece • Box Pack: 20 Pcs (₹300) • Packaging: 20 pcs",\n'
        '        "image": "product-images/pritam-pc-series-1way-switch.webp",\n'
        '        "images": [\n'
        '            "product-images/pritam-pc-series-1way-switch.webp",\n'
        '            "product-images/pritam-pc-1way-switch.webp"\n'
        '        ],\n'
        '        "specifications": {\n'
        '            "Brand": "Pritam",\n'
        '            "Series": "PC Series (Non-Modular)",\n'
        '            "Type": "1 Way Switch",\n'
        '            "Color": "White",\n'
        '            "Rated Current": "6A / 10A, 240V AC",\n'
        '            "Price Per Piece": "₹17.00",\n'
        '            "Packaging": "20 Pcs / Box",\n'
        '            "Box Price": "₹300.00"\n'
        '        }\n'
        '    },\n'
        '    {\n'
        '        "id": "pritam-alfa-series-1way-switch",\n'
        '        "name": "1 Way Switch ALFA Non Modular",\n'
        '        "brand": "Pritam",\n'
        '        "category": "switch and sockets",\n'
        '        "price": 15,\n'
        '        "originalPrice": 20,\n'
        '        "discountPercent": 25,\n'
        '        "emoji": "🔘",\n'
        '        "spec": "Pritam ALFA Series 1 Way Non-Modular Switch • Durable Glossy Finish with Screws • Heavy Brass Terminals • Price: ₹15/piece • Box Pack: 20 Pcs (₹250) • Packaging: 20 pcs",\n'
        '        "image": "product-images/pritam-alfa-series-1way-switch.webp",\n'
        '        "images": [\n'
        '            "product-images/pritam-alfa-series-1way-switch.webp",\n'
        '            "product-images/pritam-alfa-1way-switch.webp"\n'
        '        ],\n'
        '        "specifications": {\n'
        '            "Brand": "Pritam",\n'
        '            "Series": "ALFA Series (Non-Modular)",\n'
        '            "Type": "1 Way Switch",\n'
        '            "Color": "White",\n'
        '            "Rated Current": "6A / 10A, 240V AC",\n'
        '            "Price Per Piece": "₹15.00",\n'
        '            "Packaging": "20 Pcs / Box",\n'
        '            "Box Price": "₹250.00"\n'
        '        }\n'
        '    },\n'
        '    {\n'
        '        "id": "pritam-pataya-series-1way-switch",\n'
        '        "name": "1 Way Switch PATAYA Non Modular",\n'
        '        "brand": "Pritam",\n'
        '        "category": "switch and sockets",\n'
        '        "price": 15,\n'
        '        "originalPrice": 20,\n'
        '        "discountPercent": 25,\n'
        '        "emoji": "🔘",\n'
        '        "spec": "Pritam PATAYA Series 1 Way Non-Modular Switch • Classic Flush Design with Screws • Smooth Rocker Action • Price: ₹15/piece • Box Pack: 20 Pcs (₹250) • Packaging: 20 pcs",\n'
        '        "image": "product-images/pritam-pataya-series-1way-switch.webp",\n'
        '        "images": [\n'
        '            "product-images/pritam-pataya-series-1way-switch.webp",\n'
        '            "product-images/pritam-pataya-1way-switch.webp"\n'
        '        ],\n'
        '        "specifications": {\n'
        '            "Brand": "Pritam",\n'
        '            "Series": "PATAYA Series (Non-Modular)",\n'
        '            "Type": "1 Way Switch",\n'
        '            "Color": "White",\n'
        '            "Rated Current": "6A / 10A, 240V AC",\n'
        '            "Price Per Piece": "₹15.00",\n'
        '            "Packaging": "20 Pcs / Box",\n'
        '            "Box Price": "₹250.00"\n'
        '        }\n'
        '    },\n'
    )

    if eol_prods == '\r\n':
        new_products_code = new_products_code.replace('\n', '\r\n')

    if prod_target in prods_content and 'pritam-pc-series-1way-switch' not in prods_content:
        prods_content = prods_content.replace(prod_target, prod_target + new_products_code, 1)
        with open('js/data/products.js', 'w', encoding='utf-8', newline='') as f:
            f.write(prods_content)
        print('products.js updated successfully!')
    else:
        print('products.js already updated or target not found.')

if __name__ == '__main__':
    main()

