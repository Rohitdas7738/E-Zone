"""
Process Page 20 (Wave Wooden Plates Suitable For Wooden Boxes) Images
Crops 3 hero showcase plates (White Silver, Grey Silver, Black Silver)
and 9 individual white modular plates from digital product sheet (Image 2),
centers them on 600x600 pure white canvas, blends background to pure white,
and saves in crystal-clear WebP format (quality=98, method=6) in product-images/.
"""
import os
from PIL import Image
import numpy as np

sheet_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790185128683.png'
if not os.path.exists(sheet_path):
    sheet_path = 'scratch/page20/products_sheet_page20.png'

sheet = Image.open(sheet_path).convert('RGB')

CANVAS_SIZE = 600
PADDING = 48  # leaves 504px max dimension for plate

# Items to crop from Image 2
items_to_crop = [
    # Band 1: Showcase Hero Plates with specific color names
    ('aroma-wave-white-silver-plate', (45, 26, 338, 247), ['wave-white-silver-plate', 'wave-ws', 'a1221-ws']),
    ('aroma-wave-grey-silver-plate', (375, 26, 666, 247), ['wave-grey-silver-plate', 'wave-gs', 'a1221-gs']),
    ('aroma-wave-black-silver-plate', (701, 26, 983, 247), ['wave-black-silver-plate', 'wave-bs', 'a1221-bs']),

    # Band 2: Row 1 Modular Plates (A1221 to A1225)
    ('aroma-wave-a1221', (20, 288, 153, 422), ['wave-a1221', 'a1221']),
    ('aroma-wave-a1222', (167, 288, 331, 422), ['wave-a1222', 'a1222']),
    ('aroma-wave-a1223', (342, 288, 518, 422), ['wave-a1223', 'a1223']),
    ('aroma-wave-a1224', (530, 288, 749, 422), ['wave-a1224', 'a1224']),
    ('aroma-wave-a1225', (763, 288, 1005, 422), ['wave-a1225', 'a1225']),

    # Band 3: Row 2 Modular Plates (A1227, A1229, A1230, A1231)
    ('aroma-wave-a1227', (34, 465, 307, 616), ['wave-a1227', 'a1227']),
    ('aroma-wave-a1229', (325, 458, 513, 616), ['wave-a1229', 'a1229']),
    ('aroma-wave-a1230', (542, 458, 754, 616), ['wave-a1230', 'a1230']),
    ('aroma-wave-a1231', (784, 458, 952, 616), ['wave-a1231', 'a1231']),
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

# Map missing catalog plates to matching plate format
# A1226 (8M Hz) mapped to A1227 horizontal plate
img_hz = Image.open('product-images/aroma-wave-a1227.webp')
for f in ['product-images/aroma-wave-a1226.webp', 'product-images/wave-a1226.webp', 'product-images/a1226.webp']:
    img_hz.save(f, 'WEBP', quality=98, method=6)
    processed_files.append((f, os.path.getsize(f)))

# A1228 (12M Hz) mapped to A1227 horizontal plate
for f in ['product-images/aroma-wave-a1228.webp', 'product-images/wave-a1228.webp', 'product-images/a1228.webp']:
    img_hz.save(f, 'WEBP', quality=98, method=6)
    processed_files.append((f, os.path.getsize(f)))

# A1232 (20M) mapped to A1231 18M plate
img_18m = Image.open('product-images/aroma-wave-a1231.webp')
for f in ['product-images/aroma-wave-a1232.webp', 'product-images/wave-a1232.webp', 'product-images/a1232.webp']:
    img_18m.save(f, 'WEBP', quality=98, method=6)
    processed_files.append((f, os.path.getsize(f)))

print(f"Successfully processed {len(processed_files)} crystal-clear WebP product images for Wave Plates (Page 20).")
for path, sz in processed_files[:20]:
    print(f"  {path}: {sz} bytes")
