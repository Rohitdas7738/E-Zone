import os

terms = ['800', '2800', '4600']
files = ['js/data/products.js', 'product.html', 'checkout.html', 'DOC-20260821-WA0010.html', 'E-Zone_Products_Catalogue.html', 'scratch/eval_engine.js']

for fpath in files:
    if os.path.exists(fpath):
        with open(fpath, 'r', encoding='utf-8') as f:
            content = f.read()
        for t in terms:
            if t in content:
                count = content.count(t)
                print(f'{fpath}: found "{t}" {count} times')
