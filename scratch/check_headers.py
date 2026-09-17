from PIL import Image

for fname in ['media_1789573609341.jpg', 'media_1789573651331.png', 'media_1789615138266.jpg', 'media_1789615162698.png']:
    p = rf'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\{fname}'
    im = Image.open(p)
    print(f"File {fname}: size={im.size}, mode={im.mode}")
    # Crop top 100 pixels to see banner/header
    crop = im.crop((0, 0, min(im.width, 300), min(im.height, 100)))
    crop.convert('RGB').save(f'scratch/header_{fname}.png')
