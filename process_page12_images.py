import os
from PIL import Image

img_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789615108103.jpg'
out_dir = r'C:\Users\LENOVO\Downloads\Client\E-Zone\product-images'
os.makedirs(out_dir, exist_ok=True)

im = Image.open(img_path)

# Detected row y-ranges (tight around products, avoiding label band below)
# Row 1: y = 2..169 (labels start at 181)
row1 = [
    ("a1118", 131, 238),
    ("a1119", 285, 392),
    ("a1121", 436, 543),
    ("a1122", 586, 692),
    ("a1120", 736, 842),
]

# Row 2: y = 211..358 (labels start at 371)
row2 = [
    ("a1123", 19, 103),
    ("a1123a", 135, 223),
    ("a1124a", 251, 387),
    ("a1125", 408, 532),
    ("a1126", 559, 671),
    ("a1127a", 696, 819),
    ("a1128", 849, 959),
]

# Row 3: y = 402..567 (labels start at 576)
row3 = [
    ("a1129", 107, 233),
    ("a1130", 313, 437),
    ("a1131", 501, 648),
    ("a1132", 722, 869),
]

# Row 4: y = 608..769 (labels start at 781)
row4 = [
    ("a1133", 13, 112),
    ("a1134", 151, 243),
    ("a1134a", 279, 380),
    ("a1135", 419, 518),
    ("a1136", 557, 662),
    ("a1138a", 701, 809),
    ("a1139", 853, 964),
]

# Row 5: y = 810..979 (labels start at 993)
row5 = [
    ("a1147", 180, 355),
    ("a1148", 432, 545),
    ("a1149", 629, 802),
]

items = []
for code, x1, x2 in row1:
    items.append((code, x1, 2, x2, 169))

for code, x1, x2 in row2:
    items.append((code, x1, 211, x2, 358))

for code, x1, x2 in row3:
    items.append((code, x1, 402, x2, 567))

for code, x1, x2 in row4:
    items.append((code, x1, 608, x2, 769))

for code, x1, x2 in row5:
    items.append((code, x1, 810, x2, 979))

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

print(f"Processing {len(items)} products from Page 12...")
for code, x1, y1, x2, y2 in items:
    res = process_product((x1, y1, x2, y2))
    p1 = os.path.join(out_dir, f"aroma-black-{code}.webp")
    res.save(p1, "WEBP", quality=98, method=6)
    p2 = os.path.join(out_dir, f"black-{code}.webp")
    res.save(p2, "WEBP", quality=98, method=6)
    print(f"Saved: aroma-black-{code}.webp ({res.size})")

# Also map A1127 (10&25A heavy duty socket) from A1125 crop (which has the 10&25A label)
res_a1127 = process_product((408, 211, 532, 358))
res_a1127.save(os.path.join(out_dir, "aroma-black-a1127.webp"), "WEBP", quality=98, method=6)
res_a1127.save(os.path.join(out_dir, "black-a1127.webp"), "WEBP", quality=98, method=6)
print("Saved mapped: aroma-black-a1127.webp")

print("All Page 12 Black Series images successfully processed!")
