import numpy as np
from PIL import Image

img = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790239788975.jpg')
arr = np.array(img)

# Non-white threshold < 242
nw = np.any(arr < 242, axis=2)

ranges = {
    '2703': (180, 20, 420, 416),
    '2709': (530, 20, 830, 425),
    '2717': (100, 460, 420, 855),
    '2725': (490, 460, 880, 860)
}

final_crops = {}

for name, (x1, y1, x2, y2) in ranges.items():
    sub_nw = nw[y1:y2, x1:x2]
    r_idx = np.where(np.any(sub_nw, axis=1))[0]
    c_idx = np.where(np.any(sub_nw, axis=0))[0]
    
    fx1 = x1 + c_idx[0]
    fx2 = x1 + c_idx[-1] + 1
    fy1 = y1 + r_idx[0]
    fy2 = y1 + r_idx[-1] + 1
    
    final_crops[name] = (fx1, fy1, fx2, fy2)
    print(f"Final Crop {name}: ({fx1}, {fy1}, {fx2}, {fy2}) - size: {fx2-fx1}x{fy2-fy1}")

    # Check border pixels (top, bottom, left, right 2px) to ensure clean white border
    crop = img.crop((fx1, fy1, fx2, fy2))
    crop.save(f"scratch/final_mcb_{name}.png")
