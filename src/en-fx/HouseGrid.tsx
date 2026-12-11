// Houses on the books. 1,081 of about 12,000 go dark. 219 of those are sold. 503 are rented.
// The wide field is a pattern. The dark cluster is 1,081 real cells, and its area is 1,081/12,000 of the field.
import React, {useMemo} from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {C, FONT, FPS} from "./theme";

const DARK_N = 1081;
const SOLD_N = 219;
const RENT_N = 503;
const COLS = 47;
const ROWS = 23;
const CELL = 11;
const CLUSTER_W = COLS * CELL;
const CLUSTER_H = ROWS * CELL;
const FIELD_W = 1680;
const FIELD_H = Math.round((CLUSTER_W * CLUSTER_H) * 12000 / DARK_N / FIELD_W);

export const HouseGrid: React.FC<{
  mode: "span" | "grid";
  /** Seconds when the 15-month bar and the words "15 months" appear. */
  fifteenAt?: number;
  /** Seconds when "MORE THAN" appears. The numeral 10 is never drawn. */
  moreAt?: number;
  /** Close on the 1,081, then pull back. 1 = the whole field. */
  zoomFrom?: number;
  zoomTo?: number;
  zoomEnd?: number;
  /** Seconds by which all 1,081 are dark. 0 means they start dark. */
  darkAt?: number;
  soldAt?: number;
  rentAt?: number;
}> = ({
  mode, fifteenAt = 0.2, moreAt = 1, zoomFrom = 1, zoomTo = 1, zoomEnd = 0.1, darkAt = 0, soldAt = 999, rentAt = 999,
}) => {
  const f = useCurrentFrame();
  if (mode === "span") return <SpanBars fifteenAt={fifteenAt} moreAt={moreAt}/>;

  const darkP = darkAt <= 0 ? 1 : interpolate(f, [0, Math.max(0.2, darkAt) * FPS], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const soldP = interpolate(f, [soldAt * FPS, soldAt * FPS + 14], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const rentP = interpolate(f, [rentAt * FPS, rentAt * FPS + 16], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const zoom = interpolate(f, [0, Math.max(0.2, zoomEnd) * FPS], [zoomFrom, zoomTo], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const originX = (1920 - FIELD_W) / 2 + 36 + CLUSTER_W / 2;
  const originY = 70 + 36 + CLUSTER_H / 2;
  const cells = useMemo(() => Array.from({length: DARK_N}, (_, i) => i), []);
  const lit = Math.round(darkP * DARK_N);

  return (
    <AbsoluteFill style={{background: C.paper, overflow: "hidden", fontFamily: FONT.serif}}>
      <div style={{
        position: "absolute", left: (1920 - FIELD_W) / 2, top: 70, width: FIELD_W, height: FIELD_H,
        transform: `scale(${zoom})`, transformOrigin: `${originX - (1920 - FIELD_W) / 2}px ${originY - 70}px`,
        backgroundColor: "#e7dcc6",
        backgroundImage: "radial-gradient(circle at 4px 4px, #c4a574 1.6px, transparent 1.8px)",
        backgroundSize: "14px 14px",
      }}>
        <div style={{position: "absolute", left: 36, top: 36, width: CLUSTER_W, height: CLUSTER_H}}>
          {cells.map((i) => {
            const on = i < lit;
            const sold = on && i < SOLD_N && soldP > 0 && i < soldP * SOLD_N;
            const rent = on && i >= SOLD_N && i < SOLD_N + RENT_N && rentP > 0 && i < SOLD_N + rentP * RENT_N;
            const col = i % COLS;
            const row = Math.floor(i / COLS);
            return (
              <div key={i} style={{
                position: "absolute", left: col * CELL, top: row * CELL, width: CELL - 2, height: CELL - 2,
                background: sold ? "#6e3b32" : on ? "#241c16" : "#d8c4a2",
              }}>
                {rent ? <div style={{position: "absolute", left: 1, right: 1, top: 3, height: 2, background: C.red}}/> : null}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{position: "absolute", left: 40, bottom: 156, fontSize: 26, color: C.ink, background: "rgba(239,230,210,.92)", padding: "6px 14px"}}>
        Illustration
      </div>
    </AbsoluteFill>
  );
};

const SpanBars: React.FC<{fifteenAt: number; moreAt: number}> = ({fifteenAt, moreAt}) => {
  const f = useCurrentFrame();
  const grow = interpolate(f, [0.3 * FPS, 1.1 * FPS], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const tall = interpolate(f, [fifteenAt * FPS, fifteenAt * FPS + 16], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const more = interpolate(f, [moreAt * FPS, moreAt * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const months = interpolate(f, [fifteenAt * FPS, fifteenAt * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.paper, fontFamily: FONT.serif, color: C.ink}}>
      <div style={{position: "absolute", left: 180, right: 180, top: 220, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 80, height: 460}}>
        <div style={{textAlign: "center"}}>
          <div style={{width: 220, height: 180 * grow, background: C.ink}}/>
        </div>
        <div style={{fontSize: 54, fontWeight: 700, letterSpacing: 3, color: C.red, opacity: more, alignSelf: "center"}}>MORE THAN</div>
        <div style={{textAlign: "center"}}>
          <div style={{width: 220, height: 420 * tall, background: C.red}}/>
          <div style={{marginTop: 16, fontSize: 32, fontWeight: 700, opacity: months}}>15 MONTHS</div>
        </div>
      </div>
      <div style={{position: "absolute", left: 40, bottom: 156, fontSize: 26, background: "rgba(239,230,210,.92)", padding: "6px 14px"}}>Illustration</div>
    </AbsoluteFill>
  );
};
