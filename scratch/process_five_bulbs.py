import os
from PIL import Image, ImageFilter, ImageEnhance

src_dir = r"C:\Users\LENOVO\.gemini\antigravity-ide\brain\b8f31547-8448-41a8-9682-75b4d1be028f\.user_uploaded"
dest_dir = r"c:\Users\LENOVO\Downloads\Client\E-Zone\product-images"
os.makedirs(dest_dir, exist_ok=True)

def enhance_crystal_clear(im, sharpness_factor=1.25, contrast_factor=1.03):
    # Convert RGBA to RGB if needed
    if im.mode == "RGBA":
        bg = Image.new("RGB", im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[3])
        im = bg
    elif im.mode != "RGB":
        im = im.convert("RGB")
    
    # 1. Subtle Unsharp Mask for ultra crisp text and edges
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=120, threshold=2))
    
    # 2. Slight contrast enhancement for rich colors and punchy blacks
    enh_con = ImageEnhance.Contrast(im)
    im = enh_con.enhance(contrast_factor)
    
    # 3. Micro-sharpness boost
    enh_sharp = ImageEnhance.Sharpness(im)
    im = enh_sharp.enhance(sharpness_factor)
    
    return im

# 1. IMG 1: JJ Ultra 12 Watt Long-Life LED Bulb (media_1790916534997.png)
print("Processing Img 1: JJ Ultra 12W Long-Life LED Bulb...")
im1 = Image.open(os.path.join(src_dir, "media_1790916534997.png"))
w1, h1 = im1.size
crop1 = im1.crop((0, 240, w1, 830))
enh1 = enhance_crystal_clear(crop1)
dest1 = os.path.join(dest_dir, "bl-12w-jj.webp")
enh1.save(dest1, "WEBP", quality=96, method=6)
print(f"Saved {dest1} ({enh1.size})")

# 2. IMG 2: Star Flowrus 14 Watt LED Power Lamp (media_1790916575650.png)
print("Processing Img 2: Star Flowrus 14W LED Power Lamp...")
im2 = Image.open(os.path.join(src_dir, "media_1790916575650.png"))
w2, h2 = im2.size
crop2 = im2.crop((0, 240, w2, 830))
enh2 = enhance_crystal_clear(crop2)
dest2 = os.path.join(dest_dir, "bl-14w-sf.webp")
enh2.save(dest2, "WEBP", quality=96, method=6)
print(f"Saved {dest2} ({enh2.size})")

# 3. IMG 3: Kinato 14 Watt Classic LED Lamp (media_1790916616120.png)
print("Processing Img 3: Kinato 14W Classic LED Lamp...")
im3 = Image.open(os.path.join(src_dir, "media_1790916616120.png"))
enh3 = enhance_crystal_clear(im3, sharpness_factor=1.2, contrast_factor=1.02)
dest3 = os.path.join(dest_dir, "bl-14w-pr.webp")
enh3.save(dest3, "WEBP", quality=96, method=6)
print(f"Saved {dest3} ({enh3.size})")

# 4. IMG 4: JJ Ultra 14 Watt Ultra Glow Bulb (media_1790916697740.png)
print("Processing Img 4: JJ Ultra 14W Ultra Glow Bulb...")
im4 = Image.open(os.path.join(src_dir, "media_1790916697740.png"))
w4, h4 = im4.size
# Crop x from 240 to 880 to center product and exclude watermark at right
crop4 = im4.crop((240, 20, 880, h4 - 10))
enh4 = enhance_crystal_clear(crop4, sharpness_factor=1.25, contrast_factor=1.03)
dest4 = os.path.join(dest_dir, "bl-14w-jj.webp")
enh4.save(dest4, "WEBP", quality=96, method=6)
print(f"Saved {dest4} ({enh4.size})")

# 5. IMG 5: JJ Ultra 15 Watt High-Beam LED Bulb (media_1790916923381.png)
print("Processing Img 5: JJ Ultra 15W High-Beam LED Bulb...")
im5 = Image.open(os.path.join(src_dir, "media_1790916923381.png"))
w5, h5 = im5.size
crop5 = im5.crop((0, 240, w5, 830))
enh5 = enhance_crystal_clear(crop5)
dest5 = os.path.join(dest_dir, "bl-15w-jj.webp")
enh5.save(dest5, "WEBP", quality=96, method=6)
print(f"Saved {dest5} ({enh5.size})")

print("All 5 bulb images processed and enhanced successfully!")
