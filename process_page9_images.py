from PIL import Image, ImageOps
import os

img_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789546427218.jpg'
out_dir = r'C:\Users\LENOVO\Downloads\Client\E-Zone\product-images'
os.makedirs(out_dir, exist_ok=True)

im = Image.open(img_path)
w, h = im.size

# Coordinates for each row
# Row 1: y = 26..218 (8 items)
row1_cols = [
    ("a1101", 20, 104),
    ("a1101-solo", 138, 223),
    ("a1102", 257, 342),
    ("a1104", 373, 459),
    ("a1105", 493, 577),
    ("a1106", 608, 695),
    ("a1107", 727, 815),
    ("a1108", 850, 937),
]

# Row 2: y = 278..466 (8 items)
row2_cols = [
    ("b1101", 19, 104),
    ("b1101-rock", 138, 222),
    ("b1102", 257, 341),
    ("b1103", 372, 456),
    ("b1105", 488, 573),
    ("b1106", 614, 698),
    ("b1107", 732, 818),
    ("b1108", 857, 945),
]

# Row 3: y = 523..703 (7 items: 5 1M, 2 2M)
row3_cols = [
    ("c1101", 19, 103),
    ("c1102", 132, 218),
    ("c1103", 246, 332),
    ("c1106", 360, 448),
    ("c1107", 475, 564),
    ("b1114", 605, 761),
    ("b1118", 802, 957),
]

# Row 4: y = 756..942 (3 items: 3 2M)
row4_cols = [
    ("b1119", 158, 314),
    ("b1120", 348, 503),
    ("b1122", 538, 694),
]

items_to_crop = []
for code, x1, x2 in row1_cols:
    items_to_crop.append((code, x1, 26, x2, 218))

for code, x1, x2 in row2_cols:
    items_to_crop.append((code, x1, 278, x2, 466))

for code, x1, x2 in row3_cols:
    items_to_crop.append((code, x1, 523, x2, 703))

for code, x1, x2 in row4_cols:
    items_to_crop.append((code, x1, 756, x2, 942))

def process_product(crop_box, target_size=(600, 600), padding=40):
    cropped = im.crop(crop_box)
    
    # Auto-trim bounding box of non-white pixels
    # Consider pixel non-white if any RGB channel < 248
    cw, ch = cropped.size
    min_x, min_y, max_x, max_y = cw, ch, 0, 0
    found = False
    
    for py in range(ch):
        for px in range(cw):
            r, g, b = cropped.getpixel((px, py))[:3]
            if r < 248 or g < 248 or b < 248:
                if px < min_x: min_x = px
                if px > max_x: max_x = px
                if py < min_y: min_y = py
                if py > max_y: max_y = py
                found = True
                
    if not found or max_x <= min_x or max_y <= min_y:
        trimmed = cropped
    else:
        # Give 2px safety margin
        min_x = max(0, min_x - 2)
        min_y = max(0, min_y - 2)
        max_x = min(cw, max_x + 3)
        max_y = min(ch, max_y + 3)
        trimmed = cropped.crop((min_x, min_y, max_x, max_y))
        
    tw, th = trimmed.size
    avail_w = target_size[0] - padding * 2
    avail_h = target_size[1] - padding * 2
    
    scale = min(avail_w / tw, avail_h / th)
    new_w = int(tw * scale)
    new_h = int(th * scale)
    
    resized = trimmed.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Pure white canvas
    canvas = Image.new('RGB', target_size, (255, 255, 255))
    pos_x = (target_size[0] - new_w) // 2
    pos_y = (target_size[1] - new_h) // 2
    canvas.paste(resized, (pos_x, pos_y))
    return canvas

print(f"Processing {len(items_to_crop)} cropped products...")
for code, x1, y1, x2, y2 in items_to_crop:
    res = process_product((x1, y1, x2, y2))
    
    # Primary file: aroma-grey-[code].webp
    p1 = os.path.join(out_dir, f"aroma-grey-{code}.webp")
    res.save(p1, "WEBP", quality=98, method=6)
    
    # Alias file: grey-[code].webp
    p2 = os.path.join(out_dir, f"grey-{code}.webp")
    res.save(p2, "WEBP", quality=98, method=6)
    print(f"Saved: aroma-grey-{code}.webp ({res.size})")

# Also create mapped files for variants not photographed individually:
# 1. A1103 (Bell push without indicator): can map from B1103 or A1105
res_a1103 = process_product((372, 278, 456, 466)) # b1103 photo has bell icon
res_a1103.save(os.path.join(out_dir, "aroma-grey-a1103.webp"), "WEBP", quality=98, method=6)
res_a1103.save(os.path.join(out_dir, "grey-a1103.webp"), "WEBP", quality=98, method=6)
print("Saved mapped: aroma-grey-a1103.webp")

# 2. B1104 (10A 1 Way with indicator): map from A1104
res_b1104 = process_product((373, 26, 459, 218)) # a1104
res_b1104.save(os.path.join(out_dir, "aroma-grey-b1104.webp"), "WEBP", quality=98, method=6)
res_b1104.save(os.path.join(out_dir, "grey-b1104.webp"), "WEBP", quality=98, method=6)
print("Saved mapped: aroma-grey-b1104.webp")

# 3. B1121 (20A 1 Way 2M with indicator): map from B1122
res_b1121 = process_product((538, 756, 694, 942)) # b1122
res_b1121.save(os.path.join(out_dir, "aroma-grey-b1121.webp"), "WEBP", quality=98, method=6)
res_b1121.save(os.path.join(out_dir, "grey-b1121.webp"), "WEBP", quality=98, method=6)
print("Saved mapped: aroma-grey-b1121.webp")

print("All Page 09 Grey Series images successfully processed!")
