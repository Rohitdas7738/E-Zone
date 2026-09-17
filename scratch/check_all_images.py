import os
import glob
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

for mtime, f in files:
    try:
        im = Image.open(f)
        # sample top center pixel color or get a small text crop
        print(f"{os.path.basename(f)}: size={im.size}, mode={im.mode}, mtime={mtime}")
    except:
        pass
