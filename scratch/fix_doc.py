with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    text = f.read()

# Fix PRODUCT_IMAGES in DOC
target_cfg = '"jj-rope-60leds-50m": "jj-rope-60leds-50m",'
insert_cfg = '"jj-ultra-strip-lights-120-leds": "jj-rope-light-warm-white",\n            "jj-ultra-strips-240-leds": "jj-rope-light-warm-white",\n            '

if '"jj-ultra-strip-lights-120-leds"' not in text:
    assert target_cfg in text, "target_cfg not found in DOC HTML"
    text = text.replace(target_cfg, insert_cfg + target_cfg, 1)
    print("Added strip lights to DOC PRODUCT_IMAGES")

# Fix translationsBn in DOC
target_bn = '"COB Light": "সিওবি লাইট",'
insert_bn = '"JJ ultra Strip Lights (120 LEDS)": "জেজে আল্ট্রা স্ট্রিপ লাইটস (১২০ এলইডি)",\n            "JJ ultra Strips 240 leds": "জেজে আল্ট্রা স্ট্রিপস ২৪০ এলইডি",\n            '

if '"JJ ultra Strip Lights (120 LEDS)"' not in text:
    assert target_bn in text, "target_bn not found in DOC HTML"
    text = text.replace(target_bn, insert_bn + target_bn, 1)
    print("Added strip lights to DOC translationsBn")

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(text)
print("DOC HTML updated successfully!")
