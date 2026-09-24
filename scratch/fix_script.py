with open('scratch/add_page34_data.js', 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace('Cord Length:', '"Cord Length":')

with open('scratch/add_page34_data.js', 'w', encoding='utf-8') as f:
    f.write(text)

print("Fixed Cord Length keys in add_page34_data.js")
