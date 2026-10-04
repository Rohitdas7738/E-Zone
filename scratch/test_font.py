from PIL import Image, ImageDraw, ImageFont
import os

font_path = r'C:/Windows/Fonts/arialbd.ttf'
print('Arial bold exists:', os.path.exists(font_path))

# Let's inspect the exact dimensions and position of '25 MTR.' in crop_25mtr.png
c = Image.open('scratch/crop_25mtr.png')
print('Crop size:', c.size)

# Find coordinates of white pixels (the text)
pixels = c.load()
min_x, min_y, max_x, max_y = c.size[0], c.size[1], 0, 0
for y in range(c.size[1]):
    for x in range(c.size[0]):
        r, g, b = pixels[x, y][:3]
        if r > 180 and g > 180 and b > 180: # white text
            if x < min_x: min_x = x
            if x > max_x: max_x = x
            if y < min_y: min_y = y
            if y > max_y: max_y = y

print(f"Text bounds within crop: ({min_x}, {min_y}) to ({max_x}, {max_y})")
print(f"Text width: {max_x - min_x + 1}, height: {max_y - min_y + 1}")
