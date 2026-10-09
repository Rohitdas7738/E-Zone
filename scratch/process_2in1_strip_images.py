import os
from PIL import Image, ImageFilter, ImageEnhance

src_img = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\0901acba-23b4-40c8-8a2f-3b63e9586d5e\.user_uploaded\media_1791568368001.jpg'
dest_dir = 'product-images'
os.makedirs(dest_dir, exist_ok=True)

im = Image.open(src_img)

# Bounding boxes for each variant:
# Row 1 (y: 0 to 320):
# 1. Warm White: (0, 0, 258, 320)
# 2. White: (258, 0, 514, 320)
# 3. Blue: (514, 0, 767, 320)
# 4. Green: (767, 0, 1024, 320)
# Row 2 (y: 325 to 650):
# 5. Pink: (35, 325, 350, 650)
# 6. Amber: (350, 325, 665, 650)
# 7. Ice Blue: (665, 325, 980, 650)

crops_def = {
    'warm-white': (0, 0, 258, 320),
    'white': (258, 0, 514, 320),
    'blue': (514, 0, 767, 320),
    'green': (767, 0, 1024, 320),
    'pink': (35, 325, 350, 650),
    'amber': (350, 325, 665, 650),
    'ice-blue': (665, 325, 980, 650)
}

def process_crystal_clear_square(cropped, target_size=(640, 640)):
    # 1. Professional color enhancement & crystal clear unsharp masking
    enh = cropped.convert('RGB')
    enh = enh.filter(ImageFilter.UnsharpMask(radius=1.2, percent=125, threshold=1))
    enh = ImageEnhance.Contrast(enh).enhance(1.03)
    enh = ImageEnhance.Sharpness(enh).enhance(1.20)
    
    # 2. Scale maintaining exact aspect ratio into target canvas with margin
    margin = 36
    avail_w = target_size[0] - (margin * 2)
    avail_h = target_size[1] - (margin * 2)
    cw, ch = enh.size
    scale = min(avail_w / cw, avail_h / ch)
    nw, nh = int(cw * scale), int(ch * scale)
    resized = enh.resize((nw, nh), Image.Resampling.LANCZOS)
    
    # 3. Create pure clean white canvas
    canvas = Image.new('RGB', target_size, (255, 255, 255))
    px = (target_size[0] - nw) // 2
    py = (target_size[1] - nh) // 2
    canvas.paste(resized, (px, py))
    return canvas

# Process each variant image
for key, bbox in crops_def.items():
    cropped = im.crop(bbox)
    sq = process_crystal_clear_square(cropped)
    out_path = os.path.join(dest_dir, f'jj-2in1-strip-light-10m-{key}.webp')
    sq.save(out_path, 'WEBP', quality=95, method=6)
    print(f'Saved {out_path} ({sq.size})')

# Also save full collage image as default / overview
full_enh = im.convert('RGB').filter(ImageFilter.UnsharpMask(radius=1.1, percent=115, threshold=1))
full_enh = ImageEnhance.Contrast(full_enh).enhance(1.02)
full_enh = ImageEnhance.Sharpness(full_enh).enhance(1.15)
full_path = os.path.join(dest_dir, 'jj-2in1-strip-light-10m.webp')
full_enh.save(full_path, 'WEBP', quality=95, method=6)
print(f'Saved {full_path} ({full_enh.size})')

print('All 2in1 Strip Light images saved successfully!')
