from PIL import Image

im = Image.open('product-images/jj-rope-light-warm-white.webp')
print('Image size:', im.size)

# The red box is roughly in the left-top region: x from 0 to 450, y from 100 to 550
# Let's crop the box area to inspect text
box_crop = im.crop((50, 100, 450, 500))
box_crop.save('scratch/box_crop.png')
print('Saved scratch/box_crop.png')
