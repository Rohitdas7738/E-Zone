import json

path = r'C:\Users\LENOVO\.gemini\antigravity-ide\brain\e9720c65-c85e-4b06-b731-bedfce585d15\.system_generated\logs\transcript.jsonl'

with open(path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

print(f"Total transcript steps: {len(lines)}")

# Let's inspect the last few USER_INPUT steps
for line in lines[-10:]:
    obj = json.loads(line)
    if obj.get('type') == 'USER_INPUT' or 'media' in line:
        print(f"Step {obj.get('step_index')}, type={obj.get('type')}")
        # Look for media paths in content or fields
        content_str = json.dumps(obj)
        import re
        media_matches = re.findall(r'media_\d+\.[a-zA-Z0-9]+', content_str)
        if media_matches:
            print(f"  Media found: {set(media_matches)}")
