// $3,000 at 6% a year, $30 a month, 60 months. Balance at month 60 is $1,953.45.
// The figure "$1,953" stays hidden until `owedAt`.
import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {C, FONT, FPS} from "./theme";

const OWED = 1953;
const START = 3000;

export const LoanClock: React.FC<{
  loanAt: number;
  rateAt: number;
  yearsAt: number;
  owedAt: number;
  beatAt: number;
  moreAt: number;
}> = ({loanAt, rateAt, yearsAt, owedAt, beatAt, moreAt}) => {
  const f = useCurrentFrame();
  const on = f >= loanAt * FPS;
  const t = interpolate(f, [loanAt * FPS, owedAt * FPS], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const remain = 1 - t * (1 - OWED / START);
  const owed = f >= owedAt * FPS;
  const rate = interpolate(f, [rateAt * FPS, rateAt * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const years = interpolate(f, [yearsAt * FPS, yearsAt * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const more = interpolate(f, [moreAt * FPS, moreAt * FPS + 10], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const beat = interpolate(f, [beatAt * FPS, beatAt * FPS + 6, beatAt * FPS + 16], [1, 1.08, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const drift = interpolate(f, [0, 8 * FPS], [1, 1.03], {extrapolateRight: "clamp"});

  return (
    <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 40%, #f5edda 0%, #e4d5b8 100%)", overflow: "hidden"}}>
      <AbsoluteFill style={{transform: `scale(${drift})`, transformOrigin: "50% 42%", fontFamily: FONT.serif, color: C.ink}}>
        <div style={{position: "absolute", top: 44, left: 48, fontSize: 28, color: C.muted}}>our calculation</div>
        <div style={{position: "absolute", top: 150, width: "100%", textAlign: "center", fontWeight: 700, fontSize: owed ? 128 : 168, opacity: on ? 1 : 0, transform: `scale(${owed ? beat : 1})`}}>
          {owed ? "$1,953" : "$3,000"}
        </div>
        <div style={{position: "absolute", top: 320, width: "100%", textAlign: "center", fontSize: 40, opacity: owed ? 1 : 0}}>still owed</div>
        <div style={{position: "absolute", top: 400, width: "100%", textAlign: "center", fontSize: 36, color: C.red, opacity: rate * (owed ? 0 : 1)}}>6% a year</div>
        <div style={{position: "absolute", left: 260, top: 500, width: 1400, height: 46, background: C.paperDim, borderRadius: 6}}>
          <div style={{width: `${(on ? remain : 0) * 100}%`, height: "100%", background: C.red, borderRadius: 6}}/>
        </div>
        <div style={{
          position: "absolute", left: 260 + remain * 1400, top: 448, transform: "translateX(-50%)",
          fontSize: 32, fontWeight: 700, opacity: on ? years : 0,
        }}>5 years</div>
        <div style={{
          position: "absolute", left: 260, top: 558, width: 1400, display: "flex", justifyContent: "space-between",
          fontFamily: FONT.sans, fontSize: 22, color: C.muted,
        }}>
          <span>month 1</span><span>60 months</span>
        </div>
        <div style={{
          position: "absolute", left: 0, right: 0, top: 680, textAlign: "center", fontWeight: 700, fontSize: 96,
          letterSpacing: 6, color: C.red, opacity: more, transform: `scale(${0.35 + 0.65 * more})`,
        }}>OR MORE</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
