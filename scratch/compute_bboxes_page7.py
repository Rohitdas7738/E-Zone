from PIL import Image
import numpy as np

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789542899757.png'
img = Image.open(src_path)
arr = np.array(img.convert('RGB'))

# Approximate regions (y1, y2, x1, x2)
items_def = [
    # Row 1 (1M Support Modules)
    ("A1133",  10, 149, 145, 230),
    ("A1134",  10, 149, 265, 355),
    ("A1134A", 10, 149, 385, 475),
    ("A1135",  10, 149, 505, 595),
    ("A1136",  10, 149, 625, 715),
    ("A1138A", 10, 149, 740, 835),
    # Row 2 (2M Modules, Buzzers, MCBs)
    ("A1139",  180, 318,  10,  95),
    ("A1141",  180, 318, 105, 245),
    ("A1142",  180, 318, 255, 365), # Also A1143
    ("A1144",  180, 318, 375, 495),
    ("A1145",  180, 318, 505, 595),
    ("A1147",  180, 318, 605, 760),
    ("A1148",  180, 318, 775, 875),
    ("A1149",  180, 318, 890, 1015),
    # Row 3 (Isolators, Foot Lights)
    ("A1149A", 360, 492,  15, 145),
    ("A1152",  360, 492, 170, 330),
    ("A1153",  360, 492, 350, 545),
    ("A1157",  360, 492, 560, 780),
    ("A1159",  360, 492, 795, 1015),
    # Row 4 (Modular Lamp Holders)
    ("A1160",  530, 643, 365, 480),
    ("A1161",  530, 643, 510, 645),
]

for code, y1, y2, x1, x2 in items_def:
    crop_arr = arr[y1:y2, x1:x2, :]
    non_white = np.any(crop_arr < 240, axis=2)
    rows = np.where(np.any(non_white, axis=1))[0]
    cols = np.where(np.any(non_white, axis=0))[0]
    if len(rows) and len(cols):
        tight_y1 = y1 + rows[0]
        tight_y2 = y1 + rows[-1]
        tight_x1 = x1 + cols[0]
        tight_x2 = x1 + cols[-1]
        w = tight_x2 - tight_x1 + 1
        h = tight_y2 - tight_y1 + 1
        print(f"{code:7s}: bbox = ({tight_x1:4d}, {tight_y1:4d}, {tight_x2:4d}, {tight_y2:4d}) size=({w:3d}x{h:3d})")
