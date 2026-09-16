from PIL import Image
import numpy as np

img = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789540787899.png')
arr = np.array(img.convert('RGB'))

rows = [
    ("Row 1 (Switches)", 10, 135, 138, 155),
    ("Row 2 (Sockets)", 190, 310, 315, 335),
    ("Row 3 (Dimmers/Regulators)", 355, 470, 475, 495),
    ("Row 4 (Gold Dimmers/Regulators)", 515, 635, 650, 675)
]

for name, y_start, y_end, text_y_start, text_y_end in rows:
    sub = arr[y_start:y_end, :, :]
    non_white = np.any(sub < 240, axis=2)
    col_counts = np.sum(non_white, axis=0)
    
    # Find contiguous non-empty columns
    active_cols = np.where(col_counts > 5)[0]
    if len(active_cols) == 0:
        continue
    
    # Group contiguous blocks
    blocks = []
    start = active_cols[0]
    prev = active_cols[0]
    for c in active_cols[1:]:
        if c - prev > 10: # gap threshold
            blocks.append((start, prev))
            start = c
        prev = c
    blocks.append((start, prev))
    
    print(f"\n{name} (y={y_start}..{y_end}): found {len(blocks)} items:")
    for idx, (x1, x2) in enumerate(blocks):
        print(f"  Item {idx+1}: x={x1}..{x2} (width={x2-x1+1})")
