import os
import shutil
from PIL import Image
import numpy as np

source_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.user_uploaded\media_1789534240174.png'
dest_dir = r'c:\Users\LENOVO\Downloads\Client\E-Zone\product-images'
os.makedirs(dest_dir, exist_ok=True)

im = Image.open(source_path).convert('RGB')
arr = np.array(im)

row_defs = [
    ('row1', 60, 200, [
        ('aroma-a1101', 'A1101 Master 1 Way', ['a1101', 'a-1101', 'aroma-a1101-master']),
        ('aroma-a1101-solo', 'A1101 Solo 1 Way', ['a1101-solo', 'a-1101-solo', 'aroma-a1101-s', 'a1101-s']),
        ('aroma-a1102', 'A1102 10A 2 Way', ['a1102', 'a-1102']),
        ('aroma-a1104', 'A1104 10A 1 Way Ind', ['a1104', 'a-1104']),
        ('aroma-a1105', 'A1105 10A Bell Ind', ['a1105', 'a-1105']),
        ('aroma-a1106', 'A1106 20A 1 Way', ['a1106', 'a-1106']),
        ('aroma-a1107', 'A1107 20A 2 Way', ['a1107', 'a-1107']),
        ('aroma-a1108', 'A1108 20A 1 Way Ind', ['a1108', 'a-1108']),
        ('aroma-a1109', 'A1109 25A Porcelain', ['a1109', 'a-1109']),
        ('aroma-a1110', 'A1110 25A Porcelain Ind', ['a1110', 'a-1110'])
    ]),
    ('row2', 265, 405, [
        ('aroma-b1101', 'B1101 Decent 1 Way', ['b1101', 'b-1101', 'aroma-b1101-decent']),
        ('aroma-b1101-rock', 'B1101 Rock 1 Way', ['b1101-rock', 'b-1101-rock', 'aroma-b1101-r', 'b1101-r']),
        ('aroma-b1102', 'B1102 10A 2 Way', ['b1102', 'b-1102']),
        ('aroma-b1104', 'B1104 10A 1 Way Ind', ['b1104', 'b-1104']),
        ('aroma-b1105', 'B1105 10A Bell Ind', ['b1105', 'b-1105']),
        ('aroma-b1106', 'B1106 20A 1 Way', ['b1106', 'b-1106']),
        ('aroma-b1107', 'B1107 20A 2 Way', ['b1107', 'b-1107']),
        ('aroma-b1108', 'B1108 20A 1 Way Ind', ['b1108', 'b-1108']),
        ('aroma-n1101', 'N1101 10A 1 Way', ['n1101', 'n-1101']),
        ('aroma-n1102', 'N1102 10A 2 Way', ['n1102', 'n-1102']),
        ('aroma-n1103', 'N1103 10A Bell', ['n1103', 'n-1103'])
    ]),
    ('row3', 465, 605, [
        ('aroma-n1106', 'N1106 20A 1 Way', ['n1106', 'n-1106']),
        ('aroma-n1108', 'N1108 20A 1 Way Ind', ['n1108', 'n-1108']),
        ('aroma-c1101', 'C1101 10A 1 Way', ['c1101', 'c-1101']),
        ('aroma-c1102', 'C1102 10A 2 Way', ['c1102', 'c-1102']),
        ('aroma-c1103', 'C1103 10A Bell', ['c1103', 'c-1103']),
        ('aroma-c1106', 'C1106 20A 1 Way', ['c1106', 'c-1106']),
        ('aroma-c1107', 'C1107 20A 2 Way', ['c1107', 'c-1107']),
        ('aroma-b1114', 'B1114 10A 1 Way 2M', ['b1114', 'b-1114']),
        ('aroma-b1118', 'B1118 10A Bell Ind 2M', ['b1118', 'b-1118']),
        ('aroma-b1121', 'B1121 20A 1 Way Ind 2M', ['b1121', 'b-1121']),
        ('aroma-b1122', 'B1122 32A DP Ind 2M', ['b1122', 'b-1122'])
    ])
]

def trim_white(image, threshold=245):
    img_arr = np.array(image.convert('RGB'))
    non_white = np.any(img_arr < threshold, axis=2)
    y_idx, x_idx = np.where(non_white)
    if len(y_idx) == 0 or len(x_idx) == 0:
        return image
    y1, y2 = y_idx.min(), y_idx.max() + 1
    x1, x2 = x_idx.min(), x_idx.max() + 1
    # Add tiny padding
    pad = 2
    y1 = max(0, y1 - pad)
    y2 = min(image.height, y2 + pad)
    x1 = max(0, x1 - pad)
    x2 = min(image.width, x2 + pad)
    return image.crop((x1, y1, x2, y2))

def create_square_canvas(cropped, canvas_size=600, target_size=500):
    trimmed = trim_white(cropped)
    tw, th = trimmed.size
    
    # Scale to fit comfortably in canvas
    scale = target_size / max(tw, th)
    nw = int(tw * scale)
    nh = int(th * scale)
    
    resized = trimmed.resize((nw, nh), Image.Resampling.LANCZOS)
    
    canvas = Image.new('RGB', (canvas_size, canvas_size), (255, 255, 255))
    offset_x = (canvas_size - nw) // 2
    offset_y = (canvas_size - nh) // 2
    canvas.paste(resized, (offset_x, offset_y))
    return canvas

generated_files = []

for rname, y1, y2, items_meta in row_defs:
    slice_arr = arr[y1:y2, :, :]
    col_sums = np.sum(np.any(slice_arr < 240, axis=2), axis=0)
    in_item = False
    col_ranges = []
    start = 0
    for x in range(len(col_sums)):
        if col_sums[x] > 5 and not in_item:
            in_item = True
            start = x
        elif col_sums[x] <= 5 and in_item:
            in_item = False
            if x - start > 15:
                col_ranges.append((start, x))
    if in_item and len(col_sums) - start > 15:
        col_ranges.append((start, len(col_sums)))
    
    for idx, ((fname, label, aliases), (x1, x2)) in enumerate(zip(items_meta, col_ranges)):
        cx1 = max(0, x1 - 4)
        cx2 = min(im.width, x2 + 4)
        cy1 = max(0, y1 - 4)
        cy2 = min(im.height, y2 + 4)
        cropped = im.crop((cx1, cy1, cx2, cy2))
        
        canvas = create_square_canvas(cropped, canvas_size=600, target_size=500)
        
        main_out = os.path.join(dest_dir, f'{fname}.webp')
        canvas.save(main_out, 'WEBP', quality=98, method=6)
        generated_files.append(main_out)
        print(f'Saved {fname}.webp ({label})')
        
        for alias in aliases:
            alias_out = os.path.join(dest_dir, f'{alias}.webp')
            shutil.copyfile(main_out, alias_out)
            generated_files.append(alias_out)

# Now map the 10 catalog items without individual photos to family counterparts
family_mappings = [
    ('aroma-a1103', 'aroma-a1105', ['a1103', 'a-1103']),
    ('aroma-b1103', 'aroma-b1105', ['b1103', 'b-1103']),
    ('aroma-n1104', 'aroma-n1108', ['n1104', 'n-1104']),
    ('aroma-n1105', 'aroma-n1103', ['n1105', 'n-1105']),
    ('aroma-n1107', 'aroma-n1102', ['n1107', 'n-1107']),
    ('aroma-b1115', 'aroma-b1114', ['b1115', 'b-1115']),
    ('aroma-b1116', 'aroma-b1118', ['b1116', 'b-1116']),
    ('aroma-b1117', 'aroma-b1118', ['b1117', 'b-1117']),
    ('aroma-b1119', 'aroma-b1114', ['b1119', 'b-1119']),
    ('aroma-b1120', 'aroma-b1114', ['b1120', 'b-1120'])
]

for target_id, source_id, aliases in family_mappings:
    src_file = os.path.join(dest_dir, f'{source_id}.webp')
    if os.path.exists(src_file):
        tgt_file = os.path.join(dest_dir, f'{target_id}.webp')
        shutil.copyfile(src_file, tgt_file)
        generated_files.append(tgt_file)
        print(f'Mapped {target_id}.webp from {source_id}.webp')
        for alias in aliases:
            alias_out = os.path.join(dest_dir, f'{alias}.webp')
            shutil.copyfile(tgt_file, alias_out)
            generated_files.append(alias_out)

print(f'\nTotal generated WebP files in product-images/: {len(generated_files)}')
