from PIL import Image
import numpy as np

img = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789540787899.png')
arr = np.array(img.convert('RGB'))

checks = [
    ("Row 1 text", 135, 170, 134, 244),
    ("Row 2 text", 306, 345, 45, 117),
    ("Row 3 text", 475, 510, 188, 266),
    ("Row 4 text", 640, 680, 182, 277)
]

for name, y1, y2, x1, x2 in checks:
    sub = arr[y1:y2, x1:x2, :]
    non_white = np.any(sub < 240, axis=2)
    rows = np.where(np.any(non_white, axis=1))[0]
    if len(rows):
        print(f"{name}: text starts at y={y1 + rows[0]}")
    else:
        print(f"{name}: no text found in range")
