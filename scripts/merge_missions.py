import json
import re
import os

# Read files
with open('data/missions.json', 'r', encoding='utf-8') as f:
    content1 = f.read()
with open('data/missions_part2.json', 'r', encoding='utf-8') as f:
    content2 = f.read()

# Remove JS-style comments
content1 = re.sub(r'//.*$', '', content1, flags=re.MULTILINE)
content2 = re.sub(r'//.*$', '', content2, flags=re.MULTILINE)

# Parse JSON
arr1 = json.loads(content1)
arr2 = json.loads(content2)

# Merge
merged = arr1 + arr2

# Write merged file
with open('data/missions.json', 'w', encoding='utf-8') as f:
    json.dump(merged, f, ensure_ascii=False, indent=2)

# Remove part2 file
os.remove('data/missions_part2.json')

print(f'Merged {len(merged)} missions successfully!')