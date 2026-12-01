# Contact sheet from en_stills.mjs output: python3 scripts/en_sheet.py <stillsDir> <outPrefix> [cols] [tileW]
import sys, glob, os
from PIL import Image, ImageDraw
d, pre = sys.argv[1], sys.argv[2]
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 6
tw = int(sys.argv[4]) if len(sys.argv) > 4 else 320
fs = sorted(glob.glob(os.path.join(d, 'f*.jpg')))
th = tw * 9 // 16; per = cols * cols
for k in range(0, len(fs), per):
    chunk = fs[k:k + per]; rows = (len(chunk) + cols - 1) // cols
    sh = Image.new('RGB', (cols * tw, rows * th), 'black'); dr = ImageDraw.Draw(sh)
    for i, f in enumerate(chunk):
        im = Image.open(f).convert('RGB').resize((tw, th)); x, y = (i % cols) * tw, (i // cols) * th
        sh.paste(im, (x, y)); sec = int(os.path.basename(f)[1:7]) / 30
        lab = f"{int(sec // 60)}:{sec % 60:04.1f}"; dr.rectangle([x, y, x + 62, y + 16], fill='black'); dr.text((x + 3, y + 2), lab, fill='yellow')
    out = f"{pre}-{k // per + 1}.jpg"; sh.save(out, quality=80); print(out)
