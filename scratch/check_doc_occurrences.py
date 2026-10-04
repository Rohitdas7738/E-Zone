import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    text = f.read()

import re
print("Occurrences of tl-20w-ph in DOC:")
for m in re.finditer(r'.{0,60}tl-20w-ph.{0,60}', text):
    print(m.group(0))

print("\nOccurrences of lt-capsule in DOC:")
for m in re.finditer(r'.{0,60}lt-capsule.{0,60}', text):
    print(m.group(0))
