with open('js/data/products.js', 'r', encoding='utf-8') as f:
    text = f.read()

for pid in ['jj-rope-light-25m', 'jj-rope-light-50m', 'jj-rope-60leds-50m', 'jj-led-driver-rope-light']:
    idx = text.find(f'"id": "{pid}"')
    if idx != -1:
        end = text.find('},\n    {', idx)
        if end == -1: end = text.find('},\n', idx)
        print(text[idx-10:end+2].encode('ascii', 'backslashreplace').decode('ascii'))
        print('='*50)
    else:
        print(f'{pid} NOT FOUND')
