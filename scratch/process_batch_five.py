import os
from PIL import Image, ImageFilter, ImageEnhance

src_dir = r"C:\Users\LENOVO\.gemini\antigravity-ide\brain\5ce2358f-1b4a-4295-af69-9263aafaea82\.user_uploaded"
dest_dir = r"c:\Users\LENOVO\Downloads\Client\E-Zone\product-images"
os.makedirs(dest_dir, exist_ok=True)

def enhance_crystal_clear(im, sharpness_factor=1.25, contrast_factor=1.03):
    # Convert RGBA to RGB with clean white background
    if im.mode == "RGBA":
        bg = Image.new("RGB", im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[3])
        im = bg
    elif im.mode != "RGB":
        im = im.convert("RGB")
    
    # 1. Subtle unsharp mask for crystal clear text, filaments, and edges
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=120, threshold=2))
    
    # 2. Rich contrast boost
    im = ImageEnhance.Contrast(im).enhance(contrast_factor)
    
    # 3. Micro-sharpness enhancement
    im = ImageEnhance.Sharpness(im).enhance(sharpness_factor)
    
    return im

# 1. IMG 1: JJ Ultra 20 Watt Crystal White LED
print("1. Processing JJ Ultra 20 Watt Crystal White LED...")
im1 = Image.open(os.path.join(src_dir, "media_1790930252394.png"))
crop1 = im1.crop((0, 240, 459, 810))
enh1 = enhance_crystal_clear(crop1, sharpness_factor=1.25, contrast_factor=1.03)
dest1 = os.path.join(dest_dir, "bl-20w-jj.webp")
enh1.save(dest1, "WEBP", quality=96, method=6)
print(f"Saved {dest1} ({enh1.size})")

# 2. IMG 2: Star Flowrus 50 Watt Supreme Yard Hammer Bulb
print("2. Processing Star Flowrus 50 Watt Supreme Yard Hammer Bulb...")
im2 = Image.open(os.path.join(src_dir, "media_1790945636317.png"))
enh2 = enhance_crystal_clear(im2, sharpness_factor=1.25, contrast_factor=1.03)
dest2 = os.path.join(dest_dir, "bl-50w-sf.webp")
enh2.save(dest2, "WEBP", quality=96, method=6)
print(f"Saved {dest2} ({enh2.size})")

# 3. IMG 3: JJ Ultra 42 Watt Titan Strength LED Lamp
print("3. Processing JJ Ultra 42 Watt Titan Strength LED Lamp...")
im3 = Image.open(os.path.join(src_dir, "media_1790945855340.png"))
crop3 = im3.crop((0, 210, 459, 740))
enh3 = enhance_crystal_clear(crop3, sharpness_factor=1.25, contrast_factor=1.03)
dest3 = os.path.join(dest_dir, "bl-42w-jj.webp")
enh3.save(dest3, "WEBP", quality=96, method=6)
print(f"Saved {dest3} ({enh3.size})")

# 4. IMG 4: Philips 30 Watt Heavy T-Bulb Lamp
print("4. Processing Philips 30 Watt Heavy T-Bulb Lamp...")
im4 = Image.open(os.path.join(src_dir, "media_1790945889842.png"))
crop4 = im4.crop((30, 60, 918, 680))
enh4 = enhance_crystal_clear(crop4, sharpness_factor=1.25, contrast_factor=1.03)
dest4 = os.path.join(dest_dir, "bl-30w-sf.webp")
enh4.save(dest4, "WEBP", quality=96, method=6)
print(f"Saved {dest4} ({enh4.size})")

# 5. IMG 5: JJ Ultra 22 Watt Elite Power Bulb
print("5. Processing JJ Ultra 22 Watt Elite Power Bulb...")
im5 = Image.open(os.path.join(src_dir, "media_1790946390909.png"))
crop5 = im5.crop((60, 30, 620, 1024))
enh5 = enhance_crystal_clear(crop5, sharpness_factor=1.25, contrast_factor=1.03)
dest5 = os.path.join(dest_dir, "bl-22w-jj.webp")
enh5.save(dest5, "WEBP", quality=96, method=6)
print(f"Saved {dest5} ({enh5.size})")

print("All 5 bulb images processed, enhanced to crystal clear, and saved as WebP!")
