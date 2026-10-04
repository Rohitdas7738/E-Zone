import os
from PIL import Image, ImageFilter, ImageEnhance

# 1. Image Enhancement Function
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

src_dir = r"C:\Users\LENOVO\.gemini\antigravity-ide\brain\5ce2358f-1b4a-4295-af69-9263aafaea82\.user_uploaded"
dest_dir = r"c:\Users\LENOVO\Downloads\Client\E-Zone\product-images"

# --- Image 1: Star Flowrus 22 Watt Ultra Max LED Lamp ---
print("Processing Image 1: Star Flowrus 22 Watt Ultra Max LED Lamp...")
f1 = os.path.join(src_dir, "media_1790995768901.png")
im1 = Image.open(f1)
# Crop to remove top dark empty area and bottom watermark spark
crop1 = im1.crop((0, 240, 459, 770))
enh1 = enhance_crystal_clear(crop1)
dest1 = os.path.join(dest_dir, "bl-22w-sf.webp")
enh1.save(dest1, "WEBP", quality=96, method=6)
print(f"Saved {dest1} ({enh1.size})")

# --- Image 2: Kinato 15 Watt Dynamic LED Lamp ---
print("Processing Image 2: Kinato 15 Watt Dynamic LED Lamp...")
f2 = os.path.join(src_dir, "media_1790996982177.jpg")
im2 = Image.open(f2)
enh2 = enhance_crystal_clear(im2)
dest2 = os.path.join(dest_dir, "bl-16w-pr.webp")
enh2.save(dest2, "WEBP", quality=96, method=6)
print(f"Saved {dest2} ({enh2.size})")

# 2. Update DOC-20260821-WA0010.html
print("Updating DOC-20260821-WA0010.html...")
with open("DOC-20260821-WA0010.html", "r", encoding="utf-8") as f:
    doc_text = f.read()

doc_norm = doc_text.replace("\r\n", "\n")

old_doc_22w = '{"id":"bl-22w-sf","name":"22 Watt Ultra Max LED Lamp","category":"lights and decoratives light","brand":"star flowrus","price":299,"emoji":"💡","spec":"22W High efficiency commercial line lamp","isWattBulb":true,"isColorBulb":true,"subVariantPrices":{"3W":20,"5W":35,"7W":49,"9W":69,"12W":139,"16W":189,"18W":239,"22W":299,"30W":389,"50W":499}},'
new_doc_22w = '{"id":"bl-22w-sf","name":"22 Watt Ultra Max LED Lamp","category":"lights and decoratives light","brand":"star flowrus","price":299,"emoji":"💡","spec":"22W High efficiency commercial line lamp","image":"product-images/bl-22w-sf.webp","images":["product-images/bl-22w-sf.webp"],"isWattBulb":true,"isColorBulb":true,"subVariantPrices":{"3W":20,"5W":35,"7W":49,"9W":69,"12W":139,"16W":189,"18W":239,"22W":299,"30W":389,"50W":499}},'

old_doc_15w = '{"id":"bl-16w-pr","name":"15 Watt Dynamic LED Lamp","category":"lights and decoratives light","brand":"Kinato","price":149,"emoji":"💡","spec":"15W Broad dispersion home ceiling lamp","isWattBulb":true,"isColorBulb":true,"subVariantPrices":{"3W":20,"5W":29,"7W":39,"9W":50,"12W":119,"15W":149,"16W":189,"18W":219,"20W":249,"30W":389,"50W":499}},'
new_doc_15w = '{"id":"bl-16w-pr","name":"15 Watt Dynamic LED Lamp","category":"lights and decoratives light","brand":"Kinato","price":149,"emoji":"💡","spec":"15W Broad dispersion home ceiling lamp","image":"product-images/bl-16w-pr.webp","images":["product-images/bl-16w-pr.webp"],"isWattBulb":true,"isColorBulb":true,"subVariantPrices":{"3W":20,"5W":29,"7W":39,"9W":50,"12W":119,"15W":149,"16W":189,"18W":219,"20W":249,"30W":389,"50W":499}},'

if old_doc_22w in doc_norm:
    doc_norm = doc_norm.replace(old_doc_22w, new_doc_22w)
    print("Updated bl-22w-sf in DOC HTML")
else:
    print("bl-22w-sf already updated or matched in DOC HTML")

if old_doc_15w in doc_norm:
    doc_norm = doc_norm.replace(old_doc_15w, new_doc_15w)
    print("Updated bl-16w-pr in DOC HTML")
else:
    print("bl-16w-pr already updated or matched in DOC HTML")

with open("DOC-20260821-WA0010.html", "w", encoding="utf-8") as f:
    f.write(doc_norm)

print("All updates applied cleanly!")
