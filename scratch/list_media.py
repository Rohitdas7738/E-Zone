import glob
import os
from PIL import Image

dirs = [
    r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded',
    r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.tempmediaStorage'
]

files = []
for d in dirs:
    for f in glob.glob(os.path.join(d, '*')):
        files.append((os.path.getmtime(f), f))

files.sort(key=lambda x: x[0], reverse=True)

print("Recent uploaded/temp media:")
for mtime, f in files[:15]:
    try:
        im = Image.open(f)
        print(f"{os.path.basename(f)}: size={im.size}, mode={im.mode}")
    except Exception as e:
        print(f"{os.path.basename(f)}: not image ({e})")
