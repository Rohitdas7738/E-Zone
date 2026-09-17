from PIL import Image
import os

img_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789548633973.jpg'
im = Image.open(img_path)

# Let's save a strip of the labels for row 1 to see the text
labels_r1 = im.crop((0, 215, im.width, 245))
labels_r1.save(r'C:\Users\LENOVO\Downloads\Client\E-Zone\scratch\labels_r1.png')

labels_r2 = im.crop((0, 445, im.width, 475))
labels_r2.save(r'C:\Users\LENOVO\Downloads\Client\E-Zone\scratch\labels_r2.png')

labels_r3 = im.crop((0, 695, im.width, 725))
labels_r3.save(r'C:\Users\LENOVO\Downloads\Client\E-Zone\scratch\labels_r3.png')

labels_r4 = im.crop((0, 945, im.width, 975))
labels_r4.save(r'C:\Users\LENOVO\Downloads\Client\E-Zone\scratch\labels_r4.png')
print("Saved label strips")
