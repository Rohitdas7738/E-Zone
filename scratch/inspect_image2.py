from PIL import Image
import numpy as np

img = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789540787899.png')
print("Image size:", img.size, "Mode:", img.mode)

# Let's inspect horizontal and vertical projection of non-white pixels to detect the rows and columns
arr = np.array(img.convert('RGB'))
# Background is nearly white (> 245 in R, G, B)
non_white = np.any(arr < 240, axis=2)

# Row-wise projection
row_counts = np.sum(non_white, axis=1)
print("Row non-white counts (samples every 20 lines):")
for y in range(0, img.height, 20):
    print(f"y={y:3d}: {row_counts[y]}")
