from PIL import Image

im = Image.open(r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\0901acba-23b4-40c8-8a2f-3b63e9586d5e\.user_uploaded\media_1791570329494.png')
w, h = im.size

# Phone 3 is on the right side: roughly x in [670, 985], y in [20, 535]
# Let's crop the 4 accessory thumbnails in Phone 3:
# The accessory row is around y in [135, 195]
# Let's crop them carefully:
# Card 1 (Adapter): x in [687, 747], y in [138, 195]
# Card 2 (LED Strip Connector): x in [765, 825], y in [138, 195]
# Card 3 (RGB Controller): x in [843, 903], y in [138, 195]
# Card 4 (Aluminium Channel): x in [918, 975], y in [138, 195]

im.crop((685, 138, 748, 195)).save('product-images/acc-12v-5a-adapter.webp', 'WEBP', quality=95)
im.crop((762, 138, 826, 195)).save('product-images/acc-strip-connector.webp', 'WEBP', quality=95)
im.crop((842, 138, 902, 195)).save('product-images/acc-rgb-controller.webp', 'WEBP', quality=95)
im.crop((916, 138, 976, 195)).save('product-images/acc-aluminium-channel.webp', 'WEBP', quality=95)

# Also in Phone 2:
# Item 1 (RGB LED Strip Light): x in [365, 415], y in [185, 235]
# Item 2 (12V 2A Adapter): x in [365, 415], y in [310, 360]
# Item 3 (Strip Light Connector): x in [365, 415], y in [440, 485]
im.crop((365, 184, 416, 235)).save('product-images/cart-strip-light.webp', 'WEBP', quality=95)
im.crop((365, 308, 416, 360)).save('product-images/cart-12v-2a-adapter.webp', 'WEBP', quality=95)
im.crop((365, 436, 416, 487)).save('product-images/cart-strip-connector.webp', 'WEBP', quality=95)

print("Saved accessory & cart item crops successfully!")
