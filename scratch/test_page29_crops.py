import os
from PIL import Image
import numpy as np

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790226245328.jpg'
img = Image.open(src_path).convert('RGB')
arr = np.array(img)

# Exact bounding boxes for products in Image 2 (excluding the number labels)
# (code, search_y1, search_y2, search_x1, search_x2, label_y_start)
def get_tight_bbox(x1, y1, x2, y2, threshold=240):
    sub = arr[y1:y2+1, x1:x2+1, :]
    non_white = np.any(sub < threshold, axis=2)
    rows = np.where(np.any(non_white, axis=1))[0]
    cols = np.where(np.any(non_white, axis=0))[0]
    if len(rows) == 0 or len(cols) == 0:
        return None
    return (x1 + cols[0], y1 + rows[0], x1 + cols[-1], y1 + rows[-1])

items_ranges = [
    # Row 1 (labels around y=135-155)
    ('2531', 150, 5, 320, 130),
    ('2532', 330, 5, 520, 130),

    # Row 2 (labels around y=275-295)
    ('2533', 160, 145, 495, 270),
    ('2534', 510, 145, 810, 270),

    # Row 3 (labels around y=410-430)
    ('2535', 110, 290, 480, 405),
    ('2536', 500, 290, 890, 405),

    # Row 4 (label around y=530-545)
    ('2537', 250, 440, 590, 530),

    # Row 5 (label around y=655-675)
    ('2538', 300, 565, 690, 652),

    # Row 6 (labels around y=785-805)
    ('2539', 60, 710, 275, 782),
    ('2541', 320, 710, 470, 782),
    ('2542', 545, 695, 770, 782),
    ('2543', 780, 695, 955, 782),

    # Row 7 (labels around y=910-930)
    ('2551', 165, 810, 290, 908),
    ('2552', 295, 810, 505, 908),
    ('2553', 515, 810, 725, 908),
]

print("=== CALCULATING TIGHT BOUNDING BOXES ===")
bboxes = {}
for code, x1, y1, x2, y2 in items_ranges:
    bbox = get_tight_bbox(x1, y1, x2, y2)
    bx1, by1, bx2, by2 = bbox
    bw = bx2 - bx1 + 1
    bh = by2 - by1 + 1
    bboxes[code] = bbox
    print(f"Code {code:4s}: bbox=({bx1:3d}, {by1:3d}, {bx2:3d}, {by2:3d}) size={bw:3d}x{bh:3d}")

# Verify no text labels are in the bottom 4 pixels of any bbox
print("\n=== VERIFYING NO LABELS INSIDE CROPS ===")
for code, (bx1, by1, bx2, by2) in bboxes.items():
    bottom_slice = arr[by2-3:by2+1, bx1:bx2+1, :]
    dark_in_bottom = np.sum(np.all(bottom_slice < 50, axis=2))
    print(f"Code {code:4s}: dark text in bottom 4px = {dark_in_bottom}")
