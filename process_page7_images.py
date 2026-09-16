import os
from PIL import Image
import numpy as np

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789542899757.png'
out_dir = r'c:\Users\LENOVO\Downloads\Client\E-Zone\product-images'
os.makedirs(out_dir, exist_ok=True)

img = Image.open(src_path)
arr = np.array(img.convert('RGB'))

# Item definitions (code, y1, y2, x1, x2)
items_def = [
    # Row 1 (1M Support Modules)
    ("aroma-a1133",  10, 149, 145, 230),
    ("aroma-a1134",  10, 149, 265, 355),
    ("aroma-a1134a", 10, 149, 385, 475),
    ("aroma-a1135",  10, 149, 505, 595),
    ("aroma-a1136",  10, 149, 625, 715),
    ("aroma-a1138a", 10, 149, 740, 835),
    # Row 2 (2M Modules, Buzzers, MCBs)
    ("aroma-a1139",  180, 318,  10,  95),
    ("aroma-a1141",  180, 318, 105, 245),
    ("aroma-a1142",  180, 318, 255, 365),
    ("aroma-a1144",  180, 318, 375, 495),
    ("aroma-a1145",  180, 318, 505, 595),
    ("aroma-a1147",  180, 318, 605, 760),
    ("aroma-a1148",  180, 318, 775, 875),
    ("aroma-a1149",  180, 318, 890, 1015),
    # Row 3 (Isolators, Foot Lights)
    ("aroma-a1149a", 360, 492,  15, 145),
    ("aroma-a1152",  360, 492, 170, 330),
    ("aroma-a1153",  360, 492, 350, 545),
    ("aroma-a1157",  360, 492, 560, 780),
    ("aroma-a1159",  360, 492, 795, 1015),
    # Row 4 (Modular Lamp Holders)
    ("aroma-a1160",  530, 643, 365, 480),
    ("aroma-a1161",  530, 643, 510, 645),
]

def make_crystal_clear_square(cropped, canvas_size=600, padding=45):
    max_dim = canvas_size - (2 * padding)
    cw, ch = cropped.size
    scale = max_dim / max(cw, ch)
    new_w = int(round(cw * scale))
    new_h = int(round(ch * scale))
    
    resized = cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    canvas = Image.new('RGB', (canvas_size, canvas_size), (255, 255, 255))
    offset_x = (canvas_size - new_w) // 2
    offset_y = (canvas_size - new_h) // 2
    
    if resized.mode == 'RGBA':
        canvas.paste(resized, (offset_x, offset_y), resized)
    else:
        canvas.paste(resized, (offset_x, offset_y))
    return canvas

processed = {}

for name, y1, y2, x1, x2 in items_def:
    crop_arr = arr[y1:y2, x1:x2, :]
    non_white = np.any(crop_arr < 240, axis=2)
    rows = np.where(np.any(non_white, axis=1))[0]
    cols = np.where(np.any(non_white, axis=0))[0]
    
    if len(rows) and len(cols):
        tight_y1 = y1 + rows[0]
        tight_y2 = y1 + rows[-1]
        tight_x1 = x1 + cols[0]
        tight_x2 = x1 + cols[-1]
        
        cropped = img.crop((tight_x1, tight_y1, tight_x2 + 1, tight_y2 + 1))
        square_img = make_crystal_clear_square(cropped, canvas_size=600, padding=45)
        
        target_path = os.path.join(out_dir, f"{name}.webp")
        square_img.save(target_path, 'WEBP', quality=98, method=6)
        
        clean_code = name.replace('aroma-', '')
        alias_path = os.path.join(out_dir, f"{clean_code}.webp")
        square_img.save(alias_path, 'WEBP', quality=98, method=6)
        
        processed[clean_code] = square_img
        print(f"Saved: {target_path} (source: {tight_x1},{tight_y1} to {tight_x2},{tight_y2})")

# A1143 (Bulbul Bell) -> Shares photo with A1142 (Electronic Buzzer)
if 'a1142' in processed:
    for target in ['aroma-a1143.webp', 'a1143.webp']:
        processed['a1142'].save(os.path.join(out_dir, target), 'WEBP', quality=98, method=6)
    print("Saved aroma-a1143.webp from A1142")

# A1158 (3M LED Foot Light) -> High-res 3M representation from A1157 / A1153
if 'a1157' in processed:
    for target in ['aroma-a1158.webp', 'a1158.webp']:
        processed['a1157'].save(os.path.join(out_dir, target), 'WEBP', quality=98, method=6)
    print("Saved aroma-a1158.webp from A1157")

print("\nSuccessfully generated crystal-clear WebP images for all Page 07 products!")
