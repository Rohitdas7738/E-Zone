import os
from PIL import Image, ImageEnhance, ImageFilter
import numpy as np

# Load original warm white image
p_ww = r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded/media_1791102093800.jpg'
im_raw = Image.open(p_ww).convert('RGB')

# Enhance sharpness & contrast exactly like all other images
sharp = im_raw.filter(ImageFilter.UnsharpMask(radius=1.5, percent=125, threshold=2))
contrast = ImageEnhance.Contrast(sharp).enhance(1.04)
im_base = ImageEnhance.Color(contrast).enhance(1.03)

arr_rgb = np.array(im_base).astype(float) / 255.0

# Vectorized RGB to HSV
r, g, b = arr_rgb[:, :, 0], arr_rgb[:, :, 1], arr_rgb[:, :, 2]
maxc = np.maximum(np.maximum(r, g), b)
minc = np.minimum(np.minimum(r, g), b)
v = maxc
deltac = maxc - minc

s = np.zeros_like(v)
non_zero = maxc != 0
s[non_zero] = deltac[non_zero] / maxc[non_zero]

h = np.zeros_like(v)
idx = deltac != 0

r_eq = (maxc == r) & idx
g_eq = (maxc == g) & idx
b_eq = (maxc == b) & idx

h[r_eq] = 60.0 * (((g[r_eq] - b[r_eq]) / deltac[r_eq]) % 6.0)
h[g_eq] = 60.0 * (((b[g_eq] - r[g_eq]) / deltac[g_eq]) + 2.0)
h[b_eq] = 60.0 * (((r[b_eq] - g[b_eq]) / deltac[b_eq]) + 4.0)

# Target glowing rope light: Hue around 30..55, S > 0.12, V > 0.25
# Compute weight for smooth natural blend
hue_dist = np.abs(h - 40.0)
h_weight = np.clip(1.0 - hue_dist / 16.0, 0.0, 1.0)
s_weight = np.clip((s - 0.10) / 0.15, 0.0, 1.0)
v_weight = np.clip((v - 0.25) / 0.15, 0.0, 1.0)
glow_weight = h_weight * s_weight * v_weight

# Shift H towards Amber (~26.0 degrees, golden orange/amber glow)
h_new = h * (1.0 - glow_weight) + 26.0 * glow_weight
# Richer amber saturation
s_new = np.clip(s * (1.0 + 0.20 * glow_weight), 0.0, 1.0)
v_new = v

# Convert HSV back to RGB
c = v_new * s_new
x = c * (1.0 - np.abs((h_new / 60.0) % 2.0 - 1.0))
m = v_new - c

h_mod = (h_new / 60.0) % 6.0
r_out = np.zeros_like(h)
g_out = np.zeros_like(h)
b_out = np.zeros_like(h)

c0 = (0 <= h_mod) & (h_mod < 1)
r_out[c0] = c[c0]; g_out[c0] = x[c0]; b_out[c0] = 0

c1 = (1 <= h_mod) & (h_mod < 2)
r_out[c1] = x[c1]; g_out[c1] = c[c1]; b_out[c1] = 0

c2 = (2 <= h_mod) & (h_mod < 3)
r_out[c2] = 0; g_out[c2] = c[c2]; b_out[c2] = x[c2]

c3 = (3 <= h_mod) & (h_mod < 4)
r_out[c3] = 0; g_out[c3] = x[c3]; b_out[c3] = c[c3]

c4 = (4 <= h_mod) & (h_mod < 5)
r_out[c4] = x[c4]; g_out[c4] = 0; b_out[c4] = c[c4]

c5 = (5 <= h_mod) & (h_mod < 6)
r_out[c5] = c[c5]; g_out[c5] = 0; b_out[c5] = x[c5]

rgb_out = np.stack([r_out + m, g_out + m, b_out + m], axis=2)

# Strict protection: Ensure pure background and white table areas are bit-for-bit preserved
# Any area where original was white/neutral (deltac < 0.08 and v > 0.85) retains original RGB
neutral_mask = (deltac < 0.08) & (v > 0.85)
# Also red box protection (H < 15 or H > 330)
red_mask = (h < 15) | (h > 330)

preserve_mask = neutral_mask | red_mask
for ch in range(3):
    rgb_out[:, :, ch][preserve_mask] = arr_rgb[:, :, ch][preserve_mask]

final_arr = np.clip(rgb_out * 255.0, 0, 255).astype(np.uint8)
final_im = Image.fromarray(final_arr)

# Save to product-images/jj-rope-light-amber.webp
out_path = 'product-images/jj-rope-light-amber.webp'
final_im.save(out_path, 'WEBP', quality=95, method=6)
print(f"Saved {out_path} ({final_im.size}, {os.path.getsize(out_path)} bytes)")

# Verify background and rope pixels
arr_check = np.array(final_im)
print("New Amber top-right bg:", arr_check[50:150, 800:950].mean(axis=(0,1)))
print("New Amber bottom-left table:", arr_check[600:650, 100:200].mean(axis=(0,1)))
print("New Amber red box:", arr_check[100:200, 200:300].mean(axis=(0,1)))
print("New Amber rope light:", arr_check[500:600, 500:800].mean(axis=(0,1)))
