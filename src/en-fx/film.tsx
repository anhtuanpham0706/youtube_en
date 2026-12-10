// Film look and transitions. Apply FilmLook ONCE on top of the whole episode, not per scene.
import React from "react";
import {AbsoluteFill, OffthreadVideo, interpolate, random, useCurrentFrame} from "remotion";
import {FPS} from "./theme";

/** Archival silent film clip (muted, subtle archival grade, optional crop & playback rate). */
export const FilmClip: React.FC<{
  src: string;
  from?: number;
  to?: number;
  rate?: number;
  crop?: {scale?: number; pos?: string; origin?: string};
  filter?: string;
}> = ({src, from = 0, to, rate = 0.8, crop, filter = "grayscale(1) contrast(1.18) brightness(0.92)"}) => (
  <AbsoluteFill style={{backgroundColor: "#0e0b08", overflow: "hidden"}}>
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
        objectPosition: crop?.pos ?? "50% 50%",
        transform: crop?.scale ? `scale(${crop.scale})` : undefined,
        transformOrigin: crop?.origin ?? "50% 50%",
        filter,
      }}
    />
  </AbsoluteFill>
);

/**
 * Grain + vignette + soft flicker + optional gate weave.
 * Keep subtle: viewers should feel "archive", not notice an effect.
 */
export const FilmLook: React.FC<{grain?: number; vignette?: number; flicker?: number; weave?: boolean; children?: React.ReactNode}> =
  ({grain = 0.08, vignette = 0.55, flicker = 0.025, weave = false, children}) => {
    const f = useCurrentFrame();
    const seed = f % 6; // grain pattern changes every frame, loops every 6
    const fl = 1 - flicker * random(`fl${Math.floor(f / 2)}`);
    const wx = weave ? (random(`wx${f}`) - 0.5) * 1.6 : 0;
    const wy = weave ? (random(`wy${f}`) - 0.5) * 1.6 : 0;
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{transform: `translate(${wx}px, ${wy}px)`, filter: `brightness(${fl})`}}>{children}</AbsoluteFill>
        <AbsoluteFill style={{pointerEvents: "none", background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,${vignette}) 100%)`}}/>
        <svg style={{position: "absolute", inset: 0, opacity: grain, mixBlendMode: "overlay", pointerEvents: "none"}} width="100%" height="100%">
          <filter id={`g${seed}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} stitchTiles="stitch"/>
            <feColorMatrix type="saturate" values="0"/>
          </filter>
          <rect width="100%" height="100%" filter={`url(#g${seed})`}/>
        </svg>
      </AbsoluteFill>
    );
  };

/** Warm light leak drifting across the frame. Use on 1–2 emotional beats per episode, not everywhere. */
export const LightLeak: React.FC<{dur: number; strength?: number}> = ({dur, strength = 0.35}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur * FPS], [0, 1], {extrapolateRight: "clamp"});
  const o = strength * Math.sin(Math.PI * t);
  return (
    <AbsoluteFill style={{pointerEvents: "none", mixBlendMode: "screen", opacity: o,
      background: `radial-gradient(circle at ${10 + 80 * t}% 30%, rgba(255,170,80,.9) 0%, rgba(255,90,40,.4) 25%, rgba(0,0,0,0) 55%)`}}/>
  );
};

export type TransitionKind = "cut" | "whip" | "slide" | "flash" | "dip";
export const TRANSITION_FRAMES: Record<TransitionKind, number> = {cut: 0, whip: 8, slide: 12, flash: 6, dip: 16};

/**
 * Wrap an INCOMING scene. Scenes must overlap by TRANSITION_FRAMES[kind] so the outgoing one is still underneath.
 * whip  = fast horizontal push with motion blur (topic jump, same story)
 * slide = paper slides over (new document / new print)
 * flash = white film-burn pop (shock fact, photo flash)
 * dip   = dip through black (time skip, act break)
 */
export const TransitionIn: React.FC<{kind: TransitionKind; dir?: 1 | -1; children: React.ReactNode}> = ({kind, dir = 1, children}) => {
  const f = useCurrentFrame();
  const n = TRANSITION_FRAMES[kind];
  if (kind === "cut" || f >= n) return <AbsoluteFill>{children}</AbsoluteFill>;
  const t = f / n;
  if (kind === "whip") {
    const x = (1 - Math.pow(t, 0.6)) * 1920 * dir;
    return <AbsoluteFill style={{transform: `translateX(${x}px)`, filter: `blur(${(1 - t) * 24}px)`}}>{children}</AbsoluteFill>;
  }
  if (kind === "slide") {
    const e = 1 - Math.pow(1 - t, 3);
    return <AbsoluteFill style={{transform: `translateY(${(1 - e) * 1080}px) rotate(${(1 - e) * 4 * dir}deg)`, boxShadow: "0 -30px 60px rgba(0,0,0,.6)"}}>{children}</AbsoluteFill>;
  }
  if (kind === "flash") {
    return (
      <AbsoluteFill>
        {children}
        <AbsoluteFill style={{backgroundColor: "#fff6e6", opacity: 1 - t}}/>
      </AbsoluteFill>
    );
  }
  // dip: first half = black fades in over the OUTGOING scene (incoming hidden), second half = incoming fades up from black
  if (t < 0.5) return <AbsoluteFill style={{backgroundColor: "#000", opacity: t * 2}}/>;
  return (
    <AbsoluteFill>
      {children}
      <AbsoluteFill style={{backgroundColor: "#000", opacity: (1 - t) * 2}}/>
    </AbsoluteFill>
  );
};
