import os
from PIL import Image, ImageDraw, ImageFont
import numpy as np

colors = ['warm-white', 'white', 'blue', 'green', 'pink', 'amber', 'ice-blue']
src_dir = 'product-images'
out_dir = 'product-images'

font = ImageFont.truetype(r'C:/Windows/Fonts/arialbd.ttf', 29)

def convert_25_to_50(im_path, out_path):
    im = Image.open(im_path).convert('RGB')
    arr = np.array(im)
    
    # In full image coordinates:
    # 25 is around x=103..142, y=448..482
    # The crop was (80, 440, 240, 490)
    # Inside crop: x=20..60, y=8..42 -> full image: x=100..140, y=448..482
    
    # Background clone
    for y in range(448, 484):
        # sample base color from x=98 (just to the left of the number)
        base_color = arr[y, 98]
        for x in range(101, 142):
            arr[y, x] = base_color
            
    im_clean = Image.fromarray(arr)
    draw = ImageDraw.Draw(im_clean)
    
    # Draw '50' at x=103, y=449
    draw.text((103, 449), "50", font=font, fill=(255, 255, 255))
    im_clean.save(out_path, 'WEBP', quality=95, method=6)
    print(f"Generated {out_path}")

# Process all 7 colors
for c in colors:
    src_file = os.path.join(src_dir, f'jj-rope-light-{c}.webp')
    out_file = os.path.join(out_dir, f'jj-rope-light-50m-{c}.webp')
    convert_25_to_50(src_file, out_file)

# Flagship default image
convert_25_to_50(
    os.path.join(src_dir, 'jj-rope-light-warm-white.webp'),
    os.path.join(out_dir, 'jj-rope-light-50m.webp')
)

print("All 50M rope light images generated successfully!")
