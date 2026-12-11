#!/usr/bin/env python3
"""Cut clean voice tracks and word-accurate timing JSONs for EP01 Shorts from narration.wav."""
import json, math, os, struct, wave

SRC_WAV = "public/en-ep01/vo/narration.wav"
SRC_TIMING = "public/en-ep01/vo/timing.json"
OUT_WAV_DIR = "public/en-ep01/shorts"
OUT_JSON_DIR = "src/shorts"

# Each segment: (start_s, end_s, fade_in_ms, fade_out_ms, gap_after_s)
SPECS = {
    "s1": {
        "tail_s": 2.10,
        "segments": [
            (0.500, 31.050, 15, 25, 0.380),      # S01..S05
            (248.120, 260.700, 15, 25, 0.000),   # S38..S39
        ],
    },
    "s2": {
        "tail_s": 2.20,
        "segments": [
            (414.120, 439.320, 25, 25, 0.380),   # S61("Billy...")..S64
            (499.980, 507.560, 15, 25, 0.420),   # S73
            (664.650, 667.080, 20, 35, 0.000),   # S97("The clerk ... behind him?")
        ],
    },
    "s2v3": {
        "tail_s": 0.50,
        "segments": [
            (414.120, 429.850, 25, 25, 0.220),   # S61("Billy...")..S63
            (435.150, 439.320, 20, 25, 0.300),   # S64("In all...")
            (501.170, 507.560, 15, 25, 0.350),   # S73("And the only man...")
            (629.040, 634.600, 20, 25, 0.300),   # S93("So the man who kept...")
            (664.650, 667.080, 20, 35, 0.000),   # S97
        ],
    },
}


def read_wav_mono16(path):
    with wave.open(path, "rb") as w:
        assert w.getnchannels() == 1 and w.getsampwidth() == 2
        sr = w.getframerate()
        n = w.getnframes()
        samples = list(struct.unpack(f"<{n}h", w.readframes(n)))
    return sr, samples


def write_wav_mono16(path, sr, samples):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    clamped = [max(-32768, min(32767, int(round(x)))) for x in samples]
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(struct.pack(f"<{len(clamped)}h", *clamped))


def build_short(name, spec, sr, src_samples, src_lines):
    out_samples = []
    seg_maps = []  # (orig_t0, orig_t1, new_t0)
    splice_points = []
    cursor_samples = 0

    for idx, (t0, t1, fi_ms, fo_ms, gap_s) in enumerate(spec["segments"]):
        i0 = int(round(t0 * sr))
        i1 = int(round(t1 * sr))
        seg = [float(x) for x in src_samples[i0:i1]]
        fi = int(round(fi_ms * sr / 1000.0))
        fo = int(round(fo_ms * sr / 1000.0))
        for k in range(min(fi, len(seg))):
            # cosine fade-in
            g = 0.5 * (1.0 - math.cos(math.pi * k / max(1, fi)))
            seg[k] *= g
        for k in range(min(fo, len(seg))):
            g = 0.5 * (1.0 - math.cos(math.pi * k / max(1, fo)))
            seg[len(seg) - 1 - k] *= g

        new_t0 = cursor_samples / sr
        seg_maps.append((t0, t1, new_t0))
        if idx > 0:
            splice_points.append(new_t0)
        out_samples.extend(seg)
        cursor_samples += len(seg)

        if gap_s > 0:
            gap_n = int(round(gap_s * sr))
            out_samples.extend([0.0] * gap_n)
            cursor_samples += gap_n

    speech_end = cursor_samples / sr
    tail_n = int(round(spec["tail_s"] * sr))
    out_samples.extend([0.0] * tail_n)
    total_s = len(out_samples) / sr

    wav_path = os.path.join(OUT_WAV_DIR, f"ep01-{name}-vo.wav")
    write_wav_mono16(wav_path, sr, out_samples)

    # Remap words and construct clean lines
    out_lines = []
    for l in src_lines:
        l_start = l["start"]
        words = l.get("words", [])
        for (orig_t0, orig_t1, new_t0) in seg_maps:
            kept = []
            for w in words:
                abs_t0 = l_start + w["t0"]
                abs_t1 = l_start + w["t1"]
                if abs_t0 >= orig_t0 - 0.02 and abs_t1 <= orig_t1 + 0.05:
                    kept.append({
                        "w": w["w"],
                        "abs_t0": new_t0 + (abs_t0 - orig_t0),
                        "abs_t1": new_t0 + (abs_t1 - orig_t0),
                    })
            if not kept:
                continue
            line_start = kept[0]["abs_t0"]
            line_end = kept[-1]["abs_t1"]
            rel_words = [
                {
                    "w": k["w"],
                    "t0": round(k["abs_t0"] - line_start, 3),
                    "t1": round(k["abs_t1"] - line_start, 3),
                }
                for k in kept
            ]
            # Use original text if full line kept, else slice text from kept words
            if len(kept) == len(words):
                text = l["text"]
            else:
                # Special exact punctuation slices matching ep01 script
                if l["id"] == "S61":
                    text = "Billy, I think you'll have to make a run for it. The best thing for you is to go to Canada."
                elif l["id"] == "S64":
                    text = "In all, about a quarter of a million dollars, moved into the lawyer's name."
                elif l["id"] == "S73":
                    text = "And the only man who could prove the money was stolen was in Canada, in the custody of Ammon's own man."
                elif l["id"] == "S93":
                    text = "So the man who kept the money got at least four years. The man who handed it to him had got ten."
                elif l["id"] == "S97":
                    text = "The clerk at the desk, or the lawyer behind him?"
                else:
                    text = " ".join(k["w"] for k in kept)
            out_lines.append({
                "id": l["id"],
                "text": text,
                "start": round(line_start, 3),
                "dur": round(line_end - line_start, 3),
                "words": rel_words,
            })

    out_lines.sort(key=lambda x: x["start"])
    timing_obj = {
        "total": round(total_s, 3),
        "speechEnd": round(speech_end, 3),
        "splices": [round(x, 3) for x in splice_points],
        "lines": out_lines,
    }
    os.makedirs(OUT_JSON_DIR, exist_ok=True)
    json_path = os.path.join(OUT_JSON_DIR, f"ep01-{name}-timing.json")
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(timing_obj, f, indent=2)

    # Verify splice smoothness (max sample jump within +/- 50ms of each boundary)
    print(f"\n=== {name.upper()} -> {wav_path} ({total_s:.3f}s, speechEnd={speech_end:.3f}s) ===")
    for orig_t0, orig_t1, new_t0 in seg_maps:
        seg_dur = orig_t1 - orig_t0
        for edge_name, edge_t in [("start", new_t0), ("end", new_t0 + seg_dur)]:
            center = int(round(edge_t * sr))
            w0 = max(1, center - int(0.015 * sr))
            w1 = min(len(out_samples) - 1, center + int(0.015 * sr))
            max_jump = max(abs(out_samples[k] - out_samples[k - 1]) for k in range(w0, w1)) / 32768.0
            rms = math.sqrt(sum(out_samples[k] ** 2 for k in range(w0, w1)) / max(1, w1 - w0)) / 32768.0
            db = 20 * math.log10(max(rms, 1e-6))
            print(f"  boundary {edge_name:5s} @ {edge_t:6.3f}s (orig {orig_t0:.3f}-{orig_t1:.3f}): RMS={db:6.1f} dB, maxJump={max_jump:.5f}")
    for ln in out_lines:
        print(f"  {ln['id']} [{ln['start']:.3f}-{ln['start']+ln['dur']:.3f}] ({ln['dur']:.3f}s): {ln['text']}")


def main():
    sr, samples = read_wav_mono16(SRC_WAV)
    timing = json.load(open(SRC_TIMING, encoding="utf-8"))
    for name, spec in SPECS.items():
        build_short(name, spec, sr, samples, timing["lines"])


if __name__ == "__main__":
    main()
