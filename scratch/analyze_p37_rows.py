import numpy as np
from PIL import Image

img_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790239788975.jpg'
img = Image.open(img_path)
w, h = img.size
img_np = np.array(img)

# 4 regions:
# Q1: 2703: x in [0, 512], y in [0, 455]
# Q2: 2709: x in [512, 1024], y in [0, 455]
# Q3: 2717: x in [0, 512], y in [455, 935]
# Q4: 2725: x in [512, 1024], y in [455, 935]

quads = {
    '2703': (0, 0, 512, 455),
    '2709': (512, 0, 1024, 455),
    '2717': (0, 455, 512, 935),
    '2725': (512, 455, 1024, 935)
}

for name, (x1, y1, x2, y2) in quads.items():
    sub = img_np[y1:y2, x1:x2]
    # Check non-white pixels (< 240 in any channel)
    non_white = np.any(sub < 240, axis=2)
    row_sums = np.sum(non_white, axis=1) # height axis
    col_sums = np.sum(non_white, axis=0) # width axis
    
    # Print row sums from bottom up to find the label and the gap between product and label
    qh = y2 - y1
    print(f"\n--- Analysis for {name} (y range {y1} to {y2}) ---")
    
    # Let's inspect rows from bottom:
    label_rows = []
    gap_rows = []
    product_rows = []
    
    # Trace from top down
    active_rows = np.where(row_sums > 0)[0]
    if len(active_rows) > 0:
        top_y = active_rows[0]
        bot_y = active_rows[-1]
        print(f"Non-white content between local y={top_y} (global {y1+top_y}) and local y={bot_y} (global {y1+bot_y})")
        
        # Look at the bottom 100 rows to find the gap between product and label
        for ly in range(qh - 70, qh):
            if ly < len(row_sums):
                print(f"local y={ly} (global {y1+ly}): sum={row_sums[ly]}")
