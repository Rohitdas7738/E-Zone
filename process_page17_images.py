"""
Process Page 17 (Crystal Modular Plates with Base) Images
Crops 10 products from products_sheet_page17.png, centers them on 600x600 pure white canvas,
and saves in crystal-clear WebP format (quality=98, method=6) in product-images/.
"""
import os
from PIL import Image

sheet_path = 'scratch/page17/products_sheet_page17.png'
if not os.path.exists(sheet_path):
    p = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\f999ef53-03ed-4dad-8e5f-b693c348ae39\.user_uploaded\media_1789628266878.png'
    sheet_path = p

sheet = Image.open(sheet_path).convert('RGBA')

CANVAS_SIZE = 600
PADDING = 48  # leaves 504px max dimension for plate

# Exact bounding boxes measured from products_sheet_page17.png
# Row 1:
# A 1191 (White Silver 1M): (40, 46, 181, 180)
# A 1192 (White Silver 2M): (226, 46, 407, 180)
# A 1193 (Pure Red Silver 3M): (442, 45, 688, 180)
# A 1194 (Pure Red Silver 4M): (723, 45, 985, 180)
# Row 2:
# A 1195 (Peacock Blue Silver 6M): (154, 220, 459, 354)
# A 1196 (Peacock Blue Silver 8M Hz): (505, 220, 860, 354)
# Row 3:
# A 1197 (Copper Silver 8M Sq): (38, 386, 208, 593)
# A 1198 (Copper Silver 12M): (238, 405, 506, 593)
# A 1199 (Metallic Grey Silver 16M): (527, 386, 767, 593)
# A 1200 (Matt Black Silver 18M): (799, 377, 984, 596)

items_to_crop = [
    # Individual Codes & Modular Sizes
    ('aroma-crystal-a1191', (40, 46, 181, 180), ['crystal-a1191', 'a1191']),
    ('aroma-crystal-a1192', (226, 46, 407, 180), ['crystal-a1192', 'a1192', 'aroma-crystal-plate-white-silver', 'crystal-white-silver']),
    ('aroma-crystal-a1193', (442, 45, 688, 180), ['crystal-a1193', 'a1193', 'aroma-crystal-plate-pure-red-silver', 'crystal-pure-red']),
    ('aroma-crystal-a1194', (723, 45, 985, 180), ['crystal-a1194', 'a1194']),
    ('aroma-crystal-a1195', (154, 220, 459, 354), ['crystal-a1195', 'a1195', 'aroma-crystal-plate-peacock-blue-silver', 'crystal-peacock-blue']),
    ('aroma-crystal-a1196', (505, 220, 860, 354), ['crystal-a1196', 'a1196']),
    ('aroma-crystal-a1197', (38, 386, 208, 593), ['crystal-a1197', 'a1197']),
    ('aroma-crystal-a1198', (238, 405, 506, 593), ['crystal-a1198', 'a1198', 'aroma-crystal-plate-copper-silver', 'crystal-copper-silver']),
    ('aroma-crystal-a1199', (527, 386, 767, 593), ['crystal-a1199', 'a1199', 'aroma-crystal-plate-metallic-grey-silver', 'crystal-metallic-grey']),
    ('aroma-crystal-a1200', (799, 377, 984, 596), ['crystal-a1200', 'a1200', 'aroma-crystal-plate-matt-black-silver', 'crystal-matt-black']),
]

os.makedirs('product-images', exist_ok=True)

processed_files = []

for base_name, box, aliases in items_to_crop:
    cropped = sheet.crop(box)
    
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
    
    if resized.mode == 'RGBA':
        canvas.paste(resized, (paste_x, paste_y), resized)
    else:
        canvas.paste(resized, (paste_x, paste_y))
        
    primary_path = f'product-images/{base_name}.webp'
    canvas.save(primary_path, 'WEBP', quality=98, method=6)
    processed_files.append((primary_path, os.path.getsize(primary_path)))
    
    # Save aliases
    for alias in aliases:
        alias_path = f'product-images/{alias}.webp'
        canvas.save(alias_path, 'WEBP', quality=98, method=6)
        processed_files.append((alias_path, os.path.getsize(alias_path)))

print(f"Successfully processed {len(processed_files)} crystal-clear WebP product images for Crystal Plates (Page 17).")
for path, sz in processed_files[:15]:
    print(f"  {path}: {sz} bytes")
