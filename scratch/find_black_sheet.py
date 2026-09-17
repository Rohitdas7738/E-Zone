import os, glob
from PIL import Image

dirs = [
    r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded',
    r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.tempmediaStorage'
]

all_files = []
for d in dirs:
    for f in glob.glob(os.path.join(d, '*.*')):
        all_files.append(f)

print(f"Total files: {len(all_files)}")

# Let's inspect each image
for f in all_files:
    try:
        im = Image.open(f)
        w, h = im.size
        # Check if there is red pixel (like the indicator on A1118) or black switch
        # Sample center of row 1 (x ~ 190, y ~ 70)
        p = im.getpixel((im.width // 5, im.height // 8))[:3]
        # In black switches sheet, (w//5, h//8) would be inside a black switch (dark pixel < 80)
        # In white plates sheet, it's pure white (> 240)
        print(f"{os.path.basename(f)}: size={w}x{h}, sample_pixel={p}")
    except Exception as e:
        pass
