from PIL import Image

f1 = r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded/media_1791110477705.png'
f2 = r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded/media_1791110570259.png'

im1 = Image.open(f1)
im2 = Image.open(f2)

print('Image 1 (Black):', im1.format, im1.size, im1.mode)
print('Image 2 (White):', im2.format, im2.size, im2.mode)
