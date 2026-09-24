import os
from PIL import Image
import numpy as np

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790222709771.png'
img = Image.open(src_path).convert('RGB')
arr = np.array(img)

bboxes = {
    '2515': (159, 12, 298, 141),
    '2516': (354, 12, 491, 141),
    '2517': (542, 12, 679, 141),
    '2518': (748, 12, 829, 141),
    '2519': (43, 180, 342, 300),
    '2520': (376, 180, 544, 300),
    '2522': (581, 178, 739, 300),
    '2524': (745, 179, 964, 299),
    '2523': (61, 333, 252, 461),
    '2525': (299, 331, 498, 461),
    '2527': (574, 330, 664, 461),
    '2528': (782, 334, 884, 461),
    '2529': (370, 500, 446, 641),
    '2530': (556, 502, 647, 641),
}

output_dir = 'product-images'
os.makedirs(output_dir, exist_ok=True)

TARGET_SIZE = 600
INNER_MAX = 480

for code, (x1, y1, x2, y2) in bboxes.items():
    # Crop the raw object
    crop = img.crop((x1, y1, x2 + 1, y2 + 1))
    cw, ch = crop.size
    
    # Scale keeping aspect ratio
    scale = INNER_MAX / max(cw, ch)
    new_w = max(1, int(round(cw * scale)))
    new_h = max(1, int(round(ch * scale)))
    
    resized = crop.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Create white square canvas
    canvas = Image.new('RGB', (TARGET_SIZE, TARGET_SIZE), (255, 255, 255))
    paste_x = (TARGET_SIZE - new_w) // 2
    paste_y = (TARGET_SIZE - new_h) // 2
    canvas.paste(resized, (paste_x, paste_y))
    
    out_path = os.path.join(output_dir, f'aroma-aero-{code}.webp')
    canvas.save(out_path, 'WEBP', quality=95)
    print(f"Saved {out_path} ({cw}x{ch} -> {new_w}x{new_h} on {TARGET_SIZE}x{TARGET_SIZE})")

# Also save 2521 using 2524
img_2524 = Image.open(os.path.join(output_dir, 'aroma-aero-2524.webp'))
out_2521 = os.path.join(output_dir, 'aroma-aero-2521.webp')
img_2524.save(out_2521, 'WEBP', quality=95)
print(f"Saved {out_2521} (referenced from 2524)")
