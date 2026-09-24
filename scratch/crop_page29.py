import os
from PIL import Image
import numpy as np

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790226245328.jpg'
img = Image.open(src_path).convert('RGB')
arr = np.array(img)
h, w, _ = arr.shape
print(f"Loaded Image 2: {w}x{h}")

# Define rough search areas for each item (excluding label text)
# (code, y_min, y_max, x_min, x_max)
items = [
    # Row 1 (labels around y=130-150)
    ('2531', 5, 130, 150, 320),
    ('2532', 5, 130, 330, 520),

    # Row 2 (labels around y=265-285)
    ('2533', 145, 268, 160, 495),
    ('2534', 145, 268, 510, 810),

    # Row 3 (labels around y=405-425)
    ('2535', 290, 405, 110, 480),
    ('2536', 290, 405, 500, 890),

    # Row 4 (label around y=530-545)
    ('2537', 440, 530, 250, 590),

    # Row 5 (label around y=650-670)
    ('2538', 565, 650, 300, 690),

    # Row 6 (labels around y=800-865)
    ('2539', 700, 795, 60, 275),
    ('2541', 700, 850, 320, 470),
    ('2542', 690, 850, 545, 770),
    ('2543', 690, 795, 780, 955),

    # Row 7 (labels around y=910-930)
    ('2551', 865, 910, 165, 285),
    ('2552', 860, 910, 295, 495),
    ('2553', 860, 910, 515, 715),
]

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
    
    print(f"Code {code:4s}: bbox=({obj_x1:3d}, {obj_y1:3d}, {obj_x2:3d}, {obj_y2:3d}) size={obj_w:3d}x{obj_h:3d}")
    results.append((code, obj_x1, obj_y1, obj_x2, obj_y2, obj_w, obj_h))

print(f"\nTotal detected items: {len(results)} / {len(items)}")
