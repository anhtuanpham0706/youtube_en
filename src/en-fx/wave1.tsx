// Wave 1 archival FX components (T-EN25):
// ExcerptPopout, DossierCard, DualQuote, BarCompare, PaperLineChart, FramedFilm.
// All times are seconds from scene start (word clock).
import React from "react";
import {AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {C, EASE, FONT, FPS, H, W} from "./theme";
import {CardDrift, CardLabel, PaperBg} from "./cards";
import {Desk} from "./desk";
import {FilmClip} from "./film";
import type {Rect} from "./camera";

const ap = (f: number, t: number, d = 10) =>
  EASE(interpolate(f, [t * FPS, t * FPS + d], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));

/** 1. ExcerptPopout: dims the full document page 50% and lifts the box region out 1.15x with drop shadow. */
export const ExcerptPopout: React.FC<{
  src: string;
  imgW: number;
  imgH: number;
  box: Rect;
  at: number;
  dur?: number;
  viewRect?: Rect;
  filter?: string;
  pad?: number;
}> = ({src, imgW, imgH, box, at, dur = 6, viewRect, filter = "sepia(.18) contrast(1.06)", pad = 18}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const [bx, by, bw, bh] = box;
  const cx = bx + bw / 2;
  const cy = by + bh / 2;
  const vw = viewRect ? viewRect[2] : Math.min(imgW, Math.max(bw * 1.9, imgW * 0.72));
  const vh = viewRect ? viewRect[3] : (vw * H) / W;
  const vx = viewRect ? viewRect[0] : Math.max(0, Math.min(imgW - vw, cx - vw / 2));
  const vy = viewRect ? viewRect[1] : Math.max(0, Math.min(imgH - vh, cy - vh / 2));

  const baseScale = W / vw;
  const bgDrift = interpolate(f, [0, dur * FPS], [1, 1.03], {extrapolateRight: "clamp"});
  const local = f - at * FPS;
  const lift = local < 0 ? 0 : spring({frame: local, fps, config: {damping: 16, stiffness: 150}});
  const afterDrift = local < 0 ? 0 : interpolate(local, [0, Math.max(1, (dur - at) * FPS)], [0, 0.03], {extrapolateRight: "clamp"});

  const px = Math.max(0, bx - pad);
  const py = Math.max(0, by - pad);
  const pw = Math.min(imgW - px, bw + pad * 2);
  const ph = Math.min(imgH - py, bh + pad * 2);

  // Screen position of the box inside the framed page
  const scrX = (px - vx) * baseScale;
  const scrY = (py - vy) * baseScale;
  const scrW = pw * baseScale;
  const scrH = ph * baseScale;
  // Keep popped-out box safely inside 1920x1080 with >= 70px margin on each side
  const maxSafeScale = Math.min(1.15, (W - 140) / Math.max(1, scrW), (H - 140) / Math.max(1, scrH));
  const popScale = 1 + (maxSafeScale - 1) * lift + afterDrift * Math.min(1, maxSafeScale);
  const centerDx = (W / 2 - (scrX + scrW / 2)) * lift;

  return (
    <AbsoluteFill style={{backgroundColor: C.ink, overflow: "hidden"}}>
      {/* Background document page */}
      <AbsoluteFill style={{transform: `scale(${bgDrift})`, transformOrigin: "50% 50%"}}>
        <Img
          src={src}
          style={{
            position: "absolute",
            left: -vx * baseScale,
            top: -vy * baseScale,
            width: imgW * baseScale,
            height: imgH * baseScale,
            maxWidth: "none",
            filter,
          }}
        />
      </AbsoluteFill>
      {/* Dim layer (50%) */}
      <AbsoluteFill style={{backgroundColor: `rgba(12, 10, 7, ${(0.52 * lift).toFixed(3)})`}}/>
      {/* Popped-out excerpt */}
      {lift > 0.001 ? (
        <div
          style={{
            position: "absolute",
            left: scrX,
            top: scrY,
            width: scrW,
            height: scrH,
            overflow: "hidden",
            transform: `translateX(${centerDx.toFixed(1)}px) scale(${popScale.toFixed(4)})`,
            transformOrigin: "50% 50%",
            boxShadow: `0 ${Math.round(28 * lift)}px ${Math.round(68 * lift)}px rgba(0,0,0,${(0.75 * lift).toFixed(2)}), 0 0 0 3px rgba(239,230,210,${(0.85 * lift).toFixed(2)})`,
            borderRadius: 4,
            backgroundColor: "#f3ead6",
          }}
        >
          <Img
            src={src}
            style={{
              position: "absolute",
              left: -px * baseScale,
              top: -py * baseScale,
              width: imgW * baseScale,
              height: imgH * baseScale,
              maxWidth: "none",
              filter: "contrast(1.1) brightness(1.03)",
            }}
          />
          {/* Subtle left red accent bar */}
          <div style={{position: "absolute", left: 0, top: 0, bottom: 0, width: 8, backgroundColor: C.red, opacity: lift}}/>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** 2. DossierCard: archival person profile — portrait left, typed rows right, dark paper bg + CardDrift. */
export const DossierCard: React.FC<{
  src: string;
  title?: string;
  rows: {label: string; value: string; at: number}[];
  dur?: number;
  sourceTag?: string;
  bgSrc?: string;
}> = ({src, title, rows, dur = 6, sourceTag, bgSrc}) => {
  const f = useCurrentFrame();
  const pCard = ap(f, 0.08, 12);
  return (
    <AbsoluteFill style={{backgroundColor: "#17130e", fontFamily: FONT.serif, color: C.paper, overflow: "hidden"}}>
      {bgSrc ? (
        <CardDrift dur={dur} to={1.06}>
          <Img
            src={bgSrc}
            style={{width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) blur(12px) brightness(0.22)"}}
          />
        </CardDrift>
      ) : null}
      <AbsoluteFill style={{background: "radial-gradient(ellipse at 35% 45%, rgba(44,36,26,0.45) 0%, rgba(16,12,8,0.88) 100%)"}}/>
      <CardDrift dur={dur} to={1.03}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center", padding: "0 130px"}}>
          <div style={{display: "flex", alignItems: "center", gap: 86, width: 1580}}>
            {/* Portrait left */}
            <div
              style={{
                width: 470,
                backgroundColor: C.paper,
                padding: 14,
                border: `4px solid ${C.red}`,
                boxShadow: "0 28px 64px rgba(0,0,0,0.65)",
                flexShrink: 0,
                opacity: pCard,
                transform: `translateY(${(1 - pCard) * 20}px)`,
              }}
            >
              <Img
                src={src}
                style={{width: "100%", height: 590, objectFit: "cover", objectPosition: "50% 20%", filter: "grayscale(1) contrast(1.1)"}}
              />
            </div>
            {/* Typed profile rows right */}
            <div style={{flex: 1}}>
              <div style={{fontSize: 26, letterSpacing: 9, color: C.red, fontFamily: FONT.sans, fontWeight: 700, opacity: pCard}}>
                ARCHIVAL DOSSIER
              </div>
              {title ? (
                <div style={{fontSize: 72, fontWeight: 700, color: C.paper, marginTop: 10, marginBottom: 24, opacity: pCard}}>
                  {title}
                </div>
              ) : null}
              <div style={{width: 560 * pCard, height: 4, backgroundColor: C.red, marginBottom: 34}}/>
              {rows.map((r, i) => {
                const startF = r.at * FPS;
                const rowOp = ap(f, r.at, 8);
                const chars = Math.floor(
                  interpolate(f, [startF, startF + Math.max(8, r.value.length * 1.1)], [0, r.value.length], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                );
                return (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: 28,
                      paddingBottom: 20,
                      marginBottom: 20,
                      borderBottom: "1px solid rgba(239,230,210,0.18)",
                      opacity: rowOp,
                    }}
                  >
                    <div style={{width: 210, fontFamily: FONT.sans, fontSize: 26, letterSpacing: 4, color: C.paperDim, textTransform: "uppercase", flexShrink: 0}}>
                      {r.label}
                    </div>
                    <div style={{fontSize: 44, fontWeight: 700, color: "#fff", lineHeight: 1.25}}>
                      {r.value.slice(0, chars)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </AbsoluteFill>
      </CardDrift>
      {sourceTag ? (
        <div style={{position: "absolute", top: 32, left: 40, fontFamily: FONT.serif, fontSize: 24, color: C.paper,
          backgroundColor: "rgba(12,10,7,.7)", padding: "6px 14px", borderRadius: 4}}>
          {sourceTag}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** 3. DualQuote: top quote (promise/claim) vs bottom quote (verdict/reality), top dims to 60%, clash words in red. */
export const DualQuote: React.FC<{
  top: {text: string; source: string; at: number; clash?: string[]};
  bottom: {text: string; source: string; at: number; clash?: string[]};
  dur?: number;
  bgSrc?: string;
}> = ({top, bottom, dur = 6, bgSrc}) => {
  const f = useCurrentFrame();
  const scale = interpolate(f, [0, Math.max(1, dur * FPS)], [1, 1.04], {extrapolateRight: "clamp"});
  const pTop = ap(f, top.at, 10);
  const pBot = ap(f, bottom.at, 10);
  const topDim = interpolate(pBot, [0, 1], [1, 0.6]);

  const renderWords = (text: string, clash: string[] = []) => {
    const clashSet = new Set(clash.map((c) => c.toLowerCase().replace(/[^a-z0-9]/g, "")));
    const words = text.split(" ");
    return words.map((w, i) => {
      const clean = w.toLowerCase().replace(/[^a-z0-9]/g, "");
      const isClash = clashSet.has(clean);
      const isLast = i === words.length - 1;
      return (
        <span key={i} style={{color: isClash ? "#ff6857" : "#fff", fontWeight: isClash ? 700 : 400}}>
          {w}{isLast ? "" : " "}
        </span>
      );
    });
  };

  return (
    <AbsoluteFill style={{backgroundColor: C.ink, fontFamily: FONT.serif, overflow: "hidden"}}>
      {bgSrc ? (
        <AbsoluteFill style={{transform: `scale(${scale * 1.04})`, transformOrigin: "50% 50%"}}>
          <Img src={bgSrc} style={{width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) blur(10px) brightness(0.25)"}}/>
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill style={{background: "linear-gradient(180deg, rgba(12,10,7,0.72) 0%, rgba(12,10,7,0.88) 100%)"}}/>
      <AbsoluteFill style={{transform: `scale(${scale})`, transformOrigin: "50% 50%", alignItems: "center", justifyContent: "center", padding: "0 170px"}}>
        <div style={{width: 1460, textAlign: "center"}}>
          {/* Top quote */}
          <div style={{opacity: pTop * topDim, transform: `translateY(${(1 - pTop) * 18}px)`}}>
            <div style={{fontSize: 60, lineHeight: 1.28, color: "#fff"}}>
              <span style={{color: C.red}}>“</span>
              {renderWords(top.text, top.clash)}
              <span style={{color: C.red}}>”</span>
            </div>
            <div style={{fontSize: 30, fontStyle: "italic", color: C.paperDim, marginTop: 14}}>— {top.source}</div>
          </div>

          {/* Red divider */}
          <div style={{width: 440 * pBot, height: 4, backgroundColor: C.red, margin: "44px auto"}}/>

          {/* Bottom quote */}
          <div style={{opacity: pBot, transform: `translateY(${(1 - pBot) * 20}px)`}}>
            <div style={{fontSize: 62, lineHeight: 1.28, color: "#fff"}}>
              <span style={{color: C.red}}>“</span>
              {renderWords(bottom.text, bottom.clash)}
              <span style={{color: C.red}}>”</span>
            </div>
            <div style={{fontSize: 30, fontStyle: "italic", color: C.paperDim, marginTop: 14}}>— {bottom.source}</div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** 4. BarCompare: standardized horizontal comparison bar chart (0.8s animated bars + counting values + Illustration label). */
export const BarCompare: React.FC<{
  title?: string;
  bars: {label: string; value: number; at: number; accent?: boolean; display?: string}[];
  unit?: string;
  prefix?: string;
  sourceTag: string;
  dur?: number;
  dark?: boolean;
}> = ({title, bars, unit = "", prefix = "", sourceTag, dur = 6, dark = false}) => {
  const f = useCurrentFrame();
  const maxVal = Math.max(1, ...bars.map((b) => b.value));
  const fg = dark ? C.paper : C.ink;
  const muted = dark ? C.paperDim : C.muted;
  const trackBg = dark ? "rgba(239,230,210,0.1)" : "rgba(22,18,13,0.08)";
  const content = (
    <CardDrift dur={dur} to={1.03}>
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", padding: "0 160px"}}>
        <div style={{width: 1480}}>
          {title ? (
            <div style={{fontSize: 56, fontWeight: 700, color: fg, marginBottom: 46, opacity: ap(f, 0.05, 10)}}>
              {title}
            </div>
          ) : null}
          {bars.map((b, i) => {
            const p = EASE(interpolate(f, [b.at * FPS, (b.at + 0.8) * FPS], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
            const rowOp = ap(f, b.at, 6);
            const pct = (b.value / maxVal) * 100 * p;
            const curVal = Math.round(b.value * p);
            return (
              <div key={i} style={{marginBottom: 38, opacity: rowOp}}>
                <div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12}}>
                  <div style={{fontSize: 38, fontWeight: 700, color: fg}}>{b.label}</div>
                  <div style={{fontSize: 44, fontWeight: 700, color: b.accent ? C.red : fg}}>
                    {p > 0.98 && b.display ? b.display : `${prefix}${curVal.toLocaleString("en-US")}${unit}`}
                  </div>
                </div>
                <div style={{width: "100%", height: 54, backgroundColor: trackBg, border: `3px solid ${dark ? "rgba(239,230,210,0.35)" : C.ink}`, overflow: "hidden"}}>
                  <div style={{width: `${pct}%`, height: "100%", backgroundColor: b.accent ? C.red : (dark ? "#8da3b0" : C.ink)}}/>
                </div>
              </div>
            );
          })}
          <div style={{fontSize: 24, fontStyle: "italic", color: muted, marginTop: 12, opacity: ap(f, 0.15)}}>
            Source: {sourceTag}
          </div>
        </div>
      </AbsoluteFill>
    </CardDrift>
  );

  if (dark) {
    return (
      <AbsoluteFill style={{backgroundColor: "#15120e", fontFamily: FONT.serif, color: C.paper, overflow: "hidden"}}>
        <div style={{position: "absolute", top: 32, left: 40, fontFamily: FONT.serif, fontStyle: "italic", fontSize: 24, color: C.paperDim}}>
          Illustration · {sourceTag}
        </div>
        {content}
      </AbsoluteFill>
    );
  }
  return (
    <PaperBg>
      <CardLabel text={`Illustration · ${sourceTag}`}/>
      {content}
    </PaperBg>
  );
};

/** 5. PaperLineChart: SVG line chart drawn progressively on archival paper resting on Desk. */
export const PaperLineChart: React.FC<{
  title?: string;
  points: {x: number; y: number; label?: string; at?: number}[];
  marks?: {i: number; label: string; at: number; red?: boolean}[];
  sourceTag?: string;
  at?: number;
  drawDur?: number;
  dur?: number;
  desk?: "wood" | "mat" | "paper";
}> = ({title, points, marks = [], sourceTag, at = 0.2, drawDur = 2.6, dur = 6, desk = "wood"}) => {
  const f = useCurrentFrame();
  const minX = Math.min(...points.map((p) => p.x));
  const maxX = Math.max(...points.map((p) => p.x));
  const minY = Math.min(0, ...points.map((p) => p.y));
  const maxY = Math.max(1, ...points.map((p) => p.y));

  const W_SVG = 1220;
  const H_SVG = 540;
  const padL = 90;
  const padR = 90;
  const padT = 80;
  const padB = 80;

  const toX = (x: number) => padL + ((x - minX) / Math.max(1e-6, maxX - minX)) * (W_SVG - padL - padR);
  const toY = (y: number) => H_SVG - padB - ((y - minY) / Math.max(1e-6, maxY - minY)) * (H_SVG - padT - padB);

  const coords = points.map((p) => [toX(p.x), toY(p.y)] as [number, number]);
  const dPath = coords.map(([cx, cy], i) => `${i === 0 ? "M" : "L"}${cx.toFixed(1)},${cy.toFixed(1)}`).join(" ");
  let totalLen = 0;
  for (let i = 1; i < coords.length; i++) {
    totalLen += Math.hypot(coords[i][0] - coords[i - 1][0], coords[i][1] - coords[i - 1][1]);
  }
  const drawP = EASE(interpolate(f, [at * FPS, (at + drawDur) * FPS], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));

  return (
    <AbsoluteFill style={{overflow: "hidden"}}>
      <Desk kind={desk}/>
      <CardDrift dur={dur} to={1.03}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div
            style={{
              width: 1420,
              backgroundColor: "#f5edda",
              border: `4px solid ${C.ink}`,
              padding: "46px 64px 36px",
              boxShadow: "0 30px 70px rgba(0,0,0,0.55)",
              transform: "rotate(-0.8deg)",
              fontFamily: FONT.serif,
              color: C.ink,
            }}
          >
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16}}>
              <div style={{fontSize: 44, fontWeight: 700}}>{title ?? "Growth and Collapse"}</div>
              <div style={{fontSize: 22, fontStyle: "italic", color: C.muted}}>
                Illustration{sourceTag ? ` · ${sourceTag}` : ""}
              </div>
            </div>
            <svg width={W_SVG} height={H_SVG} viewBox={`0 0 ${W_SVG} ${H_SVG}`} style={{display: "block", margin: "0 auto"}}>
              {/* Subtle horizontal grid lines */}
              {[0.25, 0.5, 0.75, 1].map((fr) => {
                const gy = H_SVG - padB - fr * (H_SVG - padT - padB);
                return <line key={fr} x1={padL} y1={gy} x2={W_SVG - padR} y2={gy} stroke={C.muted} strokeWidth={1.5} strokeDasharray="6 8" opacity={0.35}/>;
              })}
              {/* Axes */}
              <line x1={padL} y1={padT - 10} x2={padL} y2={H_SVG - padB} stroke={C.ink} strokeWidth={3.5}/>
              <line x1={padL} y1={H_SVG - padB} x2={W_SVG - padR + 10} y2={H_SVG - padB} stroke={C.ink} strokeWidth={3.5}/>
              {/* X labels */}
              {points.map((p, i) =>
                p.label ? (
                  <text key={i} x={coords[i][0]} y={H_SVG - padB + 38} textAnchor="middle" fontFamily={FONT.serif} fontSize={24} fill={C.muted}>
                    {p.label}
                  </text>
                ) : null
              )}
              {/* Line path */}
              <path
                d={dPath}
                fill="none"
                stroke={C.ink}
                strokeWidth={6}
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeDasharray={totalLen + 4}
                strokeDashoffset={(totalLen + 4) * (1 - drawP)}
              />
              {/* Red/ink callout marks */}
              {marks.map((m, idx) => {
                const pt = coords[m.i];
                if (!pt) return null;
                const mp = ap(f, m.at, 10);
                const col = m.red === false ? C.ink : C.red;
                const labelAbove = pt[1] > padT + 20;
                const ly = labelAbove ? pt[1] - 32 : pt[1] - 34;
                return (
                  <g key={idx} opacity={mp}>
                    <circle cx={pt[0]} cy={pt[1]} r={11} fill={col}/>
                    <circle cx={pt[0]} cy={pt[1]} r={21} fill="none" stroke={col} strokeWidth={3}/>
                    <text x={pt[0]} y={ly} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={28} fill={col}>
                      {m.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </AbsoluteFill>
      </CardDrift>
    </AbsoluteFill>
  );
};

/** 6. FramedFilm: archival PD film clip inside a white print frame with drop shadow on Desk, tilted +-2deg, drifting. */
export const FramedFilm: React.FC<{
  src: string;
  from?: number;
  to?: number;
  rate?: number;
  tilt?: number;
  dur?: number;
  caption?: string;
  desk?: "wood" | "mat" | "paper";
  width?: number;
  height?: number;
  crop?: {scale?: number; pos?: string};
  filter?: string;
}> = ({
  src, from = 0, to, rate = 0.85, tilt = -1.8, dur = 6, caption,
  desk = "wood", width = 1320, height = 742, crop, filter,
}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, Math.max(1, dur * FPS)], [1, 1.04], {extrapolateRight: "clamp"});
  const pIn = ap(f, 0.05, 10);
  return (
    <AbsoluteFill style={{overflow: "hidden"}}>
      <Desk kind={desk}/>
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
        <div
          style={{
            padding: 20,
            paddingBottom: caption ? 64 : 20,
            backgroundColor: "#f4ecd9",
            boxShadow: "0 32px 72px rgba(0,0,0,0.62)",
            transform: `rotate(${tilt}deg) scale(${k * (0.96 + 0.04 * pIn)})`,
            opacity: pIn,
          }}
        >
          <div style={{width, height, position: "relative", overflow: "hidden", backgroundColor: "#0e0b08"}}>
            <FilmClip src={src} from={from} to={to} rate={rate} crop={crop} filter={filter}/>
          </div>
          {caption ? (
            <div style={{fontFamily: FONT.serif, fontStyle: "italic", fontSize: 30, color: C.ink, textAlign: "center", marginTop: 16}}>
              {caption}
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
