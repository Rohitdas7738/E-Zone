from PIL import Image

for fname in ['pagenum_media_1789573260574.jpg.png', 'pagenum_media_1789573609341.jpg.png', 'pagenum_media_1789615138266.jpg.png']:
    im = Image.open('scratch/' + fname)
    # Find red box (r > 150, g < 50, b < 50)
    red_pts = [(x, y) for y in range(im.height) for x in range(im.width) if im.getpixel((x, y))[0] > 150 and im.getpixel((x, y))[1] < 60]
    print(f"{fname}: {len(red_pts)} red pixels found")
