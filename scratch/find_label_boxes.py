from PIL import Image

def find_label_boxes(img_path):
    im = Image.open(img_path).convert('RGB')
    w, h = im.size
    cols = []
    for x in range(w):
        dark = sum(1 for y in range(h) if any(c < 180 for c in im.getpixel((x, y))))
        cols.append(dark > 0)
    
    boxes = []
    in_box = False
    start_x = 0
    for x, is_dark in enumerate(cols):
        if is_dark and not in_box:
            in_box = True
            start_x = x
        elif not is_dark and in_box:
            # check if gap is small (like between characters in a word)
            in_box = False
            boxes.append((start_x, x))
    if in_box:
        boxes.append((start_x, w))
        
    # Merge boxes if gap < 15
    merged = []
    for b in boxes:
        if not merged:
            merged.append(b)
        else:
            prev = merged[-1]
            if b[0] - prev[1] < 15:
                merged[-1] = (prev[0], b[1])
            else:
                merged.append(b)
    return merged

for r in [1, 2, 3, 4]:
    boxes = find_label_boxes(f'scratch/row{r}_labels.png')
    print(f"Row {r} label boxes ({len(boxes)}): {boxes}")
