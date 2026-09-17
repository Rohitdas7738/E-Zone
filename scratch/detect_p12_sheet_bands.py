from PIL import Image

path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789615108103.jpg'
im = Image.open(path)
w, h = im.size
print(f"Image size: {w}x{h}")

# Measure horizontal brightness/non-white distribution
row_dark = []
for y in range(h):
    dark = sum(1 for x in range(w) if sum(im.getpixel((x, y))[:3]) / 3 < 240)
    row_dark.append((y, dark))

# Find row bands
in_band = False
start_y = 0
bands = []
for y, count in row_dark:
    if count > 20 and not in_band:
        in_band = True
        start_y = y
    elif count <= 20 and in_band:
        in_band = False
        bands.append((start_y, y - 1))
if in_band:
    bands.append((start_y, h - 1))

print("Detected bands in Page 12 photo sheet:")
for b in bands:
    print(f"y: {b[0]} -> {b[1]} (height: {b[1]-b[0]+1})")
