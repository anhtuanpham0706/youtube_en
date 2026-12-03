#!/usr/bin/env python3
"""Make an .srt from timing.json: text (with punctuation) from line.text, times from words[].

Usage: python3 -I scripts/make_srt.py <timing.json> <out.srt> [--max 84]

- Cues break at sentence ends first (. ? !), then at , ; : near the middle, then at a word near the middle.
- Sentences of <= 3 words merge into a neighbour when the cue still fits.
- Numbers stay as spoken words except the readable forms in REPLACE (years, money, dates, percents).
"""
import argparse
import json
import re
from pathlib import Path

REPLACE = [
    (r"\beighteen ninety-nine\b", "1899"), (r"\bnineteen oh three\b", "1903"), (r"\bnineteen oh eight\b", "1908"),
    (r"\bnineteen twenty\b", "1920"), (r"\bnineteen hundred\b", "1900"),
    (r"\bFive Hundred and Twenty Per Cent\b", "520 Per Cent"), (r"\bfive hundred and twenty percent\b", "520%"),
    (r"\b[Tt]en percent\b", "10%"), (r"\bfifty percent\b", "50%"), (r"\btwenty-one-year-old\b", "21-year-old"),
    (r"\bfour hundred and thirty thousand dollars\b", "$430,000"), (r"\ba hundred and seventy-five thousand dollars\b", "$175,000"),
    (r"\btwenty-eight thousand dollars\b", "$28,000"), (r"\bfifty thousand dollars\b", "$50,000"),
    (r"\bsixty thousand dollars\b", "$60,000"), (r"\bten million dollars\b", "$10 million"),
    (r"\bfive thousand of it\b", "$5,000 of it"), (r"\ba million dollars\b", "$1 million"),
    (r"\ba thousand dollars\b", "$1,000"), (r"\ba hundred dollars\b", "$100"), (r"\bten dollars\b", "$10"),
    (r"\bfifty dollars\b", "$50"), (r"\bforty dollars\b", "$40"), (r"\bfive dollars\b", "$5"),
    (r"\btwelve thousand\b", "12,000"), (r"\bsix or seven hundred\b", "600 or 700"),
    (r"\bone forty-four Floyd\b", "144 Floyd"), (r"\bforty-five days\b", "45 days"),
    (r"\bNovember sixteenth\b", "November 16"), (r"\bNovember twenty-first\b", "November 21"),
    (r"\bNovember twenty-fourth\b", "November 24"), (r"\bJune seventeenth\b", "June 17"), (r"\bAugust second\b", "August 2"),
]
NUMW = set("one two three four five six seven eight nine ten eleven twelve fifteen sixteen seventeen eighteen nineteen "
           "twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million oh and a percent per cent dollars".split())


CONJ = {"and", "but", "or", "so", "because", "when", "while", "where", "who", "which", "that", "with", "to"}
STOPEND = {"and", "or", "but", "to", "the", "a", "an", "of", "in", "on", "at", "for", "with", "his", "her", "their", "that"}


def tc(s):
    ms = int(round(s * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def pretty(text):
    for pat, rep in REPLACE:
        text = re.sub(pat, rep, text)
    return text


def numeric(tok):
    parts = re.split(r"[-\s]", re.sub(r"[^\w\s-]", "", tok.lower()))
    return all(p in NUMW for p in parts if p)


def split(toks, maxlen):
    """toks: list of display tokens. Return list of (i, j) ranges."""
    text = " ".join(toks)
    if len(pretty(text)) <= maxlen or len(toks) < 6:
        return [(0, len(toks))]
    n = len(toks)
    best = None
    for k in range(3, n - 2):  # break after token k-1; keep >= 3 words each side
        if numeric(toks[k - 1]) and numeric(toks[k]):
            continue
        end = toks[k - 1][-1]
        rank = 0 if end in ".?!" else 1 if end in ",;:" else 2 if toks[k].lower() in CONJ else 3
        if toks[k - 1].lower().strip(",") in STOPEND:
            rank += 3
        bal = abs(len(" ".join(toks[:k])) - len(" ".join(toks[k:])))
        key = (rank, bal)
        if best is None or key < best[0]:
            best = (key, k)
    if best is None:
        return [(0, n)]
    k = best[1]
    return [(a, b) for a, b in split(toks[:k], maxlen)] + [(a + k, b + k) for a, b in split(toks[k:], maxlen)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("timing")
    ap.add_argument("out")
    ap.add_argument("--max", type=int, default=84)
    a = ap.parse_args()
    d = json.loads(Path(a.timing).read_text())
    cues = []
    for L in d["lines"]:
        toks = [t for t in L["text"].split() if any(c.isalnum() for c in t)]
        words = L["words"]
        assert len(toks) == len(words), f"{L['id']}: {len(toks)} tokens vs {len(words)} words"
        # sentences first, then length split inside each
        sents, s0 = [], 0
        for i, t in enumerate(toks):
            if t[-1] in ".?!" or t.endswith(('."', '?"', '!"')):
                sents.append((s0, i + 1))
                s0 = i + 1
        if s0 < len(toks):
            sents.append((s0, len(toks)))
        # merge tiny sentences (<= 2 words) into a neighbour when it fits
        merged = []
        for r in sents:
            if merged and (r[1] - r[0] <= 3 or merged[-1][1] - merged[-1][0] <= 3) and \
                    len(pretty(" ".join(toks[merged[-1][0]:r[1]]))) <= a.max:
                merged[-1] = (merged[-1][0], r[1])
            else:
                merged.append(r)
        for s, e in merged:
            for i, j in split(toks[s:e], a.max):
                i, j = i + s, j + s
                cues.append([L["start"] + words[i]["t0"], L["start"] + words[j - 1]["t1"], pretty(" ".join(toks[i:j]))])
    # no overlaps; keep a cue at least 1 s when there is room
    for k, c in enumerate(cues):
        nxt = cues[k + 1][0] if k + 1 < len(cues) else c[1] + 2
        c[1] = min(max(c[1], c[0] + 1.0), nxt - 0.02)
    out = "\n".join(f"{k + 1}\n{tc(c[0])} --> {tc(c[1])}\n{c[2]}\n" for k, c in enumerate(cues))
    Path(a.out).write_text(out, encoding="utf-8")
    lens = [len(c[2]) for c in cues]
    short = [c[2] for c in cues if len(c[2].split()) <= 2]
    print(f"{len(cues)} cues, max {max(lens)} chars, <=2-word cues: {short}")


if __name__ == "__main__":
    main()
