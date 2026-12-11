// A stack of rent receipts. The count runs 1 → 15 between two spoken words.
import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {C, FONT, FPS} from "./theme";

export const RentReceipts: React.FC<{fromAt: number; toAt: number; firstAt?: number; count?: number}> = ({fromAt, toAt, firstAt, count = 15}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const start = firstAt ?? fromAt;
  const n = Math.round(interpolate(f, [fromAt * FPS, toAt * FPS], [1, count], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  const shown = f < start * FPS ? 0 : f < fromAt * FPS ? 1 : n;
  return (
    <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 40%, #f3ead6 0%, #c9b896 100%)", overflow: "hidden"}}>
      {Array.from({length: count}, (_, i) => {
        if (i >= shown) return null;
        const dropAt = i === 0 ? start : fromAt + ((toAt - fromAt) * (i - (firstAt === undefined ? 0 : 1))) / Math.max(1, count - (firstAt === undefined ? 1 : 2));
        const s = spring({frame: f - dropAt * FPS, fps, config: {damping: 12, stiffness: 160}});
        const col = i % 5;
        const row = Math.floor(i / 5);
        return (
          <div key={i} style={{
            position: "absolute", left: 250 + col * 270 + (row % 2) * 24, top: 150 + row * 190 + (1 - Math.min(1, s)) * -720,
            width: 210, height: 132, background: "#f7f1e4", border: `2px solid ${C.ink}`,
            boxShadow: "0 12px 22px rgba(0,0,0,.28)", transform: `rotate(${(i - 7) * 1.6}deg)`,
            fontFamily: FONT.serif, color: C.ink, display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
          }}>
            <div style={{fontSize: 16, letterSpacing: 1.5}}>RENT RECEIPT</div>
            <div style={{fontSize: 28, fontWeight: 700, marginTop: 4}}>#{i + 1}</div>
          </div>
        );
      })}
      <div style={{position: "absolute", right: 64, top: 36, fontFamily: FONT.serif, fontWeight: 700, fontSize: 72, color: C.ink, opacity: shown > 0 ? 1 : 0}}>{shown}</div>
      <div style={{position: "absolute", left: 40, bottom: 156, fontFamily: FONT.serif, fontSize: 26, color: C.ink, background: "rgba(243,234,214,.92)", padding: "6px 14px"}}>Illustration</div>
    </AbsoluteFill>
  );
};
