// Marks drawn ON an image, in image-pixel coordinates (put them inside <ImageCamera>).
import React from "react";
import {interpolate, random, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {C, EASE, FPS} from "./theme";
import type {Rect} from "./camera";

const prog = (f: number, at: number, dur: number) =>
  EASE(interpolate(f, [at * FPS, (at + dur) * FPS], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));

/** Yellow highlighter sweep, left to right, multiplied onto the paper. */
export const Highlight: React.FC<{rect: Rect; at: number; dur?: number; color?: string}> = ({rect, at, dur = 0.5, color = C.highlighter}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, dur);
  const [x, y, w, h] = rect;
  return <div style={{position: "absolute", left: x, top: y, width: w * p, height: h, backgroundColor: color,
    mixBlendMode: "multiply", borderRadius: h * 0.15}}/>;
};

/** Hand-drawn underline that draws itself. */
export const Underline: React.FC<{rect: Rect; at: number; dur?: number; color?: string; weight?: number}> = ({rect, at, dur = 0.4, color = C.red, weight}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, dur);
  const [x, y, w, h] = rect;
  const sw = weight ?? Math.max(4, h * 0.08);
  const len = w * 1.05;
  return (
    <svg style={{position: "absolute", left: x, top: y + h - sw, overflow: "visible"}} width={w} height={sw * 3}>
      <path d={`M0 ${sw} Q ${w * 0.5} ${sw * 2.2} ${w} ${sw * 0.6}`} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round"
        strokeDasharray={len} strokeDashoffset={len * (1 - p)}/>
    </svg>
  );
};

/** Hand-drawn ellipse that circles a detail (slightly overshoots, like a felt pen). */
export const Circle: React.FC<{rect: Rect; at: number; dur?: number; color?: string; seed?: number}> = ({rect, at, dur = 0.6, color = C.red, seed = 1}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, dur);
  const [x, y, w, h] = rect;
  const padX = w * 0.06 + 12;
  const padY = h * 0.35;
  const rx = w / 2 + padX, ry = h / 2 + padY;
  const sw = Math.max(5, Math.min(w, h) * 0.06);
  const tilt = (random(`c${seed}`) - 0.5) * 8;
  // ~1.1 turns so the ends overlap
  const pts: string[] = [];
  const N = 64, turns = 1.12;
  for (let i = 0; i <= N; i++) {
    const a = -Math.PI * 0.6 + (i / N) * Math.PI * 2 * turns;
    const wob = 1 + 0.03 * Math.sin(i * 0.7 + seed);
    pts.push(`${(rx * wob * Math.cos(a)).toFixed(1)},${(ry * wob * Math.sin(a)).toFixed(1)}`);
  }
  const len = Math.PI * (rx + ry) * turns * 1.05;
  if (p <= 0) return null;
  const dash = len * 1.25;
  return (
    <svg style={{position: "absolute", left: x + w / 2, top: y + h / 2, overflow: "visible", transform: `rotate(${tilt}deg)`}} width={1} height={1}>
      <polyline points={pts.join(" ")} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={`${dash} ${len * 3}`} strokeDashoffset={dash * (1 - p)}/>
    </svg>
  );
};

/** Box outline that grows from the left (for table rows / numbers). */
export const Box: React.FC<{rect: Rect; at: number; dur?: number; color?: string}> = ({rect, at, dur = 0.35, color = C.red}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, dur);
  const [x, y, w, h] = rect;
  const sw = Math.max(5, h * 0.07);
  if (p <= 0) return null;
  return <div style={{position: "absolute", left: x - sw, top: y - sw, width: w * p + sw * 2, height: h + sw * 2,
    border: `${sw}px solid ${color}`, borderRadius: sw, boxSizing: "border-box"}}/>;
};

/** Everything outside the rect gets darker: pulls the eye to one spot. */
export const Spotlight: React.FC<{rect: Rect; at: number; dur?: number; imgW: number; imgH: number; strength?: number}> =
  ({rect, at, dur = 0.5, imgW, imgH, strength = 0.6}) => {
    const f = useCurrentFrame();
    const p = prog(f, at, dur);
    const [x, y, w, h] = rect;
    return (
      <svg style={{position: "absolute", left: 0, top: 0}} width={imgW} height={imgH}>
        <defs>
          <mask id={`sp${x}-${y}`}>
            <rect width={imgW} height={imgH} fill="white"/>
            <rect x={x} y={y} width={w} height={h} rx={Math.min(w, h) * 0.1} fill="black"/>
          </mask>
        </defs>
        <rect width={imgW} height={imgH} fill="black" opacity={strength * p} mask={`url(#sp${x}-${y})`}/>
      </svg>
    );
  };

/** Map pin that drops in, with a label. */
export const Pin: React.FC<{x: number; y: number; at: number; label?: string; size?: number; color?: string}> = ({x, y, at, label, size = 40, color = C.red}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - at * FPS, fps, config: {damping: 11, stiffness: 160}});
  if (f < at * FPS) return null;
  return (
    <div style={{position: "absolute", left: x, top: y}}>
      <div style={{position: "absolute", left: -size / 2, top: -size * 1.3, width: size, height: size, borderRadius: "50% 50% 50% 0",
        backgroundColor: color, transform: `rotate(-45deg) scale(${s})`, transformOrigin: "50% 100%", boxShadow: "0 6px 14px rgba(0,0,0,.5)"}}/>
      {label ? <div style={{position: "absolute", left: size * 0.7, top: -size * 1.4, whiteSpace: "nowrap", fontFamily: "Georgia, serif",
        fontSize: size * 0.9, color: "#fff", backgroundColor: "rgba(12,10,7,.8)", padding: `${size * 0.1}px ${size * 0.3}px`, opacity: s}}>{label}</div> : null}
    </div>
  );
};

/** A line that draws between points (routes, arrows on maps). */
export const Route: React.FC<{points: [number, number][]; at: number; dur?: number; color?: string; width?: number; dashed?: boolean}> =
  ({points, at, dur = 1, color = C.red, width = 8, dashed}) => {
    const f = useCurrentFrame();
    const p = prog(f, at, dur);
    let len = 0;
    for (let i = 1; i < points.length; i++) len += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
    const d = points.map((pt, i) => `${i ? "L" : "M"}${pt[0]} ${pt[1]}`).join(" ");
    return (
      <svg style={{position: "absolute", left: 0, top: 0, overflow: "visible"}} width={1} height={1}>
        <path d={d} stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray={dashed ? undefined : len} strokeDashoffset={dashed ? undefined : len * (1 - p)} opacity={dashed ? p : 1}/>
      </svg>
    );
  };

/** Rubber stamp that slams onto a document. Optional `hold` (s) fades it out afterwards. Optional `bg` adds a solid backing (keeps default transparent). */
export const Stamp: React.FC<{x: number; y: number; at: number; text: string; size?: number; color?: string; angle?: number; hold?: number; bg?: string}> =
  ({x, y, at, text, size = 60, color = C.red, angle = -12, hold, bg}) => {
    const f = useCurrentFrame();
    const k = interpolate(f, [at * FPS, at * FPS + 5], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
    if (k <= 0) return null;
    const fade = hold !== undefined ? interpolate(f, [(at + hold) * FPS, (at + hold + 0.5) * FPS], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}) : 1;
    if (fade <= 0) return null;
    const sc = 1.8 - 0.8 * k;
    return (
      <div style={{position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${angle}deg) scale(${sc})`, opacity: k * fade,
        border: `${size * 0.1}px solid ${color}`, color, fontFamily: "Georgia, serif", fontWeight: 700, fontSize: size,
        padding: `${size * 0.1}px ${size * 0.35}px`, letterSpacing: size * 0.06, whiteSpace: "nowrap",
        backgroundColor: bg, mixBlendMode: bg ? "normal" : "multiply"}}>{text}</div>
    );
  };
