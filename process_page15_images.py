"""
Process Page 15 (Smarto Modular Plates with Base) Images
Crops 15 products from products_sheet.png, centers them on 600x600 pure white canvas,
and saves in crystal-clear WebP format (quality=98, method=6) in product-images/.
"""
import os
from PIL import Image

sheet_path = 'scratch/page15/products_sheet.png'
if not os.path.exists(sheet_path):
    # fallback to original uploaded file if needed
    p = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789615162698.png'
    sheet_path = p

sheet = Image.open(sheet_path).convert('RGBA')

CANVAS_SIZE = 600
PADDING = 48  # leaves 504px max dimension for plate

# Exact bounding boxes measured from products_sheet.png
items_to_crop = [
    # White Series Plates (Row 1)
    ('aroma-smarto-a1171', (30, 24, 153, 133), ['smarto-a1171', 'a1171']),
    ('aroma-smarto-a1172', (178, 24, 308, 134), ['smarto-a1172', 'a1172']),
    ('aroma-smarto-a1173', (330, 24, 491, 133), ['smarto-a1173', 'a1173']),
    ('aroma-smarto-a1174', (515, 24, 685, 133), ['smarto-a1174', 'a1174']),
    ('aroma-smarto-a1175', (710, 24, 994, 135), ['smarto-a1175', 'a1175']),
    
    # White Series Plates (Row 2)
    ('aroma-smarto-a1176', (38, 198, 346, 312), ['smarto-a1176', 'a1176']),
    ('aroma-smarto-a1177', (378, 174, 530, 315), ['smarto-a1177', 'a1177']),
    ('aroma-smarto-a1178', (559, 174, 767, 314), ['smarto-a1178', 'a1178']),
    ('aroma-smarto-a1180', (802, 165, 964, 316), ['smarto-a1180', 'a1180']),
    
    # Designer Color Plates (Row 3)
    ('aroma-smarto-plate-white-black', (125, 357, 344, 473), ['smarto-white-black', 'aroma-smarto-white-black']),
    ('aroma-smarto-plate-white-silver', (403, 355, 622, 473), ['smarto-white-silver', 'aroma-smarto-white-silver']),
    ('aroma-smarto-plate-pure-red', (679, 354, 901, 475), ['smarto-pure-red', 'aroma-smarto-pure-red']),
    
    # Designer Color Plates (Row 4)
    ('aroma-smarto-plate-peacock-blue', (124, 502, 346, 623), ['smarto-peacock-blue', 'aroma-smarto-peacock-blue']),
    ('aroma-smarto-plate-metallic-grey', (404, 503, 624, 622), ['smarto-metallic-grey', 'aroma-smarto-metallic-grey']),
    ('aroma-smarto-plate-carbon-black', (679, 502, 901, 621), ['smarto-carbon-black', 'aroma-smarto-carbon-black']),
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

# A 1179 is 16M; standard practice in catalogue is using 18M / 12M plate image
img_18m = Image.open('product-images/aroma-smarto-a1180.webp')
img_18m.save('product-images/aroma-smarto-a1179.webp', 'WEBP', quality=98, method=6)
img_18m.save('product-images/smarto-a1179.webp', 'WEBP', quality=98, method=6)
img_18m.save('product-images/a1179.webp', 'WEBP', quality=98, method=6)
processed_files.append(('product-images/aroma-smarto-a1179.webp', os.path.getsize('product-images/aroma-smarto-a1179.webp')))

print(f"Successfully processed {len(processed_files)} crystal-clear WebP product images.")
for path, sz in processed_files[:15]:
    print(f"  {path}: {sz} bytes")
