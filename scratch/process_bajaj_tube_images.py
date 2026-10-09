import os
from PIL import Image, ImageFilter, ImageEnhance

src_img1 = r"C:\Users\LENOVO\.gemini\antigravity-ide\brain\9d04acfe-37c6-4195-ad3a-1194d5cffe66\.user_uploaded\media_1791479265262.png"
src_img2 = r"C:\Users\LENOVO\.gemini\antigravity-ide\brain\9d04acfe-37c6-4195-ad3a-1194d5cffe66\.user_uploaded\media_1791479281278.png"

dest_dir = r"c:\Users\LENOVO\Downloads\Client\E-Zone\product-images"
os.makedirs(dest_dir, exist_ok=True)

def enhance_crystal_clear(im, sharpness_factor=1.2, contrast_factor=1.03):
    # Ensure clean RGB
    if im.mode == "RGBA":
        bg = Image.new("RGB", im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[3])
        im = bg
    elif im.mode != "RGB":
        im = im.convert("RGB")
    
    # 1. Subtle unsharp mask for crystal clear text and crisp edges
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=115, threshold=2))
    
    # 2. Rich contrast boost
    im = ImageEnhance.Contrast(im).enhance(contrast_factor)
    
    # 3. Micro-sharpness enhancement
    im = ImageEnhance.Sharpness(im).enhance(sharpness_factor)
    
    return im

# 1. Process Image 1 (Bajaj IVORA 20W LED Batten + Box)
print("1. Processing Image 1...")
im1 = Image.open(src_img1)
enh1 = enhance_crystal_clear(im1, sharpness_factor=1.18, contrast_factor=1.02)
dest1 = os.path.join(dest_dir, "tl-20w-jj.webp")
enh1.save(dest1, "WEBP", quality=96, method=6)
print(f"Saved {dest1} - Size: {enh1.size}, FileSize: {os.path.getsize(dest1)} bytes")

# 2. Process Image 2 (Bajaj 4kV Surge Protection Feature Graphic)
print("2. Processing Image 2...")
im2 = Image.open(src_img2)
enh2 = enhance_crystal_clear(im2, sharpness_factor=1.15, contrast_factor=1.02)
dest2 = os.path.join(dest_dir, "tl-20w-jj-2.webp")
enh2.save(dest2, "WEBP", quality=96, method=6)
print(f"Saved {dest2} - Size: {enh2.size}, FileSize: {os.path.getsize(dest2)} bytes")
