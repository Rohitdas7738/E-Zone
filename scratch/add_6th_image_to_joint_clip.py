import sys

sys.stdout.reconfigure(encoding='utf-8')

# 1. Update js/data/products.js
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    pjs = f.read()

old_images_block = '''        "images": [
            "product-images/jj-joint-clip.webp",
            "product-images/jj-joint-clip-installation.webp",
            "product-images/jj-joint-clip-wire.webp",
            "product-images/jj-joint-clip-l-shape.webp",
            "product-images/jj-joint-clip-l-shape-installation.webp"
        ],
        "variantImages": {
            "Straight (10mm)": "product-images/jj-joint-clip.webp",
            "L-Shape 90° Corner": "product-images/jj-joint-clip-l-shape.webp"
        },'''

new_images_block = '''        "images": [
            "product-images/jj-joint-clip.webp",
            "product-images/jj-joint-clip-straight.webp",
            "product-images/jj-joint-clip-installation.webp",
            "product-images/jj-joint-clip-wire.webp",
            "product-images/jj-joint-clip-l-shape.webp",
            "product-images/jj-joint-clip-l-shape-installation.webp"
        ],
        "variantImages": {
            "Straight (10mm)": "product-images/jj-joint-clip-straight.webp",
            "L-Shape 90° Corner": "product-images/jj-joint-clip-l-shape.webp"
        },'''

assert old_images_block in pjs, "old_images_block not found in products.js"
pjs = pjs.replace(old_images_block, new_images_block, 1)

with open('js/data/products.js', 'w', encoding='utf-8') as f:
    f.write(pjs)
print("Updated js/data/products.js with 6th image successfully!")

# 2. Update DOC-20260821-WA0010.html
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()

old_doc_imgs = '"product-images/jj-joint-clip.webp","product-images/jj-joint-clip-installation.webp"'
new_doc_imgs = '"product-images/jj-joint-clip.webp","product-images/jj-joint-clip-straight.webp","product-images/jj-joint-clip-installation.webp"'

if old_doc_imgs in doc:
    doc = doc.replace(old_doc_imgs, new_doc_imgs, 1)
    with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
        f.write(doc)
    print("Updated DOC-20260821-WA0010.html successfully!")
