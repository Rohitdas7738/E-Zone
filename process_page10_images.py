from PIL import Image
import os

img_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789548633973.jpg'
out_dir = r'C:\Users\LENOVO\Downloads\Client\E-Zone\product-images'
os.makedirs(out_dir, exist_ok=True)

im = Image.open(img_path)
w, h = im.size

# Coordinates for each row
# Row 1: y = 34..210
# Col 1: A1118 (x: 19..112)
# Col 2: A1119 (x: 125..217)
# Col 3: A1121 (x: 230..322)
# Col 4: A1122 (x: 331..427)
# Col 5: unlabelled dummy (x: 438..536) - skip or save
# Col 6: A1123 (x: 550..624)
# Col 7: A1123A (x: 640..724)
# Col 8: A1124A (x: 735..840)
# Col 9: A1125 (x: 849..957)
row1_items = [
    ("a1118", 19, 112),
    ("a1119", 125, 217),
    ("a1121", 230, 322),
    ("a1122", 331, 427),
    ("a1123", 550, 624),
    ("a1123a", 640, 724),
    ("a1124a", 735, 840),
    ("a1125", 849, 957),
]

# Row 2: y = 270..441
# Col 1: A1126 (x: 19..118)
# Col 2: A1127 (x: 131..229)
# Col 3: A1127A (x: 239..344)
# Col 4: A1128 (x: 359..463)
# Col 5: A1129 (x: 478..580)
# Col 6: A1130 (x: 597..698)
# Col 7: A1131 (x: 713..842)
# Col 8: A1132 (x: 853..957)
row2_items = [
    ("a1126", 19, 118),
    ("a1127", 131, 229),
    ("a1127a", 239, 344),
    ("a1128", 359, 463),
    ("a1129", 478, 580),
    ("a1130", 597, 698),
    ("a1131", 713, 842),
    ("a1132", 853, 957),
]

# Row 3: y = 503..691
# Col 1: A1133 (x: 19..122)
# Col 2: A1134 (x: 151..250)
# Col 3: A1134A (x: 280..388)
# Col 4: A1135 (x: 416..515)
# Col 5: A1136 (x: 549..656)
# Col 6: A1138A (x: 693..795)
# Col 7: A1139 (x: 837..957)
row3_items = [
    ("a1133", 19, 122),
    ("a1134", 151, 250),
    ("a1134a", 280, 388),
    ("a1135", 416, 515),
    ("a1136", 549, 656),
    ("a1138a", 693, 795),
    ("a1139", 837, 957),
]

# Row 4: y = 744..942
# Col 1: A1147 (x: 105..317)
# Col 2: A1148 (x: 404..547)
# Col 3: A1149 (x: 636..853)
row4_items = [
    ("a1147", 105, 317),
    ("a1148", 404, 547),
    ("a1149", 636, 853),
]

all_items = []
for code, x1, x2 in row1_items:
    all_items.append((code, x1, 34, x2, 210))

for code, x1, x2 in row2_items:
    all_items.append((code, x1, 270, x2, 441))

for code, x1, x2 in row3_items:
    all_items.append((code, x1, 503, x2, 691))

for code, x1, x2 in row4_items:
    all_items.append((code, x1, 744, x2, 942))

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

print(f"Processing {len(all_items)} Page 10 items...")
for code, x1, y1, x2, y2 in all_items:
    res = process_product((x1, y1, x2, y2))
    p1 = os.path.join(out_dir, f"aroma-grey-{code}.webp")
    res.save(p1, "WEBP", quality=98, method=6)
    
    p2 = os.path.join(out_dir, f"grey-{code}.webp")
    res.save(p2, "WEBP", quality=98, method=6)
    print(f"Saved: aroma-grey-{code}.webp")

# Variant not photographed individually:
# A1120 (20A 2 Way Switch 2M): map from A1119 (identical switch front)
res_a1120 = process_product((125, 34, 217, 210))
res_a1120.save(os.path.join(out_dir, "aroma-grey-a1120.webp"), "WEBP", quality=98, method=6)
res_a1120.save(os.path.join(out_dir, "grey-a1120.webp"), "WEBP", quality=98, method=6)
print("Saved mapped: aroma-grey-a1120.webp")

print("All Page 10 Grey Series images successfully processed!")
