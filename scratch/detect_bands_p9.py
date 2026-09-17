from PIL import Image
import os

img_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789546427218.jpg'
im = Image.open(img_path)
w, h = im.size
print(f"Image size: {w} x {h}")

# Let's inspect the vertical distribution of non-white content
# Convert to grayscale
gray = im.convert('L')
# Compute row darkness: average darkness across columns
row_darkness = [sum(255 - gray.getpixel((x, y)) for x in range(w)) / w for y in range(h)]

# Find bands where row_darkness > threshold
threshold = 5.0
in_band = False
bands = []
start = 0
for y, d in enumerate(row_darkness):
    if d > threshold and not in_band:
        in_band = True
        start = y
    elif d <= threshold and in_band:
        in_band = False
        if y - start > 10:
            bands.append((start, y))
if in_band:
    bands.append((start, h))

print("Detected vertical content bands (y_start, y_end):")
for b in bands:
    print(f"  y = {b[0]} to {b[1]} (height: {b[1] - b[0]})")
