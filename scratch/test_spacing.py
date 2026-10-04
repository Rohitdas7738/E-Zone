from PIL import Image, ImageDraw, ImageFont
import numpy as np

c = Image.open('scratch/crop_25mtr.png').convert('RGB')
arr = np.array(c)

# Clean out x=20..59, y=8..42
for y in range(8, 42):
    base_color = arr[y, 18]
    for x in range(20, 60):
        arr[y, x] = base_color

im_clean = Image.fromarray(arr)
draw = ImageDraw.Draw(im_clean)
font = ImageFont.truetype(r'C:/Windows/Fonts/arialbd.ttf', 29)

# Draw '50' at x=23, y=9
draw.text((23, 9), "50", font=font, fill=(255, 255, 255))
im_clean.save('scratch/test_50_spacing.png')
print("Saved scratch/test_50_spacing.png")
