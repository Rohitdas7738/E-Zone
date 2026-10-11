import os
from PIL import Image

src_img = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6771953c-4dfc-409f-bfb4-e614aeb3730f\.user_uploaded\media_1791718143946.jpg'
dest_path = r'product-images\jj-joint-clip-straight.webp'

with Image.open(src_img) as img:
    img_rgb = img.convert('RGB')
    img_rgb.save(dest_path, 'WEBP', quality=92, method=6)
    print(f"Saved {dest_path}: size={img_rgb.size}, bytes={os.path.getsize(dest_path)}")
