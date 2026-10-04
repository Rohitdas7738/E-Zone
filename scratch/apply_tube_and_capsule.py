import os
from PIL import Image, ImageFilter, ImageEnhance

# -------------------------------------------------------------
# 1. Process img 1 for Philips 20 Watt Crystal Line Tube
# -------------------------------------------------------------
def enhance_crystal_clear(im, sharpness_factor=1.25, contrast_factor=1.03):
    if im.mode == "RGBA":
        bg = Image.new("RGB", im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[3])
        im = bg
    elif im.mode != "RGB":
        im = im.convert("RGB")
    
    # 1. Subtle unsharp mask for crystal clear text, filaments, and edges
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=120, threshold=2))
    # 2. Rich contrast boost
    im = ImageEnhance.Contrast(im).enhance(contrast_factor)
    # 3. Micro-sharpness enhancement
    im = ImageEnhance.Sharpness(im).enhance(sharpness_factor)
    return im

src_img1 = r"C:\Users\LENOVO\.gemini\antigravity-ide\brain\5ce2358f-1b4a-4295-af69-9263aafaea82\.user_uploaded\media_1790998224717.png"
dest_dir = r"c:\Users\LENOVO\Downloads\Client\E-Zone\product-images"
dest_tl20 = os.path.join(dest_dir, "tl-20w-ph.webp")

print("Processing Philips 20 Watt Crystal Line Tube Light image...")
im1 = Image.open(src_img1)

# Crop vertically around the tube light (content y=502..683 + shadow)
crop1 = im1.crop((0, 388, 818, 797))

# Symmetrically pad to balanced 850 x 425 (2:1 aspect ratio)
padded_tube = Image.new("RGB", (850, 425), (255, 255, 255))
if crop1.mode == "RGBA":
    padded_tube.paste(crop1, (16, 8), mask=crop1.split()[3])
else:
    padded_tube.paste(crop1, (16, 8))

enh_tube = enhance_crystal_clear(padded_tube)
enh_tube.save(dest_tl20, "WEBP", quality=96, method=6)
print(f"Saved {dest_tl20} ({enh_tube.size})")

# -------------------------------------------------------------
# 2. Update js/data/products.js
# -------------------------------------------------------------
print("Updating js/data/products.js...")
with open("js/data/products.js", "r", encoding="utf-8") as f:
    products_text = f.read()

products_norm = products_text.replace("\r\n", "\n")

# 2a. Update tl-20w-ph with image paths
old_tl_20w = """    {
        "id": "tl-20w-ph",
        "name": "20 Watt Crystal Line Tube Light",
        "category": "lights and decoratives light",
        "brand": "Philips",
        "price": 130,
        "emoji": "🧪",
        "spec": "20W High efficiency original slim linear batten",
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 99,
            "5W": 119,
            "7W": 139,
            "9W": 179,
            "12W": 199,
            "15W": 120,
            "18W": 150,
            "20W": 130,
            "30W": 399,
            "40W": 350,
            "50W": 549
        }
    },"""

new_tl_20w = """    {
        "id": "tl-20w-ph",
        "name": "20 Watt Crystal Line Tube Light",
        "category": "lights and decoratives light",
        "brand": "Philips",
        "price": 130,
        "emoji": "🧪",
        "spec": "20W High efficiency original slim linear batten",
        "image": "product-images/tl-20w-ph.webp",
        "images": [
            "product-images/tl-20w-ph.webp"
        ],
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 99,
            "5W": 119,
            "7W": 139,
            "9W": 179,
            "12W": 199,
            "15W": 120,
            "18W": 150,
            "20W": 130,
            "30W": 399,
            "40W": 350,
            "50W": 549
        }
    },"""

# 2b. Update lt-capsule brand from Kinato to JJ Ultra
old_lt_capsule = """    {
        "id": "lt-capsule",
        "name": "LED Capsule Light Bulb (Bright)",
        "category": "lights and decoratives light",
        "brand": "Kinato",
        "price": 79,
        "emoji": "💡",
        "spec": "Mini compact high lumen crystal clear capsule lamp fitting",
        "image": "product-images/lt-capsule.webp",
        "images": [
            "product-images/lt-capsule.webp"
        ],
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 79,
            "5W": 119,
            "7W": 139,
            "9W": 169,
            "12W": 199,
            "15W": 229,
            "18W": 299,
            "20W": 339,
            "30W": 449,
            "50W": 599
        }
    },"""

new_lt_capsule = """    {
        "id": "lt-capsule",
        "name": "LED Capsule Light Bulb (Bright)",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 79,
        "emoji": "💡",
        "spec": "Mini compact high lumen crystal clear capsule lamp fitting",
        "image": "product-images/lt-capsule.webp",
        "images": [
            "product-images/lt-capsule.webp"
        ],
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 79,
            "5W": 119,
            "7W": 139,
            "9W": 169,
            "12W": 199,
            "15W": 229,
            "18W": 299,
            "20W": 339,
            "30W": 449,
            "50W": 599
        }
    },"""

assert old_tl_20w in products_norm, "old_tl_20w not found in products.js"
assert old_lt_capsule in products_norm, "old_lt_capsule not found in products.js"

products_norm = products_norm.replace(old_tl_20w, new_tl_20w)
products_norm = products_norm.replace(old_lt_capsule, new_lt_capsule)

with open("js/data/products.js", "w", encoding="utf-8") as f:
    f.write(products_norm)
print("js/data/products.js updated successfully!")

# -------------------------------------------------------------
# 3. Update DOC-20260821-WA0010.html
# -------------------------------------------------------------
print("Updating DOC-20260821-WA0010.html...")
with open("DOC-20260821-WA0010.html", "r", encoding="utf-8") as f:
    doc_text = f.read()

doc_norm = doc_text.replace("\r\n", "\n")

old_doc_tl = '{"id":"tl-20w-ph","name":"20 Watt Crystal Line Tube Light","category":"lights and decoratives light","brand":"Philips","price":130,"emoji":"🧪","spec":"20W High efficiency original slim linear batten","isWattBulb":true,"subVariantPrices":{"3W":99,"5W":119,"7W":139,"9W":179,"12W":199,"15W":120,"18W":150,"20W":130,"30W":399,"40W":350,"50W":549}}'
new_doc_tl = '{"id":"tl-20w-ph","name":"20 Watt Crystal Line Tube Light","category":"lights and decoratives light","brand":"Philips","price":130,"emoji":"🧪","spec":"20W High efficiency original slim linear batten","image":"product-images/tl-20w-ph.webp","images":["product-images/tl-20w-ph.webp"],"isWattBulb":true,"subVariantPrices":{"3W":99,"5W":119,"7W":139,"9W":179,"12W":199,"15W":120,"18W":150,"20W":130,"30W":399,"40W":350,"50W":549}}'

old_doc_capsule = '{"id":"lt-capsule","name":"LED Capsule Light Bulb (Bright)","category":"lights and decoratives light","brand":"Kinato","price":79,"emoji":"💡","spec":"Mini compact high lumen crystal clear capsule lamp fitting","isWattBulb":true,"subVariantPrices":{"3W":79,"5W":119,"7W":139,"9W":169,"12W":199,"15W":229,"18W":299,"20W":339,"30W":449,"50W":599}}'
new_doc_capsule = '{"id":"lt-capsule","name":"LED Capsule Light Bulb (Bright)","category":"lights and decoratives light","brand":"JJ Ultra","price":79,"emoji":"💡","spec":"Mini compact high lumen crystal clear capsule lamp fitting","image":"product-images/lt-capsule.webp","images":["product-images/lt-capsule.webp"],"isWattBulb":true,"subVariantPrices":{"3W":79,"5W":119,"7W":139,"9W":169,"12W":199,"15W":229,"18W":299,"20W":339,"30W":449,"50W":599}}'

assert old_doc_tl in doc_norm, "old_doc_tl not found in DOC HTML"
assert old_doc_capsule in doc_norm, "old_doc_capsule not found in DOC HTML"

doc_norm = doc_norm.replace(old_doc_tl, new_doc_tl)
doc_norm = doc_norm.replace(old_doc_capsule, new_doc_capsule)

with open("DOC-20260821-WA0010.html", "w", encoding="utf-8") as f:
    f.write(doc_norm)
print("DOC-20260821-WA0010.html updated successfully!")

print("All updates applied cleanly!")
