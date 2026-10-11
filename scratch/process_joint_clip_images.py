import os
from PIL import Image

src_folder = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6771953c-4dfc-409f-bfb4-e614aeb3730f\.user_uploaded'
dst_folder = r'product-images'

mappings = [
    ('media_1791717751448.jpg', 'jj-joint-clip.webp'),
    ('media_1791717706814.jpg', 'jj-joint-clip-installation.webp'),
    ('media_1791717758320.jpg', 'jj-joint-clip-wire.webp'),
    ('media_1791717767398.jpg', 'jj-joint-clip-l-shape.webp'),
    ('media_1791717804857.jpg', 'jj-joint-clip-l-shape-installation.webp'),
]

for src_name, dst_name in mappings:
    src_path = os.path.join(src_folder, src_name)
    dst_path = os.path.join(dst_folder, dst_name)
    with Image.open(src_path) as img:
        img_rgb = img.convert('RGB')
        img_rgb.save(dst_path, 'WEBP', quality=92, method=6)
        print(f"Saved {dst_path}: size={img_rgb.size}, bytes={os.path.getsize(dst_path)}")

print("All 5 Joint Clip images processed and saved successfully!")
