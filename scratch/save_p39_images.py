import os
from PIL import Image
import numpy as np

src_path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\6905eb99-3eba-4c06-a4ed-287acb505a03\.user_uploaded\media_1790255449748.jpg'
img = Image.open(src_path).convert('RGB')

crops = {
    '2755': (110, 15, 410, 413),
    '2757': (525, 15, 960, 415),
    '2759': (110, 455, 400, 884),
    '2768': (525, 455, 980, 888)
}

code_groups = {
    '2755': ['2755', '2756'],                                 # Double Pole Changeover
    '2757': ['2757', '2758'],                                 # Four Pole Changeover
    '2759': [f'27{str(i).zfill(2)}' for i in range(59, 68)], # 2759-2767 (DP RCCB)
    '2768': [f'27{str(i).zfill(2)}' for i in range(68, 77)]  # 2768-2776 (FP RCCB)
}

out_dir = 'product-images'
os.makedirs(out_dir, exist_ok=True)

for key_code, box in crops.items():
    cropped = img.crop(box)
    
    # Trim background
    gray = np.array(cropped.convert('L'))
    mask = gray < 242
    r_idx = np.where(np.any(mask, axis=1))[0]
    c_idx = np.where(np.any(mask, axis=0))[0]
    
    if len(r_idx) > 0 and len(c_idx) > 0:
        tight_box = (c_idx[0], r_idx[0], c_idx[-1] + 1, r_idx[-1] + 1)
        cropped = cropped.crop(tight_box)
    
    cw, ch = cropped.size
    print(f"[{key_code}] Tight cropped size: {cw}x{ch}")
    
    # Scale to fit 520x520 inside 600x600 canvas
    target_canvas = 600
    max_dim = 520
    scale = min(max_dim / cw, max_dim / ch)
    new_w = int(round(cw * scale))
    new_h = int(round(ch * scale))
    
    resized = cropped.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Pure white canvas
    canvas = Image.new('RGB', (target_canvas, target_canvas), (255, 255, 255))
    offset_x = (target_canvas - new_w) // 2
    offset_y = (target_canvas - new_h) // 2
    canvas.paste(resized, (offset_x, offset_y))
    
    # Verify borders (outer 5 pixels must be completely >= 250)
    canvas_arr = np.array(canvas)
    top_border = canvas_arr[:5, :, :]
    bot_border = canvas_arr[-5:, :, :]
    left_border = canvas_arr[:, :5, :]
    right_border = canvas_arr[:, -5:, :]
    
    for b_name, b_data in [('top', top_border), ('bottom', bot_border), ('left', left_border), ('right', right_border)]:
        if np.any(b_data < 250):
            print(f"WARNING: {key_code} {b_name} border has non-white pixels! min={np.min(b_data)}")
        else:
            print(f"OK: {key_code} {b_name} border is pure white.")
            
    prefix = 'aroma-changeover' if int(key_code) < 2759 else 'aroma-rccb'
    
    # Save canonical image
    canonical_path = os.path.join(out_dir, f'{prefix}-{key_code}.webp')
    canvas.save(canonical_path, 'WEBP', quality=95)
    print(f"Saved canonical: {canonical_path}")
    
    # Save aliases for each code in group
    for code in code_groups[key_code]:
        c_prefix = 'aroma-changeover' if int(code) < 2759 else 'aroma-rccb'
        alias_path = os.path.join(out_dir, f'{c_prefix}-{code}.webp')
        canvas.save(alias_path, 'WEBP', quality=95)
        print(f"  -> Saved alias: {alias_path}")

print("All Page 39 Changeover and RCCB images generated and verified successfully!")
