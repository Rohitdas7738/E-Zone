from PIL import Image

path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789615108103.jpg'
im = Image.open(path)
w, h = im.size

row_ranges = [
    (1, 2, 169, 181, 196),
    (2, 211, 358, 371, 386),
    (3, 402, 567, 576, 591),
    (4, 608, 769, 781, 795),
    (5, 810, 979, 993, 1006),
]

for row_idx, y1_p, y2_p, y1_l, y2_l in row_ranges:
    # Check vertical columns in the product area
    col_dark = []
    for x in range(w):
        dark = sum(1 for y in range(y1_p, y2_p + 1) if sum(im.getpixel((x, y))[:3]) / 3 < 240)
        col_dark.append(dark)
    
    in_col = False
    start_x = 0
    cols = []
    for x, count in enumerate(col_dark):
        if count > 10 and not in_col:
            in_col = True
            start_x = x
        elif count <= 10 and in_col:
            in_col = False
            cols.append((start_x, x - 1))
    if in_col:
        cols.append((start_x, w - 1))
        
    print(f"\n--- Row {row_idx} ({len(cols)} items) ---")
    for i, c in enumerate(cols):
        print(f"  Col {i+1}: x = {c[0]} -> {c[1]} (width: {c[1]-c[0]+1})")
