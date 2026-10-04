from PIL import Image

im = Image.open(r'C:/Users/LENOVO/.gemini/antigravity-ide/brain/5ce2358f-1b4a-4295-af69-9263aafaea82/.user_uploaded/media_1791132528617.jpg')
print("Format:", im.format, "Size:", im.size, "Mode:", im.mode)

# Check corner pixel to see background color
print("Corner (0,0):", im.getpixel((0,0)))
