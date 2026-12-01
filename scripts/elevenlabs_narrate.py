#!/usr/bin/env python3
"""ElevenLabs narration for the English channel. Same output as kokoro_narrate.py:
per-line wavs, narration.wav and timing.json with per-word timestamps.

Script format: lines "Sxx | text" (other lines ignored). Source tags [...] are dropped.
Pauses come from gaps.json next to the script (default 0.45 s), lead-in 0.6 s.

Usage (python3 -I scripts/elevenlabs_narrate.py ...):
  --check                          key works? show credits used/limit. No characters billed.
  <script-en.md> <outdir>          dry run: count characters to bill. No network.
  <script-en.md> <outdir> --go     synthesize (bills credits). Lines already in the cache are free.
Options: --voice ID (default ELEVENLABS_VOICE_ID), --model ID (default ELEVENLABS_MODEL_ID or
eleven_multilingual_v2), --speed 0.7..1.2 (default 1.0), --force (overwrite an existing timing.json).

Settings come from .env at the project root (see .env.example). The key is never printed.
Cache: <outdir>/.el-cache/ (mp3 + alignment per line), so a re-run only pays for changed lines."""
import argparse
import base64
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import wave
from urllib.parse import quote

sys.path.insert(0, str(Path(__file__).resolve().parent))
from elevenlabs_api import get_json, post_json  # noqa: E402
from studio_env import STUDIO, load_studio_env  # noqa: E402

RATE = 44100
LEAD = 0.6
DEFAULT_GAP = 0.45
FD = STUDIO / "node_modules/@remotion/compositor-darwin-arm64"


def read_lines(script):
    out = []
    for line in Path(script).read_text(encoding="utf-8").split("\n"):
        if re.match(r"^S\d+ \|", line):
            sid, txt = [x.strip() for x in line.split("|", 1)]
            txt = re.sub(r"\s*\[[^\]]*\]", "", txt).replace("⚠", "").strip()
            out.append((sid, txt))
    return out


def settings(args):
    load_studio_env()
    voice = args.voice or os.environ.get("ELEVENLABS_VOICE_ID")
    model = args.model or os.environ.get("ELEVENLABS_MODEL_ID") or "eleven_multilingual_v2"
    if not 0.7 <= args.speed <= 1.2:
        sys.exit("--speed must be within 0.7..1.2")
    return voice, model


def cache_key(text, voice, model, speed):
    blob = json.dumps({"v": 1, "text": text, "voice": voice, "model": model, "speed": speed}, sort_keys=True)
    return hashlib.sha256(blob.encode()).hexdigest()[:20]


def words_from_alignment(al):
    words, cur = [], None
    for ch, t0, t1 in zip(al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]):
        if ch.isspace():
            cur = None
        elif cur is None:
            cur = {"w": ch, "t0": t0, "t1": t1}
            words.append(cur)
        else:
            cur["w"] += ch
            cur["t1"] = t1
    out = []
    for w in words:
        clean = re.sub(r"^[^\w'-]+|[^\w'-]+$", "", w["w"])
        if any(c.isalnum() for c in clean):
            out.append({"w": clean, "t0": round(w["t0"], 3), "t1": round(w["t1"], 3)})
    return out


def mp3_to_pcm(mp3):
    # The bundled ffmpeg has no raw s16le muxer, so decode to a temp wav and read its frames.
    env = {**os.environ, "DYLD_LIBRARY_PATH": str(FD)}
    tmp = mp3.with_suffix(".tmp.wav")
    try:
        subprocess.run(
            [str(FD / "ffmpeg"), "-v", "error", "-y", "-i", str(mp3), "-ar", str(RATE), "-ac", "1",
             "-c:a", "pcm_s16le", str(tmp)],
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


def check():
    sub = get_json("/v1/user/subscription")
    used, limit = sub.get("character_count"), sub.get("character_limit")
    print(f"ElevenLabs key: OK. Tier: {sub.get('tier')}. Credits used {used} / {limit}.")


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
    args = ap.parse_args()

    if args.check:
        check()
        return
    if not args.script or not args.outdir:
        ap.error("need <script-en.md> <outdir> (or --check)")

    voice, model = settings(args)
    lines = read_lines(args.script)
    if not lines:
        sys.exit("No 'Sxx | text' lines found.")
    outdir = Path(args.outdir)
    cache = outdir / ".el-cache"
    keys = {sid: cache_key(txt, voice, model, args.speed) for sid, txt in lines}
    todo = [(sid, txt) for sid, txt in lines if not (cache / f"{keys[sid]}.json").is_file()]
    chars = sum(len(t) for _, t in todo)
    print(f"{len(lines)} lines, {len(todo)} not cached, {chars} characters to bill "
          f"(voice {voice or 'NOT SET'}, model {model}, speed {args.speed}).")

    if not args.go:
        print("Dry run. Add --go to synthesize.")
        return
    if not voice:
        sys.exit("Set ELEVENLABS_VOICE_ID in .env or pass --voice.")
    if (outdir / "timing.json").exists() and not args.force:
        sys.exit(f"{outdir}/timing.json exists. Use a new folder, or --force to overwrite "
                 "(this breaks cue timings built on the old voice).")

    cache.mkdir(parents=True, exist_ok=True)
    billed = 0
    for i, (sid, txt) in enumerate(todo, 1):
        k = keys[sid]
        result, cost = post_json(
            f"/v1/text-to-speech/{quote(voice, safe='')}/with-timestamps",
            {"text": txt, "model_id": model, "voice_settings": {"speed": args.speed}},
            output_format="mp3_44100_128", timeout=120,
        )
        (cache / f"{k}.mp3").write_bytes(base64.b64decode(result["audio_base64"], validate=True))
        al = result.get("alignment")
        if not al:
            sys.exit(f"{sid}: ElevenLabs returned no alignment.")
        (cache / f"{k}.json").write_text(json.dumps({"id": sid, "text": txt, "words": words_from_alignment(al)}))
        billed += cost or len(txt)
        print(f"  {i}/{len(todo)} {sid} ({cost if cost is not None else '?'} credits)", flush=True)

    gaps = {}
    gp = Path(args.script).parent / "gaps.json"
    if gp.is_file():
        gaps = json.loads(gp.read_text())

    timing, full, t = [], [silence(LEAD)], LEAD
    for sid, txt in lines:
        k = keys[sid]
        pcm = mp3_to_pcm(cache / f"{k}.mp3")
        write_wav(outdir / f"{sid}.wav", pcm)
        dur = len(pcm) / 2 / RATE
        words = json.loads((cache / f"{k}.json").read_text())["words"]
        timing.append({"id": sid, "text": txt, "start": round(t, 3), "dur": round(dur, 3), "words": words})
        gap = gaps.get(sid, DEFAULT_GAP)
        full += [pcm, silence(gap)]
        t += dur + gap
    write_wav(outdir / "narration.wav", b"".join(full))
    meta = {"voice": f"elevenlabs:{voice}", "model": model, "total": round(t, 3), "lines": timing}
    (outdir / "timing.json").write_text(json.dumps(meta, indent=1))
    print(f"total {round(t, 2)} s; credits billed this run: {billed}")


if __name__ == "__main__":
    main()
