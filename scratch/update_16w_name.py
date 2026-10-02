import re

# 1. Update locales.js
with open('js/data/locales.js', 'r', encoding='utf-8') as f:
    locales = f.read()

if 'JJ Ultra 16 Watt LED Light' not in locales:
    locales = locales.replace(
        '"16 Watt Matrix LED Light": "১৬ ওয়াট ম্যাট্রিক্স এলইডি লাইট",',
        '"16 Watt Matrix LED Light": "১৬ ওয়াট ম্যাট্রিক্স এলইডি লাইট",\n            "JJ Ultra 16 Watt LED Light": "জেজে আল্ট্রা ১৬ ওয়াট এলইডি লাইট",'
    )
    locales = locales.replace(
        '"16 Watt Matrix LED Light": "16 वॉट मैट्रिक्स एलईडी लाइट",',
        '"16 Watt Matrix LED Light": "16 वॉट मैट्रिक्स एलईडी लाइट",\n            "JJ Ultra 16 Watt LED Light": "जेजे अल्ट्रा 16 वॉट एलईडी लाइट",'
    )
    with open('js/data/locales.js', 'w', encoding='utf-8') as f:
        f.write(locales)
    print("locales.js updated successfully")
else:
    print("locales.js already contains JJ Ultra 16 Watt LED Light")

# 2. Update DOC-20260821-WA0010.html
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()

target = '{"id":"bl-16w-jj","name":"16 Watt Matrix LED Light","category":"lights and decoratives light","brand":"JJ Ultra","price":189,"emoji":"💡","spec":"16W Premium internal circuitry surge safe lamp",'
replacement = '{"id":"bl-16w-jj","name":"JJ Ultra 16 Watt LED Light","category":"lights and decoratives light","brand":"JJ Ultra","price":189,"emoji":"💡","spec":"16W Premium internal circuitry surge safe lamp","image":"product-images/bl-16w-jj.webp","images":["product-images/bl-16w-jj.webp"],'

if target in doc:
    doc = doc.replace(target, replacement)
    print("DOC-20260821-WA0010.html product record updated")

if '"JJ Ultra 16 Watt LED Light"' not in doc:
    doc = doc.replace(
        '"16 Watt Matrix LED Light": "১৬ ওয়াট ম্যাট্রিক্স এলইডি লাইট",',
        '"16 Watt Matrix LED Light": "১৬ ওয়াট ম্যাট্রিক্স এলইডি লাইট",\n            "JJ Ultra 16 Watt LED Light": "জেজে আল্ট্রা ১৬ ওয়াট এলইডি লাইট",'
    )
    doc = doc.replace(
        '"16 Watt Matrix LED Light": "16 वॉट मैट्रिक्स एलईडी लाइट",',
        '"16 Watt Matrix LED Light": "16 वॉट मैट्रिक्स एलईडी लाइट",\n            "JJ Ultra 16 Watt LED Light": "जेजे अल्ट्रा 16 वॉट एलईडी लाइट",'
    )
    print("DOC-20260821-WA0010.html translations updated")

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc)
print("DOC-20260821-WA0010.html written successfully")
