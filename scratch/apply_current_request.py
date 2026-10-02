import os
import shutil
from PIL import Image, ImageFilter, ImageEnhance

# -------------------------------------------------------------
# 1. Image Processing & Enhancement
# -------------------------------------------------------------
src_dir = r"C:\Users\LENOVO\.gemini\antigravity-ide\brain\5ce2358f-1b4a-4295-af69-9263aafaea82\.user_uploaded"
dest_dir = r"c:\Users\LENOVO\Downloads\Client\E-Zone\product-images"
os.makedirs(dest_dir, exist_ok=True)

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

print("--- Processing Image 1: Star Flowrus 42 Watt Industrial Power Bulb ---")
im1 = Image.open(os.path.join(src_dir, "media_1790960143332.png"))
crop1 = im1.crop((0, 240, 458, 770))
enh1 = enhance_crystal_clear(crop1)
dest1 = os.path.join(dest_dir, "bl-42w-sf.webp")
enh1.save(dest1, "WEBP", quality=96, method=6)
print(f"Saved {dest1} ({enh1.size})")

print("--- Processing Image 2: JJ Ultra 50 Watt Hyperion Heavy Duty LED ---")
im2 = Image.open(os.path.join(src_dir, "media_1790960162532.png"))
crop2 = im2.crop((0, 240, 458, 770))
enh2 = enhance_crystal_clear(crop2)
dest2 = os.path.join(dest_dir, "bl-50w-jj.webp")
enh2.save(dest2, "WEBP", quality=96, method=6)
print(f"Saved {dest2} ({enh2.size})")

print("--- Processing Image 3: Star Flowrus 52 Watt Industrial Giant Lamp ---")
im3 = Image.open(os.path.join(src_dir, "media_1790960223255.png"))
crop3 = im3.crop((0, 240, 458, 770))
enh3 = enhance_crystal_clear(crop3)
dest3 = os.path.join(dest_dir, "bl-52w-sf.webp")
enh3.save(dest3, "WEBP", quality=96, method=6)
print(f"Saved {dest3} ({enh3.size})")

print("--- Processing Image 4 & 5 (4 Orders) for Philips 65W Masterpiece Showroom Bulb ---")
im4 = Image.open(os.path.join(src_dir, "media_1790960483656.png"))
im5 = Image.open(os.path.join(src_dir, "media_1790960491856.jpg"))

# Order 1: Box + Bulb from img4 top
crop_ord1 = im4.crop((10, 15, 543, 474))
enh_ord1 = enhance_crystal_clear(crop_ord1)
dest_ord1 = os.path.join(dest_dir, "philips-65w-bulb-1.webp")
enh_ord1.save(dest_ord1, "WEBP", quality=96, method=6)
# Also copy to bl-52w-pr.webp for consistency
shutil.copyfile(dest_ord1, os.path.join(dest_dir, "bl-52w-pr.webp"))
print(f"Saved Order 1: {dest_ord1} ({enh_ord1.size})")

# Order 2: Infographic specifications/dimensions from img4 bottom
crop_ord2 = im4.crop((12, 489, 541, 1018))
enh_ord2 = enhance_crystal_clear(crop_ord2)
dest_ord2 = os.path.join(dest_dir, "philips-65w-bulb-2.webp")
enh_ord2.save(dest_ord2, "WEBP", quality=96, method=6)
print(f"Saved Order 2: {dest_ord2} ({enh_ord2.size})")

# Order 3: Warehouse / wide brilliant coverage from img5 top
crop_ord3 = im5.crop((14, 20, 635, 620))
enh_ord3 = enhance_crystal_clear(crop_ord3)
dest_ord3 = os.path.join(dest_dir, "philips-65w-bulb-3.webp")
enh_ord3.save(dest_ord3, "WEBP", quality=96, method=6)
print(f"Saved Order 3: {dest_ord3} ({enh_ord3.size})")

# Order 4: Food stall / market scene from img5 bottom
crop_ord4 = im5.crop((14, 635, 635, 1018))
enh_ord4 = enhance_crystal_clear(crop_ord4)
dest_ord4 = os.path.join(dest_dir, "philips-65w-bulb-4.webp")
enh_ord4.save(dest_ord4, "WEBP", quality=96, method=6)
print(f"Saved Order 4: {dest_ord4} ({enh_ord4.size})")

print("All 7 WebP images generated successfully!")

# -------------------------------------------------------------
# 2. Update js/data/products.js
# -------------------------------------------------------------
with open('js/data/products.js', 'r', encoding='utf-8') as f:
    products_text = f.read()

products_norm = products_text.replace('\r\n', '\n')

# 2a. bl-42w-sf
old_42w_sf = """    {
        "id": "bl-42w-sf",
        "name": "42 Watt Industrial Power Bulb",
        "category": "lights and decoratives light",
        "brand": "star flowrus",
        "price": 989,
        "emoji": "👑",
        "spec": "42W High voltage capacity workshop hammer bulb",
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 75,
            "5W": 109,
            "7W": 149,
            "9W": 299,
            "12W": 269,
            "16W": 319,
            "18W": 389,
            "22W": 479,
            "42W": 989,
            "50W": 1389
        }
    },"""

new_42w_sf = """    {
        "id": "bl-42w-sf",
        "name": "42 Watt Industrial Power Bulb",
        "category": "lights and decoratives light",
        "brand": "star flowrus",
        "price": 989,
        "emoji": "👑",
        "spec": "42W High voltage capacity workshop hammer bulb",
        "image": "product-images/bl-42w-sf.webp",
        "images": [
            "product-images/bl-42w-sf.webp"
        ],
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 75,
            "5W": 109,
            "7W": 149,
            "9W": 299,
            "12W": 269,
            "16W": 319,
            "18W": 389,
            "22W": 479,
            "42W": 989,
            "50W": 1389
        }
    },"""

# 2b. bl-50w-jj
old_50w_jj = """    {
        "id": "bl-50w-jj",
        "name": "50 Watt Hyperion Heavy Duty LED",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 999,
        "emoji": "👑",
        "spec": "50W Constant cool flow performance terminal bulb",
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 69,
            "5W": 109,
            "7W": 149,
            "9W": 299,
            "12W": 269,
            "16W": 319,
            "18W": 389,
            "22W": 479,
            "30W": 689,
            "50W": 999
        }
    },"""

new_50w_jj = """    {
        "id": "bl-50w-jj",
        "name": "50 Watt Hyperion Heavy Duty LED",
        "category": "lights and decoratives light",
        "brand": "JJ Ultra",
        "price": 999,
        "emoji": "👑",
        "spec": "50W Constant cool flow performance terminal bulb",
        "image": "product-images/bl-50w-jj.webp",
        "images": [
            "product-images/bl-50w-jj.webp"
        ],
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 69,
            "5W": 109,
            "7W": 149,
            "9W": 299,
            "12W": 269,
            "16W": 319,
            "18W": 389,
            "22W": 479,
            "30W": 689,
            "50W": 999
        }
    },"""

# 2c. bl-52w-sf
old_52w_sf = """    {
        "id": "bl-52w-sf",
        "name": "52 Watt Industrial Giant Lamp",
        "category": "lights and decoratives light",
        "brand": "star flowrus",
        "price": 1199,
        "emoji": "👑",
        "spec": "52W Highest capacity raw brightness market lamp",
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 69,
            "5W": 109,
            "7W": 149,
            "9W": 299,
            "12W": 269,
            "16W": 329,
            "18W": 399,
            "22W": 579,
            "30W": 769,
            "52W": 1199
        }
    },"""

new_52w_sf = """    {
        "id": "bl-52w-sf",
        "name": "52 Watt Industrial Giant Lamp",
        "category": "lights and decoratives light",
        "brand": "star flowrus",
        "price": 1199,
        "emoji": "👑",
        "spec": "52W Highest capacity raw brightness market lamp",
        "image": "product-images/bl-52w-sf.webp",
        "images": [
            "product-images/bl-52w-sf.webp"
        ],
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 69,
            "5W": 109,
            "7W": 149,
            "9W": 299,
            "12W": 269,
            "16W": 329,
            "18W": 399,
            "22W": 579,
            "30W": 769,
            "52W": 1199
        }
    },"""

# 2d. bl-52w-pr
old_52w_pr = """    {
        "id": "bl-52w-pr",
        "name": "52 Watt Masterpiece Showroom Bulb",
        "category": "lights and decoratives light",
        "brand": "Kinato",
        "price": 1199,
        "emoji": "👑",
        "spec": "52W Deep structure architectural high-throw bulb",
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 69,
            "5W": 109,
            "7W": 149,
            "9W": 299,
            "12W": 269,
            "16W": 329,
            "18W": 399,
            "22W": 579,
            "30W": 769,
            "52W": 1199
        }
    },"""

new_52w_pr = """    {
        "id": "bl-52w-pr",
        "name": "65 Watt Masterpiece Showroom Bulb",
        "category": "lights and decoratives light",
        "brand": "Philips",
        "price": 1199,
        "emoji": "👑",
        "spec": "65W Deep structure architectural high-throw bulb",
        "image": "product-images/philips-65w-bulb-1.webp",
        "images": [
            "product-images/philips-65w-bulb-1.webp",
            "product-images/philips-65w-bulb-2.webp",
            "product-images/philips-65w-bulb-3.webp",
            "product-images/philips-65w-bulb-4.webp"
        ],
        "isWattBulb": true,
        "subVariantPrices": {
            "3W": 69,
            "5W": 109,
            "7W": 149,
            "9W": 299,
            "12W": 269,
            "16W": 329,
            "18W": 399,
            "22W": 579,
            "30W": 769,
            "65W": 1199
        }
    },"""

assert old_42w_sf in products_norm, "old_42w_sf not found"
assert old_50w_jj in products_norm, "old_50w_jj not found"
assert old_52w_sf in products_norm, "old_52w_sf not found"
assert old_52w_pr in products_norm, "old_52w_pr not found"

products_norm = products_norm.replace(old_42w_sf, new_42w_sf)
products_norm = products_norm.replace(old_50w_jj, new_50w_jj)
products_norm = products_norm.replace(old_52w_sf, new_52w_sf)
products_norm = products_norm.replace(old_52w_pr, new_52w_pr)

with open('js/data/products.js', 'w', encoding='utf-8') as f:
    f.write(products_norm)
print("js/data/products.js updated successfully!")

# -------------------------------------------------------------
# 3. Update DOC-20260821-WA0010.html
# -------------------------------------------------------------
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc_text = f.read()

doc_norm = doc_text.replace('\r\n', '\n')

old_doc_42w_sf = '{"id":"bl-42w-sf","name":"42 Watt Industrial Power Bulb","category":"lights and decoratives light","brand":"star flowrus","price":989,"emoji":"👑","spec":"42W High voltage capacity workshop hammer bulb","isWattBulb":true,"subVariantPrices":{"3W":75,"5W":109,"7W":149,"9W":299,"12W":269,"16W":319,"18W":389,"22W":479,"42W":989,"50W":1389}},'
new_doc_42w_sf = '{"id":"bl-42w-sf","name":"42 Watt Industrial Power Bulb","category":"lights and decoratives light","brand":"star flowrus","price":989,"emoji":"👑","spec":"42W High voltage capacity workshop hammer bulb","image":"product-images/bl-42w-sf.webp","images":["product-images/bl-42w-sf.webp"],"isWattBulb":true,"subVariantPrices":{"3W":75,"5W":109,"7W":149,"9W":299,"12W":269,"16W":319,"18W":389,"22W":479,"42W":989,"50W":1389}},'

old_doc_50w_jj = '{"id":"bl-50w-jj","name":"50 Watt Hyperion Heavy Duty LED","category":"lights and decoratives light","brand":"JJ Ultra","price":999,"emoji":"👑","spec":"50W Constant cool flow performance terminal bulb","isWattBulb":true,"subVariantPrices":{"3W":69,"5W":109,"7W":149,"9W":299,"12W":269,"16W":319,"18W":389,"22W":479,"30W":689,"50W":999}},'
new_doc_50w_jj = '{"id":"bl-50w-jj","name":"50 Watt Hyperion Heavy Duty LED","category":"lights and decoratives light","brand":"JJ Ultra","price":999,"emoji":"👑","spec":"50W Constant cool flow performance terminal bulb","image":"product-images/bl-50w-jj.webp","images":["product-images/bl-50w-jj.webp"],"isWattBulb":true,"subVariantPrices":{"3W":69,"5W":109,"7W":149,"9W":299,"12W":269,"16W":319,"18W":389,"22W":479,"30W":689,"50W":999}},'

old_doc_52w_sf = '{"id":"bl-52w-sf","name":"52 Watt Industrial Giant Lamp","category":"lights and decoratives light","brand":"star flowrus","price":1199,"emoji":"👑","spec":"52W Highest capacity raw brightness market lamp","isWattBulb":true,"subVariantPrices":{"3W":69,"5W":109,"7W":149,"9W":299,"12W":269,"16W":329,"18W":399,"22W":579,"30W":769,"52W":1199}},'
new_doc_52w_sf = '{"id":"bl-52w-sf","name":"52 Watt Industrial Giant Lamp","category":"lights and decoratives light","brand":"star flowrus","price":1199,"emoji":"👑","spec":"52W Highest capacity raw brightness market lamp","image":"product-images/bl-52w-sf.webp","images":["product-images/bl-52w-sf.webp"],"isWattBulb":true,"subVariantPrices":{"3W":69,"5W":109,"7W":149,"9W":299,"12W":269,"16W":329,"18W":399,"22W":579,"30W":769,"52W":1199}},'

old_doc_52w_pr = '{"id":"bl-52w-pr","name":"52 Watt Masterpiece Showroom Bulb","category":"lights and decoratives light","brand":"Kinato","price":1199,"emoji":"👑","spec":"52W Deep structure architectural high-throw bulb","isWattBulb":true,"subVariantPrices":{"3W":69,"5W":109,"7W":149,"9W":299,"12W":269,"16W":329,"18W":399,"22W":579,"30W":769,"52W":1199}},'
new_doc_52w_pr = '{"id":"bl-52w-pr","name":"65 Watt Masterpiece Showroom Bulb","category":"lights and decoratives light","brand":"Philips","price":1199,"emoji":"👑","spec":"65W Deep structure architectural high-throw bulb","image":"product-images/philips-65w-bulb-1.webp","images":["product-images/philips-65w-bulb-1.webp","product-images/philips-65w-bulb-2.webp","product-images/philips-65w-bulb-3.webp","product-images/philips-65w-bulb-4.webp"],"isWattBulb":true,"subVariantPrices":{"3W":69,"5W":109,"7W":149,"9W":299,"12W":269,"16W":329,"18W":399,"22W":579,"30W":769,"65W":1199}},'

assert old_doc_42w_sf in doc_norm, "old_doc_42w_sf not found"
assert old_doc_50w_jj in doc_norm, "old_doc_50w_jj not found"
assert old_doc_52w_sf in doc_norm, "old_doc_52w_sf not found"
assert old_doc_52w_pr in doc_norm, "old_doc_52w_pr not found"

doc_norm = doc_norm.replace(old_doc_42w_sf, new_doc_42w_sf)
doc_norm = doc_norm.replace(old_doc_50w_jj, new_doc_50w_jj)
doc_norm = doc_norm.replace(old_doc_52w_sf, new_doc_52w_sf)
doc_norm = doc_norm.replace(old_doc_52w_pr, new_doc_52w_pr)

if '"65 Watt Masterpiece Showroom Bulb"' not in doc_norm:
    doc_norm = doc_norm.replace(
        '"52 Watt Masterpiece Showroom Bulb": "৫২ ওয়াট মাস্টারপিস শোরুম বাল্ব",',
        '"52 Watt Masterpiece Showroom Bulb": "৫২ ওয়াট মাস্টারপিস শোরুম বাল্ব",\n            "65 Watt Masterpiece Showroom Bulb": "৬৫ ওয়াট মাস্টারপিস শোরুম বাল্ব",'
    )
    doc_norm = doc_norm.replace(
        '"52 Watt Masterpiece Showroom Bulb": "52 वॉट मास्टरपीस शोरूम बल्ब",',
        '"52 Watt Masterpiece Showroom Bulb": "52 वॉट मास्टरपीस शोरूम बल्ब",\n            "65 Watt Masterpiece Showroom Bulb": "65 वॉट मास्टरपीस शोरूम बल्ब",'
    )

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc_norm)
print("DOC-20260821-WA0010.html updated successfully!")

# -------------------------------------------------------------
# 4. Update js/data/locales.js
# -------------------------------------------------------------
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    locales_text = f.read()

locales_norm = locales_text.replace('\r\n', '\n')

if '"65 Watt Masterpiece Showroom Bulb"' not in locales_norm:
    locales_norm = locales_norm.replace(
        '"52 Watt Masterpiece Showroom Bulb": "৫২ ওয়াট মাস্টারপিস শোরুম বাল্ব",',
        '"52 Watt Masterpiece Showroom Bulb": "৫২ ওয়াট মাস্টারপিস শোরুম বাল্ব",\n            "65 Watt Masterpiece Showroom Bulb": "৬৫ ওয়াট মাস্টারপিস শোরুম বাল্ব",'
    )
    locales_norm = locales_norm.replace(
        '"52 Watt Masterpiece Showroom Bulb": "52 वॉट मास्टरपीस शोरूम बल्ब",',
        '"52 Watt Masterpiece Showroom Bulb": "52 वॉट मास्टरपीस शोरूम बल्ब",\n            "65 Watt Masterpiece Showroom Bulb": "65 वॉट मास्टरपीस शोरूम बल्ब",'
    )
    with open('js/data/locales.js', 'w', encoding='utf-8') as f:
        f.write(locales_norm)
    print("js/data/locales.js updated successfully!")
else:
    print("js/data/locales.js already contains 65 Watt Masterpiece translations")
