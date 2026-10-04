from PIL import Image

im = Image.open('product-images/jj-rope-light-50m-warm-white.webp')
c = im.crop((80, 440, 240, 490))
c.save('scratch/crop_50m_check.png')
print("Saved scratch/crop_50m_check.png")
