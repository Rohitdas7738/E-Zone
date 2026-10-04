import os
from PIL import Image, ImageEnhance, ImageFilter
import numpy as np

p_ww = r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded/media_1791102093800.jpg'
im_raw = Image.open(p_ww).convert('RGB')

# Enhancing base like original
sharp = im_raw.filter(ImageFilter.UnsharpMask(radius=1.5, percent=125, threshold=2))
contrast = ImageEnhance.Contrast(sharp).enhance(1.04)
im_base = ImageEnhance.Color(contrast).enhance(1.03)

arr = np.array(im_base).astype(float) / 255.0

# Convert RGB to HSV
# Using standard vectorized RGB to HSV
r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
maxc = np.maximum(np.maximum(r, g), b)
minc = np.minimum(np.minimum(r, g), b)
v = maxc
deltac = maxc - minc

s = np.zeros_like(v)
non_zero = maxc != 0
s[non_zero] = deltac[non_zero] / maxc[non_zero]

# Hue in degrees 0..360
h = np.zeros_like(v)
idx = deltac != 0

r_eq = (maxc == r) & idx
g_eq = (maxc == g) & idx
b_eq = (maxc == b) & idx

h[r_eq] = 60.0 * (((g[r_eq] - b[r_eq]) / deltac[r_eq]) % 6.0)
h[g_eq] = 60.0 * (((b[g_eq] - r[g_eq]) / deltac[g_eq]) + 2.0)
h[b_eq] = 60.0 * (((r[b_eq] - g[b_eq]) / deltac[b_eq]) + 4.0)

# Check what H, S, V look like on:
# 1. Background
print("Bg S mean:", s[50:150, 800:950].mean(), "V mean:", v[50:150, 800:950].mean())
# 2. Red box
print("Red box H mean:", h[100:200, 200:300].mean(), "S mean:", s[100:200, 200:300].mean())
# 3. Rope light
print("Rope light H mean:", h[500:600, 500:800].mean(), "S mean:", s[500:600, 500:800].mean())
