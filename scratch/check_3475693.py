from PIL import Image

im = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789573475693.jpg')
print("media_1789573475693.jpg size:", im.size)
im.save('scratch/test_3475693.png')
