with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()

target = '{"id":"jj-led-driver-strip-lights"'
idx = doc.find(target)
if idx == -1:
    raise Exception("Driver not found in DOC")

end_idx = doc.find('}', idx)
old_entry = doc[idx:end_idx+1]

new_entry = '{"id":"jj-led-driver-strip-lights","name":"LED Driver for Strip Lights","category":"lights and decoratives light","brand":"JJ Ultra","price":249,"emoji":"⚡","spec":"JJ Ultra Heavy Duty Metal SMPS Power Supply LED Driver for 12V LED Strip Lights.","image":"product-images/jj-led-driver-strip.webp","images":["product-images/jj-led-driver-strip.webp","product-images/jj-led-driver-specs-3a.webp","product-images/jj-led-driver-application.webp","product-images/jj-led-driver-internal.webp","product-images/jj-led-driver-wiring.webp"],"variantImages":{"3 AMP Driver":"product-images/jj-led-driver-specs-3a.webp","5 AMP Driver":"product-images/jj-led-driver-specs-5a.webp","10 AMP Driver":"product-images/jj-led-driver-specs-10a.webp"},"subVariantPrices":{"3 AMP Driver":249,"5 AMP Driver":399,"10 AMP Driver":529}}'

doc = doc.replace(old_entry, new_entry, 1)

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc)

print("Updated DOC-20260821-WA0010.html successfully!")
