import os
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

raw_img_path = r'product-images\aroma-page35-raw.jpg'
img = Image.open(raw_img_path)

crops = {
    'aroma-mcb-2703': (184, 98, 302, 272),
    'aroma-mcb-2709': (158, 318, 306, 488),
    'aroma-mcb-2717': (158, 546, 306, 715),
    'aroma-mcb-2725': (116, 764, 302, 935)
}

out_dir = 'product-images'

for name, box in crops.items():
    cropped = img.crop(box)
    
    # Enhance contrast and brightness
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

print('All MCB images processed successfully.')
