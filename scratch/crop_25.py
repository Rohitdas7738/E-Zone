from PIL import Image

im = Image.open('scratch/full_box.jpg')

# Let's crop around bottom left: x from 80 to 240, y from 440 to 490
c = im.crop((80, 440, 240, 490))
c.save('scratch/crop_25mtr.png')
print("Saved scratch/crop_25mtr.png")
