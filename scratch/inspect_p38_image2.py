import numpy as np
from PIL import Image

img = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790251910554.jpg')
arr = np.array(img)
w, h = img.size

# Search regions for the 4 labels:
# 2733 (top-left), 2741 (top-right), 2749 (bottom-left), 2752 (bottom-right)
label_regions = {
    '2733': (150, 400, 350, 460),
    '2741': (600, 400, 800, 460),
    '2749': (150, 840, 350, 910),
    '2752': (600, 840, 800, 910)
}

for name, (x1, y1, x2, y2) in label_regions.items():
    sub = arr[y1:y2, x1:x2]
    dark = np.all(sub < 80, axis=2)
    r = np.where(np.any(dark, axis=1))[0]
    c = np.where(np.any(dark, axis=0))[0]
    if len(r) > 0:
        lx1, ly1 = x1 + c[0], y1 + r[0]
        lx2, ly2 = x1 + c[-1] + 1, y1 + r[-1] + 1
        print(f"Label {name}: ({lx1}, {ly1}, {lx2}, {ly2})")
    else:
        print(f"Label {name} not found")

# Split row analysis
is_nw = np.any(arr < 240, axis=2)
row_counts = np.sum(is_nw, axis=1)
mid_range = range(int(h * 0.40), int(h * 0.60))
min_y = min(mid_range, key=lambda y: row_counts[y])
print(f"Row split near: y={min_y} (non-white count: {row_counts[min_y]})")
