from PIL import Image

path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789615162698.png'
im = Image.open(path)
w, h = im.size
print(f"Image dimensions: {w}x{h}, mode={im.mode}")

# Check row nonwhite count
row_nonwhite = []
for y in range(h):
    nonwhite = 0
    for x in range(w):
        r, g, b = im.getpixel((x, y))[:3]
        if r < 245 or g < 245 or b < 245:
            nonwhite += 1
    row_nonwhite.append((y, nonwhite))

in_content = False
start_y = 0
segments = []
for y, count in row_nonwhite:
    if count > 20 and not in_content:
        in_content = True
        start_y = y
    elif count <= 20 and in_content:
        in_content = False
        segments.append((start_y, y - 1))
if in_content:
    segments.append((start_y, h - 1))

print("Segments in media_1789615162698.png:")
for s in segments:
    print(f"y: {s[0]} -> {s[1]} (height: {s[1]-s[0]+1})")
