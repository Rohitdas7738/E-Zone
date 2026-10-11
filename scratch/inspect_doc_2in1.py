import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    text = f.read()

pos = text.find('jj-2in1-strip-light')
if pos != -1:
    start = text.rfind('{"id":', 0, pos)
    end = text.find('{"id":', pos)
    print(text[start:end])
