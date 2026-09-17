import os, glob
from PIL import Image

dirs = [
    r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded',
    r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.tempmediaStorage'
]

files = []
for d in dirs:
    for f in glob.glob(os.path.join(d, '*.jpg')):
        files.append(f)

print(f"Total jpg files: {len(files)}")

# Check bottom of each jpg (y: 950..1024) to find where PAGE 12 is
for f in files:
    try:
        im = Image.open(f)
        if im.size == (768, 1024) or im.size == (767, 1024):
            # Check top right for "ELECTRIC SOLUTION" or top red banner
            # Page 12 has a dark/black banner on top right with "ELECTRIC SOLUTION"
            p = im.getpixel((im.width - 50, 20))[:3]
            p_bot = im.getpixel((im.width - 50, im.height - 30))[:3]
            print(f"{os.path.basename(f)}: top_right={p}, bot_right={p_bot}, mtime={os.path.getmtime(f)}")
    except Exception as e:
        pass
