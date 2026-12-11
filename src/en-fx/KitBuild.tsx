// The Vallonia page, cut into a numbered grid and reassembled. The pixels are the scan.
import React from "react";
import {AbsoluteFill, Img, interpolate, random, spring, useCurrentFrame, useVideoConfig} from "remotion";
import type {Rect} from "./camera";
import {FONT, FPS} from "./theme";

const COLS = 5;
const ROWS = 5;

/** 25 pieces of one catalog region. They hold together, fly apart at `cutAt`, then lock back at `togetherAt`. */
export const KitBuild: React.FC<{
  src: string;
  imgW: number;
  imgH: number;
  region: Rect;
  cutAt: number;
  numberedAt: number;
  togetherAt: number;
  /** Begin in pieces. `togetherAt` locks them into the house. Scene 19 leaves this off. */
  startOpen?: boolean;
}> = ({src, imgW, imgH, region, cutAt, numberedAt, togetherAt, startOpen = false}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const [rx, ry, rw, rh] = region;
  const pw = 168;
  const ph = pw * (rh / ROWS) / (rw / COLS);
  const ox = (1920 - COLS * pw) / 2;
  const oy = (1080 - ROWS * ph) / 2 - 10;
  const srcPW = rw / COLS;
  const srcPH = rh / ROWS;
  const scale = pw / srcPW;
  const apart = f < cutAt * FPS ? 0 : spring({frame: f - cutAt * FPS, fps, config: {damping: 14, stiffness: 70}});
  const back = f < togetherAt * FPS ? 0 : spring({frame: f - togetherAt * FPS, fps, config: {damping: 16, stiffness: 90}});
  const open = startOpen ? 1 - back : apart * (1 - back);
  const numOp = interpolate(f, [numberedAt * FPS, numberedAt * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});

  const pieces: React.ReactNode[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const i = r * COLS + c;
      const jx = (random(`kx${i}`) - 0.5) * 980;
      const jy = (random(`ky${i}`) - 0.5) * 560;
      const rot = (random(`kr${i}`) - 0.5) * 26 * open;
      pieces.push(
        <div key={i} style={{
          position: "absolute", left: ox + c * pw + jx * open, top: oy + r * ph + jy * open,
          width: pw, height: ph, overflow: "hidden", background: "#efe6d2",
          transform: `rotate(${rot}deg)`, boxShadow: open > 0.04 ? "0 10px 18px rgba(0,0,0,.35)" : undefined,
        }}>
          <Img src={src} style={{
            position: "absolute", width: imgW * scale, height: imgH * scale,
            left: -(rx + c * srcPW) * scale, top: -(ry + r * srcPH) * scale,
          }}/>
          <div style={{
            position: "absolute", left: 6, top: 4, fontFamily: FONT.sans, fontWeight: 700, fontSize: 22,
            color: "#16120d", background: "rgba(239,230,210,.9)", padding: "0 6px", opacity: numOp,
          }}>{i + 1}</div>
        </div>,
      );
    }
  }

  return (
    <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 42%, #efe6d2 0%, #d7cbb4 100%)", overflow: "hidden"}}>
      {pieces}
      <div style={{
        position: "absolute", left: 40, bottom: 156, fontFamily: FONT.serif, fontSize: 26, color: "#16120d",
        background: "rgba(239,230,210,.92)", padding: "6px 14px",
      }}>Illustration · cut from the Vallonia page</div>
    </AbsoluteFill>
  );
};
