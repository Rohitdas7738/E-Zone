import os

with open('js/data/products.js', 'r', encoding='utf-8') as f:
    pjs = f.read()

assert '"name": "Rope Controller 25 Meter"' in pjs
assert '"price": 59' in pjs
assert 'product-images/jj-rope-controller-25m.webp' in pjs
assert 'product-images/jj-rope-controller-25m-unit.webp' in pjs
assert 'product-images/jj-rope-controller-25m-label.webp' in pjs
assert 'product-images/jj-rope-controller-25m-dims.webp' in pjs
print('products.js verified!')

with open('DOC-20260821-WA0010.html', 'r', encoding='utf-8') as f:
    doc = f.read()
assert '"name":"Rope Controller 25 Meter"' in doc
assert '"price":59' in doc
print('DOC-20260821-WA0010.html verified!')

with open('E-Zone_Products_Catalogue.html', 'r', encoding='utf-8') as f:
    cat = f.read()
assert '<div>Rope Controller 25 Meter</div>' in cat
assert '₹59' in cat
print('E-Zone_Products_Catalogue.html verified!')

with open('product.html', 'r', encoding='utf-8') as f:
    phtml = f.read()
assert "driverName: 'Rope Controller 25 Meter'" in phtml
assert "product-images/jj-rope-controller-25m.webp" in phtml
print('product.html verified!')

# Verify all 4 images exist on disk
for img in [
    'product-images/jj-rope-controller-25m.webp',
    'product-images/jj-rope-controller-25m-unit.webp',
    'product-images/jj-rope-controller-25m-label.webp',
    'product-images/jj-rope-controller-25m-dims.webp'
]:
    assert os.path.exists(img), f"Missing: {img}"
    print(f"File exists: {img} ({os.path.getsize(img)} bytes)")

print("\nALL VERIFICATIONS PASSED 100%!")
