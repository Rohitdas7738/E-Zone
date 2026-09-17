from PIL import Image

for fname in ['media_1789573260574.jpg', 'media_1789573609341.jpg', 'media_1789615138266.jpg']:
    p = rf'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\{fname}'
    im = Image.open(p)
    # crop bottom left corner where page number is located (y: 950..1024, x: 0..150)
    page_num = im.crop((0, int(im.height * 0.94), int(im.width * 0.2), im.height))
    page_num.save(f'scratch/pagenum_{fname}.png')
    print(f"Saved scratch/pagenum_{fname}.png")
