#!/usr/bin/env python3
"""Draw a labelled pixel grid over a source image so you can read rects for <ImageCamera>, <Box>, <Circle>...

Labels are in the SOURCE image's own pixels (what en-fx components expect).
Usage:
  python3 scripts/en_grid.py <image> [out.jpg] [--crop x,y,w,h] [--step N]
  --crop  only show this region (source px) — use it to zoom into a detail and read exact coords
  --step  grid spacing in source px (default: ~1/10 of the shown width, rounded)
Output is ≤1200 px wide to keep image-viewing cost low.
"""
import sys
from PIL import Image, ImageDraw

Image.MAX_IMAGE_PIXELS = None
args = [a for a in sys.argv[1:] if not a.startswith("--")]
opts = dict(a[2:].split("=", 1) if "=" in a else (a[2:], "") for a in sys.argv[1:] if a.startswith("--"))
# also accept "--crop x,y,w,h" form
for i, a in enumerate(sys.argv):
    if a in ("--crop", "--step") and i + 1 < len(sys.argv):
        opts[a[2:]] = sys.argv[i + 1]
        if sys.argv[i + 1] in args:
            args.remove(sys.argv[i + 1])
src = args[0]
out = args[1] if len(args) > 1 else src.rsplit(".", 1)[0] + "_grid.jpg"
im = Image.open(src).convert("RGB")
W, H = im.size
x0, y0, cw, ch = (0, 0, W, H)
if opts.get("crop"):
    x0, y0, cw, ch = [int(v) for v in opts["crop"].split(",")]
    im = im.crop((x0, y0, x0 + cw, y0 + ch))
step = int(opts.get("step") or 0) or int(max(10, round(cw / 10, -1 if cw < 2000 else -2)))
scale = min(1.0, 1200 / cw)
im = im.resize((max(1, int(cw * scale)), max(1, int(ch * scale))))
d = ImageDraw.Draw(im)
gx = (x0 // step + 1) * step
while gx < x0 + cw:
    px = (gx - x0) * scale
    d.line([(px, 0), (px, im.height)], fill=(255, 0, 0), width=1)
    d.rectangle([px + 1, 0, px + 44, 12], fill=(0, 0, 0)); d.text((px + 2, 0), str(gx), fill=(255, 255, 0))
    gx += step
gy = (y0 // step + 1) * step
while gy < y0 + ch:
    py = (gy - y0) * scale
    d.line([(0, py), (im.width, py)], fill=(255, 0, 0), width=1)
    d.rectangle([0, py + 1, 44, py + 13], fill=(0, 0, 0)); d.text((2, py + 1), str(gy), fill=(0, 255, 255))
    gy += step
im.save(out, quality=80)
print(f"{src}: {W}x{H} px · shown {x0},{y0},{cw},{ch} · grid {step}px → {out}")
