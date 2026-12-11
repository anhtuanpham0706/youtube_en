// A mortgage note leaves Sears for the insurance company and stays tied by a repurchase contract.
import React from "react";
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from "remotion";
import {C, FONT, FPS} from "./theme";

export const PaperTrail: React.FC<{
  tower: string;
  slideAt: number;
  /** "$41 million" appears here. */
  figureAt: number;
  /** "$29 million of $41 million" and "January 1933". Defaults to figureAt. */
  ofAt?: number;
  tieAt?: number;
  contractAt?: number;
  tugAt?: number;
  /** Start with the note already at the tower. */
  placed?: boolean;
}> = ({tower, slideAt, figureAt, ofAt, tieAt = 999, contractAt = 999, tugAt = 999, placed = false}) => {
  const f = useCurrentFrame();
  const slide = placed ? 1 : interpolate(f, [slideAt * FPS, slideAt * FPS + 22], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const fig = interpolate(f, [figureAt * FPS, figureAt * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const ofp = ofAt === undefined ? fig : interpolate(f, [ofAt * FPS, ofAt * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const tie = interpolate(f, [tieAt * FPS, tieAt * FPS + 12], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const contract = interpolate(f, [contractAt * FPS, contractAt * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const tug = interpolate(f, [tugAt * FPS, tugAt * FPS + 8, tugAt * FPS + 16], [0, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const noteX = 460 + slide * 760 + tug * 28;
  const noteY = 470;

  return (
    <AbsoluteFill style={{background: C.paper, overflow: "hidden", fontFamily: FONT.serif, color: C.ink}}>
      <div style={{position: "absolute", left: 70, top: 250, fontSize: 42, fontWeight: 700, letterSpacing: 4}}>SEARS</div>
      <div style={{position: "absolute", right: 40, top: 90, width: 760, height: 760, overflow: "hidden", boxShadow: "0 16px 36px rgba(0,0,0,.28)"}}>
        <Img src={tower} style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%"}}/>
      </div>
      <svg style={{position: "absolute", inset: 0, width: 1920, height: 1080, pointerEvents: "none"}}>
        <line x1={150} y1={290} x2={noteX} y2={noteY} stroke={C.red} strokeWidth={4} strokeDasharray={900} strokeDashoffset={900 * (1 - tie)}/>
      </svg>
      <div style={{
        position: "absolute", left: noteX, top: noteY, width: 430, minHeight: 190, transform: "translate(-50%, -50%) rotate(-2deg)",
        background: "#f7f1e4", border: `2px solid ${C.ink}`, boxShadow: "0 12px 28px rgba(0,0,0,.25)", padding: "16px 18px",
      }}>
        <div style={{fontSize: 20, letterSpacing: 1}}>MORTGAGE NOTE</div>
        <div style={{fontSize: 28, fontWeight: 700, marginTop: 12, opacity: ofp > 0.05 ? ofp : fig}}>
          {ofp > 0.05 ? "$29 million of $41 million" : "$41 million"}
        </div>
        <div style={{fontSize: 20, marginTop: 6, opacity: ofp}}>January 1933</div>
        <div style={{
          marginTop: 14, fontSize: 18, fontWeight: 700, letterSpacing: 1, color: C.red, opacity: contract,
          border: `3px solid ${C.red}`, display: "inline-block", padding: "4px 8px", transform: "rotate(-3deg)",
        }}>REPURCHASE CONTRACT</div>
      </div>
      <div style={{position: "absolute", left: 40, bottom: 156, fontSize: 26, background: "rgba(239,230,210,.92)", padding: "6px 14px"}}>Illustration</div>
    </AbsoluteFill>
  );
};
