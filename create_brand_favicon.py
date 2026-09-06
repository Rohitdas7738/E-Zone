import os
from PIL import Image

logo_path = 'images/logo.png'
logo = Image.open(logo_path).convert('RGBA')

# Crop to non-transparent bounding box
bbox = logo.getbbox()
if bbox:
    cropped = logo.crop(bbox)
else:
    cropped = logo

cw, ch = cropped.size

# We want to fit the brand logo into a clean square canvas with subtle padding
target_dim = 512
canvas = Image.new('RGBA', (target_dim, target_dim), (0, 0, 0, 0))

# Scale to fit within 480x480 inside 512x512 canvas
max_inner = 480
scale = min(max_inner / cw, max_inner / ch)
new_w = int(round(cw * scale))
new_h = int(round(ch * scale))

resized = cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
offset_x = (target_dim - new_w) // 2
offset_y = (target_dim - new_h) // 2

canvas.paste(resized, (offset_x, offset_y), resized)

# Save high-res master 512x512
canvas.save('images/favicon-512.png', 'PNG')

# Save 192x192 PNG
fav_192 = canvas.resize((192, 192), Image.Resampling.LANCZOS)
fav_192.save('images/favicon-192.png', 'PNG')

# Save 64x64 PNG
fav_64 = canvas.resize((64, 64), Image.Resampling.LANCZOS)
fav_64.save('images/favicon.png', 'PNG')

# Save 64x64 WEBP
fav_64.save('images/favicon.webp', 'WEBP', quality=100)

# Save multi-size favicon.ico
canvas.save('favicon.ico', format='ICO', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

print("Successfully created brand logo favicons in WEBP, PNG, and ICO formats.")
