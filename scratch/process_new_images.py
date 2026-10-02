import os
from PIL import Image, ImageDraw, ImageFont
import numpy as np

src_dir = r"C:\Users\LENOVO\.gemini\antigravity-ide\brain\b8f31547-8448-41a8-9682-75b4d1be028f\.user_uploaded"
dest_dir = r"c:\Users\LENOVO\Downloads\Client\E-Zone\product-images"
os.makedirs(dest_dir, exist_ok=True)

# 1. IMG 1 -> Star Flowrus 12W Bright LED Lamp
print("Processing Img 1: Star Flowrus 12W...")
img1_path = os.path.join(src_dir, "media_1790872871049.png")
im1 = Image.open(img1_path).convert("RGB")
w1, h1 = im1.size
# Crop nicely from y=240 to 830 (w=459, h=590)
crop1 = im1.crop((0, 240, w1, 830))
crop1_dest = os.path.join(dest_dir, "bl-12w-sf.webp")
crop1.save(crop1_dest, "WEBP", quality=92)
print(f"Saved {crop1_dest} ({crop1.size})")

# 2. IMG 2 -> 1st image of Capwasher (Box + Washers)
print("Processing Img 2: Capwasher Box (1st image)...")
img2_path = os.path.join(src_dir, "media_1790873017836.png")
im2 = Image.open(img2_path).convert("RGB")
crop2_dest1 = os.path.join(dest_dir, "capwasher-sec-1.webp")
crop2_dest_default = os.path.join(dest_dir, "capwasher-sec.webp")
im2.save(crop2_dest1, "WEBP", quality=92)
im2.save(crop2_dest_default, "WEBP", quality=92)
print(f"Saved {crop2_dest1} and {crop2_dest_default} ({im2.size})")

# 3. IMG 3 -> 2nd image of Capwasher (Single Washer Close-up)
print("Processing Img 3: Capwasher Single (2nd image)...")
img3_path = os.path.join(src_dir, "media_1790873024509.png")
im3 = Image.open(img3_path).convert("RGB")
crop3_dest = os.path.join(dest_dir, "capwasher-sec-2.webp")
im3.save(crop3_dest, "WEBP", quality=92)
print(f"Saved {crop3_dest} ({im3.size})")

# 4. IMG 4 -> Kinato 12W Glow Pro LED Lamp
print("Processing Img 4: Kinato 12W Glow Pro LED Lamp...")
img4_path = os.path.join(src_dir, "media_1790873390206.jpg")
im4 = Image.open(img4_path).convert("RGB")
dest4 = os.path.join(dest_dir, "bl-12w-pr.webp")
im4.save(dest4, "WEBP", quality=92)
print(f"Saved {dest4} ({im4.size})")

# 5. Kineto 16W Dynamic LED Lamp -> Change to 15W
print("Processing Kineto Dynamic LED Lamp image: 16W -> 15W...")
orig_kineto_path = os.path.join(dest_dir, "bl-16w-pr.webp")
im_kineto = Image.open(orig_kineto_path).convert("RGB")
arr = np.array(im_kineto, dtype=float)

# Inpaint '6' area: x from 380 to 397, y from 480 to 504
for y in range(480, 504):
    t = (y - 479) / (504 - 479)
    top_c = arr[479, 380:398]
    bot_c = arr[504, 380:398]
    arr[y, 380:398] = (1 - t) * top_c + t * bot_c

res_kineto = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
font = ImageFont.truetype(r"C:\Windows\Fonts\arialbd.ttf", 26)
draw = ImageDraw.Draw(res_kineto)
text_color = (25, 30, 36)

# White halo outline for seamless blending
for dx in [-1, 0, 1]:
    for dy in [-1, 0, 1]:
        if dx != 0 or dy != 0:
            draw.text((382 + dx, 478 + dy), "5", font=font, fill=(255, 255, 255))
draw.text((382, 478), "5", font=font, fill=text_color)

# Overwrite bl-16w-pr.webp and save bl-15w-dynamic.webp
res_kineto.save(orig_kineto_path, "WEBP", quality=95)
backup_15w = os.path.join(dest_dir, "bl-15w-dynamic.webp")
res_kineto.save(backup_15w, "WEBP", quality=95)
print(f"Saved updated 15W image to {orig_kineto_path} and {backup_15w}")

print("All image assets processed successfully!")
