import os
from PIL import Image
import numpy as np

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790234559121.jpg'
img = Image.open(src_path).convert('RGB')

bboxes = {
    '2620': (50, 10, 240, 154),
    '2621': (245, 10, 415, 154),
    '2622': (420, 10, 585, 154),
    '2623': (610, 10, 850, 154),
    '2624': (70, 190, 215, 358),
    '2625': (240, 190, 385, 358),
    '2626': (415, 190, 560, 358),
    '2627': (590, 190, 735, 358),
    '2628': (765, 190, 915, 358),
    '2628A': (90, 415, 245, 566),
    '2629': (285, 415, 485, 566),
    '2630': (520, 415, 675, 566),
    '2631': (720, 415, 850, 566),
    '2632': (5, 630, 200, 758),
    '2635': (200, 630, 365, 757),
    '2636': (370, 630, 560, 768),
    '2638': (565, 630, 740, 770),
    '2641': (745, 630, 960, 773),
    '2647': (80, 820, 460, 887),
    '2650': (490, 820, 905, 896),
}

target_names = {
    '2620': ['aroma-plate-2620.webp', 'aroma-aero-2620.webp'],
    '2621': ['aroma-plate-2621.webp', 'aroma-aero-2621.webp'],
    '2622': ['aroma-plate-2622.webp', 'aroma-aero-2622.webp'],
    '2623': ['aroma-tape-2623.webp', 'aroma-aero-2623.webp'],
    '2624': ['aroma-bell-2624.webp', 'aroma-aero-2624.webp'],
    '2625': ['aroma-bell-2625.webp', 'aroma-aero-2625.webp'],
    '2626': ['aroma-bell-2626.webp', 'aroma-aero-2626.webp'],
    '2627': ['aroma-bell-2627.webp', 'aroma-aero-2627.webp'],
    '2628': ['aroma-bell-2628.webp', 'aroma-aero-2628.webp'],
    '2628A': ['aroma-bell-2628a.webp', 'aroma-aero-2628a.webp'],
    '2629': ['aroma-bell-2629.webp', 'aroma-aero-2629.webp'],
    '2630': ['aroma-bell-2630.webp', 'aroma-aero-2630.webp'],
    '2631': ['aroma-bell-2631.webp', 'aroma-aero-2631.webp'],
    '2632': ['aroma-flex-2632.webp', 'aroma-aero-2632.webp', 'aroma-aero-2633.webp', 'aroma-aero-2634.webp'],
    '2635': ['aroma-flex-2635.webp', 'aroma-aero-2635.webp'],
    '2636': ['aroma-flex-2636.webp', 'aroma-aero-2636.webp', 'aroma-aero-2637.webp'],
    '2638': ['aroma-flex-2638.webp', 'aroma-aero-2638.webp', 'aroma-aero-2639.webp', 'aroma-aero-2640.webp'],
    '2641': ['aroma-flex-2641.webp', 'aroma-aero-2641.webp', 'aroma-aero-2642.webp', 'aroma-aero-2643.webp'],
    '2647': ['aroma-strip-2647.webp', 'aroma-aero-2647.webp', 'aroma-aero-2648.webp', 'aroma-aero-2649.webp'],
    '2650': ['aroma-strip-2650.webp', 'aroma-aero-2650.webp', 'aroma-aero-2651.webp', 'aroma-aero-2652.webp'],
}

os.makedirs('product-images', exist_ok=True)

for code, (x1, y1, x2, y2) in bboxes.items():
    crop = img.crop((x1, y1, x2, y2))
    
    # Clean non-white trim
    crop_gray = np.array(crop.convert('L'))
    mask = crop_gray < 250
    rows = np.any(mask, axis=1)
    cols = np.any(mask, axis=0)
    if np.any(rows) and np.any(cols):
        ymin, ymax = np.where(rows)[0][[0, -1]]
        xmin, xmax = np.where(cols)[0][[0, -1]]
        xmin = max(0, xmin - 2)
        ymin = max(0, ymin - 2)
        xmax = min(crop.width, xmax + 3)
        ymax = min(crop.height, ymax + 3)
        crop = crop.crop((xmin, ymin, xmax, ymax))
    
    # Scale into 600x600 canvas with padding
    canvas_size = 600
    max_side = 520
    w, h = crop.size
    scale = min(max_side / w, max_side / h)
    new_w = int(round(w * scale))
    new_h = int(round(h * scale))
    
    resized = crop.resize((new_w, new_h), Image.Resampling.LANCZOS)
    canvas = Image.new('RGB', (canvas_size, canvas_size), (255, 255, 255))
    offset_x = (canvas_size - new_w) // 2
    offset_y = (canvas_size - new_h) // 2
    canvas.paste(resized, (offset_x, offset_y))
    
    for filename in target_names[code]:
        out_path = os.path.join('product-images', filename)
        canvas.save(out_path, 'WEBP', quality=92)
        print(f'Saved {out_path} ({canvas.size})')

print('\nAll 20 Page 34 image sets successfully processed and saved!')
