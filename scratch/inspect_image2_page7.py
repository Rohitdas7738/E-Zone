from PIL import Image
import numpy as np

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789542899757.png'
img = Image.open(src_path)
arr = np.array(img.convert('RGB'))

non_white = np.any(arr < 240, axis=2)
row_counts = np.sum(non_white, axis=1)

print(f"Image 2 size: {img.size}")
print("Row profile (every 20px):")
for y in range(0, img.height, 20):
    print(f"y={y:3d}: {row_counts[y]}")
