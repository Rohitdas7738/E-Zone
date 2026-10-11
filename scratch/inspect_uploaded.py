import os
from PIL import Image

folder = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6771953c-4dfc-409f-bfb4-e614aeb3730f\.user_uploaded'
files = sorted(os.listdir(folder))
print("Uploaded files in order:")
for i, f in enumerate(files):
    p = os.path.join(folder, f)
    with Image.open(p) as img:
        print(f"[{i}] {f}: size={img.size}, format={img.format}, bytes={os.path.getsize(p)}")
