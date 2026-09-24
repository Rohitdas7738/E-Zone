import os
from PIL import Image

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790226888425.jpg'
img = Image.open(src_path).convert('RGB')

output_dir = 'product-images'
os.makedirs(output_dir, exist_ok=True)

bboxes = {
    '2561': ((161, 40, 290, 190), 'aroma-plug-2561.webp'),
    '2562': ((356, 15, 492, 190), 'aroma-plug-2562.webp'),
    '2563': ((553, 17, 655, 190), 'aroma-plug-2563.webp'),
    '2564': ((744, 9, 819, 190), 'aroma-plug-2564.webp'),
    '2565': ((74, 274, 161, 412), 'aroma-plug-2565.webp'),
    '2566': ((193, 226, 282, 412), 'aroma-plug-2566.webp'),
    '2565A': ((359, 220, 453, 412), 'aroma-plug-2565a.webp'),
    '2566A': ((511, 225, 605, 412), 'aroma-plug-2566a.webp'),
    '2567': ((666, 239, 768, 412), 'aroma-holder-2567.webp'),
    '2568': ((843, 236, 942, 412), 'aroma-holder-2568.webp'),
    '2569': ((56, 444, 284, 582), 'aroma-holder-2569.webp'),
    '2570': ((322, 445, 478, 582), 'aroma-holder-2570.webp'),
    '2571': ((482, 442, 620, 582), 'aroma-holder-2571.webp'),
    '2572': ((647, 445, 793, 582), 'aroma-holder-2572.webp'),
    '2573': ((829, 448, 968, 582), 'aroma-holder-2573.webp'),
    '2576': ((116, 623, 233, 738), 'aroma-holder-2576.webp'),
    '2577': ((270, 630, 384, 738), 'aroma-holder-2577.webp'),
    '2578': ((459, 615, 599, 738), 'aroma-holder-2578.webp'),
    '2579': ((656, 615, 786, 738), 'aroma-holder-2579.webp'),
    '2580': ((138, 770, 367, 900), 'aroma-holder-2580.webp'),
    '2581': ((387, 770, 615, 898), 'aroma-holder-2581.webp'),
    '2582': ((633, 770, 869, 900), 'aroma-holder-2582.webp'),
}

TARGET_SIZE = 600
INNER_MAX = 480

for code, (bbox, filename) in bboxes.items():
    x1, y1, x2, y2 = bbox
    crop = img.crop((x1, y1, x2 + 1, y2 + 1))
    w, h = crop.size
    
    scale = INNER_MAX / max(w, h)
    new_w = max(1, int(round(w * scale)))
    new_h = max(1, int(round(h * scale)))
    resized = crop.resize((new_w, new_h), Image.Resampling.LANCZOS)

    canvas = Image.new('RGB', (TARGET_SIZE, TARGET_SIZE), (255, 255, 255))
    paste_x = (TARGET_SIZE - new_w) // 2
    paste_y = (TARGET_SIZE - new_h) // 2
    canvas.paste(resized, (paste_x, paste_y))

    out_path = os.path.join(output_dir, filename)
    canvas.save(out_path, 'WEBP', quality=95)
    print(f"Saved {out_path} ({w}x{h} -> {new_w}x{new_h})")

    # Also save alias: aroma-aero-{code.lower()}.webp
    alias_path = os.path.join(output_dir, f'aroma-aero-{code.lower()}.webp')
    canvas.save(alias_path, 'WEBP', quality=95)

print("Page 31 images processed and saved successfully!")
