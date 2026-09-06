import os
from PIL import Image, ImageEnhance

raw_img_path = r'product-images\aroma-page38-raw.jpg'
img = Image.open(raw_img_path)

crops = {
    'aroma-mcb-2733': (466, 163, 628, 321),
    'aroma-mcb-2741': (466, 366, 628, 521),
    'aroma-isolator-2749': (512, 582, 624, 738),
    'aroma-isolator-2752': (466, 788, 628, 936)
}

out_dir = 'product-images'

for name, box in crops.items():
    cropped = img.crop(box)
    
    # Enhance contrast, brightness, sharpness
    enhancer = ImageEnhance.Contrast(cropped)
    cropped = enhancer.enhance(1.2)
    
    enhancer = ImageEnhance.Brightness(cropped)
    cropped = enhancer.enhance(1.05)
    
    enhancer = ImageEnhance.Sharpness(cropped)
    cropped = enhancer.enhance(1.4)
    
    # Scale proportionally to fit 320x320 within 360x360 canvas
    cw, ch = cropped.size
    scale = min(320.0 / cw, 320.0 / ch)
    new_w = int(round(cw * scale))
    new_h = int(round(ch * scale))
    
    resized = cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Create white canvas
    canvas = Image.new('RGB', (360, 360), (255, 255, 255))
    offset_x = (360 - new_w) // 2
    offset_y = (360 - new_h) // 2
    canvas.paste(resized, (offset_x, offset_y))
    
    out_path = os.path.join(out_dir, f'{name}.webp')
    canvas.save(out_path, 'WEBP', quality=95)
    print(f'Saved {out_path} ({new_w}x{new_h})')

print('All Page 38 MCB & Isolator images processed successfully.')
