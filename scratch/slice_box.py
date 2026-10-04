from PIL import Image

im = Image.open('scratch/full_box.jpg')
w, h = im.size

# Let's save smaller crops:
# Top-left, Top-right, Mid-left, Mid-right, Bot-left, Bot-right
crops = [
    ('top_left', (0, 0, w//2, h//3)),
    ('top_right', (w//2, 0, w, h//3)),
    ('mid_left', (0, h//3, w//2, 2*h//3)),
    ('mid_right', (w//2, h//3, w, 2*h//3)),
    ('bot_left', (0, 2*h//3, w//2, h)),
    ('bot_right', (w//2, 2*h//3, w, h))
]

for name, bbox in crops:
    c = im.crop(bbox)
    c.save(f'scratch/box_{name}.jpg')
    print(f'Saved scratch/box_{name}.jpg')
