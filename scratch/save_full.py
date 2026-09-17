from PIL import Image
import os

im = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789615162698.png')
print("Image size:", im.size)

# Let's save a reduced thumbnail or slices of the image
im.convert('RGB').save('scratch/full_page12_photos.png')
print("Saved full image to scratch/full_page12_photos.png")
