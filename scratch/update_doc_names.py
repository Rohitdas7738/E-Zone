with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    text = f.read()

# 1. Update product names in originalProducts
text = text.replace(
    '{"id":"jj-ultra-strip-lights-120-leds","name":"JJ ultra Strip Lights (120 LEDS)"',
    '{"id":"jj-ultra-strip-lights-120-leds","name":"Strip Lights (120 LEDS)"'
)
text = text.replace(
    '{"id":"jj-ultra-strips-240-leds","name":"JJ ultra Strips 240 leds"',
    '{"id":"jj-ultra-strips-240-leds","name":"Strip Lights (240 LEDS)"'
)

# 2. Add translations to translationsBn
target_bn = '"JJ ultra Strip Lights (120 LEDS)": "জেজে আল্ট্রা স্ট্রিপ লাইটস (১২০ এলইডি)",'
insert_bn = '"Strip Lights (120 LEDS)": "স্ট্রিপ লাইটস (১২০ এলইডি)",\n            "Strip Lights (240 LEDS)": "স্ট্রিপ লাইটস (২৪০ এলইডি)",\n            '
if '"Strip Lights (120 LEDS)"' not in text:
    assert target_bn in text, "target_bn not found in DOC HTML"
    text = text.replace(target_bn, insert_bn + target_bn, 1)

# 3. Add translations to translationsHi
target_hi = '"JJ ultra Strip Lights (120 LEDS)": "जेजे अल्ट्रा स्ट्रिप लाइट्स (120 एलईडी)",'
insert_hi = '"Strip Lights (120 LEDS)": "स्ट्रिप लाइट्स (120 एलईडी)",\n            "Strip Lights (240 LEDS)": "स्ट्रिप लाइट्स (240 एलईडी)",\n            '
if 'स्ट्रिप लाइट्स (120 एलईडी)' not in text:
    assert target_hi in text, "target_hi not found in DOC HTML"
    text = text.replace(target_hi, insert_hi + target_hi, 1)

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(text)

print("Updated DOC-20260821-WA0010.html successfully!")
