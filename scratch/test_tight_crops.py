import numpy as np
from PIL import Image

img_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790239788975.jpg'
img = Image.open(img_path)
img_np = np.array(img)

# Let's find tight bounding boxes for each product
# Top row: 2703, 2709
# 2703 product is roughly in x:[150, 420], y:[20, 416]
# 2709 product is roughly in x:[520, 830], y:[20, 428]
# Bottom row: 2717, 2725
# 2717 product is roughly in x:[100, 420], y:[480, 862]
# 2725 product is roughly in x:[480, 880], y:[480, 870]

# Let's inspect tight non-white bounding boxes ignoring the labels:
boxes = {
    '2703': (100, 20, 450, 416),
    '2709': (520, 20, 840, 428),
    '2717': (100, 480, 420, 862),
    '2725': (480, 480, 880, 870)
}

for name, (bx1, by1, bx2, by2) in boxes.items():
    sub = img_np[by1:by2, bx1:bx2]
    nw = np.any(sub < 240, axis=2)
    # find exact rows and cols
    r_idx = np.where(np.any(nw, axis=1))[0]
    c_idx = np.where(np.any(nw, axis=0))[0]
    
    exact_x1 = bx1 + c_idx[0]
    exact_x2 = bx1 + c_idx[-1] + 1
    exact_y1 = by1 + r_idx[0]
    exact_y2 = by1 + r_idx[-1] + 1
    
    print(f"{name}: tight crop = ({exact_x1}, {exact_y1}, {exact_x2}, {exact_y2}), size=({exact_x2-exact_x1}x{exact_y2-exact_y1})")
    
    # Save the crop
    crop = img.crop((exact_x1, exact_y1, exact_x2, exact_y2))
    crop.save(f"scratch/crop_mcb_{name}.png")

# Also save the labels to be 100% sure where they are
img.crop((230, 418, 330, 448)).save("scratch/lbl_2703.png")
img.crop((610, 430, 715, 455)).save("scratch/lbl_2709.png")
img.crop((200, 860, 310, 890)).save("scratch/lbl_2717.png")
img.crop((615, 865, 725, 895)).save("scratch/lbl_2725.png")
print("Saved test crops and labels in scratch/")
