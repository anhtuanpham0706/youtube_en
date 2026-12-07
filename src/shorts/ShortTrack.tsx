// Vertical 1080x1920 primitives for Shorts, reusing archival tokens & marks from ../en-fx
// without modifying any horizontal episode component.
import React from "react";
import {AbsoluteFill, Audio, Freeze, Img, OffthreadVideo, Sequence, interpolate, useCurrentFrame} from "remotion";
import {
  C, EASE, EASE_OUT, FONT, FPS, FilmLook, TRANSITION_FRAMES, TransitionIn,
  sfxSrc, type Line, type Rect, type SfxName, type TransitionKind, type Word,
} from "../en-fx";

export const SW = 1080;
export const SH = 1920;

export type ShortCamKey = {at: number; rect: Rect};

export type ShortTransition = TransitionKind | "fade";

export type ShortScene = {
  from: number;
  to: number;
  transition?: ShortTransition;
  dir?: 1 | -1;
  sfx?: {at: number; name: SfxName; vol?: number}[];
  el: React.ReactNode;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** 9:16 vertical rect of given width centred on (cx, cy) in source image pixels. */
export const focusV = (cx: number, cy: number, width: number): Rect => {
  const h = (width * 16) / 9;
  return [cx - width / 2, cy - h / 2, width, h];
};

/** Multi-point camera over a still archival image for 1080x1920 vertical canvas. */
export const ShortCamera: React.FC<{
  src: string;
  w: number;
  h: number;
  keys: ShortCamKey[];
  fit?: "cover" | "contain";
  clampEdges?: boolean;
  filter?: string;
  background?: string;
  children?: React.ReactNode;
}> = ({src, w, h, keys, fit = "cover", clampEdges = true, filter, background = C.ink, children}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  let rect = keys[0].rect;
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t >= a.at && t <= b.at) {
      const k = EASE(interpolate(t, [a.at, b.at], [0, 1]));
      rect = [0, 1, 2, 3].map((j) => lerp(a.rect[j], b.rect[j], k)) as Rect;
    } else if (t > b.at) rect = b.rect;
  }
  const [rx, ry, rw, rh] = rect;
  const s = fit === "cover" ? Math.max(SW / rw, SH / rh) : Math.min(SW / rw, SH / rh);
  let tx = SW / 2 - (rx + rw / 2) * s;
  let ty = SH / 2 - (ry + rh / 2) * s;
  if (fit === "cover" && clampEdges) {
    // clamp only when image covers the canvas on that axis
    if (w * s >= SW) tx = Math.min(0, Math.max(SW - w * s, tx));
    else tx = (SW - w * s) / 2;
    if (h * s >= SH) ty = Math.min(0, Math.max(SH - h * s, ty));
    else ty = (SH - h * s) / 2;
  }
  return (
    <AbsoluteFill style={{backgroundColor: background, overflow: "hidden"}}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: w,
          height: h,
          transformOrigin: "0 0",
          transform: `translate(${tx}px, ${ty}px) scale(${s})`,
        }}
      >
        <Img src={src} style={{width: w, height: h, display: "block", filter}} />
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** Muted vertical/center-cropped video clip (AI illustration or PD archival film) with optional slow scale push. */
export const ShortVideo: React.FC<{
  src: string;
  from?: number;
  to?: number;
  rate?: number;
  dur: number;
  scaleFrom?: number;
  scaleTo?: number;
  pos?: string;
  filter?: string;
  aiLabel?: boolean;
  sourceTag?: string;
}> = ({
  src,
  from = 0,
  to,
  rate = 1,
  dur,
  scaleFrom = 1.0,
  scaleTo = 1.05,
  pos = "50% 50%",
  filter,
  aiLabel = false,
  sourceTag,
}) => {
  const f = useCurrentFrame();
  const sc = interpolate(f, [0, Math.max(1, dur * FPS)], [scaleFrom, scaleTo], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{backgroundColor: C.inkDeep, overflow: "hidden"}}>
      <OffthreadVideo
        src={src}
        muted
        startFrom={Math.round(from * FPS)}
        endAt={to !== undefined ? Math.round(to * FPS) : undefined}
        playbackRate={rate}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: pos,
          transform: `scale(${sc})`,
          filter,
        }}
      />
      {aiLabel ? <ShortBadge text="AI illustration" /> : null}
      {sourceTag ? <ShortBadge text={sourceTag} /> : null}
    </AbsoluteFill>
  );
};

/** Subtle top-left safe badge for "AI illustration" or archival source tag (avoids YouTube Shorts top chrome & right buttons). */
export const ShortBadge: React.FC<{text: string}> = ({text}) => (
  <div
    style={{
      position: "absolute",
      top: 84,
      left: 48,
      maxWidth: 850,
      padding: "8px 16px",
      backgroundColor: "rgba(14, 11, 8, 0.84)",
      borderLeft: `4px solid ${C.paperDim}`,
      color: C.paper,
      fontFamily: FONT.sans,
      fontSize: 28,
      letterSpacing: 0.35,
      lineHeight: 1.24,
      textShadow: "0 1px 4px rgba(0,0,0,0.85)",
    }}
  >
    {text}
  </div>
);

/** Archival date / place stamp in upper safe area. */
export const ShortDateTag: React.FC<{text: string; at?: number; y?: number; fontSize?: number}> = ({
  text,
  at = 0.1,
  y = 200,
  fontSize = 40,
}) => {
  const f = useCurrentFrame();
  const local = f / FPS - at;
  if (local < 0) return null;
  const op = interpolate(local, [0, 0.22], [0, 1], {extrapolateRight: "clamp"});
  const n = Math.min(text.length, Math.max(1, Math.floor(local * 32)));
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 56,
        maxWidth: 850,
        opacity: op,
        padding: "12px 24px",
        backgroundColor: "rgba(14, 11, 8, 0.86)",
        borderLeft: `6px solid ${C.red}`,
        color: C.paper,
        fontFamily: FONT.serif,
        fontSize,
        fontWeight: 700,
        letterSpacing: fontSize < 38 ? 1.4 : 2.2,
        textTransform: "uppercase",
        boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
      }}
    >
      {text.slice(0, n)}
    </div>
  );
};

/** Big impact figure / headline in upper-middle safe zone; never appears before `at`. */
export const ShortBigCallout: React.FC<{
  main: string;
  at: number;
  sub?: {text: string; at: number; red?: boolean; strikeAt?: number};
  sub2?: {text: string; at: number; accent?: boolean};
  y?: number;
}> = ({main, at, sub, sub2, y = 320}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t < at) return null;
  const p = EASE_OUT(interpolate(t - at, [0, 0.28], [0, 1], {extrapolateRight: "clamp"}));
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 56,
        right: 160,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 14,
      }}
    >
      <div
        style={{
          opacity: p,
          transform: `translateY(${(1 - p) * 28}px) scale(${0.92 + 0.08 * p})`,
          transformOrigin: "left center",
          padding: "14px 28px",
          backgroundColor: "rgba(14, 11, 8, 0.86)",
          borderLeft: `8px solid ${C.red}`,
          color: C.paper,
          fontFamily: FONT.serif,
          fontSize: 112,
          fontWeight: 700,
          lineHeight: 1.0,
          letterSpacing: -1,
          textShadow: "0 6px 24px rgba(0,0,0,0.7)",
        }}
      >
        {main}
      </div>
      {sub && t >= sub.at ? (() => {
        const sp = EASE_OUT(interpolate(t - sub.at, [0, 0.22], [0, 1], {extrapolateRight: "clamp"}));
        const strike = sub.strikeAt !== undefined && t >= sub.strikeAt
          ? EASE_OUT(interpolate(t - sub.strikeAt, [0, 0.22], [0, 1], {extrapolateRight: "clamp"}))
          : 0;
        return (
          <div
            style={{
              position: "relative",
              opacity: sp * (strike > 0 ? 0.72 : 1),
              transform: `translateY(${(1 - sp) * 18}px)`,
              padding: "10px 22px",
              backgroundColor: "rgba(14, 11, 8, 0.82)",
              color: sub.red ? C.redOnDark : C.paper,
              fontFamily: FONT.serif,
              fontSize: 48,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
            }}
          >
            {sub.text}
            {strike > 0 ? (
              <div
                style={{
                  position: "absolute",
                  left: 14,
                  top: "52%",
                  height: 6,
                  width: `${strike * 88}%`,
                  backgroundColor: C.redOnDark,
                }}
              />
            ) : null}
          </div>
        );
      })() : null}
      {sub2 && t >= sub2.at ? (() => {
        const sp2 = EASE_OUT(interpolate(t - sub2.at, [0, 0.24], [0, 1], {extrapolateRight: "clamp"}));
        return (
          <div
            style={{
              opacity: sp2,
              transform: `translateY(${(1 - sp2) * 20}px) scale(${0.94 + 0.06 * sp2})`,
              transformOrigin: "left center",
              padding: "12px 26px",
              backgroundColor: sub2.accent ? C.red : "rgba(14, 11, 8, 0.86)",
              color: C.paper,
              fontFamily: FONT.serif,
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
              boxShadow: "0 10px 30px rgba(0,0,0,0.55)",
            }}
          >
            {sub2.text}
          </div>
        );
      })() : null}
    </div>
  );
};

/** Staged list of short archival items appearing strictly on their spoken word cues. */
export const ShortListOverlay: React.FC<{
  items: {text: string; at: number; accent?: boolean}[];
  y?: number;
}> = ({items, y = 260}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const visible = items.filter((it) => t >= it.at);
  if (!visible.length) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 56,
        right: 170,
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      {visible.map((it, idx) => {
        const p = EASE_OUT(interpolate(t - it.at, [0, 0.22], [0, 1], {extrapolateRight: "clamp"}));
        return (
          <div
            key={idx}
            style={{
              opacity: p,
              transform: `translateX(${(1 - p) * -28}px)`,
              padding: "12px 22px",
              backgroundColor: it.accent ? "rgba(194, 59, 46, 0.92)" : "rgba(14, 11, 8, 0.84)",
              borderLeft: `6px solid ${it.accent ? C.paper : C.red}`,
              color: C.paper,
              fontFamily: FONT.serif,
              fontSize: 44,
              fontWeight: 700,
              letterSpacing: 0.6,
              alignSelf: "flex-start",
              boxShadow: "0 6px 20px rgba(0,0,0,0.45)",
            }}
          >
            {it.text}
          </div>
        );
      })}
    </div>
  );
};

/** Slanted archival rubber stamp in upper safe area (never appears before `at`). */
export const ShortStamp: React.FC<{text: string; at: number; y?: number; angle?: number}> = ({
  text,
  at,
  y = 330,
  angle = -9,
}) => {
  const f = useCurrentFrame();
  const local = f / FPS - at;
  if (local < 0) return null;
  const p = EASE_OUT(interpolate(local, [0, 0.16], [0, 1], {extrapolateRight: "clamp"}));
  const sc = lerp(1.55, 1.0, p);
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 0,
        right: 110,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          opacity: p,
          transform: `rotate(${angle}deg) scale(${sc})`,
          padding: "14px 34px",
          border: `8px solid ${C.red}`,
          backgroundColor: "rgba(239, 230, 210, 0.9)",
          color: C.red,
          fontFamily: FONT.serif,
          fontSize: 74,
          fontWeight: 700,
          letterSpacing: 4,
          textTransform: "uppercase",
          boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

/** Compact archival lower/upper person label. */
export const ShortPersonTag: React.FC<{title: string; sub?: string; at: number; y?: number}> = ({
  title,
  sub,
  at,
  y = 210,
}) => {
  const f = useCurrentFrame();
  const local = f / FPS - at;
  if (local < 0) return null;
  const p = EASE_OUT(interpolate(local, [0, 0.25], [0, 1], {extrapolateRight: "clamp"}));
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 56,
        right: 170,
        opacity: p,
        transform: `translateY(${(1 - p) * 18}px)`,
        padding: "16px 24px",
        backgroundColor: "rgba(14, 11, 8, 0.84)",
        borderLeft: `6px solid ${C.red}`,
      }}
    >
      <div style={{color: C.paper, fontFamily: FONT.serif, fontSize: 44, fontWeight: 700}}>{title}</div>
      {sub ? (
        <div style={{color: C.paperDim, fontFamily: FONT.sans, fontSize: 28, marginTop: 4, letterSpacing: 0.4}}>
          {sub}
        </div>
      ) : null}
    </div>
  );
};

/** Silent closing card with drifting darkened archival document background (no channel name). */
export const ShortEndCard: React.FC<{
  bgSrc: string;
  bgTag: string;
  headline: string;
  dur: number;
}> = ({bgSrc, bgTag, headline, dur}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const sc = interpolate(f, [0, Math.max(1, dur * FPS)], [1.02, 1.09], {extrapolateRight: "clamp"});
  const textP = EASE_OUT(interpolate(t, [0.05, 0.45], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  const ruleP = EASE_OUT(interpolate(t, [0.35, 0.95], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  return (
    <AbsoluteFill style={{backgroundColor: C.inkDeep, overflow: "hidden"}}>
      <Img
        src={bgSrc}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${sc})`,
          filter: "sepia(0.35) brightness(0.22) contrast(1.1) blur(3px)",
        }}
      />
      <ShortBadge text={bgTag} />
      <div
        style={{
          position: "absolute",
          top: 560,
          left: 76,
          right: 150,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 28,
        }}
      >
        <div
          style={{
            width: `${ruleP * 180}px`,
            height: 7,
            backgroundColor: C.red,
          }}
        />
        <div
          style={{
            opacity: textP,
            transform: `translateY(${(1 - textP) * 26}px)`,
            color: C.paper,
            fontFamily: FONT.serif,
            fontSize: 82,
            fontWeight: 700,
            lineHeight: 1.16,
            textShadow: "0 8px 28px rgba(0,0,0,0.85)",
          }}
        >
          {headline}
        </div>
        <div
          style={{
            width: `${ruleP * 420}px`,
            height: 3,
            backgroundColor: "rgba(239, 230, 210, 0.4)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ---- Word-synced short captions (strictly never before spoken word; safe zone avoiding bottom 15% and right edge) ----
type CapChunk = {
  t0: number;
  t1: number;
  words: {text: string; t0: number; t1: number}[];
};

const normToken = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");

/** Collapse spoken number phrases into crisp display numerals while keeping exact [t0, t1] bounds. */
const collapseNumerals = (items: {text: string; t0: number; t1: number}[]) => {
  const out: {text: string; t0: number; t1: number}[] = [];
  const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");
  const punct = (s: string) => s.match(/[.,?!;:"']+$/)?.[0] ?? "";
  let i = 0;
  while (i < items.length) {
    const c0 = clean(items[i].text);
    const c1 = i + 1 < items.length ? clean(items[i + 1].text) : "";
    const c2 = i + 2 < items.length ? clean(items[i + 2].text) : "";
    const c3 = i + 3 < items.length ? clean(items[i + 3].text) : "";
    const c4 = i + 4 < items.length ? clean(items[i + 4].text) : "";
    if (c0 === "five" && c1 === "hundred" && c2 === "and" && c3 === "twenty" && c4 === "percent") {
      out.push({text: "520%" + punct(items[i + 4].text), t0: items[i].t0, t1: items[i + 4].t1});
      i += 5;
      continue;
    }
    if (c0 === "five" && c1 === "hundred" && c2 === "and" && c3 === "twenty") {
      out.push({text: "520" + punct(items[i + 3].text), t0: items[i].t0, t1: items[i + 3].t1});
      i += 4;
      continue;
    }
    if (c0 === "ten" && c1 === "percent") {
      out.push({text: "10%" + punct(items[i + 1].text), t0: items[i].t0, t1: items[i + 1].t1});
      i += 2;
      continue;
    }
    if (c0 === "eighteen" && c1 === "ninety-nine") {
      out.push({text: "1899" + punct(items[i + 1].text), t0: items[i].t0, t1: items[i + 1].t1});
      i += 2;
      continue;
    }
    if (c0 === "twenty-one-year-old") {
      out.push({text: "21-year-old" + punct(items[i].text), t0: items[i].t0, t1: items[i].t1});
      i += 1;
      continue;
    }
    out.push(items[i]);
    i += 1;
  }
  return out;
};

/** Build 3-4 word chunks synced strictly to spoken word timestamps, preserving punctuation from line.text. */
export const buildShortCaptions = (lines: Line[]): CapChunk[] => {
  const chunks: CapChunk[] = [];
  for (const line of lines) {
    const rawTokens = line.text.trim().split(/\s+/);
    const words = line.words ?? [];
    // Pair raw punctuated tokens with timing words (1-to-1 with fallback search)
    const timedRaw: {text: string; t0: number; t1: number}[] = [];
    let wi = 0;
    for (const tok of rawTokens) {
      const nt = normToken(tok);
      let matched: Word | undefined;
      for (let k = wi; k < Math.min(words.length, wi + 4); k++) {
        if (normToken(words[k].w) === nt) {
          matched = words[k];
          wi = k + 1;
          break;
        }
      }
      if (!matched && wi < words.length) {
        matched = words[wi++];
      }
      if (matched) {
        timedRaw.push({text: tok, t0: line.start + matched.t0, t1: line.start + matched.t1});
      }
    }
    const timed = collapseNumerals(timedRaw);
    // Group into chunks of max 4 words or ~24 chars, breaking at sentence punctuation
    let cur: typeof timed = [];
    const flush = () => {
      if (!cur.length) return;
      chunks.push({
        t0: cur[0].t0,
        t1: cur[cur.length - 1].t1,
        words: cur,
      });
      cur = [];
    };
    for (const item of timed) {
      const curChars = cur.reduce((a, x) => a + x.text.length + 1, 0);
      const bigPause = cur.length > 0 && item.t0 - cur[cur.length - 1].t1 > 0.35;
      if (cur.length >= 4 || (cur.length >= 2 && curChars + item.text.length > 23) || bigPause) {
        flush();
      }
      cur.push(item);
      if (/[.?!]$/.test(item.text)) {
        flush();
      }
    }
    flush();
  }
  // Extend each chunk's end slightly (up to 0.16s) without overlapping the next chunk's t0
  for (let i = 0; i < chunks.length; i++) {
    const nextStart = i + 1 < chunks.length ? chunks[i + 1].t0 : chunks[i].t1 + 0.25;
    chunks[i].t1 = Math.min(nextStart - 0.02, chunks[i].t1 + 0.18);
  }
  return chunks;
};

const ShortCaptions: React.FC<{chunks: CapChunk[]; hide?: [number, number][]}> = ({chunks, hide = []}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (hide.some(([a, b]) => t >= a && t < b)) return null;
  // Strictly t >= c.t0 (never appears before the first word is spoken)
  const active = chunks.find((c) => t >= c.t0 && t <= c.t1);
  if (!active) return null;
  if (!active.words.some((w) => t >= w.t0)) return null;
  return (
    <div
      style={{
        position: "absolute",
        // Safe zone: bottom >= 340px (17.7% from bottom > 15%), right >= 165px (clears YouTube Shorts action column)
        bottom: 350,
        left: 52,
        right: 168,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(14, 11, 8, 0.84)",
          borderBottom: `4px solid ${C.red}`,
          padding: "16px 26px",
          borderRadius: 6,
          textAlign: "center",
          boxShadow: "0 10px 28px rgba(0,0,0,0.65)",
          lineHeight: 1.24,
        }}
      >
        {active.words.map((w, idx) => {
          const spoken = t >= w.t0;
          const isCurrent = spoken && t <= w.t1 + 0.08;
          return (
            <span
              key={idx}
              style={{
                fontFamily: FONT.sans,
                fontSize: 54,
                fontWeight: 700,
                color: isCurrent ? "#ffd60a" : C.paper,
                textShadow: "0 2px 6px rgba(0,0,0,0.9)",
                marginRight: idx < active.words.length - 1 ? 14 : 0,
                display: "inline-block",
                visibility: spoken ? "visible" : "hidden",
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const AUTO_SFX: Partial<Record<TransitionKind, SfxName>> = {whip: "whoosh", slide: "paper", flash: "pop"};
const SFX_GAIN: Record<SfxName, number> = {whoosh: 0.5, paper: 0.75, thud: 0.45, pen: 0.55, tick: 0.65, pop: 0.42};
const FADE_FRAMES = 10;

const FadeIn: React.FC<{frames: number; children: React.ReactNode}> = ({frames, children}) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, frames], [0, 1], {extrapolateRight: "clamp"});
  return <AbsoluteFill style={{opacity: op}}>{children}</AbsoluteFill>;
};

export const ShortTrack: React.FC<{
  scenes: ShortScene[];
  narration: string;
  lines: Line[];
  hideCaptions?: [number, number][];
  sfxVolume?: number;
}> = ({scenes, narration, lines, hideCaptions = [], sfxVolume = 0.3}) => {
  const chunks = React.useMemo(() => buildShortCaptions(lines), [lines]);
  const getOv = (k?: ShortTransition) => (!k || k === "cut" ? 0 : k === "fade" ? FADE_FRAMES : TRANSITION_FRAMES[k]);
  const body = (
    <AbsoluteFill style={{backgroundColor: C.inkDeep}}>
      {scenes.map((s, i) => {
        const kind: ShortTransition = s.transition ?? "cut";
        const isFade = kind === "fade";
        const ov = isFade ? 0 : getOv(kind);
        const start = Math.max(0, Math.round(s.from * FPS) - ov);
        const nextKind = scenes[i + 1]?.transition ?? "cut";
        const nextPad = nextKind === "fade" ? FADE_FRAMES : getOv(nextKind);
        const end = Math.round(s.to * FPS) + (scenes[i + 1] ? nextPad : 0);
        return (
          <Sequence key={i} from={start} durationInFrames={Math.max(1, end - start)}>
            {isFade ? (
              <FadeIn frames={FADE_FRAMES}>{s.el}</FadeIn>
            ) : (
              <TransitionIn kind={kind} dir={s.dir}>
                {ov ? (
                  <Sequence durationInFrames={ov}>
                    <Freeze frame={start}>
                      <AbsoluteFill>{s.el}</AbsoluteFill>
                    </Freeze>
                  </Sequence>
                ) : null}
                <Sequence from={ov}>
                  <AbsoluteFill>{s.el}</AbsoluteFill>
                </Sequence>
              </TransitionIn>
            )}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{backgroundColor: C.inkDeep}}>
      <FilmLook grain={0.07} vignette={0.48} flicker={0.02}>
        {body}
      </FilmLook>
      <ShortCaptions chunks={chunks} hide={hideCaptions} />
      <Audio src={narration} />
      {scenes.flatMap((s, i) => {
        const out: React.ReactNode[] = [];
        const kind = s.transition ?? "cut";
        const auto = kind !== "fade" ? AUTO_SFX[kind] : undefined;
        if (auto && kind !== "fade") {
          out.push(
            <Sequence key={`a${i}`} from={Math.max(0, Math.round(s.from * FPS) - TRANSITION_FRAMES[kind])}>
              <Audio src={sfxSrc(auto)} volume={sfxVolume * SFX_GAIN[auto]} />
            </Sequence>,
          );
        }
        (s.sfx ?? []).forEach((e, j) =>
          out.push(
            <Sequence key={`s${i}-${j}`} from={Math.max(0, Math.round((s.from + e.at) * FPS))}>
              <Audio src={sfxSrc(e.name)} volume={sfxVolume * SFX_GAIN[e.name] * (e.vol ?? 1)} />
            </Sequence>,
          ),
        );
        return out;
      })}
    </AbsoluteFill>
  );
};
