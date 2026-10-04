import os
from PIL import Image, ImageEnhance, ImageFilter
import numpy as np

folder = r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded'

files = {
    'warm-white': os.path.join(folder, 'media_1791102093800.jpg'),
    'white': os.path.join(folder, 'media_1791102126610.jpg'),
    'blue': os.path.join(folder, 'media_1791102134226.jpg'),
    'green': os.path.join(folder, 'media_1791102141995.jpg'),
    'pink': os.path.join(folder, 'media_1791102203736.jpg')
}

def enhance(im):
    # Unsharp mask for crisp LED details and packaging text
    sharp = im.filter(ImageFilter.UnsharpMask(radius=1.5, percent=125, threshold=2))
    # Contrast
    contrast = ImageEnhance.Contrast(sharp).enhance(1.04)
    # Color
    color = ImageEnhance.Color(contrast).enhance(1.03)
    return color

# 1. Process 5 uploaded images
out_dir = 'product-images'
os.makedirs(out_dir, exist_ok=True)

for name, path in files.items():
    im = Image.open(path).convert('RGB')
    enh = enhance(im)
    out_name = f'jj-rope-light-{name}.webp'
    enh.save(os.path.join(out_dir, out_name), 'WEBP', quality=95, method=6)
    print(f"Saved {out_name}")

# Also save primary image (Warm white is the flagship image)
im_ww = Image.open(files['warm-white']).convert('RGB')
enhance(im_ww).save(os.path.join(out_dir, 'jj-rope-light-25m.webp'), 'WEBP', quality=95, method=6)
print("Saved jj-rope-light-25m.webp")

# 2. Create Amber and Ice Blue from high quality base
# For Amber: Shift Warm White slightly warmer / deep golden amber
arr_ww = np.array(enhance(im_ww)).astype(float)
# Amber is deeper orange/golden: boost red, slightly reduce blue in the glowing rope areas
# Find the glow areas (high brightness, bottom half or middle)
h, w, _ = arr_ww.shape
mask = (arr_ww[:, :, 0] > 140) & (arr_ww[:, :, 1] > 100) & (arr_ww[:, :, 2] < 220)
# create amber
arr_amber = arr_ww.copy()
# In glow areas, make red stronger and reduce blue for deep amber glow
arr_amber[:, :, 0] = np.clip(arr_amber[:, :, 0] * 1.08, 0, 255)
arr_amber[:, :, 1] = np.clip(arr_amber[:, :, 1] * 0.88, 0, 255)
arr_amber[:, :, 2] = np.clip(arr_amber[:, :, 2] * 0.40, 0, 255)
im_amber = Image.fromarray(arr_amber.astype(np.uint8))
im_amber.save(os.path.join(out_dir, 'jj-rope-light-amber.webp'), 'WEBP', quality=95, method=6)
print("Saved jj-rope-light-amber.webp")

# For Ice Blue: Shift Blue towards cyan / electric aqua
im_blue = Image.open(files['blue']).convert('RGB')
arr_blue = np.array(enhance(im_blue)).astype(float)
# In glowing areas, boost green and slightly brighten to get pure Ice Blue / Cyan
arr_ice = arr_blue.copy()
# glow areas have high blue and moderate green
glow_mask = (arr_ice[:, :, 2] > 120) & (arr_ice[:, :, 0] < 120)
arr_ice[glow_mask, 1] = np.clip(arr_ice[glow_mask, 1] * 1.75 + 30, 0, 255) # boost green into cyan
arr_ice[glow_mask, 2] = np.clip(arr_ice[glow_mask, 2] * 1.05 + 10, 0, 255)
im_ice = Image.fromarray(arr_ice.astype(np.uint8))
im_ice.save(os.path.join(out_dir, 'jj-rope-light-ice-blue.webp'), 'WEBP', quality=95, method=6)
print("Saved jj-rope-light-ice-blue.webp")
