#!/usr/bin/env python3
"""T-EN44: tải trang catalog archive.org + ảnh Commons cho tập 4 (nhà Sears).
Ghi manifest vào research/en-01/ep04-sears-homes/manifest.json. Không trả phí, không đụng .env."""
import io, json, os, re, sys, time, urllib.parse, urllib.request
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, 'public/en-ep04-sears/raw')
MAN = os.path.join(ROOT, 'research/en-01/ep04-sears-homes/manifest.json')
UA = {'User-Agent': 'CrowdLedgerResearch/1.0 (educational; contact: channel owner)'}

CATALOGS = {
    'c1911': ('modernhomes00sear', 'Sears, Roebuck and Co. "Modern Homes" catalog', 1911),
    'c1914': ('visittosearsroeb00sear', 'Sears, Roebuck and Co. "A Visit to Sears, Roebuck and Co." booklet', 1914),
    'c1918': ('honorbilt.modernhomes.sears.1918', 'Sears, Roebuck and Co. "Honor Bilt Modern Homes" catalog', 1918),
    'c1925': ('SearsRoebuckandCoHonorbiltmodernhomes0001', 'Sears, Roebuck and Co. "Honor-bilt modern homes" catalog', 1925),
    'c1928': ('honorbiltmodernh00sear_4', 'Sears, Roebuck and Co. "Honor bilt modern homes" catalog', 1928),
    'c1930': ('honorbiltmodernh00sear_5', 'Sears, Roebuck and Co. "Honor bilt modern homes" catalog', 1930),
}
# (key, leaf n, dir, filename, mô tả)
PAGES = json.load(open(os.path.join(ROOT, 'scripts/en_ep04_pages.json')))
COMMONS = json.load(open(os.path.join(ROOT, 'scripts/en_ep04_commons.json')))


def get(url, tries=4):
    for i in range(tries):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90).read()
        except Exception as e:  # noqa
            err = e
            time.sleep(3 * (i + 1))
    raise err


def save(data, path, maxw=2000):
    im = Image.open(io.BytesIO(data))
    im = im.convert('RGB') if im.mode not in ('RGB', 'L') else im
    if max(im.size) > maxw:
        im.thumbnail((maxw, maxw))
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, quality=88)
    return im.size


def main():
    man = json.load(open(MAN)) if os.path.exists(MAN) else {}
    for key, n, d, fn, desc in PAGES:
        rel = f'{d}/{fn}'
        if rel in man and os.path.exists(os.path.join(RAW, rel)):
            continue
        ident, title, year = CATALOGS[key]
        url = f'https://archive.org/download/{ident}/page/n{n}_w1600.jpg'
        data = get(url)
        sz = save(data, os.path.join(RAW, rel))
        man[rel] = dict(kind='catalog', item=ident, leaf=n, year=year, title=title, desc=desc, size=sz,
                        url=f'https://archive.org/details/{ident}/page/n{n}/mode/1up')
        print('OK', rel, sz)
    for d, fn, ctitle, desc in COMMONS:
        rel = f'{d}/{fn}'
        if rel in man and os.path.exists(os.path.join(RAW, rel)):
            continue
        q = ('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size'
             '&iiurlwidth=2000&titles=' + urllib.parse.quote(ctitle))
        info = json.loads(get(q))['query']['pages']
        pg = list(info.values())[0]
        ii = pg['imageinfo'][0]
        em = ii['extmetadata']
        strip = lambda s: re.sub(r'<[^>]+>', '', s or '').strip()
        url = ii.get('thumburl') or ii['url']
        time.sleep(1.5)
        data = get(url)
        sz = save(data, os.path.join(RAW, rel))
        man[rel] = dict(kind='commons', title=ctitle, desc=desc, size=sz,
                        url='https://commons.wikimedia.org/wiki/' + urllib.parse.quote(ctitle.replace(' ', '_')),
                        license=strip(em.get('LicenseShortName', {}).get('value')),
                        author=strip(em.get('Artist', {}).get('value'))[:120],
                        date=strip(em.get('DateTimeOriginal', {}).get('value'))[:40],
                        credit=strip(em.get('Credit', {}).get('value'))[:160])
        print('OK', rel, sz, man[rel]['license'])
        time.sleep(1.5)
    json.dump(man, open(MAN, 'w'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
