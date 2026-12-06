#!/usr/bin/env python3
"""Find on-page rectangles of phrases in scanned pages (archive.org djvu.xml or ALTO newspaper XML),
in the pixel space of the downloaded image. Used to time highlight marks to narration.

Usage: python3 scripts/ocr_rects.py <spec.json> <out.json>
spec: {"pages": {"<key>": {"img": "raw/x.jpg", "djvu": "<djvu.xml>", "leaf": 149} | {"img": ..., "alto": "<alto.xml>"}},
       "marks": {"<markId>": ["<pageKey>", "<phrase>"] | {"page": "<key>", "phrase": "...", "locked": true, "rects": [...], "box": [...], "score": 1.0}}}
out:  {"<pageKey>": {"w":W,"h":H}, "<markId>": {"page": key, "rects": [[x,y,w,h], ...] (one per text line), "box": [x,y,w,h]}}
Matching is fuzzy on OCR noise (letters/digits only, edit-distance tolerant).
Entries with "locked": true keep their spec rects/box (or existing out.json entry) and are never overwritten by OCR re-runs."""
import sys, json, re, os, difflib
import xml.etree.ElementTree as ET
from PIL import Image

def norm(s): return re.sub(r'[^a-z0-9]', '', s.lower())

def djvu_words(path, leaf, cache={}):
    if path not in cache:
        cache[path] = ET.parse(path).getroot()
    objs = list(cache[path].iter('OBJECT'))
    o = objs[leaf]
    W, H = int(o.get('width')), int(o.get('height'))
    words = []
    for li, line in enumerate(o.iter('LINE')):
        for wd in line.iter('WORD'):
            x1, y2, x2, y1 = [int(v) for v in wd.get('coords').split(',')[:4]]
            words.append((wd.text or '', x1, y1, x2 - x1, y2 - y1, li))
    return W, H, words

def alto_words(path):
    t = ET.parse(path).getroot(); N = t.tag.split('}')[0] + '}'
    page = next(t.iter(N + 'Page')); W, H = float(page.get('WIDTH')), float(page.get('HEIGHT'))
    words = []
    for li, tl in enumerate(t.iter(N + 'TextLine')):
        for s in tl.iter(N + 'String'):
            words.append((s.get('CONTENT') or '', float(s.get('HPOS')), float(s.get('VPOS')), float(s.get('WIDTH')), float(s.get('HEIGHT')), li))
    return W, H, words

def find(words, phrase):
    target = [norm(x) for x in phrase.split() if norm(x)]
    toks = [norm(w[0]) for w in words]
    best, bi = 0, -1
    n = len(target)
    for i in range(len(toks)):
        # allow hyphen-split words: join neighbours when comparing
        seg = toks[i:i + n]
        if not seg or not seg[0]: continue
        r = difflib.SequenceMatcher(None, ''.join(seg), ''.join(target)).ratio()
        if r > best: best, bi = r, i
    if bi < 0: return None, 0
    return words[bi:bi + n], best

def main(spec_path, out_path):
    spec = json.load(open(spec_path)); base = os.path.dirname(spec_path)
    existing = json.load(open(out_path)) if os.path.exists(out_path) else {}
    out, cache = {}, {}
    for k, p in spec['pages'].items():
        img = Image.open(os.path.join(base, p['img'])); iw, ih = img.size
        if 'djvu' in p: W, H, words = djvu_words(p['djvu'], p['leaf'])
        else: W, H, words = alto_words(p['alto'])
        sx, sy = iw / W, ih / H
        cache[k] = [(w[0], w[1] * sx, w[2] * sy, w[3] * sx, w[4] * sy, w[5]) for w in words]
        out[k] = {'w': iw, 'h': ih}
    bad, locked = [], 0
    for m, val in spec['marks'].items():
        if isinstance(val, dict):
            if val.get('locked'):
                locked += 1
                if 'rects' in val and 'box' in val:
                    out[m] = {'page': val['page'], 'rects': val['rects'], 'box': val['box'], 'score': val.get('score', 1.0)}
                elif m in existing:
                    out[m] = existing[m]
                else:
                    bad.append((m, 'locked-missing'))
                continue
            k, phrase = val['page'], val['phrase']
        else:
            k, phrase = val
        ws, score = find(cache[k], phrase)
        if score < 0.75 and k.startswith('p') and k[1:].isdigit():
            # wrong page guess: search every page of the same book
            for k2 in cache:
                if k2.startswith('p') and k2[1:].isdigit():
                    w2, s2 = find(cache[k2], phrase)
                    if s2 > score: ws, score, k = w2, s2, k2
        lim = 0.6 if not (k.startswith('p') and k[1:].isdigit()) else 0.75
        if not ws or score < lim: bad.append((m, round(score, 2))); continue
        lines = {}
        for w in ws: lines.setdefault(w[5], []).append(w)
        rects = []
        for ln in lines.values():
            x0 = min(w[1] for w in ln); y0 = min(w[2] for w in ln)
            x1 = max(w[1] + w[3] for w in ln); y1 = max(w[2] + w[4] for w in ln)
            rects.append([round(x0 - 6), round(y0 - 6), round(x1 - x0 + 12), round(y1 - y0 + 12)])
        bx0 = min(r[0] for r in rects); by0 = min(r[1] for r in rects)
        bx1 = max(r[0] + r[2] for r in rects); by1 = max(r[1] + r[3] for r in rects)
        out[m] = {'page': k, 'rects': rects, 'box': [bx0, by0, bx1 - bx0, by1 - by0], 'score': round(score, 2)}
    json.dump(out, open(out_path, 'w'), indent=1)
    print('marks', len(spec['marks']), 'ok', len(spec['marks']) - len(bad), 'locked', locked, 'bad', bad)

if __name__ == '__main__': main(*sys.argv[1:3])
