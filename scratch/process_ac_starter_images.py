from PIL import Image
import os

src_black = r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded/media_1791110477705.png'
src_white = r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded/media_1791110570259.png'

out_dir = 'product-images'

im_b = Image.open(src_black).convert('RGB')
im_w = Image.open(src_white).convert('RGB')

# Save as WEBP high quality
im_b.save(os.path.join(out_dir, 'ac-starter-black.webp'), 'WEBP', quality=95, method=6)
im_w.save(os.path.join(out_dir, 'ac-starter-white.webp'), 'WEBP', quality=95, method=6)
# Also replace old ac-starter.webp
im_b.save(os.path.join(out_dir, 'ac-starter.webp'), 'WEBP', quality=95, method=6)

print("Saved ac-starter-black.webp, ac-starter-white.webp, and updated ac-starter.webp successfully!")
