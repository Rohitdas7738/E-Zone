from PIL import Image
import numpy as np

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789542899757.png'
img = Image.open(src_path)
arr = np.array(img.convert('RGB'))

def check_boundary(row_name, y_scan_start, y_scan_end, x1, x2):
    sub = arr[y_scan_start:y_scan_end, x1:x2, :]
    non_white = np.any(sub < 240, axis=2)
    counts = np.sum(non_white, axis=1)
    print(f"\n{row_name} (y={y_scan_start}..{y_scan_end}):")
    for i, c in enumerate(counts):
        y = y_scan_start + i
        if c > 0:
            print(f"  y={y:3d}: {c:3d} pixels")

check_boundary("Row 1 (A1133)", 135, 175, 150, 225)
check_boundary("Row 2 (A1141)", 300, 345, 115, 236)
check_boundary("Row 3 (A1152)", 470, 520, 178, 321)
check_boundary("Row 4 (A1160)", 625, 665, 377, 470)
