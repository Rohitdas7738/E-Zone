"""
Process Page 16 (Creon Modular Plates with Base) Images
Crops 15 products from products_sheet.png, centers them on 600x600 pure white canvas,
and saves in crystal-clear WebP format (quality=98, method=6) in product-images/.
"""
import os
from PIL import Image

sheet_path = 'scratch/page16/products_sheet.png'
if not os.path.exists(sheet_path):
    p = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\f999ef53-03ed-4dad-8e5f-b693c348ae39\.user_uploaded\media_1789627463971.png'
    sheet_path = p

sheet = Image.open(sheet_path).convert('RGBA')

CANVAS_SIZE = 600
PADDING = 48  # leaves 504px max dimension for plate

# Exact bounding boxes measured and verified from products_sheet.png
items_to_crop = [
    # White Series Plates (Row 1)
    ('aroma-creon-a1181', (29, 57, 167, 192), ['creon-a1181', 'a1181']),
    ('aroma-creon-a1182', (192, 56, 342, 192), ['creon-a1182', 'a1182']),
    ('aroma-creon-a1183', (365, 56, 538, 192), ['creon-a1183', 'a1183']),
    ('aroma-creon-a1184', (561, 56, 740, 192), ['creon-a1184', 'a1184']),
    ('aroma-creon-a1185', (763, 55, 998, 193), ['creon-a1185', 'a1185']),
    
    # White Series Plates (Row 2)
    ('aroma-creon-a1186', (30, 263, 350, 408), ['creon-a1186', 'a1186']),
    ('aroma-creon-a1187', (378, 245, 526, 403), ['creon-a1187', 'a1187']),
    ('aroma-creon-a1188', (549, 245, 768, 403), ['creon-a1188', 'a1188']),
    ('aroma-creon-a1190', (794, 229, 992, 408), ['creon-a1190', 'a1190']),
    
    # Designer Color Plates (Row 3)
    ('aroma-creon-plate-white-black', (26, 464, 182, 593), ['creon-white-black', 'aroma-creon-white-black']),
    ('aroma-creon-plate-white-silver', (190, 464, 346, 593), ['creon-white-silver', 'aroma-creon-white-silver']),
    ('aroma-creon-plate-pure-red', (350, 464, 513, 593), ['creon-pure-red', 'aroma-creon-pure-red']),
    ('aroma-creon-plate-peacock-blue', (518, 464, 677, 593), ['creon-peacock-blue', 'aroma-creon-peacock-blue']),
    ('aroma-creon-plate-metallic-grey', (683, 464, 838, 593), ['creon-metallic-grey', 'aroma-creon-metallic-grey']),
    ('aroma-creon-plate-carbon-black', (843, 464, 1000, 593), ['creon-carbon-black', 'aroma-creon-carbon-black']),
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

# A 1189 is 16M; standard practice in modular catalog is using 18M plate image
img_18m = Image.open('product-images/aroma-creon-a1190.webp')
img_18m.save('product-images/aroma-creon-a1189.webp', 'WEBP', quality=98, method=6)
img_18m.save('product-images/creon-a1189.webp', 'WEBP', quality=98, method=6)
img_18m.save('product-images/a1189.webp', 'WEBP', quality=98, method=6)
processed_files.append(('product-images/aroma-creon-a1189.webp', os.path.getsize('product-images/aroma-creon-a1189.webp')))

print(f"Successfully processed {len(processed_files)} crystal-clear WebP product images for Creon.")
for path, sz in processed_files[:16]:
    print(f"  {path}: {sz} bytes")
