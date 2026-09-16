import os
from PIL import Image, ImageEnhance

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789492774496.png'
im = Image.open(src_path).convert('RGBA')

os.makedirs('product-images', exist_ok=True)

# Function to crop, center in square canvas (480x480) with clean padding and mild contrast/sharpness boost
def create_product_webp(bbox, target_size=480, fit_ratio=0.84):
    cropped = im.crop(bbox)
    
    # Mild enhancement for catalog crispness
    rgb_part = cropped.convert('RGB')
    enhancer = ImageEnhance.Contrast(rgb_part)
    enhanced = enhancer.enhance(1.05)
    enhancer = ImageEnhance.Sharpness(enhanced)
    enhanced = enhancer.enhance(1.10)
    
    # Calculate scale to fit nicely
    max_dim = int(target_size * fit_ratio)
    w, h = enhanced.size
    scale = min(max_dim / w, max_dim / h)
    new_w = max(1, int(w * scale))
    new_h = max(1, int(h * scale))
    
    resized = enhanced.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    canvas = Image.new('RGB', (target_size, target_size), (255, 255, 255))
    offset_x = (target_size - new_w) // 2
    offset_y = (target_size - new_h) // 2
    
    canvas.paste(resized, (offset_x, offset_y))
    return canvas

# All 29 precise switch boxes (left, top, right, bottom)
switches_def = [
    # Row 1: Core Series (1M)
    {
        'code': 'A1001',
        'box': (23, 75, 103, 218),
        'targets': ['aroma-a1001.webp', 'a1001.webp', 'aroma-a1101-master.webp', 'aroma-a1101-solo.webp']
    },
    {
        'code': 'A1002',
        'box': (112, 74, 172, 216),
        'targets': ['aroma-a1002.webp', 'a1002.webp', 'aroma-a1102.webp']
    },
    {
        'code': 'A1003',
        'box': (187, 74, 250, 216),
        'targets': ['aroma-a1003.webp', 'a1003.webp', 'aroma-a1103.webp']
    },
    {
        'code': 'A1004',
        'box': (264, 74, 327, 216),
        'targets': ['aroma-a1004.webp', 'a1004.webp', 'aroma-a1104.webp', 'aroma-a1105.webp']
    },
    {
        'code': 'A1006',
        'box': (343, 74, 405, 216),
        'targets': ['aroma-a1006.webp', 'a1006.webp', 'aroma-a1107.webp']
    },
    {
        'code': 'A1007',
        'box': (420, 74, 484, 216),
        'targets': ['aroma-a1007.webp', 'a1007.webp', 'aroma-a1108.webp']
    },
    
    # Row 1: Trak Series (1M)
    {
        'code': 'T1001',
        'box': (523, 75, 611, 221),
        'targets': ['aroma-t1001.webp', 't1001.webp']
    },
    {
        'code': 'T1002',
        'box': (620, 74, 684, 222),
        'targets': ['aroma-t1002.webp', 't1002.webp']
    },
    {
        'code': 'T1003',
        'box': (698, 74, 763, 223),
        'targets': ['aroma-t1003.webp', 't1003.webp']
    },
    {
        'code': 'T1004',
        'box': (774, 74, 840, 223),
        'targets': ['aroma-t1004.webp', 't1004.webp']
    },
    {
        'code': 'T1006',
        'box': (850, 74, 915, 224),
        'targets': ['aroma-t1006.webp', 't1006.webp']
    },
    {
        'code': 'T1007',
        'box': (930, 74, 999, 225),
        'targets': ['aroma-t1007.webp', 't1007.webp']
    },
    
    # Row 2: Flat / Decent Series (1M)
    {
        'code': 'B1001',
        'box': (32, 274, 92, 417),
        'targets': ['aroma-b1001.webp', 'b1001.webp', 'aroma-b1101-decent.webp', 'aroma-b1101-rock.webp']
    },
    {
        'code': 'B1002',
        'box': (111, 274, 172, 417),
        'targets': ['aroma-b1002.webp', 'b1002.webp', 'aroma-b1102.webp']
    },
    {
        'code': 'B1004',
        'box': (190, 274, 251, 417),
        'targets': ['aroma-b1004.webp', 'b1004.webp', 'aroma-b1104.webp', 'aroma-b1105.webp']
    },
    {
        'code': 'B1005',
        'box': (272, 274, 333, 417),
        'targets': ['aroma-b1005.webp', 'b1005.webp', 'aroma-b1106.webp']
    },
    {
        'code': 'B1006',
        'box': (351, 274, 412, 417),
        'targets': ['aroma-b1006.webp', 'b1006.webp', 'aroma-b1107.webp']
    },
    {
        'code': 'B1007',
        'box': (431, 274, 493, 417),
        'targets': ['aroma-b1007.webp', 'b1007.webp', 'aroma-b1108.webp']
    },
    
    # Row 2: Chrome Series (1M)
    {
        'code': 'C1001',
        'box': (535, 271, 596, 418),
        'targets': ['aroma-c1001.webp', 'c1001.webp', 'aroma-c1101.webp', 'aroma-c1101-clean.webp']
    },
    {
        'code': 'C1002',
        'box': (634, 271, 695, 418),
        'targets': ['aroma-c1002.webp', 'c1002.webp', 'aroma-c1102.webp']
    },
    {
        'code': 'C1003',
        'box': (731, 271, 791, 418),
        'targets': ['aroma-c1003.webp', 'c1003.webp', 'aroma-c1103.webp']
    },
    {
        'code': 'C1004',
        'box': (823, 271, 885, 418),
        'targets': ['aroma-c1004.webp', 'c1004.webp', 'aroma-c1106.webp']
    },
    {
        'code': 'C1005',
        'box': (922, 271, 985, 418),
        'targets': ['aroma-c1005.webp', 'c1005.webp', 'aroma-c1107.webp']
    },
    
    # Row 3: 2M Switches (10A & 20A/32A)
    {
        'code': 'A-1015',
        'box': (25, 473, 146, 612),
        'targets': ['aroma-a1015.webp', 'aroma-a-1015.webp', 'a1015.webp', 'a-1015.webp', 'aroma-a1117.webp', 'aroma-b1114.webp', 'aroma-b1115.webp']
    },
    {
        'code': 'A-1016',
        'box': (193, 473, 312, 612),
        'targets': ['aroma-a1016.webp', 'aroma-a-1016.webp', 'a1016.webp', 'a-1016.webp']
    },
    {
        'code': 'A-1018',
        'box': (358, 473, 478, 612),
        'targets': ['aroma-a1018.webp', 'aroma-a-1018.webp', 'a1018.webp', 'a-1018.webp', 'aroma-a1118.webp', 'aroma-b1118.webp']
    },
    {
        'code': 'A-1019',
        'box': (522, 473, 643, 612),
        'targets': ['aroma-a1019.webp', 'aroma-a-1019.webp', 'a1019.webp', 'a-1019.webp', 'aroma-a1119.webp', 'aroma-b1119.webp']
    },
    {
        'code': 'A-1021',
        'box': (693, 473, 813, 612),
        'targets': ['aroma-a1021.webp', 'aroma-a-1021.webp', 'a1021.webp', 'a-1021.webp', 'aroma-a1121.webp', 'aroma-b1121.webp']
    },
    {
        'code': 'A-1022',
        'box': (868, 473, 989, 612),
        'targets': ['aroma-a1022.webp', 'aroma-a-1022.webp', 'a1022.webp', 'a-1022.webp', 'aroma-a1122.webp', 'aroma-b1122.webp']
    }
]

# Generate each individual switch image
for item in switches_def:
    code = item['code']
    box = item['box']
    out_img = create_product_webp(box)
    for filename in item['targets']:
        filepath = os.path.join('product-images', filename)
        out_img.save(filepath, 'WEBP', quality=95)
    print(f"Generated {code} -> {len(item['targets'])} files")

# Also generate companions for unpictured variants based on shared model bodies:
# A1005 (20A 1-Way plain) -> A1001 / B1005
img_a1005 = create_product_webp((23, 75, 103, 218))
for fn in ['aroma-a1005.webp', 'a1005.webp', 'aroma-a1106.webp']:
    img_a1005.save(os.path.join('product-images', fn), 'WEBP', quality=95)

# T1005 (Trak 20A 1-Way) -> T1001
img_t1005 = create_product_webp((523, 75, 611, 221))
for fn in ['aroma-t1005.webp', 't1005.webp']:
    img_t1005.save(os.path.join('product-images', fn), 'WEBP', quality=95)

# B1003 (Flat 10A Bell Push) -> B1004
img_b1003 = create_product_webp((190, 274, 251, 417))
for fn in ['aroma-b1003.webp', 'b1003.webp', 'aroma-b1103.webp']:
    img_b1003.save(os.path.join('product-images', fn), 'WEBP', quality=95)

# A-1017 (10A Bell Push 2M) -> A-1018
img_a1017 = create_product_webp((358, 473, 478, 612))
for fn in ['aroma-a1017.webp', 'aroma-a-1017.webp', 'a1017.webp', 'a-1017.webp']:
    img_a1017.save(os.path.join('product-images', fn), 'WEBP', quality=95)

# A-1020 (20A 2-Way 2M) -> A-1016
img_a1020 = create_product_webp((193, 473, 312, 612))
for fn in ['aroma-a1020.webp', 'aroma-a-1020.webp', 'a1020.webp', 'a-1020.webp', 'aroma-a1120.webp', 'aroma-b1120.webp']:
    img_a1020.save(os.path.join('product-images', fn), 'WEBP', quality=95)

# Hero Group Overviews (banners / showcase)
hero_crops = {
    'aroma-rocker-switches-1m.webp': (20, 72, 488, 222),
    'aroma-core-switches-1m.webp': (20, 72, 488, 222),
    'aroma-trak-switches-1m.webp': (520, 72, 1000, 226),
    'aroma-decent-switches-1m.webp': (28, 272, 496, 420),
    'aroma-flat-switches-1m.webp': (28, 272, 496, 420),
    'aroma-chrome-switches-1m.webp': (530, 270, 990, 420),
    'aroma-decent-switches-2m.webp': (20, 470, 992, 616),
    'aroma-sparkle-20a-switches-2m.webp': (518, 470, 992, 616),
    'aroma-sparkle-10a-switches-2m.webp': (20, 470, 482, 616),
}

for filename, box in hero_crops.items():
    cropped = im.crop(box)
    rgb_c = cropped.convert('RGB')
    enhancer = ImageEnhance.Contrast(rgb_c)
    enhanced = enhancer.enhance(1.05)
    enhancer = ImageEnhance.Sharpness(enhanced)
    enhanced = enhancer.enhance(1.08)
    enhanced.save(os.path.join('product-images', filename), 'WEBP', quality=95)
    print(f"Generated hero banner: {filename}")

print("\nSUCCESS: All switch product images processed and saved in WEBP format!")
