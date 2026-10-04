from PIL import Image, ImageDraw, ImageFont
import numpy as np

# Load crop
im = Image.open('scratch/crop_25mtr.png').convert('RGB')
draw = ImageDraw.Draw(im)

# Background color sampling around the text:
# x < 20 or y > 40
bg_color = (25, 23, 23)

# Clear the "25 MTR." area
# In crop_25mtr.png: x=20..159, y=8..40
# Let's inspect background color gradient:
arr = np.array(im)
bg_left = arr[25, 10]
bg_right = arr[25, 150]
print("BG Left:", bg_left, "BG Right:", bg_right)

# Test font Arial Bold
font = ImageFont.truetype(r'C:/Windows/Fonts/arialbd.ttf', 32)
bbox = font.getbbox("50 MTR.")
print("Render bbox 50 MTR.:", bbox)

# Create a clean patch with gradient
patch = Image.new('RGB', (140, 35), color=tuple(bg_left))
d_patch = ImageDraw.Draw(patch)
d_patch.text((0, 0), "50 MTR.", font=font, fill=(255, 255, 255))

# Paste onto crop
im.paste(patch, (25, 8))
im.save('scratch/test_50mtr_crop.png')
print("Saved scratch/test_50mtr_crop.png")
