#!/usr/bin/env python3
"""Extract textbook listening guides (title, year, instruments, timed cues) from OCR text into guides.json."""
import json, re, glob, os
here = os.path.dirname(os.path.abspath(__file__))
INSTR = ['trumpet','cornet','clarinet','trombone','soprano sax','alto sax','tenor sax','baritone sax','piano','electric piano',
         'guitar','banjo','bass','tuba','drums','vibraphone','flute','French horn','synthesizer','conga','organ','vocal','percussion','violin']
TIME = re.compile(r"(?<![\d])(\d)\s?[°’'/‘`:]\s?(\d\d)\s?[\"”“]\s*(.*)")
TITLE = re.compile(r"[“\"]([^”\"]{3,60})[”\"]")
def norm(x): return re.sub(r'[^a-z0-9]', '', x.lower().replace('mister', 'mr'))
def match(ch, title):
    n = re.search(r'Ch_(\d+)', ch).group(1); wk = '2' if n == '10' else n
    t = norm(title or 'Back in Your Own Back Yard')[:9]
    for d in glob.glob(os.path.join(here, 'audio', f'WK{wk} *')):
        c = [m for m in sorted(glob.glob(os.path.join(d, '*.mp3'))) if norm(os.path.basename(m)).startswith(t)]
        if ch.startswith('Ch_8') and len(c) > 1: c = [m for m in c if ' CB' in m] or c
        if c: return os.path.basename(d) + '/' + os.path.basename(c[0])
    return ''
out = []
for f in sorted(glob.glob(os.path.join(here, 'ocr', 'Ch_*.txt'))):
    lines = open(f, errors='ignore').read().split('\n')
    idx = [i for i, l in enumerate(lines) if re.search(r'LISTENING GUIDE C', l, re.I)]
    for k, i in enumerate(idx):
        end = idx[k+1] if k+1 < len(idx) else min(len(lines), i+140)
        block = lines[i:end]
        title = ''
        for l in block[1:5]:
            m = TITLE.search(l)
            if m: title = m.group(1).strip(); by = l[m.end():].strip(' |'); break
        else: by = ''
        head = ' '.join(block[:16])
        yrs = re.findall(r'\b(19\d\d)\b', head)
        ins = [x for x in INSTR if re.search(r'\b'+re.escape(x), head, re.I)]
        cues = {}
        for l in block:
            for seg in l.split('|'):
                m = TIME.search(seg)
                if m:
                    t = int(m.group(1))*60 + int(m.group(2)); txt = re.sub(r'\s+', ' ', m.group(3)).strip(' .|')
                    if len(txt) > 8 and t not in cues: cues[t] = txt[:200]
        out.append({'ch': os.path.basename(f)[:-4], 'title': title, 'by': re.sub(r'^(by|featuring)\s+', '', by, flags=re.I)[:80],
                    'year': min(yrs) if yrs else '', 'track': match(os.path.basename(f), title), 'instruments': ins, 'cues': sorted(cues.items())})
json.dump(out, open(os.path.join(here, 'guides.json'), 'w'), indent=0)
for g in out: print(f"{'OK ' if g['track'] else '-- '}{g['ch'][:8]:9}{g['title'][:34]:36}{g['year']:6}{len(g['cues']):3} cues  {','.join(g['instruments'])[:60]}")
