from PIL import Image
import os

im = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789573651331.png')

# Save crops of each band and labels to inspect
bands = [
    ("row1_prod", 0, 24, 1024, 135),
    ("row1_labels", 0, 136, 1024, 160),
    ("row2_prod", 0, 160, 1024, 318),
    ("row2_labels", 0, 319, 1024, 345),
    ("row3_prod", 0, 350, 1024, 475),
    ("row3_labels", 0, 476, 1024, 498),
    ("row4_prod", 0, 500, 1024, 625),
    ("row4_labels", 0, 626, 1024, 655),
]

os.makedirs('scratch/p12', exist_ok=True)
for name, x1, y1, x2, y2 in bands:
    cropped = im.crop((x1, y1, x2, y2))
    cropped.save(f'scratch/p12/{name}.png')
    print(f"Saved scratch/p12/{name}.png")
