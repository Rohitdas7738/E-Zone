import os
from PIL import Image
import numpy as np

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789540787899.png'
out_dir = r'c:\Users\LENOVO\Downloads\Client\E-Zone\product-images'
os.makedirs(out_dir, exist_ok=True)

img = Image.open(src_path)
arr = np.array(img.convert('RGB'))

# Item definitions with bounds containing only the product and not the text below
items_def = [
    # Row 1 (Switches 2M)
    ("aroma-a1117", 10, 136, 130, 248),
    ("aroma-a1118", 10, 136, 270, 388),
    ("aroma-a1119", 10, 136, 408, 522),
    ("aroma-a1121", 10, 136, 545, 660),
    ("aroma-a1122", 10, 136, 685, 805),
    # Row 2 (Sockets 1M & 2M)
    ("aroma-a1123", 180, 307, 40, 122),
    ("aroma-a1123a", 180, 307, 145, 240),
    ("aroma-a1124a", 180, 307, 265, 388),
    ("aroma-a1125", 180, 307, 414, 538),
    ("aroma-a1126", 180, 307, 564, 683),
    ("aroma-a1127a", 180, 307, 709, 834),
    ("aroma-a1128", 180, 307, 859, 979),
    # Row 3 (Standard Dimmers & Fan Regulators)
    ("aroma-a1129", 345, 472, 184, 270),
    ("aroma-a1130", 345, 472, 343, 442),
    ("aroma-a1131", 345, 472, 504, 632),
    ("aroma-a1132", 345, 472, 683, 807),
    # Row 4 (Gold Dimmers & Fan Regulators)
    ("aroma-a1129a", 505, 641, 178, 281),
    ("aroma-a1130a", 505, 641, 341, 441),
    ("aroma-a1131a", 505, 641, 498, 634),
    ("aroma-a1132a", 505, 641, 684, 818),
]

def make_crystal_clear_square(cropped, canvas_size=600, padding=45):
    # Determine scale to fit canvas_size with padding
    max_dim = canvas_size - (2 * padding)
    cw, ch = cropped.size
    scale = max_dim / max(cw, ch)
    new_w = int(round(cw * scale))
    new_h = int(round(ch * scale))
    
    resized = cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Create pure white RGB canvas
    canvas = Image.new('RGB', (canvas_size, canvas_size), (255, 255, 255))
    offset_x = (canvas_size - new_w) // 2
    offset_y = (canvas_size - new_h) // 2
    
    if resized.mode == 'RGBA':
        canvas.paste(resized, (offset_x, offset_y), resized)
    else:
        canvas.paste(resized, (offset_x, offset_y))
    return canvas

processed_images = {}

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
        print(f"Saved: {target_path} (source bbox: {tight_x1},{tight_y1} to {tight_x2},{tight_y2})")
        
        # Save alias without 'aroma-' prefix
        clean_code = name.replace('aroma-', '')
        alias_path = os.path.join(out_dir, f"{clean_code}.webp")
        square_img.save(alias_path, 'WEBP', quality=98, method=6)
        
        processed_images[clean_code] = square_img

# Handle variants not photographed in Image 2:
# 1. A1120 (20A. 2 Way Switch 2M) -> Same physical front appearance as A1119 (20A. 1 Way Switch)
if 'a1119' in processed_images:
    for target in ['aroma-a1120.webp', 'a1120.webp']:
        processed_images['a1119'].save(os.path.join(out_dir, target), 'WEBP', quality=98, method=6)
    print("Saved aroma-a1120.webp from A1119")

# 2. A1127 (10 & 25 A. Universal Socket Heavy-Duty) -> High quality universal socket representation from A1127A
if 'a1127a' in processed_images:
    for target in ['aroma-a1127.webp', 'a1127.webp']:
        processed_images['a1127a'].save(os.path.join(out_dir, target), 'WEBP', quality=98, method=6)
    print("Saved aroma-a1127.webp from A1127A")

print(f"\nSuccessfully generated crystal-clear WebP images for all Page 06 products!")
