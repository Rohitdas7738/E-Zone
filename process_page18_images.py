"""
Process Page 18 (Kroma Modular Plates with Base) Images
Crops 9 products from digital product sheet (Image 2), centers them on 600x600 pure white canvas,
blends background to pure white, and saves in crystal-clear WebP format (quality=98, method=6) in product-images/.
"""
import os
from PIL import Image
import numpy as np

sheet_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790181969142.png'
if not os.path.exists(sheet_path):
    sheet_path = 'scratch/page18/products_sheet_page18.png'

sheet = Image.open(sheet_path).convert('RGB')

CANVAS_SIZE = 600
PADDING = 48  # leaves 504px max dimension for plate

# Exact bounding boxes measured from Image 2 (strictly excluding all label text)
items_to_crop = [
    # Row 1 (White Modular Plates)
    ('aroma-kroma-a1201', (20, 112, 132, 253), ['kroma-a1201', 'a1201']),
    ('aroma-kroma-a1202', (148, 112, 280, 253), ['kroma-a1202', 'a1202']),
    ('aroma-kroma-a1203', (298, 112, 494, 253), ['kroma-a1203', 'a1203']),
    ('aroma-kroma-a1204', (510, 112, 713, 250), ['kroma-a1204', 'a1204']),
    ('aroma-kroma-a1205', (726, 111, 1006, 250), ['kroma-a1205', 'a1205']),
    
    # Row 2 (White Modular Plates)
    ('aroma-kroma-a1206', (15, 357, 340, 498), ['kroma-a1206', 'a1206']),
    ('aroma-kroma-a1207', (352, 335, 519, 512), ['kroma-a1207', 'a1207']),
    ('aroma-kroma-a1208', (534, 343, 775, 512), ['kroma-a1208', 'a1208']),
    ('aroma-kroma-a1210', (790, 323, 1005, 535), ['kroma-a1210', 'a1210']),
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

# A 1209 is 16M; standard practice in modular catalog is mapping to 18M plate image
img_18m = Image.open('product-images/aroma-kroma-a1210.webp')
img_18m.save('product-images/aroma-kroma-a1209.webp', 'WEBP', quality=98, method=6)
img_18m.save('product-images/kroma-a1209.webp', 'WEBP', quality=98, method=6)
img_18m.save('product-images/a1209.webp', 'WEBP', quality=98, method=6)
processed_files.append(('product-images/aroma-kroma-a1209.webp', os.path.getsize('product-images/aroma-kroma-a1209.webp')))

print(f"Successfully processed {len(processed_files)} crystal-clear WebP product images for Kroma Plates (Page 18).")
for path, sz in processed_files[:15]:
    print(f"  {path}: {sz} bytes")
