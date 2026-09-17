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
            # check bottom right corner for red badge (PAGE 12 is at bottom right)
            # crop (width - 120, height - 70, width, height)
            w, h = im.size
            if w > 500 and h > 500:
                crop = im.crop((w - 120, h - 80, w, h))
                reds = sum(1 for py in range(crop.height) for px in range(crop.width) if crop.getpixel((px, py))[0] > 150 and crop.getpixel((px, py))[1] < 60 and crop.getpixel((px, py))[2] < 60)
                if reds > 50:
                    print(f"FOUND RED BADGE at bottom right: {os.path.basename(f)} ({w}x{h}), reds={reds}, mtime={os.path.getmtime(f)}")
        except:
            pass
