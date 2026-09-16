from PIL import Image
import numpy as np

img = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789540787899.png')
arr = np.array(img.convert('RGB'))

for code, x1, x2 in [("A1129A", 182, 277), ("A1130A", 345, 437), ("A1131A", 502, 630), ("A1132A", 688, 814)]:
    sub = arr[625:660, x1:x2, :]
    non_white = np.any(sub < 240, axis=2)
    counts = np.sum(non_white, axis=1)
    print(f"\n{code} lines 625..660:")
    for i, c in enumerate(counts):
        y = 625 + i
        if c > 0:
            print(f"  y={y}: {c} non-white pixels")
