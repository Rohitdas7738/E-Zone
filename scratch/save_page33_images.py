import os
from PIL import Image
import numpy as np

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790233262104.jpg'
img = Image.open(src_path).convert('RGB')

bboxes = {
    '2599': (15, 10, 160, 185),
    '2600': (170, 10, 320, 185),
    '2601': (330, 10, 485, 185),
    '2602': (495, 10, 665, 185),
    '2603': (675, 10, 815, 185),
    '2604': (825, 10, 965, 185),
    '2605': (25, 230, 175, 405),
    '2609': (200, 230, 390, 405),
    '2610': (415, 230, 595, 405),
    '2611': (630, 230, 785, 405),
    '2612': (40, 455, 200, 593),
    '2613': (235, 455, 395, 593),
    '2614': (415, 455, 570, 594),
    '2615': (595, 455, 740, 594),
    '2616': (60, 655, 190, 752),
    '2617': (250, 655, 375, 751),
    '2618': (40, 800, 175, 908),
    '2619': (245, 800, 375, 908),
}

target_names = {
    '2599': ['aroma-multi-2599.webp', 'aroma-aero-2599.webp'],
    '2600': ['aroma-multi-2600.webp', 'aroma-aero-2600.webp'],
    '2601': ['aroma-multi-2601.webp', 'aroma-aero-2601.webp'],
    '2602': ['aroma-multi-2602.webp', 'aroma-aero-2602.webp'],
    '2603': ['aroma-multi-2603.webp', 'aroma-aero-2603.webp'],
    '2604': ['aroma-multi-2604.webp', 'aroma-aero-2604.webp'],
    '2605': ['aroma-adaptor-2605.webp', 'aroma-aero-2605.webp'],
    '2609': ['aroma-adaptor-2609.webp', 'aroma-aero-2609.webp'],
    '2610': ['aroma-adaptor-2610.webp', 'aroma-aero-2610.webp'],
    '2611': ['aroma-adaptor-2611.webp', 'aroma-aero-2611.webp'],
    '2612': ['aroma-tester-2612.webp', 'aroma-aero-2612.webp'],
    '2613': ['aroma-tester-2613.webp', 'aroma-aero-2613.webp'],
    '2614': ['aroma-tester-2614.webp', 'aroma-aero-2614.webp'],
    '2615': ['aroma-tester-2615.webp', 'aroma-aero-2615.webp'],
    '2616': ['aroma-bedswitch-2616.webp', 'aroma-aero-2616.webp'],
    '2617': ['aroma-bedswitch-2617.webp', 'aroma-aero-2617.webp'],
    '2618': ['aroma-metalclad-2618.webp', 'aroma-aero-2618.webp'],
    '2619': ['aroma-metalclad-2619.webp', 'aroma-aero-2619.webp'],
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
        # Give a small 2px margin if available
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

print('\nAll 18 Page 33 images successfully processed and saved!')
