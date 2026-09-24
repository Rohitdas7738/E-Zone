import numpy as np
from PIL import Image

img = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790251910554.jpg')
arr = np.array(img)

# Labels exact text bounds:
# Search for dark text pixels (< 70) specifically
text_boxes = {
    '2733': (220, 420, 320, 450),
    '2741': (650, 430, 750, 460),
    '2749': (220, 860, 320, 900),
    '2752': (650, 860, 750, 900)
}

for name, (x1, y1, x2, y2) in text_boxes.items():
    sub = arr[y1:y2, x1:x2]
    dark = np.all(sub < 70, axis=2)
    r = np.where(np.any(dark, axis=1))[0]
    c = np.where(np.any(dark, axis=0))[0]
    if len(r) > 0:
        lx1, ly1 = x1 + c[0], y1 + r[0]
        lx2, ly2 = x1 + c[-1] + 1, y1 + r[-1] + 1
        print(f"Exact label {name}: ({lx1}, {ly1}, {lx2}, {ly2})")
    else:
        print(f"Label {name} not found in {text_boxes[name]}")

# Let's inspect rows above label for each product to find product bottom
# 2733: inspect rows 380 to 425 in x:[100, 450]
# 2741: inspect rows 380 to 430 in x:[520, 900]
# 2749: inspect rows 800 to 865 in x:[100, 450]
# 2752: inspect rows 800 to 865 in x:[520, 900]

checks = {
    '2733': (100, 380, 450, 425),
    '2741': (520, 380, 900, 435),
    '2749': (100, 800, 450, 865),
    '2752': (520, 800, 900, 865)
}

for name, (x1, y1, x2, y2) in checks.items():
    print(f"\n--- Product bottom check for {name} (y: {y1} to {y2}) ---")
    sub = arr[y1:y2, x1:x2]
    for dy in range(len(sub)):
        gy = y1 + dy
        row = sub[dy]
        dark_cnt = np.sum(np.all(row < 100, axis=1))
        nw_cnt = np.sum(np.any(row < 240, axis=1))
        if dy % 2 == 0 or dark_cnt > 0 or nw_cnt < 10:
            print(f"y={gy}: dark={dark_cnt}, nw={nw_cnt}, min={np.min(row)}")
