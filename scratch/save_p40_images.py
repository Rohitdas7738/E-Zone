import numpy as np
from PIL import Image
import os

img_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790258318275.jpg'
im = Image.open(img_path)
arr = np.array(im)

# Mask out text 2810 strictly within its text boundary so blue cap and plug remain 100% intact
arr[657:676, 255:310] = 255

# Exact bounding boxes above labels with complete product and shadow preserved
boxes = {
    '2802': (35, 25, 281, 184),
    '2804': (315, 10, 455, 184),
    '2805': (495, 5, 705, 184),
    '2806': (740, 10, 975, 184),
    
    '2808': (63, 235, 205, 421),
    '2809': (285, 230, 445, 421),
    '2808A': (555, 230, 705, 421),
    '2809A': (775, 230, 935, 421),
    
    '2810': (115, 490, 458, 678),
    '2812': (625, 495, 802, 674),
    
    '2815': (30, 745, 168, 890),
    '2818': (200, 745, 490, 890),
    '2819': (525, 755, 668, 890),
    '2823': (705, 760, 980, 890)
}

processed_images = {}

for name, (x1, y1, x2, y2) in boxes.items():
    sub = arr[y1:y2, x1:x2].copy()
    
    # Tight bounding box of non-white pixels (< 248)
    nw = np.where(np.any(sub < 248, axis=2))
    ty1, ty2 = np.min(nw[0]), np.max(nw[0]) + 1
    tx1, tx2 = np.min(nw[1]), np.max(nw[1]) + 1
    
    tight = sub[ty1:ty2, tx1:tx2]
    crop_im = Image.fromarray(tight)
    
    # Resize to fit within 520x520 on a 600x600 canvas
    cw, ch = crop_im.size
    scale = min(520.0 / cw, 520.0 / ch)
    new_w = int(round(cw * scale))
    new_h = int(round(ch * scale))
    resized = crop_im.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Place on 600x600 pure white canvas
    canvas = Image.new('RGB', (600, 600), (255, 255, 255))
    offset_x = (600 - new_w) // 2
    offset_y = (600 - new_h) // 2
    canvas.paste(resized, (offset_x, offset_y))
    
    processed_images[name] = canvas
    print(f'Processed {name}: {cw}x{ch} -> {new_w}x{new_h} on 600x600 canvas')

out_dir = 'product-images'
os.makedirs(out_dir, exist_ok=True)

# Mapping to canonical image filenames in product-images/
file_mappings = {
    # Section 1
    'aroma-acbox-2802.webp': '2802',
    
    # Section 2
    'aroma-db-heavy-2804.webp': '2804',
    'aroma-db-heavy-2805.webp': '2805',
    'aroma-db-heavy-2806.webp': '2806',
    'aroma-db-heavy-2807.webp': '2806', # 16x18 Way uses 10x12 render
    
    # Section 3
    'aroma-db-enclosure-2808.webp': '2808',
    'aroma-db-enclosure-2809.webp': '2809',
    'aroma-db-silverfoil-2808a.webp': '2808A',
    'aroma-db-silverfoil-2809a.webp': '2809A',
    
    # Section 4
    'aroma-acmetal-2810.webp': '2810',
    'aroma-mcbmetal-2811.webp': '2812', # 1 Way uses 2 Way render
    'aroma-mcbmetal-2812.webp': '2812',
    'aroma-mcbmetal-2813.webp': '2812', # 3 Way uses 2 Way render
    'aroma-mcbmetal-2814.webp': '2812', # 4 Way uses 2 Way render
    
    # Section 5
    'aroma-spn-singledoor-2815.webp': '2815',
    'aroma-spn-singledoor-2816.webp': '2815', # 6 Way uses 4 Way render
    'aroma-spn-singledoor-2817.webp': '2818', # 8 Way uses 10 Way render
    'aroma-spn-singledoor-2818.webp': '2818',
    'aroma-spn-singledoor-2819.webp': '2818', # 12 Way uses 10 Way render
    'aroma-spn-singledoor-2820.webp': '2818', # 16 Way uses 10 Way render
    
    # Section 6
    'aroma-spn-doubledoor-2821.webp': '2819', # 4 Way uses 2819 compact render
    'aroma-spn-doubledoor-2822.webp': '2819', # 6 Way uses 2819 compact render
    'aroma-spn-doubledoor-2823.webp': '2823',
    'aroma-spn-doubledoor-2824.webp': '2823', # 10 Way uses 2823 horizontal render
    'aroma-spn-doubledoor-2825.webp': '2823', # 12 Way uses 2823 horizontal render
    'aroma-spn-doubledoor-2826.webp': '2823'  # 16 Way uses 2823 horizontal render
}

for filename, source_key in file_mappings.items():
    filepath = os.path.join(out_dir, filename)
    img = processed_images[source_key]
    img.save(filepath, 'WEBP', quality=95)
    print(f'Saved {filepath} from {source_key} ({os.path.getsize(filepath)} bytes)')

print('\nAll 26 Page 40 product images saved successfully!')
