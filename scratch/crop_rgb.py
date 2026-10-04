from PIL import Image

im = Image.open(r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded/media_1791132528617.jpg')
c = im.crop((80, 440, 240, 490))
c.save('scratch/crop_rgb_25m.png')
print("Saved scratch/crop_rgb_25m.png")
