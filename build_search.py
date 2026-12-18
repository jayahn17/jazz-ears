#!/usr/bin/env python3
"""Turn OCR'd lecture text (ocr/*.txt, pages separated by form feeds) into lectures.json for in-app search."""
import json, re, glob, os
here = os.path.dirname(os.path.abspath(__file__))
out = []
def pages():
    for d in sorted(glob.glob(os.path.join(here, 'ocr', '*', ''))):
        name = os.path.basename(d.rstrip('/')).replace('_-_', ' - ').replace('_', ' ')
        for f in sorted(glob.glob(os.path.join(d, 'p-*.txt'))):
            yield name, int(re.findall(r'(\d+)\.txt$', f)[0]), open(f, errors='ignore').read()
for name, i, t in pages():
    if True:
        t = re.sub(r'[ \t]+', ' ', t)
        t = re.sub(r'\n\s*\n+', '\n', t).strip()
        if len(t) > 80:
            out.append({'src': name, 'p': i, 'text': t})
json.dump(out, open(os.path.join(here, 'lectures.json'), 'w'))
print(len(out), 'pages')
