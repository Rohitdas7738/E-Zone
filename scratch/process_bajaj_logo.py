import os
import base64
from io import BytesIO
from PIL import Image
import numpy as np

src = r"C:\Users\LENOVO\.gemini\antigravity-ide\brain\5ce2358f-1b4a-4295-af69-9263aafaea82\.user_uploaded\media_1791046899043.png"
im = Image.open(src).convert("RGB")
arr = np.array(im).astype(float)

# Exact non-white bounds:
# x: 9..1015, y: 184..392
# Content width = 1007, height = 209
# Add 6px padding on all sides:
crop_arr = arr[178:398, 3:1021]
h, w, _ = crop_arr.shape

# Calculate alpha with anti-aliasing against white
diff_r = 255.0 - crop_arr[:, :, 0]
diff_g = 255.0 - crop_arr[:, :, 1]
diff_norm = np.maximum(diff_r / 246.0, diff_g / 173.0)
alpha = np.clip(diff_norm * 255.0, 0, 255).astype(np.uint8)

# Official Bajaj Blue color: (9, 82, 161) / #0952A1
rgba = np.zeros((h, w, 4), dtype=np.uint8)
rgba[:, :, 0] = 9
rgba[:, :, 1] = 82
rgba[:, :, 2] = 161
rgba[:, :, 3] = alpha

out_im = Image.fromarray(rgba, "RGBA")

# 1. Save PNG
png_path = "images/brands/bajaj.png"
out_im.save(png_path, "PNG")
print(f"Saved {png_path} ({out_im.size})")

# 2. Save WEBP
webp_path = "images/brands/bajaj.webp"
out_im.save(webp_path, "WEBP", quality=100)
print(f"Saved {webp_path} ({out_im.size})")

# 3. Save SVG with embedded base64 image (matching gm.svg and vmg.svg pattern)
buf = BytesIO()
out_im.save(buf, format="PNG")
b64_str = base64.b64encode(buf.getvalue()).decode("ascii")

svg_content = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">
  <!-- BAJAJ Official Brand Logo -->
  <g id="bajaj-brand-logo">
    <image href="data:image/png;base64,{b64_str}" width="{w}" height="{h}"/>
  </g>
</svg>
"""

svg_path = "images/brands/bajaj.svg"
with open(svg_path, "w", encoding="utf-8") as f:
    f.write(svg_content)
print(f"Saved {svg_path} (length {len(svg_content)})")
