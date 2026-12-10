// Text graphics: tags, lower thirds, quotes, big numbers, chapter cards, keyword stacks.
import React from "react";
import {AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {C, EASE, FONT, FPS} from "./theme";

const fade = (f: number, at: number, d = 8) => interpolate(f, [at * FPS, at * FPS + d], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});

/** Source credit, top-left, always readable. Required on every third-party image. */
export const SourceTag: React.FC<{text: string}> = ({text}) => (
  <div style={{position: "absolute", top: 32, left: 40, fontFamily: FONT.serif, fontSize: 24, color: C.paper, letterSpacing: 0.5,
    backgroundColor: "rgba(12,10,7,.7)", padding: "6px 14px", borderRadius: 4}}>{text}</div>
);

/** Place / date stamp, top-left above the source tag area (e.g. "MIAMI · 1925"). Types on letter by letter. `size="lg"` places a larger in-frame stamp. Pass `hideBeforeAt` to avoid showing an empty red square before `at`. */
export const DateTag: React.FC<{text: string; at?: number; size?: "sm" | "lg"; hideBeforeAt?: boolean}> = ({text, at = 0.2, size = "sm", hideBeforeAt = false}) => {
  const f = useCurrentFrame();
  if (hideBeforeAt && f < at * FPS) return null;
  const n = Math.floor(interpolate(f, [at * FPS, at * FPS + text.length * 1.5], [0, text.length], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  if (size === "lg") {
    return (
      <div style={{position: "absolute", top: 124, left: 72, fontFamily: FONT.sans, fontWeight: 700, fontSize: 64, letterSpacing: 10,
        color: "#fff", textShadow: "0 4px 18px rgba(0,0,0,.95)", backgroundColor: n > 0 ? "rgba(12,10,7,.78)" : "transparent", padding: "10px 26px", borderRadius: 6}}>
        <span style={{color: C.red}}>■ </span>{text.slice(0, n)}
      </div>
    );
  }
  return (
    <div style={{position: "absolute", top: 96, left: 40, fontFamily: FONT.sans, fontWeight: 700, fontSize: 30, letterSpacing: 8,
      color: "#fff", textShadow: "0 2px 10px rgba(0,0,0,.9)", backgroundColor: n > 0 ? "rgba(12,10,7,.75)" : "transparent", padding: "4px 14px", borderRadius: 4}}>
      <span style={{color: C.red}}>■ </span>{text.slice(0, n)}
    </div>
  );
};

/** Name / role plate, lower-left (people, places, publications). */
export const LowerThird: React.FC<{title: string; sub?: string; at?: number; hold?: number}> = ({title, sub, at = 0.3, hold}) => {
  const f = useCurrentFrame();
  const pin = EASE(interpolate(f, [at * FPS, at * FPS + 12], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  const p = hold === undefined ? pin : Math.min(pin, interpolate(f, [(at + hold) * FPS, (at + hold) * FPS + 10], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  return (
    <div style={{position: "absolute", left: 80, bottom: 230, opacity: p, transform: `translateX(${(1 - p) * -40}px)`,
      backgroundColor: "rgba(12,10,7,.8)", padding: "16px 28px 18px", borderRadius: 4}}>
      <div style={{width: 80 * p, height: 5, backgroundColor: C.red, marginBottom: 12}}/>
      <div style={{fontFamily: FONT.serif, fontSize: 52, color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,.9)"}}>{title}</div>
      {sub ? <div style={{fontFamily: FONT.serif, fontStyle: "italic", fontSize: 30, color: C.paperDim, marginTop: 6,
        textShadow: "0 2px 8px rgba(0,0,0,.9)"}}>{sub}</div> : null}
    </div>
  );
};

/** Pull-quote over a darkened image: words appear in time with the narration, with gentle push-in drift. */
export const PullQuote: React.FC<{
  text: string;
  who?: string;
  sub?: string;
  subAt?: number;
  at?: number;
  perWord?: number;
  dur?: number;
  children?: React.ReactNode;
}> =
  ({text, who, sub, subAt, at = 0.2, perWord = 0.18, dur, children}) => {
    const f = useCurrentFrame();
    const {durationInFrames} = useVideoConfig();
    const words = text.split(" ");
    const totalF = dur ? dur * FPS : durationInFrames;
    const scale = interpolate(f, [0, Math.max(1, totalF)], [1, 1.04], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
    return (
      <AbsoluteFill style={{overflow: "hidden"}}>
        <AbsoluteFill style={{transform: `scale(${scale})`, transformOrigin: "50% 48%"}}>
          {children}
          <AbsoluteFill style={{background: "linear-gradient(0deg, rgba(10,8,5,.85) 0%, rgba(10,8,5,.55) 60%, rgba(10,8,5,.35) 100%)"}}/>
          <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
            <div style={{width: 1400, fontFamily: FONT.serif, fontSize: 76, lineHeight: 1.25, color: "#fff", textAlign: "center"}}>
              <span style={{color: C.red}}>“</span>
              {words.slice(0, -1).map((w, i) => <span key={i} style={{opacity: fade(f, at + i * perWord, 6)}}>{w} </span>)}
              <span style={{whiteSpace: "nowrap"}}>
                <span style={{opacity: fade(f, at + (words.length - 1) * perWord, 6)}}>{words[words.length - 1]}</span>
                <span style={{color: C.red, opacity: fade(f, at + words.length * perWord)}}>”</span>
              </span>
              {who ? <div style={{fontSize: 34, fontStyle: "italic", marginTop: 26, color: C.paperDim, opacity: fade(f, at + words.length * perWord)}}>— {who}</div> : null}
              {sub ? <div style={{fontSize: 40, fontStyle: "italic", marginTop: 28, color: C.paperDim, opacity: fade(f, subAt ?? (at + words.length * perWord), 8)}}>{sub}</div> : null}
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  };

/** Big number that counts up, with a label. Use for the one figure the sentence is about. */
export const BigNumber: React.FC<{
  value: number;
  label?: string;
  prefix?: string;
  suffix?: string;
  at?: number;
  dur?: number;
  color?: string;
  bg?: string;
  kicker?: string;
  pre?: {text: string; at: number}[];
  subLabels?: {text: string; at: number; red?: boolean}[];
  equiv?: {text: string; at: number};
}> =
  ({value, label, prefix = "", suffix = "", at = 0.1, dur = 1.2, color = C.ink, bg = C.paper, kicker, pre = [], subLabels = [], equiv}) => {
    const f = useCurrentFrame();
    const p = EASE(interpolate(f, [at * FPS, (at + dur) * FPS], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
    const numOp = fade(f, at, 6);
    const k = 1 + 0.04 * interpolate(f, [0, 6 * FPS], [0, 1], {extrapolateRight: "clamp"});
    return (
      <AbsoluteFill style={{backgroundColor: bg, alignItems: "center", justifyContent: "center", fontFamily: FONT.serif, color}}>
        {equiv ? (
          <div style={{position: "absolute", top: 32, left: 40, fontFamily: FONT.serif, fontStyle: "italic", fontSize: 24,
            color: color === C.ink ? C.muted : C.paperDim, opacity: fade(f, equiv.at, 8)}}>
            Illustration · CPI estimate
          </div>
        ) : null}
        <div style={{transform: `scale(${k})`, textAlign: "center", maxWidth: 1560}}>
          {kicker ? <div style={{fontSize: 34, letterSpacing: 8, color: color === C.ink ? C.muted : C.paperDim, marginBottom: 24, opacity: fade(f, 0.08, 8)}}>{kicker}</div> : null}
          {pre.length > 0 ? (
            <div style={{display: "flex", gap: 36, justifyContent: "center", flexWrap: "wrap", marginBottom: 26}}>
              {pre.map((item, i) => (
                <div key={i} style={{fontSize: 44, fontStyle: "italic", color: C.ink, opacity: fade(f, item.at, 8) * (1 - 0.35 * numOp)}}>
                  {i > 0 ? "·  " : ""}{item.text}
                </div>
              ))}
            </div>
          ) : null}
          <div style={{fontSize: 220, fontWeight: 700, letterSpacing: -4, opacity: numOp}}>
            {prefix}{Math.round(value * p).toLocaleString("en-US")}{suffix}
          </div>
          {label ? <div style={{fontSize: 44, marginTop: 10, opacity: fade(f, at + dur * 0.6)}}>{label}</div> : null}
          {equiv ? (
            <div style={{display: "inline-block", marginTop: 26, padding: "10px 28px", border: `3px solid ${C.red}`, borderRadius: 4,
              fontSize: 44, fontWeight: 700, color: C.red, opacity: fade(f, equiv.at, 8)}}>
              {equiv.text}
            </div>
          ) : null}
          {subLabels.length > 0 ? (
            <div style={{display: "flex", gap: 38, justifyContent: "center", flexWrap: "wrap", marginTop: 22}}>
              {subLabels.map((sl, i) => (
                <div key={i} style={{fontSize: 44, fontWeight: sl.red ? 700 : 400, color: sl.red ? C.red : color, opacity: fade(f, sl.at, 8)}}>
                  {sl.text}
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
    );
  };

/** Chapter card between acts. Number + title, paper background (or optional darkened drifting bgSrc), red rule draws. */
export const ChapterCard: React.FC<{n: string; title: string; bgSrc?: string; bgTag?: string; dur?: number}> = ({n, title, bgSrc, bgTag, dur = 3}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 18}});
  const rule = EASE(interpolate(f, [8, 30], [0, 1], {extrapolateRight: "clamp"}));
  if (bgSrc) {
    const k = interpolate(f, [0, Math.max(1, dur * FPS)], [1, 1.06], {extrapolateRight: "clamp"});
    return (
      <AbsoluteFill style={{backgroundColor: C.ink, overflow: "hidden", fontFamily: FONT.serif, color: C.paper}}>
        <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: "50% 50%"}}>
          <Img src={bgSrc} style={{width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.1)", filter: "grayscale(1) blur(18px) brightness(0.16)"}}/>
        </AbsoluteFill>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div style={{fontSize: 34, letterSpacing: 12, opacity: s * 0.85, color: C.paperDim}}>PART {n}</div>
          <div style={{fontSize: 110, fontWeight: 700, marginTop: 18, transform: `translateY(${(1 - s) * 30}px)`, opacity: s, color: C.paper}}>{title}</div>
          <div style={{width: 600 * rule, height: 5, backgroundColor: C.red, marginTop: 30}}/>
        </AbsoluteFill>
        {bgTag ? <SourceTag text={bgTag}/> : null}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{backgroundColor: C.paper, alignItems: "center", justifyContent: "center", fontFamily: FONT.serif, color: C.ink}}>
      <div style={{fontSize: 34, letterSpacing: 12, opacity: s * 0.7}}>PART {n}</div>
      <div style={{fontSize: 110, fontWeight: 700, marginTop: 18, transform: `translateY(${(1 - s) * 30}px)`, opacity: s}}>{title}</div>
      <div style={{width: 600 * rule, height: 5, backgroundColor: C.red, marginTop: 30}}/>
    </AbsoluteFill>
  );
};

/** Keyword stack: 2–4 short words appear one by one beside an image (causes, ingredients, list of reasons). */
export const KeywordStack: React.FC<{words: string[]; at: number[]; x?: number; y?: number; size?: number}> = ({words, at, x = 1180, y = 360, size = 64}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: "absolute", left: x, top: y}}>
      {words.map((w, i) => {
        const o = fade(f, at[i], 8);
        return <div key={w} style={{fontFamily: FONT.serif, fontSize: size, color: "#fff", opacity: o, transform: `translateX(${(1 - o) * 30}px)`,
          backgroundColor: "rgba(12,10,7,.75)", padding: "6px 22px", marginBottom: 16, width: "fit-content"}}>{w}</div>;
      })}
    </div>
  );
};

/** Burned-in caption band (bottom). Feed it the cue for the current moment. */
export const CaptionBand: React.FC<{text: string}> = ({text}) => (
  <div style={{position: "absolute", bottom: 70, width: "100%", display: "flex", justifyContent: "center"}}>
    <div style={{maxWidth: 1500, backgroundColor: "rgba(10,8,5,.72)", color: "#fff", fontFamily: FONT.sans, fontSize: 40, lineHeight: 1.3,
      padding: "10px 26px", borderRadius: 6, textAlign: "center"}}>{text}</div>
  </div>
);
