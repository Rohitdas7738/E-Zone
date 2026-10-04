import os
from PIL import Image, ImageEnhance, ImageFilter

p1 = r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded/media_1791085991027.jpg'
p2 = r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded/media_1791095496122.jpg'

def enhance_and_save(src_path, out_paths):
    img = Image.open(src_path).convert('RGB')
    
    # 1. Subtle unsharp mask for crystal clear details on text and edges
    img_sharp = img.filter(ImageFilter.UnsharpMask(radius=1.5, percent=130, threshold=2))
    
    # 2. Gentle contrast boost to make whites clean and orange/blacks pop
    enh_contrast = ImageEnhance.Contrast(img_sharp)
    img_contrast = enh_contrast.enhance(1.04)
    
    # 3. Gentle color saturation boost
    enh_color = ImageEnhance.Color(img_contrast)
    img_final = enh_color.enhance(1.03)
    
    for out in out_paths:
        img_final.save(out, 'WEBP', quality=95, method=6)
        print(f"Saved {out} ({img_final.size}, {os.path.getsize(out)} bytes)")

# 20W is img 1
enhance_and_save(p1, ['product-images/lt-capsule-20w.webp', 'product-images/lt-capsule.webp'])

# 12W is img 2
enhance_and_save(p2, ['product-images/lt-capsule-12w.webp'])

print("All capsule images successfully enhanced and saved!")
