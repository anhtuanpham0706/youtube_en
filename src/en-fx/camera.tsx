import React from "react";
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from "remotion";
import {C, EASE, FPS, H, W} from "./theme";

// A rectangle in the source image's own pixels: [x, y, width, height].
export type Rect = [number, number, number, number];
export type CamKey = {at: number; rect: Rect};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * ImageCamera — the core primitive.
 * Moves a virtual camera over one image through a list of keyframes (seconds, image-pixel rects).
 * Children are drawn in IMAGE PIXEL coordinates, so highlights/circles/pins stay glued to the image
 * while the camera moves. Use it for Ken Burns, multi punch-ins, document zooms and map moves.
 */
export const ImageCamera: React.FC<{
  src: string;
  w: number;
  h: number;
  keys: CamKey[];
  fit?: "cover" | "contain";
  filter?: string;
  background?: string;
  children?: React.ReactNode;
}> = ({src, w, h, keys, fit = "cover", filter, background = C.ink, children}) => {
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
  const s = fit === "cover" ? Math.max(W / rw, H / rh) : Math.min(W / rw, H / rh);
  let tx = W / 2 - (rx + rw / 2) * s;
  let ty = H / 2 - (ry + rh / 2) * s;
  if (fit === "cover") {
    // never show empty edges
    tx = Math.min(0, Math.max(W - w * s, tx));
    ty = Math.min(0, Math.max(H - h * s, ty));
  }
  return (
    <AbsoluteFill style={{backgroundColor: background, overflow: "hidden"}}>
      <div style={{position: "absolute", left: 0, top: 0, width: w, height: h, transformOrigin: "0 0",
        transform: `translate(${tx}px, ${ty}px) scale(${s})`}}>
        <Img src={src} style={{width: w, height: h, display: "block", filter}}/>
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** Shorthand: classic two-key Ken Burns from one rect to another over the whole scene. */
export const KenBurns: React.FC<{src: string; w: number; h: number; from: Rect; to: Rect; dur: number; filter?: string; children?: React.ReactNode}> =
  ({src, w, h, from, to, dur, filter, children}) => (
    <ImageCamera src={src} w={w} h={h} filter={filter} keys={[{at: 0, rect: from}, {at: dur, rect: to}]}>{children}</ImageCamera>
  );

/** Rect helper: a rect of given width centred on (cx, cy) with 16:9 shape. */
export const focus = (cx: number, cy: number, width: number): Rect => [cx - width / 2, cy - (width * 9) / 32, width, (width * 9) / 16];

/** Horizontal pan across a wide panorama, full height. */
export const PanWide: React.FC<{src: string; w: number; h: number; dur: number; dir?: 1 | -1}> = ({src, w, h, dur, dir = 1}) => {
  const f = useCurrentFrame();
  const s = H / h;
  const range = w * s - W;
  const p = EASE(interpolate(f, [0, dur * FPS], [0, 1], {extrapolateRight: "clamp"}));
  const x = dir === 1 ? -range * p : -range * (1 - p);
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, overflow: "hidden"}}>
      <Img src={src} style={{position: "absolute", height: H, width: w * s, left: x, top: 0}}/>
    </AbsoluteFill>
  );
};
