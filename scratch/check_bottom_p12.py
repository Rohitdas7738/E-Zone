from PIL import Image

im = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789573651331.png')
w, h = im.size

print("Total height:", h)

for y in range(600, h, 10):
    nonwhite = sum(1 for x in range(w) if any(c < 245 for c in im.getpixel((x, y))[:3]))
    print(f"y={y}: nonwhite={nonwhite}")
