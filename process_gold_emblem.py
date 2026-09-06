import shutil
from PIL import Image

src = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\d7784302-6f05-4ead-b322-475305cd5c32\.user_uploaded\media_1788715264773.png'
im = Image.open(src).convert('RGBA')

# Crop to tight bounding box
bbox = im.getbbox()
if bbox:
    im = im.crop(bbox)

# Save PNG and WEBP versions in images/
im.save('images/brand-emblem-gold.png', 'PNG')
im.save('images/brand-emblem-gold.webp', 'WEBP', quality=98)

print('Saved images/brand-emblem-gold.webp & png, size:', im.size)
