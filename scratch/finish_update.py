with open('js/data/products.js', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Lines between jj-ultra-strip-lights-120-leds and jj-rope-60leds-50m
in_strip = False
new_lines = []
for line in lines:
    if '"id": "jj-ultra-strip-lights-120-leds"' in line:
        in_strip = True
    elif '"id": "jj-rope-60leds-50m"' in line:
        in_strip = False
    
    if in_strip:
        line = line.replace('jj-rope-light-', 'jj-strip-light-')
    new_lines.append(line)

with open('js/data/products.js', 'w', encoding='utf-8') as f:
    f.writelines(new_lines)
print("Updated js/data/products.js successfully!")

# Update js/data/config.js
with open('js/data/config.js', 'r', encoding='utf-8') as f:
    cfg = f.read()

cfg = cfg.replace(
    '"jj-ultra-strip-lights-120-leds": "jj-rope-light-warm-white"',
    '"jj-ultra-strip-lights-120-leds": "jj-strip-light-warm-white"'
)
cfg = cfg.replace(
    '"jj-ultra-strips-240-leds": "jj-rope-light-warm-white"',
    '"jj-ultra-strips-240-leds": "jj-strip-light-warm-white"'
)

with open('js/data/config.js', 'w', encoding='utf-8') as f:
    f.write(cfg)
print("Updated js/data/config.js successfully!")

# Update DOC-20260821-WA0010.html
with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()

# In DOC HTML products:
doc = doc.replace(
    '{"id":"jj-ultra-strip-lights-120-leds","name":"JJ ultra Strip Lights (120 LEDS)"',
    '___MARKER_120___'
)
doc = doc.replace(
    '{"id":"jj-ultra-strips-240-leds","name":"JJ ultra Strips 240 leds"',
    '___MARKER_240___'
)
# Let's find the section for both markers up to jj-rope-60leds-50m
start_idx = doc.find('___MARKER_120___')
end_idx = doc.find('{"id":"jj-rope-60leds-50m"')

if start_idx != -1 and end_idx != -1:
    strip_section = doc[start_idx:end_idx]
    strip_section = strip_section.replace('jj-rope-light-', 'jj-strip-light-')
    strip_section = strip_section.replace('___MARKER_120___', '{"id":"jj-ultra-strip-lights-120-leds","name":"JJ ultra Strip Lights (120 LEDS)"')
    strip_section = strip_section.replace('___MARKER_240___', '{"id":"jj-ultra-strips-240-leds","name":"JJ ultra Strips 240 leds"')
    doc = doc[:start_idx] + strip_section + doc[end_idx:]

doc = doc.replace(
    '"jj-ultra-strip-lights-120-leds": "jj-rope-light-warm-white"',
    '"jj-ultra-strip-lights-120-leds": "jj-strip-light-warm-white"'
)
doc = doc.replace(
    '"jj-ultra-strips-240-leds": "jj-rope-light-warm-white"',
    '"jj-ultra-strips-240-leds": "jj-strip-light-warm-white"'
)

with open('DOC-20260821-WA0010.html', 'w', encoding='utf-8') as f:
    f.write(doc)
print("Updated DOC-20260821-WA0010.html successfully!")
