import re

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    content = f.read()

target = '"id": "jj-led-driver-strip-lights",'
idx = content.find(target)
if idx == -1:
    raise Exception("jj-led-driver-strip-lights not found")

# find image block in this product
sub = content[idx:idx+1500]
old_part = re.search(r'("image":\s*"[^"]+",\s*"images":\s*\[[^\]]+],\s*"variantImages":\s*\{[^}]+},)', sub, re.DOTALL)
if not old_part:
    raise Exception("Old image block not matched")

old_text = old_part.group(1)

new_text = '''"image": "product-images/jj-led-driver-strip.webp",
        "images": [
            "product-images/jj-led-driver-strip.webp",
            "product-images/jj-led-driver-specs-3a.webp",
            "product-images/jj-led-driver-application.webp",
            "product-images/jj-led-driver-internal.webp",
            "product-images/jj-led-driver-wiring.webp"
        ],
        "variantImages": {
            "3 AMP Driver": "product-images/jj-led-driver-specs-3a.webp",
            "3 amp driver": "product-images/jj-led-driver-specs-3a.webp",
            "5 AMP Driver": "product-images/jj-led-driver-specs-5a.webp",
            "5 amp driver": "product-images/jj-led-driver-specs-5a.webp",
            "10 AMP Driver": "product-images/jj-led-driver-specs-10a.webp",
            "10 amp driver": "product-images/jj-led-driver-specs-10a.webp"
        },
        "variantGalleries": {
            "3 AMP Driver": [
                "product-images/jj-led-driver-strip.webp",
                "product-images/jj-led-driver-specs-3a.webp",
                "product-images/jj-led-driver-application.webp",
                "product-images/jj-led-driver-internal.webp",
                "product-images/jj-led-driver-wiring.webp"
            ],
            "5 AMP Driver": [
                "product-images/jj-led-driver-strip.webp",
                "product-images/jj-led-driver-specs-5a.webp",
                "product-images/jj-led-driver-application.webp",
                "product-images/jj-led-driver-internal.webp",
                "product-images/jj-led-driver-wiring.webp"
            ],
            "10 AMP Driver": [
                "product-images/jj-led-driver-strip.webp",
                "product-images/jj-led-driver-specs-10a.webp",
                "product-images/jj-led-driver-application.webp",
                "product-images/jj-led-driver-internal.webp",
                "product-images/jj-led-driver-wiring.webp"
            ]
        },'''

new_sub = sub.replace(old_text, new_text, 1)
content = content[:idx] + new_sub + content[idx+1500:]

with open('js/data/products.js', 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated js/data/products.js successfully!")
