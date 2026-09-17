from PIL import Image

im = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789615162698.png')

# Let's inspect each row of labels by finding connected text blobs or slicing columns
# Let's save each row label as an image and print text coordinates
labels = [
    ("row1_labels", 136, 160),
    ("row2_labels", 318, 345),
    ("row3_labels", 475, 498),
    ("row4_labels", 625, 655),
]

for name, y1, y2 in labels:
    crop = im.crop((0, y1, im.width, y2))
    crop.convert('RGB').save(f'scratch/{name}.png')
    
print("Saved row label images.")
