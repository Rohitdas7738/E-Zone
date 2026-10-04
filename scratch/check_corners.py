from PIL import Image

f1 = r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded/media_1791110477705.png'
f2 = r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded/media_1791110570259.png'

im1 = Image.open(f1)
im2 = Image.open(f2)

# Check corner pixels
print('im1 corner (0,0):', im1.getpixel((0,0)))
print('im2 corner (0,0):', im2.getpixel((0,0)))
