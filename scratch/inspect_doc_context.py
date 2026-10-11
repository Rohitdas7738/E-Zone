import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    text = f.read()

pos = text.find('jj-rgb-controller')
if pos != -1:
    start = max(0, pos - 200)
    end = min(len(text), pos + 500)
    print(text[start:end])
