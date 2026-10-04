from PIL import Image, ImageDraw, ImageFont
import numpy as np

c = Image.open('scratch/crop_25mtr.png').convert('RGB')
arr = np.array(c)

# In crop_25mtr.png, '25' is from x=26 to x=56, y=10 to y=38
# Let's clone background: to the left of 26 (e.g. x=5..25), the background is smooth dark gradient.
# Let's fill x=26..58, y=8..40 with the background sampled from x=10..22 and below/above:
for y in range(8, 42):
    # smooth dark background
    base_color = arr[y, 20]
    for x in range(25, 59):
        arr[y, x] = base_color

im_clean = Image.fromarray(arr)
draw = ImageDraw.Draw(im_clean)
font = ImageFont.truetype(r'C:/Windows/Fonts/arialbd.ttf', 30)

# Draw '50' at x=27, y=8
draw.text((27, 8), "50", font=font, fill=(255, 255, 255))
im_clean.save('scratch/test_50_seamless.png')
print("Saved scratch/test_50_seamless.png")
