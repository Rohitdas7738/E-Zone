import numpy as np
from PIL import Image

img_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790239788975.jpg'
img = Image.open(img_path)
img_np = np.array(img)

# For 2703 (0, 0, 512, 455):
# Let's see rows 380 to 450
sub_2703 = img_np[0:455, 0:512]
nw_2703 = np.any(sub_2703 < 240, axis=2)
rs_2703 = np.sum(nw_2703, axis=1)

print("2703 rows 390 to 445:")
for y in range(390, 445):
    print(f"y={y}: sum={rs_2703[y]}")

# For 2717 (0, 455, 512, 935):
sub_2717 = img_np[455:935, 0:512]
nw_2717 = np.any(sub_2717 < 240, axis=2)
rs_2717 = np.sum(nw_2717, axis=1)
print("\n2717 local rows 360 to 435 (global 815 to 890):")
for ly in range(360, 435):
    print(f"ly={ly} (global {455+ly}): sum={rs_2717[ly]}")

# For 2725 (512, 455, 1024, 935):
sub_2725 = img_np[455:935, 512:1024]
nw_2725 = np.any(sub_2725 < 240, axis=2)
rs_2725 = np.sum(nw_2725, axis=1)
print("\n2725 local rows 360 to 435 (global 815 to 890):")
for ly in range(360, 435):
    print(f"ly={ly} (global {455+ly}): sum={rs_2725[ly]}")
