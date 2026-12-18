#!/usr/bin/env python3
"""Match each course track to a YouTube video and write youtube.js.

For every track in data.js it searches YouTube for "<title> <artist>", then picks the result whose
title matches and whose running time is closest to the local mp3 (audio/…). Matches are graded:
  exact      title matches and length within 3 s  -> almost certainly the same recording
  close      title matches and length within 12 s -> probably the same recording, different transfer
  unverified title matches but the length differs, or no local mp3 to compare -> may be another version
Needs node (to read data.js) and ffprobe (to measure the local mp3s). Run from the jazz/ folder:
  python3 build_youtube.py            # all tracks
  python3 build_youtube.py --only "Take Five"
  python3 build_youtube.py --world    # only the country playlists in world.js (no local audio, so always "unverified")
"""
import json, os, re, subprocess, sys, time, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36'
BAD = re.compile(r'\b(cover|lesson|tutorial|karaoke|backing track|play.?along|how to play|transcription|reaction|remix|8d|slowed|tribute|kpop|kids|nfl|espn|conservatorium|sheet music|feurich|miles davis night)\b', re.I)

def tracks():
    js = r"""
const fs = require('fs');
const code = fs.readFileSync('data.js', 'utf8') + fs.readFileSync('world.js', 'utf8') +
  ';JSON.stringify(TRACKS.map(t=>({id:t.id,title:t.title,who:t.who})).concat(' +
  'WORLD.flatMap(c=>c.lists.flatMap(l=>l.tracks.map((t,i)=>({id:"world/"+l.id+"/"+i,title:t[0],who:t[1]}))))))';
console.log(eval(code));
"""
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=HERE))

def duration(track_id):
    p = os.path.join(HERE, 'audio', track_id)
    if not os.path.exists(p): return None
    try: return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))
    except Exception: return None

def norm(s): return re.sub(r'[^a-z0-9 ]', '', s.lower().replace('&', 'and').replace('ñ', 'n').replace('à', 'a'))

def search(q):
    url = 'https://www.youtube.com/results?search_query=' + urllib.parse.quote_plus(q)
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9'})
    html = urllib.request.urlopen(req, timeout=25).read().decode('utf-8', 'ignore')
    m = re.search(r'var ytInitialData = (\{.*?\});</script>', html, re.S)
    out = []
    if not m: return out
    def walk(o):
        if isinstance(o, dict):
            v = o.get('videoRenderer')
            if v and v.get('videoId') and v.get('lengthText'):
                parts = [int(x) for x in v['lengthText']['simpleText'].split(':')]
                secs = sum(x * 60 ** i for i, x in enumerate(reversed(parts)))
                out.append({'id': v['videoId'], 'title': v.get('title', {}).get('runs', [{}])[0].get('text', ''),
                            'channel': v.get('ownerText', {}).get('runs', [{}])[0].get('text', ''), 'secs': secs})
            for x in o.values(): walk(x)
        elif isinstance(o, list):
            for x in o: walk(x)
    walk(json.loads(m.group(1)))
    return out

def pick(t, dur):
    title = re.sub(r'\s*\(.*?\)\s*', ' ', t['title']).replace('…', '').strip()
    artist = re.split(r'[,(]', t['who'] or '')[0].strip()
    key = norm(title).split()
    best = None
    for q in ([f'{title} {artist}'] if artist else []) + [f'{title} {artist} jazz'.strip()]:
        try: res = search(q)
        except Exception as e: print('   search failed:', e); res = []
        time.sleep(1.2)
        for r in res[:14]:
            nt = norm(r['title'])
            if not all(w in nt for w in key) or BAD.search(r['title']): continue
            if artist and not any(w in nt + ' ' + norm(r['channel']) for w in norm(artist).split() if len(w) > 3): continue
            diff = abs(r['secs'] - dur) if dur else None
            score = (0 if diff is None else -min(diff, 120)) + (4 if 'topic' in r['channel'].lower() or norm(artist)[:8] in norm(r['channel']) else 0) - (3 if re.search(r'\blive\b', r['title'], re.I) else 0)
            if best is None or score > best[0]: best = (score, r, diff)
        if best and best[2] is not None and best[2] <= 3: break
    if not best: return None
    _, r, diff = best
    grade = 'unverified' if diff is None or diff > 12 else ('exact' if diff <= 3 else 'close')
    return {'v': r['id'], 'title': r['title'], 'channel': r['channel'], 'secs': r['secs'], 'match': grade}

def main():
    only = sys.argv[sys.argv.index('--only') + 1].lower() if '--only' in sys.argv else None
    path = os.path.join(HERE, 'youtube.js')
    out = {}
    if os.path.exists(path):
        try: out = json.loads(re.search(r'const YT = (\{.*\});', open(path).read(), re.S).group(1))
        except Exception: out = {}
    for t in tracks():
        if only and only not in t['title'].lower(): continue
        if '--world' in sys.argv and not t['id'].startswith('world/'): continue
        dur = duration(t['id'])
        r = pick(t, dur)
        if r: out[t['id']] = r
        print(f"{(r or {}).get('match', 'MISSING'):11}{t['title'][:30]:32}{(r or {}).get('title', '')[:50]:52}{(r or {}).get('channel', '')[:22]}")
    head = '/* YouTube video for each course track. Generated by build_youtube.py — see that file for what "match" means. */\n'
    open(path, 'w').write(head + 'const YT = ' + json.dumps(out, indent=1, ensure_ascii=False) + ';\n')
    n = {}
    for r in out.values(): n[r['match']] = n.get(r['match'], 0) + 1
    print(len(out), 'tracks matched:', n)

if __name__ == '__main__':
    main()
