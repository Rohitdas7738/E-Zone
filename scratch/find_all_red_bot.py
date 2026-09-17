import os, glob
from PIL import Image

dirs = [
    r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded',
    r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.tempmediaStorage'
]

for d in dirs:
    for f in glob.glob(os.path.join(d, '*.*')):
        try:
            im = Image.open(f)
            w, h = im.size
            if w > 500 and h > 500:
                crop = im.crop((0, h - 80, w, h))
                reds = sum(1 for py in range(crop.height) for px in range(crop.width) if crop.getpixel((px, py))[0] > 180 and crop.getpixel((px, py))[1] < 40 and crop.getpixel((px, py))[2] < 40)
                if reds > 30:
                    print(f"File: {os.path.basename(f)}, reds={reds}")
        except:
            pass
