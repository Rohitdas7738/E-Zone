from PIL import Image
import numpy as np

img = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790226245328.jpg').convert('RGB')
arr = np.array(img)
h, w, _ = arr.shape
print(f"Image size: {w}x{h}")

# Check label rows
label_bands = [
    ("Row 1 (2531, 2532)", 130, 160),
    ("Row 2 (2533, 2534)", 270, 300),
    ("Row 3 (2535, 2536)", 420, 450),
    ("Row 4 (2537)", 560, 590),
    ("Row 5 (2538)", 690, 720),
    ("Row 6 (2539, 2541, 2542, 2543)", 840, 880),
    ("Row 7 (2551, 2552, 2553)", 950, 985),
]

for name, y1, y2 in label_bands:
    if y2 > h: y2 = h
    sub = arr[y1:y2, :, :]
    is_text = np.all(sub < 70, axis=2)
    col_counts = np.sum(is_text, axis=0)
    cols = np.where(col_counts > 3)[0]
    clusters = []
    if len(cols) > 0:
        curr = [cols[0]]
        for c in cols[1:]:
            if c - curr[-1] < 20:
                curr.append(c)
            else:
                clusters.append((curr[0], curr[-1]))
                curr = [c]
        clusters.append((curr[0], curr[-1]))
    print(f"{name} at y={y1}-{y2}: clusters = {clusters}")
