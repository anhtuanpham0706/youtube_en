#!/usr/bin/env python3
"""Synthesise the small SFX kit for the English archival channel (no third-party audio, no licence issue).

Output: public/en-fx/sfx/{whoosh,paper,thud,pen,tick,pop}.wav  (48 kHz mono, peak -6 dBFS)
Run:    python3 scripts/make_en_sfx.py
"""
import os, wave, struct, math, random

SR = 48000
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "en-fx", "sfx")
os.makedirs(OUT, exist_ok=True)
rng = random.Random(7)


def write(name, xs):
    peak = max(1e-9, max(abs(x) for x in xs))
    g = 0.5 / peak  # -6 dBFS
    with wave.open(os.path.join(OUT, name + ".wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(b"".join(struct.pack("<h", int(max(-1, min(1, x * g)) * 32767)) for x in xs))


def noise(n):
    return [rng.uniform(-1, 1) for _ in range(n)]


def onepole(xs, a):  # low-pass, a in (0,1): higher = darker
    y, out = 0.0, []
    for x in xs:
        y = a * y + (1 - a) * x
        out.append(y)
    return out


def env(n, attack, release_pow=2.0):
    a = int(attack * SR)
    return [(i / a if i < a else (1 - (i - a) / max(1, n - a)) ** release_pow) for i in range(n)]


# whoosh: noise with a sweeping low-pass, bell envelope
n = int(0.55 * SR); xs = noise(n); y = 0.0; out = []
for i, x in enumerate(xs):
    t = i / n
    a = 0.98 - 0.25 * math.sin(math.pi * t)
    y = a * y + (1 - a) * x
    out.append(y * math.sin(math.pi * t) ** 1.5)
write("whoosh", out)

# paper: short bursts of band-limited rustle (~650 Hz - 3.6 kHz so audible on phones & 8 kHz)
n = int(0.45 * SR); xs = noise(n)
lp_hi = onepole(xs, 0.68); lp_lo = onepole(xs, 0.92)
bp = [lp_hi[i] - lp_lo[i] for i in range(n)]
e = env(n, 0.02, 1.5)
mod = [0.6 + 0.4 * math.sin(i / SR * 2 * math.pi * 23) for i in range(n)]
write("paper", [bp[i] * e[i] * mod[i] for i in range(n)])

# thud: stamp / impact, low sine drop + click
n = int(0.35 * SR); out = []
for i in range(n):
    t = i / SR
    f = 120 * math.exp(-t * 9) + 45
    out.append(math.sin(2 * math.pi * f * t) * math.exp(-t * 14) + (rng.uniform(-1, 1) * math.exp(-t * 300) * 0.6))
write("thud", out)

# pen: marker stroke, band-limited noise with scratchy amplitude
n = int(0.5 * SR); xs = onepole(noise(n), 0.55); e = env(n, 0.04, 0.8)
write("pen", [xs[i] * e[i] * (0.5 + 0.5 * abs(math.sin(i / SR * 2 * math.pi * 11))) for i in range(n)])

# tick: typewriter / counter tick
n = int(0.06 * SR)
write("tick", [math.sin(2 * math.pi * 2200 * i / SR) * math.exp(-i / SR * 120) + rng.uniform(-1, 1) * math.exp(-i / SR * 400) * 0.5 for i in range(n)])

# pop: flash / reveal accent, soft
n = int(0.25 * SR)
write("pop", [math.sin(2 * math.pi * (300 + 500 * math.exp(-i / SR * 30)) * i / SR) * math.exp(-i / SR * 18) for i in range(n)])

# radio: gentle AM radio tuning sweep + soft static crackle (for ep03 KFKB cues)
n = int(0.85 * SR); xs = noise(n)
lp_hi = onepole(xs, 0.52); lp_lo = onepole(xs, 0.88)
e = env(n, 0.08, 1.8)
radio_out = []
phase = 0.0
for i in range(n):
    t = i / SR
    # faint heterodyne whistle sweeping across AM band + gentle crackle
    f_het = 1450 - 780 * math.sin(math.pi * min(1.0, t / 0.62))
    phase += 2 * math.pi * f_het / SR
    whistle = 0.22 * math.sin(phase) * math.sin(math.pi * min(1.0, t / 0.65)) ** 2
    crackle = (lp_hi[i] - lp_lo[i]) * (0.75 + 0.25 * math.sin(2 * math.pi * 19 * t))
    radio_out.append((crackle + whistle) * e[i])
write("radio", radio_out)

# radio-tail: gentle 4.2s vintage AM radio room tone + soft crackle fading smoothly out (for ep03 tail)
n = int(4.2 * SR); xs = noise(n)
lp_hi = onepole(xs, 0.58); lp_lo = onepole(xs, 0.90)
tail_out = []
for i in range(n):
    t = i / SR
    fade_in = min(1.0, t / 0.55)
    fade_out = 1.0 if t < 1.35 else max(0.0, 1.0 - (t - 1.35) / 2.85) ** 1.65
    # warm low vacuum-tube hum (110 Hz + 165 Hz fifth) + gentle AM static bed
    hum = 0.28 * math.sin(2 * math.pi * 110 * t) + 0.14 * math.sin(2 * math.pi * 165 * t) + 0.06 * math.sin(2 * math.pi * 220 * t)
    crackle = (lp_hi[i] - lp_lo[i]) * (0.45 + 0.12 * math.sin(2 * math.pi * 7 * t))
    tail_out.append((hum + crackle) * fade_in * fade_out)
write("radio-tail", tail_out)

print("wrote", sorted(os.listdir(OUT)))
