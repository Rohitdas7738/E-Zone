from PIL import Image
import numpy as np

img = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789540787899.png')
arr = np.array(img.convert('RGB'))

# Map codes to approx regions
items_def = [
    # Row 1
    ("A1117", 0, 140, 130, 250),
    ("A1118", 0, 140, 270, 390),
    ("A1119", 0, 140, 405, 525),
    ("A1121", 0, 140, 540, 665),
    ("A1122", 0, 140, 680, 810),
    # Row 2
    ("A1123", 185, 315, 40, 125),
    ("A1123A", 185, 315, 145, 240),
    ("A1124A", 185, 315, 265, 390),
    ("A1125", 185, 315, 410, 540),
    ("A1126", 185, 315, 560, 685),
    ("A1127A", 185, 315, 705, 835),
    ("A1128", 185, 315, 855, 980),
    # Row 3
    ("A1129", 350, 480, 180, 275),
    ("A1130", 350, 480, 340, 445),
    ("A1131", 350, 480, 500, 635),
    ("A1132", 350, 480, 680, 810),
    # Row 4
    ("A1129A", 510, 645, 175, 285),
    ("A1130A", 510, 645, 340, 445),
    ("A1131A", 510, 645, 495, 635),
    ("A1132A", 510, 645, 680, 820),
]

for code, y1, y2, x1, x2 in items_def:
    crop_arr = arr[y1:y2, x1:x2, :]
    non_white = np.any(crop_arr < 240, axis=2)
    # find tight bbox
    rows = np.where(np.any(non_white, axis=1))[0]
    cols = np.where(np.any(non_white, axis=0))[0]
    if len(rows) and len(cols):
        tight_y1 = y1 + rows[0]
        tight_y2 = y1 + rows[-1]
        tight_x1 = x1 + cols[0]
        tight_x2 = x1 + cols[-1]
        w = tight_x2 - tight_x1 + 1
        h = tight_y2 - tight_y1 + 1
        print(f"{code:7s}: bbox = ({tight_x1:3d}, {tight_y1:3d}, {tight_x2:3d}, {tight_y2:3d}) size=({w:3d}x{h:3d})")
