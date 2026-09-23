"""
Process Page 22 (Surface Modular Gang Box & Surface Modular Gang Box with Silver Border) Images
Crops 22 products (11 Pure White, 11 With Silver Border) from digital product sheet (Image 2),
centers them on 600x600 pure white canvas, blends background to pure white,
and saves in crystal-clear WebP format (quality=98, method=6) in product-images/.
"""
import os
from PIL import Image
import numpy as np

sheet_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790186387238.png'
if not os.path.exists(sheet_path):
    sheet_path = 'scratch/page22/products_sheet_page22.png'

sheet = Image.open(sheet_path).convert('RGB')

CANVAS_SIZE = 600
PADDING = 48  # leaves 504px max dimension for box

items_to_crop = [
    # Top Half - Surface Modular Gang Box (Pure White)
    ('aroma-gangbox-a1251', (42, 38, 117, 146), ['gangbox-a1251', 'aroma-a1251', 'a1251']),
    ('aroma-gangbox-a1252', (154, 36, 262, 145), ['gangbox-a1252', 'aroma-a1252', 'a1252']),
    ('aroma-gangbox-a1253', (297, 35, 438, 143), ['gangbox-a1253', 'aroma-a1253', 'a1253']),
    ('aroma-gangbox-a1254', (464, 38, 613, 140), ['gangbox-a1254', 'aroma-a1254', 'a1254']),
    ('aroma-gangbox-a1255', (639, 38, 835, 137), ['gangbox-a1255', 'aroma-a1255', 'a1255']),
    ('aroma-gangbox-a1256', (859, 15, 994, 143), ['gangbox-a1256', 'aroma-a1256', 'a1256']),
    ('aroma-gangbox-a1257', (26, 178, 250, 309), ['gangbox-a1257', 'aroma-a1257', 'a1257']),
    ('aroma-gangbox-a1258', (261, 178, 496, 308), ['gangbox-a1258', 'aroma-a1258', 'a1258']),
    ('aroma-gangbox-a1259', (512, 180, 643, 308), ['gangbox-a1259', 'aroma-a1259', 'a1259']),
    ('aroma-gangbox-a1260', (656, 174, 836, 309), ['gangbox-a1260', 'aroma-a1260', 'a1260']),
    ('aroma-gangbox-a1261', (853, 158, 992, 306), ['gangbox-a1261', 'aroma-a1261', 'a1261']),
    
    # Bottom Half - Surface Modular Gang Box With Silver Border
    ('aroma-gangbox-a1251s', (42, 368, 118, 475), ['gangbox-a1251s', 'aroma-a1251s', 'a1251s']),
    ('aroma-gangbox-a1252s', (154, 366, 266, 473), ['gangbox-a1252s', 'aroma-a1252s', 'a1252s']),
    ('aroma-gangbox-a1253s', (294, 364, 436, 473), ['gangbox-a1253s', 'aroma-a1253s', 'a1253s']),
    ('aroma-gangbox-a1254s', (460, 368, 613, 468), ['gangbox-a1254s', 'aroma-a1254s', 'a1254s']),
    ('aroma-gangbox-a1255s', (636, 366, 837, 472), ['gangbox-a1255s', 'aroma-a1255s', 'a1255s']),
    ('aroma-gangbox-a1256s', (860, 346, 993, 475), ['gangbox-a1256s', 'aroma-a1256s', 'a1256s']),
    ('aroma-gangbox-a1257s', (27, 508, 248, 629), ['gangbox-a1257s', 'aroma-a1257s', 'a1257s']),
    ('aroma-gangbox-a1258s', (258, 508, 492, 632), ['gangbox-a1258s', 'aroma-a1258s', 'a1258s']),
    ('aroma-gangbox-a1259s', (509, 499, 646, 634), ['gangbox-a1259s', 'aroma-a1259s', 'a1259s']),
    ('aroma-gangbox-a1260s', (657, 505, 841, 638), ['gangbox-a1260s', 'aroma-a1260s', 'a1260s']),
    ('aroma-gangbox-a1261s', (853, 493, 998, 632), ['gangbox-a1261s', 'aroma-a1261s', 'a1261s']),
]

os.makedirs('product-images', exist_ok=True)
processed_files = []

for base_name, box, aliases in items_to_crop:
    cropped = sheet.crop(box)
    arr = np.array(cropped)
    
    # Seamless background blending: set near-white background pixels to pure white
    bg_mask = np.all(arr >= 250, axis=2)
    arr[bg_mask] = [255, 255, 255]
    cropped = Image.fromarray(arr)
    
    # Scale to fit inside CANVAS_SIZE with PADDING
    max_w = CANVAS_SIZE - 2 * PADDING
    max_h = CANVAS_SIZE - 2 * PADDING
    
    w_ratio = max_w / cropped.width
    h_ratio = max_h / cropped.height
    scale = min(w_ratio, h_ratio)
    
    new_w = int(round(cropped.width * scale))
    new_h = int(round(cropped.height * scale))
    
    resized = cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Create pure white canvas
    canvas = Image.new('RGB', (CANVAS_SIZE, CANVAS_SIZE), (255, 255, 255))
    paste_x = (CANVAS_SIZE - new_w) // 2
    paste_y = (CANVAS_SIZE - new_h) // 2
    
    canvas.paste(resized, (paste_x, paste_y))
    
    primary_path = f'product-images/{base_name}.webp'
    canvas.save(primary_path, 'WEBP', quality=98, method=6)
    processed_files.append((primary_path, os.path.getsize(primary_path)))
    
    # Save aliases
    for alias in aliases:
        alias_path = f'product-images/{alias}.webp'
        canvas.save(alias_path, 'WEBP', quality=98, method=6)
        processed_files.append((alias_path, os.path.getsize(alias_path)))

print(f"Successfully processed {len(processed_files)} crystal-clear WebP product images for Gang Boxes (Page 22).")
for path, sz in processed_files[:20]:
    print(f"  {path}: {sz} bytes")
