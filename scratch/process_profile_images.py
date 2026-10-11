import os
from PIL import Image, ImageFilter, ImageEnhance

src_dir = r"C:\Users\LENOVO\.gemini\antigravity-ide\brain\6771953c-4dfc-409f-bfb4-e614aeb3730f\.user_uploaded"
dest_dir = r"c:\Users\LENOVO\Downloads\Client\E-Zone\product-images"
os.makedirs(dest_dir, exist_ok=True)

def enhance_crystal_clear(im, sharpness_factor=1.2, contrast_factor=1.03):
    if im.mode == "RGBA":
        bg = Image.new("RGB", im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[3])
        im = bg
    elif im.mode != "RGB":
        im = im.convert("RGB")
    
    # Subtle unsharp mask for crystal clear diagrams, measurements, and text
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=120, threshold=2))
    im = ImageEnhance.Contrast(im).enhance(contrast_factor)
    im = ImageEnhance.Sharpness(im).enhance(sharpness_factor)
    return im

images_map = [
    # 1. Main Overview Infographic (1024x935)
    ("media_1791719696975.jpg", "jj-metal-concealed-profile-17mm-2m.webp", False),
    # 2. Application photos (315x311) -> upscale 2x for sharp rendering
    ("media_1791719747403.png", "jj-metal-concealed-profile-17mm-2m-app.webp", True),
    # 3. 1 MTR LED Channel Profile dimension diagram (311x272) -> upscale 2x
    ("media_1791719775702.png", "jj-metal-concealed-profile-17mm-2m-dims.webp", True),
    # 4. 18x6 Concil Dimension 3D isometric diagram (312x312) -> upscale 2x
    ("media_1791719801846.png", "jj-metal-concealed-profile-17mm-2m-cross.webp", True),
    # 5. Pack of 2 Channel with End Caps and Mounting Clips (310x332) -> upscale 2x
    ("media_1791719850205.png", "jj-metal-concealed-profile-17mm-2m-pack.webp", True),
]

for src_name, dest_name, upscale in images_map:
    src_path = os.path.join(src_dir, src_name)
    im = Image.open(src_path)
    if upscale:
        # High quality upscale with Lanczos
        new_size = (im.width * 2, im.height * 2)
        im = im.resize(new_size, Image.Resampling.LANCZOS)
    enh = enhance_crystal_clear(im)
    dest_path = os.path.join(dest_dir, dest_name)
    enh.save(dest_path, "WEBP", quality=96, method=6)
    print(f"Saved {dest_name}: {enh.size}, original: {src_name}")

print("All 5 profile images processed and saved successfully!")
