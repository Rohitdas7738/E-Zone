from PIL import Image

im = Image.open(r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded/media_1791102093800.jpg')
print("Image size:", im.size)

# Let's inspect the text on the box
# Red box is on the left
# Crop full box
box = im.crop((0, 0, 500, 500))
box.save('scratch/full_box.jpg')

# Let's also crop the upper right of the box where 25 Mtr / 50 Mtr usually is written
c1 = im.crop((150, 100, 450, 400))
c1.save('scratch/box_text.jpg')
print("Saved crops")
