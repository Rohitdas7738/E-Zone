import os
from PIL import Image, ImageEnhance

raw_img_path = r'product-images\aroma-page40-raw.jpg'
img = Image.open(raw_img_path)

crops = {
    # 1. Surface AC Box with SP MCB, Socket & Plug
    'aroma-acbox-2802': (506, 126, 646, 206),
    
    # 2. Heavy MCB Distribution Box
    'aroma-db-heavy-2804': (504, 258, 586, 344),
    'aroma-db-heavy-2805': (630, 248, 755, 344),
    
    # 3. Plastic / Metal Enclosure Distribution Boxes
    'aroma-db-enclosure-2808': (508, 390, 580, 488),
    'aroma-db-enclosure-2809': (606, 388, 704, 488),
    'aroma-db-silverfoil-2808a': (730, 376, 768, 488),
    
    # 4. AC Metal Box & MCB Metal Sheet Boxes
    'aroma-acmetal-2810': (484, 516, 688, 646),
    'aroma-mcbmetal-2812': (690, 516, 766, 630),
    
    # 5. SPN Distribution Board Single Door
    'aroma-spn-singledoor-2815': (506, 668, 598, 780),
    'aroma-spn-singledoor-2818': (660, 664, 768, 778),
    
    # 6. SPN Distribution Board Double Door
    'aroma-spn-doubledoor-2821': (504, 818, 598, 928),
    'aroma-spn-doubledoor-2823': (646, 812, 768, 932)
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

print('All Page 40 DB images processed successfully.')
