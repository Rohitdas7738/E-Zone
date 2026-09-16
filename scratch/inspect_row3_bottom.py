from PIL import Image
import numpy as np

img = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789540787899.png')
arr = np.array(img.convert('RGB'))

for code, x1, x2 in [("A1129", 188, 266), ("A1130", 347, 438), ("A1131", 508, 628), ("A1132", 687, 803)]:
    sub = arr[460:490, x1:x2, :]
    non_white = np.any(sub < 240, axis=2)
    counts = np.sum(non_white, axis=1)
    print(f"\n{code} lines 460..490:")
    for i, c in enumerate(counts):
        y = 460 + i
        if c > 0:
            print(f"  y={y}: {c} non-white pixels")
