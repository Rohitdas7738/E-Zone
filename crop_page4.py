from PIL import Image

img_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\c45ea533-02dd-4d92-a478-85dbb49fc585\.user_uploaded\media_1788677882804.jpg'
im = Image.open(img_path)
print('Size:', im.size)

# 1. Top featured large plate (White flat plate with 3 chrome switches)
top_plate = im.crop((220, 130, 560, 370))
top_plate.save('product-images/aroma-flat-plate-main.webp', 'WEBP', quality=95)
print('Saved top plate:', top_plate.size)

# 2. Six finishes grid
grid_plate = im.crop((60, 420, 710, 715))
grid_plate.save('product-images/aroma-flat-plates-finishes.webp', 'WEBP', quality=95)
print('Saved finishes grid:', grid_plate.size)

# 3. Individual finishes
finishes = {
    'aroma-flat-white': (65, 425, 235, 550),
    'aroma-flat-gold': (295, 425, 465, 550),
    'aroma-flat-red': (530, 425, 700, 550),
    'aroma-flat-grey-wood': (65, 580, 235, 710),
    'aroma-flat-dark-walnut': (295, 580, 465, 710),
    'aroma-flat-light-oak': (530, 580, 700, 710),
}

for name, box in finishes.items():
    c = im.crop(box)
    c.save(f'product-images/{name}.webp', 'WEBP', quality=95)
    print(f'Saved {name}: {c.size}')
