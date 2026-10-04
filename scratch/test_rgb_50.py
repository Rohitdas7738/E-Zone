import os
from PIL import Image, ImageDraw, ImageFont
import numpy as np

src_path = r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded/media_1791132528617.jpg'
im = Image.open(src_path).convert('RGB')
arr = np.array(im)

# In full image coordinates:
# Let's inspect the text "25" in media_1791132528617.jpg
# In crop_rgb_25m.png, crop was taken from (80, 440, 240, 490)
# Inside crop: x=20..60, y=8..42 -> full image: x=100..140, y=448..482
for y in range(448, 484):
    base_color = arr[y, 98]
    for x in range(101, 142):
        arr[y, x] = base_color

im_clean = Image.fromarray(arr)
draw = ImageDraw.Draw(im_clean)
font = ImageFont.truetype(r'C:/Windows/Fonts/arialbd.ttf', 29)

# Draw '50' at x=103, y=449
draw.text((103, 449), "50", font=font, fill=(255, 255, 255))
im_clean.save('scratch/test_rgb_50m.webp', 'WEBP', quality=95, method=6)
print("Saved scratch/test_rgb_50m.webp")
