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
    
    # Where diff < 15, smoothly interpolate alpha or make background pure white
    is_bg = diff < 12
    arr[is_bg, 0] = 255
    arr[is_bg, 1] = 255
    arr[is_bg, 2] = 255
    arr[is_bg, 3] = 255
    
    crop = Image.fromarray(arr, 'RGBA')
    
    # Calculate scale to fit inside 504x504 (600 - 48*2)
    max_w, max_h = 504, 504
    w, h = crop.size
    scale = min(max_w / w, max_h / h, 1.5) # allow slight upscale if needed or 1:1
    new_w = int(w * scale)
    new_h = int(h * scale)
    resized = crop.resize((new_w, new_h), Image.LANCZOS)
    
    # Create 600x600 pure white canvas
    canvas = Image.new('RGB', (600, 600), (255, 255, 255))
    paste_x = (600 - new_w) // 2
    paste_y = (600 - new_h) // 2
    
    # Paste using alpha
    canvas.paste(resized.convert('RGB'), (paste_x, paste_y), mask=resized.split()[3])
    
    # Save main file
    main_path = os.path.join(output_dir, f'{filename_base}.webp')
    canvas.save(main_path, 'WEBP', quality=95, method=6)
    print(f'Saved: {main_path} ({canvas.size})')
    
    # Save aliases
    for alias in aliases:
        alias_path = os.path.join(output_dir, f'{alias}.webp')
        canvas.save(alias_path, 'WEBP', quality=95, method=6)
        print(f'  Alias: {alias_path}')

# ============================================================
# 1. PAGE 23: BOXES (Open Surface Box, PVC Box, Metal Box)
# ============================================================
p23_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790187425798.png'
im_p23 = Image.open(p23_path).convert('RGB')

# Box 1: A 1263 (Modular Open Surface Box White)
box1_bbox = (121, 26, 467, 287)
process_and_save(im_p23, box1_bbox, 'aroma-box-open-surface-white', [
    'aroma-box-a1262', 'aroma-box-a1263', 'aroma-box-a1264', 'aroma-box-a1265',
    'aroma-box-a1266', 'aroma-box-a1267', 'aroma-box-a1268', 'aroma-box-a1269', 'aroma-box-a1270',
    'a1262', 'a1263', 'a1264', 'a1265', 'a1266', 'a1267', 'a1268', 'a1269', 'a1270'
])

# Box 2: A 1272 (Concealed PVC Box Orange)
box2_bbox = (574, 36, 863, 294)
process_and_save(im_p23, box2_bbox, 'aroma-box-concealed-pvc-orange', [
    'aroma-box-a1271', 'aroma-box-a1272', 'aroma-box-a1273', 'aroma-box-a1274',
    'aroma-box-a1275', 'aroma-box-a1276', 'aroma-box-a1277', 'aroma-box-a1278',
    'a1271', 'a1272', 'a1273', 'a1274', 'a1275', 'a1276', 'a1277', 'a1278'
])

# Box 3: A 1281 (Concealed Metal GI Box)
box3_bbox = (128, 355, 467, 618)
process_and_save(im_p23, box3_bbox, 'aroma-box-concealed-metal-gi', [
    'aroma-box-a1280', 'aroma-box-a1281', 'aroma-box-a1282', 'aroma-box-a1283',
    'aroma-box-a1284', 'aroma-box-a1285', 'aroma-box-a1286', 'aroma-box-a1287', 'aroma-box-a1288',
    'a1280', 'a1281', 'a1282', 'a1283', 'a1284', 'a1285', 'a1286', 'a1287', 'a1288'
])

# ============================================================
# 2. PAGE 25: AEON PC SERIES (2401..2430)
# ============================================================
p25_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790188248088.jpg'
im_p25 = Image.open(p25_path).convert('RGB')

p25_items = [
    ('2401', (151, 16, 245, 194)),
    ('2402', (337, 15, 430, 193)),
    ('2403', (522, 15, 615, 193)),
    ('2404', (712, 15, 807, 193)),
    ('2409', (232, 231, 335, 393)),
    ('2410', (434, 231, 535, 394)),
    ('2411', (625, 231, 720, 393)),
    ('2415', (96, 427, 201, 578)),
    ('2416', (298, 426, 438, 577)),
    ('2417', (518, 426, 640, 577)),
    ('2418', (729, 426, 875, 577)),
    ('2425', (185, 620, 307, 785)),
    ('2426', (421, 620, 544, 785)),
    ('2427', (631, 620, 765, 785)),
    ('2430', (377, 825, 578, 972)),
]

for code, bbox in p25_items:
    process_and_save(im_p25, bbox, f'aroma-aeon-{code}', [f'aeon-{code}', code])

# ============================================================
# 3. PAGE 26: AEON PC SERIES (2431..2440)
# ============================================================
p26_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790188372246.png'
im_p26 = Image.open(p26_path).convert('RGB')

p26_items = [
    ('2431', (19, 30, 212, 176)),
    ('2432', (245, 30, 438, 176)),
    ('2433', (466, 37, 705, 176)),
    ('2434', (737, 41, 995, 179)),
    ('2435', (31, 245, 227, 416)),
    ('2436', (267, 246, 460, 417)),
    ('2437', (564, 215, 699, 432)),
    ('2438', (810, 223, 930, 427)),
    ('2439', (154, 469, 214, 633)),
    ('2440', (313, 469, 420, 631)),
]

for code, bbox in p26_items:
    process_and_save(im_p26, bbox, f'aroma-aeon-{code}', [f'aeon-{code}', code])

print('ALL IMAGES PROCESSED SUCCESSFULLY!')
