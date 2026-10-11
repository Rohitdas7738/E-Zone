import os
from PIL import Image

src_folder = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6771953c-4dfc-409f-bfb4-e614aeb3730f\.user_uploaded'
dst_folder = r'product-images'

mappings = [
    ('media_1791710925271.jpg', 'jj-connector-plus-50m.webp'),
    ('media_1791711011635.png', 'jj-connector-plus-50m-socket.webp'),
    ('media_1791711111110.png', 'jj-connector-plus-50m-coil.webp'),
    ('media_1791711230032.jpg', 'jj-connector-plus-50m-strip.webp'),
]

for src_name, dst_name in mappings:
    src_path = os.path.join(src_folder, src_name)
    dst_path = os.path.join(dst_folder, dst_name)
    with Image.open(src_path) as img:
        img_rgb = img.convert('RGB')
        img_rgb.save(dst_path, 'WEBP', quality=92, method=6)
        print(f"Saved {dst_path}: size={img_rgb.size}, bytes={os.path.getsize(dst_path)}")

print("All 4 Connector Plus images processed and saved successfully!")
