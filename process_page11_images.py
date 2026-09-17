from PIL import Image
import os

img_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789573260654.png'
out_dir = r'C:\Users\LENOVO\Downloads\Client\E-Zone\product-images'
os.makedirs(out_dir, exist_ok=True)

im = Image.open(img_path)
w, h = im.size

# Coordinates for each row
# Row 1: y = 11..157
row1_cols = [
    ("a1101", 38, 118),
    ("a1101-solo", 154, 235),
    ("a1102", 274, 350),
    ("a1104", 390, 469),
    ("a1105", 510, 588),
    ("a1106", 628, 707),
    ("a1107", 743, 823),
    ("a1108", 859, 940),
]

# Row 2: y = 192..334
row2_cols = [
    ("b1101", 42, 116),
    ("b1101-rock", 155, 235),
    ("b1102", 270, 352),
    ("b1103", 389, 469),
    ("b1105", 508, 587),
    ("b1106", 625, 704),
    ("b1107", 743, 823),
    ("b1108", 861, 944),
]

# Row 3: y = 368..509
row3_cols = [
    ("c1101", 41, 119),
    ("c1102", 152, 234),
    ("c1103", 274, 353),
    ("c1106", 388, 471),
    ("c1107", 508, 587),
    ("b1114", 627, 767),
    ("b1118", 816, 952),
]

# Row 4: y = 539..653
row4_cols = [
    ("b1119", 272, 389),
    ("b1120", 448, 563),
    ("b1122", 601, 721),
]

items_to_crop = []
for code, x1, x2 in row1_cols:
    items_to_crop.append((code, x1, 11, x2, 157))

for code, x1, x2 in row2_cols:
    items_to_crop.append((code, x1, 192, x2, 334))

for code, x1, x2 in row3_cols:
    items_to_crop.append((code, x1, 368, x2, 509))

for code, x1, x2 in row4_cols:
    items_to_crop.append((code, x1, 539, x2, 653))

def process_product(crop_box, target_size=(600, 600), padding=40):
    cropped = im.crop(crop_box)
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
    
    canvas = Image.new('RGB', target_size, (255, 255, 255))
    pos_x = (target_size[0] - new_w) // 2
    pos_y = (target_size[1] - new_h) // 2
    canvas.paste(resized, (pos_x, pos_y))
    return canvas

print(f"Processing {len(items_to_crop)} cropped products...")
for code, x1, y1, x2, y2 in items_to_crop:
    res = process_product((x1, y1, x2, y2))
    p1 = os.path.join(out_dir, f"aroma-black-{code}.webp")
    res.save(p1, "WEBP", quality=98, method=6)
    
    p2 = os.path.join(out_dir, f"black-{code}.webp")
    res.save(p2, "WEBP", quality=98, method=6)
    print(f"Saved: aroma-black-{code}.webp ({res.size})")

# Mapped files for variants:
# 1. A1103 (Bell Push without indicator): map from B1103
res_a1103 = process_product((389, 192, 469, 334))
res_a1103.save(os.path.join(out_dir, "aroma-black-a1103.webp"), "WEBP", quality=98, method=6)
res_a1103.save(os.path.join(out_dir, "black-a1103.webp"), "WEBP", quality=98, method=6)
print("Saved mapped: aroma-black-a1103.webp")

# 2. B1104 (10A 1 Way with indicator): map from A1104
res_b1104 = process_product((390, 11, 469, 157))
res_b1104.save(os.path.join(out_dir, "aroma-black-b1104.webp"), "WEBP", quality=98, method=6)
res_b1104.save(os.path.join(out_dir, "black-b1104.webp"), "WEBP", quality=98, method=6)
print("Saved mapped: aroma-black-b1104.webp")

# 3. B1121 (20A 1 Way 2M with indicator): map from B1122
res_b1121 = process_product((601, 539, 721, 653))
res_b1121.save(os.path.join(out_dir, "aroma-black-b1121.webp"), "WEBP", quality=98, method=6)
res_b1121.save(os.path.join(out_dir, "black-b1121.webp"), "WEBP", quality=98, method=6)
print("Saved mapped: aroma-black-b1121.webp")

print("All Page 11 Black Series images successfully processed!")
