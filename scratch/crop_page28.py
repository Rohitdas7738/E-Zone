import os
from PIL import Image
import numpy as np

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790222709771.png'
img = Image.open(src_path).convert('RGB')
arr = np.array(img)
h, w, _ = arr.shape

# Define rough search areas for each item (excluding label text)
# (code, y_min, y_max, x_min, x_max)
items = [
    # Row 1 (labels around y=145-175)
    ('2515', 5, 142, 140, 310),
    ('2516', 5, 142, 330, 500),
    ('2517', 5, 142, 510, 680),
    ('2518', 5, 142, 715, 840),

    # Row 2 (labels around y=305-335)
    ('2519', 165, 302, 30, 345),
    ('2520', 165, 302, 355, 545),
    ('2522', 165, 302, 555, 740),
    ('2524', 165, 302, 745, 965),

    # Row 3 (labels around y=465-495)
    ('2523', 330, 462, 50, 260),
    ('2525', 330, 462, 280, 500),
    ('2527', 330, 462, 545, 665),
    ('2528', 330, 462, 745, 885),

    # Row 4 (labels around y=645-675)
    ('2529', 500, 642, 345, 455),
    ('2530', 500, 642, 525, 655),
]

output_dir = 'product-images'
os.makedirs(output_dir, exist_ok=True)

results = []

for code, y1, y2, x1, x2 in items:
    sub = arr[y1:y2, x1:x2, :]
    # Non-white pixels (the background is white > 240)
    non_white = np.any(sub < 240, axis=2)
    rows = np.where(np.any(non_white, axis=1))[0]
    cols = np.where(np.any(non_white, axis=0))[0]
    
    if len(rows) == 0 or len(cols) == 0:
        print(f"ERROR: No object found for {code}")
        continue
        
    obj_y1 = y1 + rows[0]
    obj_y2 = y1 + rows[-1]
    obj_x1 = x1 + cols[0]
    obj_x2 = x1 + cols[-1]
    
    obj_w = obj_x2 - obj_x1 + 1
    obj_h = obj_y2 - obj_y1 + 1
    
    print(f"Code {code}: bbox=({obj_x1}, {obj_y1}, {obj_x2}, {obj_y2}) size={obj_w}x{obj_h}")
    results.append((code, obj_x1, obj_y1, obj_x2, obj_y2, obj_w, obj_h))

print(f"\nTotal detected items: {len(results)} / {len(items)}")
