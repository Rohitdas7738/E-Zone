"""
Process Page 19 (Axon Modular Plates with Base) Images
Crops 10 products from digital product sheet (Image 2), centers them on 600x600 pure white canvas,
blends background to pure white, and saves in crystal-clear WebP format (quality=98, method=6) in product-images/.
"""
import os
from PIL import Image
import numpy as np

sheet_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790183237970.png'
if not os.path.exists(sheet_path):
    sheet_path = 'scratch/page19/products_sheet_page19.png'

sheet = Image.open(sheet_path).convert('RGB')

CANVAS_SIZE = 600
PADDING = 48  # leaves 504px max dimension for plate

# Exact bounding boxes measured from Image 2 (strictly excluding all label text)
items_to_crop = [
    # Row 1 (White Modular Plates)
    ('aroma-axon-a1211', (15, 101, 143, 255), ['axon-a1211', 'a1211']),
    ('aroma-axon-a1212', (157, 101, 304, 255), ['axon-a1212', 'a1212']),
    ('aroma-axon-a1213', (317, 101, 492, 255), ['axon-a1213', 'a1213']),
    ('aroma-axon-a1214', (504, 101, 722, 255), ['axon-a1214', 'a1214']),
    ('aroma-axon-a1215', (732, 101, 1010, 255), ['axon-a1215', 'a1215']),
    
    # Row 2 (White Modular Plates)
    ('aroma-axon-a1216', (15, 376, 267, 527), ['axon-a1216', 'a1216']),
    ('aroma-axon-a1217', (279, 338, 401, 527), ['axon-a1217', 'a1217']),
    ('aroma-axon-a1218', (412, 338, 580, 527), ['axon-a1218', 'a1218']),
    ('aroma-axon-a1219', (589, 338, 826, 528), ['axon-a1219', 'a1219']),
    ('aroma-axon-a1220', (835, 321, 1009, 530), ['axon-a1220', 'a1220']),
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

print(f"Successfully processed {len(processed_files)} crystal-clear WebP product images for Axon Plates (Page 19).")
for path, sz in processed_files:
    print(f"  {path}: {sz} bytes")
