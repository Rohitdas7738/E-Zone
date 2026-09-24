import numpy as np
from PIL import Image

img_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790239788975.jpg'
img = Image.open(img_path)
w, h = img.size
print(f"Image 2 dimensions: {w}x{h}")

# The layout is roughly:
# Top row: 2703 (left), 2709 (right)
# Bottom row: 2717 (left), 2725 (right)

# Let's do horizontal and vertical profile analysis to find boundaries
img_np = np.array(img)
# Near white is > 245
is_nonwhite = np.any(img_np < 240, axis=2)

# Row profiles:
row_counts = np.sum(is_nonwhite, axis=1)
# Find vertical split between top and bottom rows
# Look around middle h (around h*0.45 to h*0.55)
mid_y_range = range(int(h * 0.40), int(h * 0.60))
min_row = min(mid_y_range, key=lambda y: row_counts[y])
print(f"Row split near: y={min_row} (non-white count: {row_counts[min_row]})")

# Let's inspect the 4 quadrants:
# Quadrant 1: Top-Left (2703)
# Quadrant 2: Top-Right (2709)
# Quadrant 3: Bottom-Left (2717)
# Quadrant 4: Bottom-Right (2725)

# Save quadrants for visual inspection
top_left = img.crop((0, 0, int(w * 0.5), min_row))
top_right = img.crop((int(w * 0.5), 0, w, min_row))
bot_left = img.crop((0, min_row, int(w * 0.5), h))
bot_right = img.crop((int(w * 0.5), min_row, w, h))

top_left.save('scratch/test_mcb_2703_raw.png')
top_right.save('scratch/test_mcb_2709_raw.png')
bot_left.save('scratch/test_mcb_2717_raw.png')
bot_right.save('scratch/test_mcb_2725_raw.png')
print("Saved raw quadrant images in scratch/")
