import os
import numpy as np
from PIL import Image

output_dir = 'product-images'
os.makedirs(output_dir, exist_ok=True)

def process_and_save(img, bbox, filename_base, aliases=[]):
    """
    Crops bbox from img, blends edges to pure white,
    centers onto 600x600 canvas with 48px padding, and saves as WebP.
    """
    crop = img.crop(bbox)
    
    # Convert to RGBA
    if crop.mode != 'RGBA':
        crop = crop.convert('RGBA')
    
    arr = np.array(crop)
    # Blend pixels close to white (>240) to pure white (255, 255, 255, 255)
    r, g, b, a = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]
    diff = np.maximum(np.maximum(255 - r, 255 - g), 255 - b)
    
    is_bg = diff < 12
    arr[is_bg, 0] = 255
    arr[is_bg, 1] = 255
    arr[is_bg, 2] = 255
    arr[is_bg, 3] = 255
    
    crop = Image.fromarray(arr, 'RGBA')
    
    max_w, max_h = 504, 504
    w, h = crop.size
    scale = min(max_w / w, max_h / h, 1.5)
    new_w = int(w * scale)
    new_h = int(h * scale)
    resized = crop.resize((new_w, new_h), Image.LANCZOS)
    
    canvas = Image.new('RGB', (600, 600), (255, 255, 255))
    paste_x = (600 - new_w) // 2
    paste_y = (600 - new_h) // 2
    
    canvas.paste(resized.convert('RGB'), (paste_x, paste_y), mask=resized.split()[3])
    
    main_path = os.path.join(output_dir, f'{filename_base}.webp')
    canvas.save(main_path, 'WEBP', quality=95, method=6)
    print(f'Saved: {main_path} ({canvas.size})')
    
    for alias in aliases:
        alias_path = os.path.join(output_dir, f'{alias}.webp')
        canvas.save(alias_path, 'WEBP', quality=95, method=6)
        print(f'  Alias: {alias_path}')

# Page 27 Image 2
p27_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790188487777.jpg'
im_p27 = Image.open(p27_path).convert('RGB')

items = [
    # Row 1: Smile 6A Switches / Indicator
    ('2501', (105, 16, 207, 207)),
    ('2502', (265, 16, 366, 207)),
    ('2503', (424, 16, 525, 207)),
    ('2504', (583, 16, 684, 207)),
    # Row 2: Fine 6A Switches / Indicator / Sockets
    ('2505', (52, 258, 151, 443)),
    ('2506', (205, 258, 304, 443)),
    ('2507', (355, 258, 455, 443)),
    ('2508', (506, 258, 604, 443)),
    ('2509A', (655, 258, 764, 443)),
    ('2510', (825, 258, 919, 443)),
    # Row 3: Flush Dimmers & Regulators
    ('2511', (106, 504, 227, 689)),
    ('2512', (301, 503, 448, 690)),
    ('2513', (522, 503, 666, 689)),
    ('2514', (735, 503, 868, 689)),
    # Row 4: Knob Ring Dimmers & Regulators
    ('2511A', (106, 744, 218, 934)),
    ('2512A', (299, 744, 442, 934)),
    ('2513A', (520, 744, 658, 934)),
    ('2514A', (735, 743, 869, 934)),
]

for code, bbox in items:
    clean_code = code.lower()
    process_and_save(im_p27, bbox, f'aroma-aero-{clean_code}', [
        f'aero-{clean_code}',
        clean_code,
        f'aroma-aero-{code}',
        code
    ])

print('PAGE 27 ALL 18 IMAGES PROCESSED SUCCESSFULLY!')
