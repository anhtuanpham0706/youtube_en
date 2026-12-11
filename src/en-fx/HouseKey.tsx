// House cut from the 1928 Honor Bilt cover. Polygon traced on the scan's own pixels
// (1495×2000). No generated art. A 1px blur softens the edge.
import React, {useId} from "react";
import {AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {CardLabel} from "./cards";
import {Stamp} from "./marks";
import {C, EASE, FONT, FPS} from "./theme";

/** Outer edge of the Lexington house, source pixels. */
export const HOUSE_1928: [number, number][] = [
  [437, 960], [437, 838], [455, 826], [480, 824], [493, 838], [493, 908],
  [540, 914], [600, 924], [648, 930], [682, 928],
  [686, 900], [704, 898], [710, 930],
  [760, 952], [850, 970], [930, 1026], [990, 1070], [1003, 1083],
  [978, 1094], [975, 1346],
  [820, 1350], [560, 1355], [400, 1352], [280, 1358],
  [280, 1215], [262, 1212], [275, 1162], [400, 1128], [370, 1112],
  [359, 1102], [377, 1064], [397, 1024], [418, 986], [432, 962],
];

const IMG_W = 1495;
const IMG_H = 2000;
const CX = 640;
const CY = 1120;

export const HouseKey: React.FC<{
  src: string;
  dur: number;
  /** Several copies of the same cut-out (scene 6). */
  row?: boolean;
  /** Open the front as shelves (scene 24). Hook leaves this off. */
  shelf?: boolean;
  shelfAt?: number;
  /** Catalog pages drop onto the shelves. Hidden until this time. */
  fillAt?: number;
  goods?: string[];
  rentAt?: number;
  soldAt?: number;
  takenAt?: number;
  /** Starting scale, so a second shot continues the push of the first. */
  zoomFrom?: number;
  /** Pixels to lower the single house (room for a title above). */
  dy?: number;
}> = ({src, dur, row = false, shelf = false, shelfAt = 0.2, fillAt, goods, rentAt, soldAt, takenAt, dy = 0, zoomFrom = 1.22}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const maskId = useId().replace(/:/g, "");
  const p = EASE(interpolate(f, [0, Math.max(1, dur * FPS)], [0, 1], {extrapolateRight: "clamp"}));
  const gray = takenAt === undefined ? 0 : interpolate(f, [takenAt * FPS, (takenAt + 0.4) * FPS], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  // Scene 5 keeps the house low so SOLD sits on empty paper above the chimney.
  const low = !row && (soldAt !== undefined || takenAt !== undefined);
  const spots = row
    ? [
        {x: 270, y: 580, s: 0.5, rot: -3.5},
        {x: 748, y: 545, s: 0.52, rot: 2},
        {x: 1165, y: 570, s: 0.5, rot: -1.5},
        {x: 1650, y: 545, s: 0.5, rot: 3},
      ]
    : low
      ? [{x: 960, y: 645, s: 1.0 + 0.04 * p, rot: 0}]
      : [{x: 980, y: 580 + dy, s: zoomFrom + 0.05 * p, rot: 0}];

  const rentLocal = rentAt === undefined ? -1 : f - rentAt * FPS;
  const rent = rentAt === undefined ? 0 : spring({frame: Math.max(0, rentLocal), fps, config: {damping: 11, stiffness: 140}});
  const sold = soldAt === undefined ? 0 : interpolate(f, [soldAt * FPS, soldAt * FPS + 6], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const pts = HOUSE_1928.map(([x, y]) => `${x},${y}`).join(" ");

  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 42%, ${C.paper} 0%, #d7cbb4 100%)`, overflow: "hidden"}}>
      <svg width={0} height={0} style={{position: "absolute"}}>
        <defs>
          <filter id={`${maskId}-b`} x="-3%" y="-3%" width="106%" height="106%">
            <feGaussianBlur stdDeviation="0.9"/>
          </filter>
          <mask id={maskId} maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width={IMG_W} height={IMG_H}>
            <polygon points={pts} fill="white" filter={`url(#${maskId}-b)`}/>
          </mask>
        </defs>
      </svg>
      <AbsoluteFill style={{transform: `scale(${1 + 0.025 * p})`, transformOrigin: "50% 48%"}}>
        {spots.map((sp, i) => {
          const sc = sp.s * (row ? 1 + 0.035 * p : 1);
          return (
            <div key={i} style={{
              position: "absolute", left: sp.x - CX * sc, top: sp.y - CY * sc, width: IMG_W, height: IMG_H,
              transform: `scale(${sc}) rotate(${sp.rot}deg)`, transformOrigin: "0 0",
              WebkitMask: `url(#${maskId})`, mask: `url(#${maskId})`, filter: `grayscale(${gray})`,
            }}>
              <Img src={src} style={{width: IMG_W, height: IMG_H, display: "block"}}/>
            </div>
          );
        })}
      </AbsoluteFill>
      {shelf ? <Shelves at={shelfAt}/> : null}
      {shelf && fillAt !== undefined && goods ? <ShelfGoods at={fillAt} srcs={goods}/> : null}
      {rentAt !== undefined && rentLocal >= 0 ? (
        <div style={{
          position: "absolute", left: 980, top: 640 + (1 - rent) * -480, transform: `translate(-50%, 0) rotate(${-4 + 3 * rent}deg)`,
          background: "#f3ead6", color: C.red, border: `8px solid ${C.red}`, fontFamily: FONT.serif, fontWeight: 700,
          fontSize: 68, letterSpacing: 6, padding: "12px 32px", boxShadow: "0 18px 40px rgba(0,0,0,.35)",
        }}>FOR RENT</div>
      ) : null}
      {soldAt !== undefined ? (
        <div style={{
          position: "absolute", top: 84, left: 0, right: 0, textAlign: "center", opacity: sold,
          fontFamily: FONT.serif, fontWeight: 700, fontSize: 130, letterSpacing: 10, color: C.ink,
          transform: `translateY(${(1 - sold) * 16}px)`,
        }}>SOLD</div>
      ) : null}
      {takenAt !== undefined ? <Stamp x={1240} y={560} at={takenAt} text="TAKEN BACK" size={64} angle={-8} bg={C.paperCard}/> : null}
      <CardLabel text="Illustration · Sears catalog, 1928" pill/>
    </AbsoluteFill>
  );
};

const ShelfGoods: React.FC<{at: number; srcs: string[]}> = ({at, srcs}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const slots = [
    {x: 760, y: 430},
    {x: 980, y: 540},
    {x: 820, y: 650},
  ];
  return (
    <>
      {srcs.slice(0, 3).map((src, i) => {
        const local = f - (at + i * 0.16) * FPS;
        if (local < 0) return null;
        const s = spring({frame: local, fps, config: {damping: 13, stiffness: 150}});
        const p = slots[i];
        return (
          <div key={i} style={{
            position: "absolute", left: p.x, top: p.y + (1 - s) * -640, width: 148, height: 108,
            background: "#f4ecd9", padding: 6, boxShadow: "0 10px 18px rgba(0,0,0,.35)",
            transform: `rotate(${[-4, 3, -2][i]}deg)`,
          }}>
            <Img src={src} style={{width: "100%", height: "100%", objectFit: "cover", display: "block"}}/>
          </div>
        );
      })}
    </>
  );
};

const Shelves: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at * FPS, at * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <div style={{position: "absolute", left: 690, top: 430, width: 560, opacity: o}}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{height: 5, width: 400, marginLeft: 80, marginTop: i === 0 ? 86 : 121, background: "#a68462", boxShadow: "0 2px 0 rgba(255,236,210,.45)"}}/>
      ))}
    </div>
  );
};
