from PIL import Image
import numpy as np

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789542899757.png'
img = Image.open(src_path)
arr = np.array(img.convert('RGB'))

rows = [
    ("Row 1 (1M Support Modules)", 10, 145),
    ("Row 2 (2M Modules, Buzzers, MCBs)", 190, 310),
    ("Row 3 (Isolators, Foot Lights)", 370, 490),
    ("Row 4 (Modular Lamp Holders)", 535, 640)
]

for name, y_start, y_end in rows:
    sub = arr[y_start:y_end, :, :]
    non_white = np.any(sub < 240, axis=2)
    col_counts = np.sum(non_white, axis=0)
    
    active_cols = np.where(col_counts > 5)[0]
    if len(active_cols) == 0:
        continue
    
    blocks = []
    start = active_cols[0]
    prev = active_cols[0]
    for c in active_cols[1:]:
        if c - prev > 10:
            blocks.append((start, prev))
            start = c
        prev = c
    blocks.append((start, prev))
    
    print(f"\n{name} (y={y_start}..{y_end}): found {len(blocks)} items:")
    for idx, (x1, x2) in enumerate(blocks):
        print(f"  Item {idx+1}: x={x1}..{x2} (width={x2-x1+1})")
