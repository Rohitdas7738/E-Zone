from PIL import Image

img_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789573260654.png'
im = Image.open(img_path)
w, h = im.size
gray = im.convert('L')

row_ranges = [
    ("Row 1", 11, 157),
    ("Row 2", 192, 334),
    ("Row 3", 368, 509),
    ("Row 4", 539, 653)
]

for name, y1, y2 in row_ranges:
    print(f"\n--- {name} (y={y1}..{y2}) ---")
    col_d = []
    for x in range(w):
        d = sum(255 - gray.getpixel((x, y)) for y in range(y1, y2)) / (y2 - y1)
        col_d.append(d)
    
    in_col = False
    cols = []
    start = 0
    for x, d in enumerate(col_d):
        if d > 3.0 and not in_col:
            in_col = True
            start = x
        elif d <= 3.0 and in_col:
            in_col = False
            if x - start > 15:
                cols.append((start, x))
    if in_col:
        cols.append((start, w))
    
    print(f"Found {len(cols)} columns:")
    for idx, (x_start, x_end) in enumerate(cols):
        print(f"  Col {idx+1}: x = {x_start} to {x_end} (width: {x_end - x_start})")
