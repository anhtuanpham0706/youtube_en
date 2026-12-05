#!/usr/bin/env python3
"""Tách lời đọc từ script-en.md ("S01 | câu ... [nhãn]") ra voice.txt sạch.

Dùng: python3 scripts/script_to_voice.py research/en-01/epNN-x/script-en.md [ra.txt]
Mặc định ghi cạnh script: voice.txt. Bỏ nhãn [..], giữ mỗi phần một đoạn.
Dùng để chạy voice_lint.mjs của YouTube Machine (luật 30 giây đầu, B3).
"""
import re
import sys
from pathlib import Path

src = Path(sys.argv[1])
out = Path(sys.argv[2]) if len(sys.argv) > 2 else src.with_name("voice.txt")

paras, cur = [], []
for line in src.read_text(encoding="utf-8").splitlines():
    if line.startswith("## "):
        if cur:
            paras.append(" ".join(cur))
            cur = []
        continue
    m = re.match(r"^S\d+[a-z]?\s*\|\s*(.+)$", line.strip())
    if not m:
        continue
    text = re.sub(r"\s*\[[^\]]*\]", "", m.group(1)).strip()
    if text:
        cur.append(text)
if cur:
    paras.append(" ".join(cur))

out.write_text("\n\n".join(paras) + "\n", encoding="utf-8")
print(f"{out}: {len(paras)} đoạn, {sum(len(p.split()) for p in paras)} từ")
