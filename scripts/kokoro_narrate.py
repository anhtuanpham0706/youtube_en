#!/usr/bin/env python3
"""Kokoro TTS narration for the English channel: per-line wavs + narration.wav + timing.json (with per-word timestamps).

Script format: lines "Sxx | text" (other lines ignored). Years in YEARS are spoken as words; extend it per episode.
Usage: ~/.kokoro-venv/bin/python -I scripts/kokoro_narrate.py <script-en.md> <outdir> [voice=af_heart]
Setup (once): uv venv -p 3.12 ~/.kokoro-venv && uv pip install -p ~/.kokoro-venv "kokoro>=0.9.4" soundfile + en_core_web_sm 3.8.0 wheel.
GAP = pause after a line (seconds); tune per episode."""
import sys, json, re, numpy as np, soundfile as sf
import espeakng_loader as E
from phonemizer.backend.espeak.wrapper import EspeakWrapper
EspeakWrapper.set_library(E.get_library_path()); EspeakWrapper.set_data_path(E.get_data_path())
from kokoro import KPipeline
script, outdir = sys.argv[1], sys.argv[2]; voice = sys.argv[3] if len(sys.argv) > 3 else 'af_heart'
YEARS = {'1920':'nineteen twenty','1925':'nineteen twenty-five','1926':'nineteen twenty-six','1930':'nineteen thirty','1935':'nineteen thirty-five'}
p = KPipeline(lang_code='a', repo_id='hexgrad/Kokoro-82M')
lines = [l for l in open(script).read().split('\n') if re.match(r'^S\d+ \|', l)]
sr=24000; timing=[]; full=[]; t=0.0
GAP = {'S03':0.9,'S08':0.7,'S09':0.5,'S10':0.8,'S11':0.9,'S14':0.8,'S15':0.9,'S17':1.1,'S18':0.5}
import os
_gp = os.path.join(os.path.dirname(script), 'gaps.json')
if os.path.exists(_gp): GAP = json.load(open(_gp))  # per-episode pauses
for l in lines:
    sid, txt = [x.strip() for x in l.split('|',1)]
    txt = re.sub(r'\s*\[[^\]]*\]', '', txt).replace('⚠','').strip()  # drop source tags
    say = txt
    for k,v in YEARS.items(): say = say.replace(k, v)
    parts=[]; words=[]; off=0.0
    for r in p(say, voice=voice, speed=0.95):
        a = r.audio.numpy() if hasattr(r.audio,'numpy') else r.audio
        for tk in (r.tokens or []):
            if tk.start_ts is not None and tk.text.strip() and any(ch.isalnum() for ch in tk.text):
                words.append({'w':tk.text,'t0':round(off+tk.start_ts,3),'t1':round(off+(tk.end_ts or tk.start_ts),3)})
        parts.append(a); off += len(a)/sr
    audio = np.concatenate(parts)
    sf.write(f'{outdir}/{sid}.wav', audio, sr)
    d = len(audio)/sr; gap = GAP.get(sid, 0.45)
    timing.append({'id':sid,'text':txt,'start':round(t,3),'dur':round(d,3),'words':words})
    full += [audio, np.zeros(int(gap*sr), dtype=audio.dtype)]; t += d+gap
lead = np.zeros(int(0.6*sr), dtype=full[0].dtype)
for x in timing: x['start'] = round(x['start']+0.6,3)
sf.write(f'{outdir}/narration.wav', np.concatenate([lead]+full), sr)
json.dump({'voice':voice,'total':round(t+0.6,3),'lines':timing}, open(f'{outdir}/timing.json','w'), indent=1)
print('total', round(t+0.6,2))
