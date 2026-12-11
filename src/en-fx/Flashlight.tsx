// A dark basement photo. The pool of light is drawn; the lumber is the real scan.
import React from "react";
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from "remotion";
import {FONT, FPS} from "./theme";

export const Flashlight: React.FC<{
  src: string;
  w: number;
  h: number;
  aimAt: number;
  hitAt: number;
  /** Image pixels of the stamped number. */
  tx: number;
  ty: number;
}> = ({src, w, h, aimAt, hitAt, tx, ty}) => {
  const f = useCurrentFrame();
  const drift = interpolate(f, [0, Math.max(0.2, aimAt) * FPS], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const p = interpolate(f, [aimAt * FPS, hitAt * FPS], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const lit = f >= aimAt * FPS;
  const u = 280 + (tx - 280) * p;
  const v = 200 + (ty - 200) * p + (1 - Math.max(p, drift)) * 30;
  const show = Math.max(1920 / w, 1080 / h) * (1.12 + 0.4 * p);
  const left = 960 - u * show;
  const top = 460 - v * show;
  const mask = `radial-gradient(circle 260px at ${u * show}px ${v * show}px, #000 0%, transparent 72%)`;
  const box = {position: "absolute" as const, left, top, width: w * show, height: h * show};
  return (
    <AbsoluteFill style={{background: "#0e0b08", overflow: "hidden"}}>
      <Img src={src} style={{...box, filter: "brightness(0.16)"}}/>
      {lit ? <Img src={src} style={{...box, WebkitMaskImage: mask, maskImage: mask}}/> : null}
      <div style={{
        position: "absolute", left: 40, bottom: 156, fontFamily: FONT.serif, fontSize: 26, color: "#efe6d2",
        background: "rgba(12,10,7,.72)", padding: "6px 14px",
      }}>Light · Illustration</div>
    </AbsoluteFill>
  );
};
