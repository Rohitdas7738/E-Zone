import os
from PIL import Image

src_img_path = r'product-images/aroma_plus_page_05_source.jpg'
im = Image.open(src_img_path)
width, height = im.size
print(f"Source image loaded: {width}x{height}")

os.makedirs('product-images', exist_ok=True)
os.makedirs('debug_crops', exist_ok=True)

# Precise coordinates for all switch images on Page 05
# Each crop is (left, top, right, bottom)
# Row 1 (Rocker 1M): Y ~ 95 to 195
# Row 2 (Rocker 20A/25A 1M): Y ~ 215 to 318
# Row 3 (Decent 1M): Y ~ 335 to 440
# Row 4 (Decent 20A 1M): Y ~ 460 to 563
# Row 5 (Namo 1M): Y ~ 583 to 686
# Row 6 (Chrome 1M): Y ~ 708 to 813
# Row 7 (Decent 2M): Y ~ 833 to 938

crops = {
    # Row 1: Rocker Switches 1M
    'aroma-a1101-master': (30, 95, 100, 195),
    'aroma-a1101-solo': (122, 95, 192, 195),
    'aroma-a1102': (215, 95, 285, 195),
    'aroma-a1104': (307, 95, 377, 195),
    'aroma-a1105': (400, 95, 470, 195),
    
    # Row 2: Rocker 20A./25A. Switches 1M
    'aroma-a1106': (30, 215, 100, 318),
    'aroma-a1107': (122, 215, 192, 318),
    'aroma-a1108': (215, 215, 285, 318),
    'aroma-a1109': (300, 212, 388, 318),
    'aroma-a1110': (400, 212, 488, 318),
    
    # Row 3: Decent Switches 1M
    'aroma-b1101-decent': (28, 336, 98, 439),
    'aroma-b1101-rock': (120, 336, 190, 439),
    'aroma-b1102': (212, 336, 282, 439),
    'aroma-b1104': (305, 336, 375, 439),
    'aroma-b1105': (397, 336, 467, 439),
    
    # Row 4: Decent 20A. Switches 1M
    'aroma-b1106': (25, 460, 96, 563),
    'aroma-b1107': (118, 460, 189, 563),
    'aroma-b1108': (211, 460, 281, 563),
    
    # Row 5: Namo Switches 1M
    'aroma-n1101': (12, 583, 98, 686),
    'aroma-n1102': (116, 583, 186, 686),
    'aroma-n1103': (210, 583, 280, 686),
    'aroma-n1106': (304, 583, 374, 686),
    'aroma-n1108': (398, 583, 468, 686),
    
    # Row 6: Chrome Switches 1M
    'aroma-c1101': (23, 708, 93, 813),
    'aroma-c1102': (116, 708, 186, 813),
    'aroma-c1103': (210, 708, 280, 813),
    'aroma-c1106': (303, 708, 373, 813),
    'aroma-c1107': (397, 708, 467, 813),
    
    # Row 7: Decent Switches 2M
    'aroma-b1114': (0, 833, 100, 938),
    'aroma-b1118': (117, 833, 237, 938),
    'aroma-b1121': (250, 833, 375, 938),
    'aroma-b1122': (390, 833, 510, 938),
}

# Also let's crop group/banner hero images for each series:
# 1. Rocker 1M Group
crops['aroma-rocker-switches-1m'] = (25, 90, 475, 200)
# 2. Rocker 20A/25A Group
crops['aroma-rocker-20-25a-switches-1m'] = (25, 210, 490, 320)
# 3. Decent 1M Group
crops['aroma-decent-switches-1m'] = (23, 332, 472, 442)
# 4. Decent 20A Group
crops['aroma-decent-20a-switches-1m'] = (20, 456, 286, 566)
# 5. Namo 1M Group
crops['aroma-namo-switches-1m'] = (10, 580, 472, 690)
# 6. Chrome 1M Group
crops['aroma-chrome-switches-1m'] = (20, 705, 472, 816)
# 7. Decent 2M Group
crops['aroma-decent-switches-2m'] = (0, 830, 510, 940)

for name, box in crops.items():
    cropped = im.crop(box)
    
    # Save as high quality WebP
    webp_path = f'product-images/{name}.webp'
    cropped.save(webp_path, 'WEBP', quality=95)
    print(f"Saved {webp_path} - size: {cropped.size}")

print("All crops generated successfully!")
