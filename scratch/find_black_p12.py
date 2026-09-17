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
            # check center pixel or average brightness
            # A1118 black switch sheet has mostly white background and black switches
            w, h = im.size
            if (w, h) in [(1024, 682), (768, 1024), (1024, 1024), (1024, 1100), (978, 1024)]:
                # sample a few pixels to see what's in it
                print(f"{os.path.basename(f)}: size={w}x{h}, mtime={os.path.getmtime(f)}")
        except Exception as e:
            pass
