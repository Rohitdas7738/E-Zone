import os
from PIL import Image, ImageEnhance

src_img_path = r'product-images/aroma_plus_page_05_source.jpg'
im = Image.open(src_img_path).convert('RGB')
width, height = im.size
print(f"Source size: {width}x{height}")

os.makedirs('product-images', exist_ok=True)

# Define exact pixel boundaries for all switch images on Page 05
# Each box is (left, top, right, bottom)
crops_map = {
    # 1. Rocker 1M
    'aroma-a1101-master': (30, 95, 100, 195),
    'aroma-a1101-solo': (122, 95, 192, 195),
    'aroma-a1102': (215, 95, 285, 195),
    'aroma-a1103': (400, 95, 470, 195), # Bell push image
    'aroma-a1104': (307, 95, 377, 195),
    'aroma-a1105': (400, 95, 470, 195),
    
    # 2. Rocker 20A / 25A 1M
    'aroma-a1106': (30, 215, 100, 318),
    'aroma-a1107': (122, 215, 192, 318),
    'aroma-a1108': (215, 215, 285, 318),
    'aroma-a1109': (300, 210, 395, 318),
    'aroma-a1110': (398, 210, 495, 318),
    
    # 3. Decent 1M
    'aroma-b1101-decent': (28, 335, 98, 439),
    'aroma-b1101-rock': (120, 335, 190, 439),
    'aroma-b1102': (212, 335, 282, 439),
    'aroma-b1103': (397, 335, 467, 439), # Bell push image
    'aroma-b1104': (305, 335, 375, 439),
    'aroma-b1105': (397, 335, 467, 439),
    
    # 4. Decent 20A 1M
    'aroma-b1106': (25, 460, 96, 563),
    'aroma-b1107': (118, 460, 189, 563),
    'aroma-b1108': (211, 460, 281, 563),
    
    # 5. Namo 1M
    'aroma-n1101': (12, 582, 98, 686),
    'aroma-n1102': (116, 582, 186, 686),
    'aroma-n1103': (210, 582, 280, 686),
    'aroma-n1104': (398, 582, 468, 686), # Switch with ind
    'aroma-n1105': (210, 582, 280, 686), # Bell push with ind
    'aroma-n1106': (304, 582, 374, 686),
    'aroma-n1107': (304, 582, 374, 686), # 20A 2-way
    'aroma-n1108': (398, 582, 468, 686),
    
    # 6. Chrome 1M
    'aroma-c1101': (23, 708, 93, 813),
    'aroma-c1102': (116, 708, 186, 813),
    'aroma-c1103': (210, 708, 280, 813),
    'aroma-c1106': (303, 708, 373, 813),
    'aroma-c1107': (397, 708, 467, 813),
    
    # 7. Decent 2M
    'aroma-b1114': (0, 833, 102, 938),
    'aroma-b1115': (0, 833, 102, 938),
    'aroma-b1116': (117, 833, 237, 938),
    'aroma-b1117': (117, 833, 237, 938),
    'aroma-b1118': (117, 833, 237, 938),
    'aroma-b1119': (250, 833, 375, 938),
    'aroma-b1120': (250, 833, 375, 938),
    'aroma-b1121': (250, 833, 375, 938),
    'aroma-b1122': (390, 833, 510, 938),
}

# Hero group overviews
hero_map = {
    'aroma-rocker-switches-1m': (25, 90, 475, 200),
    'aroma-rocker-20-25a-switches-1m': (25, 210, 495, 320),
    'aroma-decent-switches-1m': (23, 332, 472, 442),
    'aroma-decent-20a-switches-1m': (20, 456, 286, 566),
    'aroma-namo-switches-1m': (10, 580, 472, 690),
    'aroma-chrome-switches-1m': (20, 705, 472, 816),
    'aroma-decent-switches-2m': (0, 830, 510, 940),
}

def enhance_and_save(img, filepath, target_sq_size=320):
    # Slightly enhance contrast and sharpness for crisp catalog rendering
    enhancer = ImageEnhance.Contrast(img)
    img_c = enhancer.enhance(1.06)
    enhancer = ImageEnhance.Sharpness(img_c)
    img_s = enhancer.enhance(1.15)
    
    # Create clean white square canvas for standard display
    w, h = img_s.size
    canvas = Image.new('RGB', (target_sq_size, target_sq_size), (255, 255, 255))
    
    max_w = int(target_sq_size * 0.84)
    max_h = int(target_sq_size * 0.90)
    
    resized = img_s.copy()
    resized.thumbnail((max_w, max_h), Image.Resampling.LANCZOS)
    
    offset_x = (target_sq_size - resized.width) // 2
    offset_y = (target_sq_size - resized.height) // 2
    canvas.paste(resized, (offset_x, offset_y))
    
    canvas.save(filepath, 'WEBP', quality=95)

# Generate individual switch cards
for name, box in crops_map.items():
    cropped = im.crop(box)
    enhance_and_save(cropped, f'product-images/{name}.webp')

# Generate hero group overviews
for name, box in hero_map.items():
    cropped = im.crop(box)
    enhancer = ImageEnhance.Contrast(cropped)
    c_img = enhancer.enhance(1.05)
    enhancer = ImageEnhance.Sharpness(c_img)
    s_img = enhancer.enhance(1.1)
    
    # Save hero overview
    s_img.save(f'product-images/{name}.webp', 'WEBP', quality=95)

print("All product images generated in WEBP with optimal sharpness!")
