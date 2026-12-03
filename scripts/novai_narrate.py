#!/usr/bin/env python3
"""nov.ai.vn (ElevenLabs reseller) narration for the English channel.
Same CLI and output format as scripts/elevenlabs_narrate.py: per-line wavs, narration.wav,
and timing.json with per-word timestamps computed offline via torchaudio MMS_FA forced alignment.

Script format: lines "Sxx | text" (other lines ignored). Source tags [...] are dropped.
Pauses come from gaps.json next to the script (default 0.45 s), lead-in 0.6 s.

Usage (~/.kokoro-venv/bin/python -I scripts/novai_narrate.py ...):
  --check                          key works? show VND balance. Free.
  <script-en.md> <outdir>          dry run: count characters + estimate VND cost. Free.
  <script-en.md> <outdir> --go     synthesize (bills VND) + offline MMS_FA word alignment.
Options: --voice ID (default ELEVENLABS_VOICE_ID or JBFqnCBsd6RMkjVDRZzb),
  --model ID (default ELEVENLABS_MODEL_ID or eleven_multilingual_v2),
  --speed 0.7..1.2 (default 1.0), --force (overwrite existing timing.json).

Settings come from .env at the project root (NOVAI_API_KEY). The key is never printed.
Cache: <outdir>/.novai-cache/ (mp3 + alignment json per line), so re-runs only pay for changed lines."""
import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
import wave

sys.path.insert(0, str(Path(__file__).resolve().parent))
from studio_env import STUDIO, load_studio_env  # noqa: E402

BASE = "https://nov.ai.vn/api"
RATE = 44100
LEAD = 0.6
DEFAULT_GAP = 0.45
FD = STUDIO / "node_modules/@remotion/compositor-darwin-arm64"


def novai_key():
    load_studio_env()
    k = os.environ.get("NOVAI_API_KEY", "").strip()
    if not k:
        sys.exit("NOVAI_API_KEY not set in .env or environment.")
    return k


def api_req(method, path, payload=None, timeout=30):
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(
        BASE + path,
        data=data,
        method=method,
        headers={"X-API-Key": novai_key(), "Content-Type": "application/json", "User-Agent": "TheCrowdLedger/1.0"},
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.loads(r.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="ignore")[:400]
        sys.exit(f"nov.ai.vn HTTP {e.code} on {path}: {body}")


def read_lines(script):
    out = []
    for line in Path(script).read_text(encoding="utf-8").split("\n"):
        if re.match(r"^S\d+ \|", line):
            sid, txt = [x.strip() for x in line.split("|", 1)]
            txt = re.sub(r"\s*\[[^\]]*\]", "", txt).replace("⚠", "").strip()
            out.append((sid, txt))
    return out


def cache_key(text, voice, model, speed):
    blob = json.dumps({"v": 1, "provider": "novai", "text": text, "voice": voice, "model": model, "speed": speed}, sort_keys=True)
    return hashlib.sha256(blob.encode()).hexdigest()[:20]


def mp3_to_pcm(mp3, rate=RATE):
    env = {**os.environ, "DYLD_LIBRARY_PATH": str(FD)}
    tmp = mp3.with_suffix(f".tmp{rate}.wav")
    try:
        subprocess.run(
            [str(FD / "ffmpeg"), "-v", "error", "-y", "-i", str(mp3), "-ar", str(rate), "-ac", "1", "-c:a", "pcm_s16le", str(tmp)],
            check=True, env=env,
        )
        with wave.open(str(tmp), "rb") as w:
            return w.readframes(w.getnframes())
    finally:
        tmp.unlink(missing_ok=True)


def write_wav(path, pcm):
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes(pcm)


def silence(seconds):
    return b"\0\0" * int(round(seconds * RATE))


_ALIGNER = None


def get_aligner():
    global _ALIGNER
    if _ALIGNER is None:
        import torch
        import torchaudio
        bundle = torchaudio.pipelines.MMS_FA
        model = bundle.get_model().eval()
        tokenizer = bundle.get_tokenizer()
        aligner = bundle.get_aligner()
        _ALIGNER = (torch, bundle.sample_rate, model, tokenizer, aligner)
    return _ALIGNER


def align_words(mp3_path, text):
    import numpy as np
    torch, sr, model, tokenizer, aligner = get_aligner()
    pcm16 = mp3_to_pcm(mp3_path, rate=sr)
    wav = np.frombuffer(pcm16, dtype=np.int16).astype(np.float32) / 32768.0
    waveform = torch.from_numpy(wav).unsqueeze(0)
    raw_words = [re.sub(r"^[^\w'-]+|[^\w'-]+$", "", w) for w in text.split()]
    raw_words = [w for w in raw_words if any(c.isalnum() for c in w)]
    norm_words = [re.sub(r"[^a-z']+", "", w.lower()) or "a" for w in raw_words]
    with torch.inference_mode():
        emission, _ = model(waveform)
        tokens = tokenizer(norm_words)
        spans = aligner(emission[0], tokens)
    num_frames = emission.shape[1]
    dur = len(wav) / sr
    ratio = dur / max(num_frames, 1)
    out = []
    for w, sp in zip(raw_words, spans):
        if sp:
            t0 = round(sp[0].start * ratio, 3)
            t1 = round(sp[-1].end * ratio, 3)
        else:
            t0 = out[-1]["t1"] if out else 0.0
            t1 = t0
        out.append({"w": w, "t0": t0, "t1": t1})
    return out


def synthesize_line(text, voice, model, speed):
    payload = {
        "model": "elevenlabs",
        "prompt": text,
        "p_voice_id": voice,
        "p_model_id": model,
        "p_language_code": "en",
        "p_stability": 50,
        "p_similarity_boost": 75,
        "p_style": 0,
        "p_speed": speed,
    }
    res = api_req("POST", "/v1/generations", payload, timeout=60)
    gid = res.get("id") or (res.get("data") or {}).get("id")
    if not gid:
        sys.exit(f"nov.ai.vn returned no generation id: {res}")
    for _ in range(60):
        time.sleep(5)
        try:
            st = api_req("GET", f"/v1/generations/{gid}", timeout=45)
        except (TimeoutError, urllib.error.URLError, OSError):
            continue
        status = (st.get("status") or "").lower()
        if status in ("completed", "succeeded", "done"):
            files = (st.get("output") or {}).get("files") or []
            if not files or not files[0].get("url"):
                sys.exit(f"nov.ai.vn completed without file url: {st}")
            url = files[0]["url"]
            req = urllib.request.Request(url, headers={"User-Agent": "TheCrowdLedger/1.0"})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read(), st.get("cost")
        if status in ("failed", "error", "cancelled"):
            sys.exit(f"nov.ai.vn generation {gid} failed: {st}")
    sys.exit(f"nov.ai.vn generation {gid} timed out.")


def check():
    res = api_req("GET", "/account/credits")
    print(f"nov.ai.vn key: OK. Balance: {res.get('credits')} VND (wallet: {res.get('wallet')} VND).")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("script", nargs="?")
    ap.add_argument("outdir", nargs="?")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--go", action="store_true")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--voice")
    ap.add_argument("--model")
    ap.add_argument("--speed", type=float, default=1.0)
    ap.add_argument("--workers", type=int, default=6)
    args = ap.parse_args()

    if args.check:
        check()
        return
    if not args.script or not args.outdir:
        ap.error("need <script-en.md> <outdir> (or --check)")

    load_studio_env()
    voice = args.voice or os.environ.get("ELEVENLABS_VOICE_ID") or "JBFqnCBsd6RMkjVDRZzb"
    model = args.model or os.environ.get("ELEVENLABS_MODEL_ID") or "eleven_multilingual_v2"
    lines = read_lines(args.script)
    if not lines:
        sys.exit("No 'Sxx | text' lines found.")

    outdir = Path(args.outdir)
    cache = outdir / ".novai-cache"
    keys = {sid: cache_key(txt, voice, model, args.speed) for sid, txt in lines}
    todo = [(sid, txt) for sid, txt in lines if not (cache / f"{keys[sid]}.mp3").is_file()]
    chars = sum(len(t) for _, t in todo)
    est = api_req("POST", "/v1/generations/estimate", {
        "model": "elevenlabs", "prompt": " ".join(t for _, t in todo) if todo else "a",
        "p_voice_id": voice, "p_model_id": model, "p_language_code": "en",
        "p_stability": 50, "p_similarity_boost": 75, "p_style": 0, "p_speed": args.speed,
    }) if todo else {"cost": 0}
    print(f"{len(lines)} lines, {len(todo)} not cached, {chars} chars, est ~{est.get('cost')} VND "
          f"(voice {voice}, model {model}, speed {args.speed}).")

    if not args.go:
        print("Dry run. Add --go to synthesize.")
        return
    if (outdir / "timing.json").exists() and not args.force:
        sys.exit(f"{outdir}/timing.json exists. Use a new folder or --force.")

    cache.mkdir(parents=True, exist_ok=True)
    total_cost = 0
    if todo:
        workers = max(1, min(args.workers, len(todo)))
        def _job(item):
            sid, txt = item
            mp3_bytes, cost = synthesize_line(txt, voice, model, args.speed)
            return sid, mp3_bytes, cost
        done_n = 0
        with ThreadPoolExecutor(max_workers=workers) as ex:
            futs = [ex.submit(_job, item) for item in todo]
            for fut in as_completed(futs):
                sid, mp3_bytes, cost = fut.result()
                (cache / f"{keys[sid]}.mp3").write_bytes(mp3_bytes)
                total_cost += cost or 0
                done_n += 1
                print(f"  {done_n}/{len(todo)} {sid} ({cost} VND)", flush=True)

    gaps = {}
    gp = Path(args.script).parent / "gaps.json"
    if gp.is_file():
        gaps = json.loads(gp.read_text())

    timing, full, t = [], [silence(LEAD)], LEAD
    for sid, txt in lines:
        k = keys[sid]
        mp3_path = cache / f"{k}.mp3"
        jpath = cache / f"{k}.json"
        if not jpath.is_file():
            words = align_words(mp3_path, txt)
            jpath.write_text(json.dumps({"id": sid, "text": txt, "words": words}))
        else:
            words = json.loads(jpath.read_text())["words"]
        pcm = mp3_to_pcm(mp3_path)
        write_wav(outdir / f"{sid}.wav", pcm)
        dur = len(pcm) / 2 / RATE
        timing.append({"id": sid, "text": txt, "start": round(t, 3), "dur": round(dur, 3), "words": words})
        gap = gaps.get(sid, DEFAULT_GAP)
        full += [pcm, silence(gap)]
        t += dur + gap

    write_wav(outdir / "narration.wav", b"".join(full))
    meta = {"voice": f"novai:{voice}", "model": model, "total": round(t, 3), "lines": timing}
    (outdir / "timing.json").write_text(json.dumps(meta, indent=1))
    print(f"total {round(t, 2)} s; billed this run: {total_cost} VND")


if __name__ == "__main__":
    main()
