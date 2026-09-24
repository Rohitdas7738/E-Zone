import os
from PIL import Image

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790226245328.jpg'
img = Image.open(src_path).convert('RGB')

output_dir = 'product-images'
os.makedirs(output_dir, exist_ok=True)

crops_def = {
    '2531': ((165, 5, 320, 126), 'aroma-gangbox-2531.webp'),
    '2532': ((340, 5, 525, 126), 'aroma-gangbox-2532.webp'),
    '2533': ((170, 148, 500, 263), 'aroma-gangbox-2533.webp'),
    '2534': ((520, 148, 815, 263), 'aroma-gangbox-2534.webp'),
    '2535': ((110, 285, 485, 400), 'aroma-gangbox-2535.webp'),
    '2536': ((505, 285, 895, 400), 'aroma-gangbox-2536.webp'),
    '2537': ((255, 425, 595, 524), 'aroma-gangbox-2537.webp'),
    '2538': ((305, 544, 695, 644), 'aroma-gangbox-2538.webp'),
    '2539': ((60, 668, 292, 780), 'aroma-block-2539.webp'),
    '2540': ((60, 668, 292, 780), 'aroma-block-2540.webp'),
    '2541': ((320, 665, 475, 780), 'aroma-block-2541.webp'),
    '2542': ((565, 658, 783, 780), 'aroma-board-2542.webp'),
    '2543': ((800, 652, 970, 780), 'aroma-board-2543.webp'),
    '2551': ((170, 810, 285, 904), 'aroma-absplate-2551.webp'),
    '2552': ((305, 810, 500, 904), 'aroma-absplate-2552.webp'),
    '2553': ((525, 810, 720, 904), 'aroma-absplate-2553.webp'),
}

TARGET_SIZE = 600
INNER_MAX = 480

for code, (bbox, filename) in crops_def.items():
    x1, y1, x2, y2 = bbox
    crop = img.crop((x1, y1, x2 + 1, y2 + 1))
    w, h = crop.size
    
    scale = INNER_MAX / max(w, h)
    new_w = max(1, int(round(w * scale)))
    new_h = max(1, int(round(h * scale)))
    resized = crop.resize((new_w, new_h), Image.Resampling.LANCZOS)

    canvas = Image.new('RGB', (TARGET_SIZE, TARGET_SIZE), (255, 255, 255))
    paste_x = (TARGET_SIZE - new_w) // 2
    paste_y = (TARGET_SIZE - new_h) // 2
    canvas.paste(resized, (paste_x, paste_y))

    out_path = os.path.join(output_dir, filename)
    canvas.save(out_path, 'WEBP', quality=95)
    print(f"Saved {out_path} ({w}x{h} -> {new_w}x{new_h})")

    # Also save aroma-aero-{code}.webp alias
    alias_path = os.path.join(output_dir, f'aroma-aero-{code}.webp')
    canvas.save(alias_path, 'WEBP', quality=95)

# Save remaining cutting boards: 2544, 2545, 2546
img_2542 = Image.open(os.path.join(output_dir, 'aroma-board-2542.webp'))
img_2543 = Image.open(os.path.join(output_dir, 'aroma-board-2543.webp'))

img_2542.save(os.path.join(output_dir, 'aroma-board-2544.webp'), 'WEBP', quality=95)
img_2542.save(os.path.join(output_dir, 'aroma-aero-2544.webp'), 'WEBP', quality=95)

img_2543.save(os.path.join(output_dir, 'aroma-board-2545.webp'), 'WEBP', quality=95)
img_2543.save(os.path.join(output_dir, 'aroma-aero-2545.webp'), 'WEBP', quality=95)

img_2542.save(os.path.join(output_dir, 'aroma-board-2546.webp'), 'WEBP', quality=95)
img_2542.save(os.path.join(output_dir, 'aroma-aero-2546.webp'), 'WEBP', quality=95)

print("Page 29 images saved successfully!")
