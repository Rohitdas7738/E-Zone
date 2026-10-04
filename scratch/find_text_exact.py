from PIL import Image, ImageDraw, ImageFont
import numpy as np

c = Image.open('scratch/crop_25mtr.png').convert('RGB')
arr = np.array(c)

# Let's find white pixels only in y between 10 and 45
mask = (arr[10:45, :, 0] > 180) & (arr[10:45, :, 1] > 180) & (arr[10:45, :, 2] > 180)
y_indices, x_indices = np.where(mask)
y_min, y_max = y_indices.min() + 10, y_indices.max() + 10
x_min, x_max = x_indices.min(), x_indices.max()

print(f"25 MTR. true bounds: x=[{x_min}, {x_max}], y=[{y_min}, {y_max}], h={y_max - y_min + 1}, w={x_max - x_min + 1}")

# In crop_25mtr.png:
# crop was taken from (80, 440, 240, 490) in full image
# So in full image (1024, 682):
abs_x_min = 80 + x_min
abs_x_max = 80 + x_max
abs_y_min = 440 + y_min
abs_y_max = 440 + y_max

print(f"In full image: x=[{abs_x_min}, {abs_x_max}], y=[{abs_y_min}, {abs_y_max}]")

# Let's see the text "25" vs " MTR."
# Find gap between "25" and "MTR."
col_counts = mask.sum(axis=0)
print("Col white pixel counts:", col_counts[x_min:x_max+1])
