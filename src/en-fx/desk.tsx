// Photos and documents as physical objects on a desk (prints, clippings, collages).
import React from "react";
import {AbsoluteFill, Img, interpolate, random, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {C, EASE, FONT, FPS} from "./theme";

/** Desk surface. "wood" = warm dark, "mat" = green cutting mat (use sparingly), "paper" = light archive paper. */
export const Desk: React.FC<{kind?: "wood" | "mat" | "paper"}> = ({kind = "wood"}) => {
  if (kind === "paper") return <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${C.paper} 0%, ${C.paperDim} 100%)`}}/>;
  if (kind === "mat")
    return (
      <AbsoluteFill style={{backgroundColor: "#2f5d4a", backgroundImage:
        "linear-gradient(rgba(255,255,255,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.07) 2px, transparent 2px)",
        backgroundSize: "60px 60px"}}/>
    );
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, #3b3125 0%, ${C.deskDark} 75%)`}}/>;
};

/**
 * A print that lands on the desk: slides in from `from`, settles with a spring, then drifts slowly.
 * `caption` draws a typed label under the photo (polaroid style).
 */
export const Print: React.FC<{
  src: string; h: number; x?: number; y?: number; tilt?: number; at?: number; dur: number;
  from?: "left" | "right" | "top" | "bottom" | "none"; caption?: string; border?: number; drift?: number;
}> = ({src, h, x = 960, y = 540, tilt = -2, at = 0, dur, from = "bottom", caption, border = 18, drift = 0.05}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = f - at * FPS;
  if (local < 0) return null;
  const s = from === "none" ? 1 : spring({frame: local, fps, config: {damping: 16, stiffness: 120}});
  const off = {left: [-1400, 0], right: [1400, 0], top: [0, -1100], bottom: [0, 1100], none: [0, 0]}[from];
  const d = EASE(interpolate(f, [at * FPS, (at + dur) * FPS], [0, 1], {extrapolateRight: "clamp"}));
  return (
    <div style={{position: "absolute", left: x, top: y,
      transform: `translate(-50%,-50%) translate(${off[0] * (1 - s)}px, ${off[1] * (1 - s)}px) rotate(${tilt + (1 - s) * 10 + d * 1.2}deg) scale(${1 + drift * d})`}}>
      <div style={{padding: border, paddingBottom: caption ? border * 4 : border, backgroundColor: "#f4ecd9", boxShadow: "0 30px 60px rgba(0,0,0,.55)"}}>
        <Img src={src} style={{height: h, display: "block"}}/>
        {caption ? <div style={{fontFamily: FONT.serif, fontSize: h * 0.05 + 14, color: C.ink, marginTop: border * 0.9, textAlign: "center"}}>{caption}</div> : null}
      </div>
    </div>
  );
};

/** Torn-paper clipping: shows only `crop` of the source image with jagged edges, like a newspaper cut-out. */
export const Clipping: React.FC<{
  src: string; imgW: number; imgH: number; crop: [number, number, number, number]; width: number;
  x?: number; y?: number; tilt?: number; at?: number; seed?: number; children?: React.ReactNode;
}> = ({src, imgW, imgH, crop, width, x = 960, y = 540, tilt = -2, at = 0, seed = 3, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = f - at * FPS;
  if (local < 0) return null;
  const s = spring({frame: local, fps, config: {damping: 15, stiffness: 140}});
  const [cx, cy, cw, ch] = crop;
  const k = width / cw;
  const height = ch * k;
  // jagged polygon (percent coordinates)
  const pts: string[] = [];
  const step = 2.5;
  for (let p = 0; p <= 100; p += step) pts.push(`${p}% ${(random(`t${seed}${p}`) * 2.2).toFixed(2)}%`);
  for (let p = 0; p <= 100; p += step) pts.push(`${(100 - random(`r${seed}${p}`) * 1.2).toFixed(2)}% ${p}%`);
  for (let p = 100; p >= 0; p -= step) pts.push(`${p}% ${(100 - random(`b${seed}${p}`) * 2.2).toFixed(2)}%`);
  for (let p = 100; p >= 0; p -= step) pts.push(`${(random(`l${seed}${p}`) * 1.2).toFixed(2)}% ${p}%`);
  return (
    <div style={{position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${tilt}deg) scale(${0.85 + 0.15 * s})`, opacity: s,
      filter: "drop-shadow(0 18px 26px rgba(0,0,0,.5))"}}>
      <div style={{width, height, overflow: "hidden", position: "relative", clipPath: `polygon(${pts.join(",")})`, backgroundColor: "#f1e9d6"}}>
        <div style={{position: "absolute", left: -cx * k, top: -cy * k, width: imgW * k, height: imgH * k}}>
          <Img src={src} style={{width: imgW * k, height: imgH * k, display: "block"}}/>
          {/* children use image-pixel coords scaled by k */}
          <div style={{position: "absolute", left: 0, top: 0, width: imgW, height: imgH, transform: `scale(${k})`, transformOrigin: "0 0"}}>{children}</div>
        </div>
      </div>
    </div>
  );
};

/** Several prints dropping onto the desk one after another (collage). Slow push on the whole desk. */
export const PrintStack: React.FC<{items: {src: string; h: number; x: number; y: number; tilt: number; at: number; caption?: string}[]; dur: number; push?: number}> =
  ({items, dur, push = 0.06}) => {
    const f = useCurrentFrame();
    const k = 1 + push * EASE(interpolate(f, [0, dur * FPS], [0, 1], {extrapolateRight: "clamp"}));
    return (
      <AbsoluteFill>
        <Desk/>
        <AbsoluteFill style={{transform: `scale(${k})`}}>
          {items.map((it, i) => (
            <Print key={i} src={it.src} h={it.h} x={it.x} y={it.y} tilt={it.tilt} at={it.at} dur={dur - it.at} caption={it.caption}
              from={i % 2 ? "right" : "left"} drift={0.02}/>
          ))}
        </AbsoluteFill>
      </AbsoluteFill>
    );
  };

/** Two images side by side with labels (then/now, claim/reality, A vs B). */
export const SplitCompare: React.FC<{left: {src: string; label: string}; right: {src: string; label: string}; at2?: number; dur: number}> =
  ({left, right, at2 = 0.6, dur}) => {
    const f = useCurrentFrame();
    const k = 1 + 0.05 * EASE(interpolate(f, [0, dur * FPS], [0, 1], {extrapolateRight: "clamp"}));
    const panel = (p: {src: string; label: string}, i: number) => {
      const o = interpolate(f, [i * at2 * FPS, i * at2 * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
      return (
        <div style={{position: "absolute", left: i * 960, top: 0, width: 960, height: 1080, overflow: "hidden", opacity: o}}>
          <Img src={p.src} style={{width: "100%", height: "100%", objectFit: "cover", transform: `scale(${k})`}}/>
          <div style={{position: "absolute", bottom: 190, width: "100%", textAlign: "center", fontFamily: FONT.serif, fontSize: 54,
            color: "#fff", letterSpacing: 6, textShadow: "0 3px 12px rgba(0,0,0,.9)"}}>{p.label}</div>
        </div>
      );
    };
    return (
      <AbsoluteFill style={{backgroundColor: C.ink}}>
        {panel(left, 0)}{panel(right, 1)}
        <div style={{position: "absolute", left: 957, top: 0, width: 6, height: 1080, backgroundColor: C.paper}}/>
      </AbsoluteFill>
    );
  };
