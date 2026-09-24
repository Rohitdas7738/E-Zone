import os
from PIL import Image
import numpy as np

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790231538846.jpg'
img = Image.open(src_path).convert('RGB')
arr = np.array(img.convert('L'))

bboxes = {
    '2583': (46, 80, 218, 212),
    '2584': (265, 55, 464, 210),
    '2585': (509, 58, 670, 218),
    '2586': (738, 32, 930, 218),
    '2587': (31, 272, 194, 444),
    '2588': (219, 254, 397, 444),
    '2591': (427, 321, 570, 468),
    '2592': (594, 277, 770, 467),
    '2593': (811, 277, 990, 466),
    '2594': (104, 510, 286, 673),
    '2595': (405, 510, 605, 675),
    '2596': (699, 510, 895, 677),
    '2597': (277, 710, 456, 885),
    '2598': (541, 710, 723, 885),
}

target_names = {
    '2583': ['aroma-rose-2583.webp', 'aroma-aero-2583.webp'],
    '2584': ['aroma-rose-2584.webp', 'aroma-aero-2584.webp'],
    '2585': ['aroma-plug-2585.webp', 'aroma-aero-2585.webp'],
    '2586': ['aroma-plug-2586.webp', 'aroma-aero-2586.webp'],
    '2587': ['aroma-plug-2587.webp', 'aroma-aero-2587.webp'],
    '2588': ['aroma-plug-2588.webp', 'aroma-aero-2588.webp'],
    '2591': ['aroma-multi-2591.webp', 'aroma-aero-2591.webp'],
    '2592': ['aroma-multi-2592.webp', 'aroma-aero-2592.webp'],
    '2593': ['aroma-multi-2593.webp', 'aroma-aero-2593.webp'],
    '2594': ['aroma-multi-2594.webp', 'aroma-aero-2594.webp'],
    '2595': ['aroma-multi-2595.webp', 'aroma-aero-2595.webp'],
    '2596': ['aroma-multi-2596.webp', 'aroma-aero-2596.webp'],
    '2597': ['aroma-multi-2597.webp', 'aroma-aero-2597.webp'],
    '2598': ['aroma-multi-2598.webp', 'aroma-aero-2598.webp'],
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

print('\nAll 14 Page 32 images successfully processed and saved!')
