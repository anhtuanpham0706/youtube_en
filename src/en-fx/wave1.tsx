// Wave 1 archival FX components (T-EN25, refined in T-EN28):
// ExcerptPopout, DossierCard, DualQuote, BarCompare, PaperLineChart, FramedFilm.
// All times are seconds from scene start (word clock).
import React from "react";
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {C, EASE, FONT, FPS, H, W} from "./theme";
import {CardDrift, CardLabel, PaperBg} from "./cards";
import {Desk} from "./desk";
import {sfxSrc} from "./episode";
import {FilmClip} from "./film";
import {SourceTag} from "./type";
import type {Rect} from "./camera";

const ap = (f: number, t: number, d = 10) =>
  EASE(interpolate(f, [t * FPS, t * FPS + d], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));

const cleanWord = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const parseChartX = (x: string | number): number => {
  if (typeof x === "number") return x;
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(x.trim());
  if (iso) return Date.UTC(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3])) / 86400000;
  const parsed = Date.parse(x);
  return Number.isFinite(parsed) ? parsed / 86400000 : 0;
};

const buildNiceTicks = (minY: number, maxY: number, count = 4): number[] => {
  const span = Math.max(1e-6, maxY - minY);
  const rawStep = span / Math.max(1, count - 1);
  const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const norm = rawStep / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
  const start = Math.floor(minY / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= maxY + step * 0.5; v += step) {
    ticks.push(Number(v.toFixed(6)));
    if (ticks.length >= 6) break;
  }
  return ticks;
};

/** 1. ExcerptPopout: dims the full document page 50% and lifts the box region out ~1.15x with drop shadow and inner padding. */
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
  children?: React.ReactNode;
}> = ({src, imgW, imgH, box, at, dur = 6, viewRect, filter = "sepia(.18) contrast(1.06)", pad = 28, children}) => {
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
  const bgDrift = interpolate(f, [0, dur * FPS], [0, 0.025], {extrapolateRight: "clamp"});
  const local = f - at * FPS;
  const lift = local < 0 ? 0 : spring({frame: local, fps, config: {damping: 16, stiffness: 150}});
  const afterDrift = local < 0 ? 0 : interpolate(local, [0, Math.max(1, (dur - at) * FPS)], [0, 0.025], {extrapolateRight: "clamp"});

  const padX = pad;
  const padCropY = Math.min(pad, 8);
  const px = Math.max(0, bx - padX);
  const py = Math.max(0, by - padCropY);
  const pw = Math.min(imgW - px, bw + padX * 2);
  const ph = Math.min(imgH - py, bh + padCropY * 2);

  // Screen position of the cropped box inside the framed page
  const scrX = (px - vx) * baseScale;
  const scrY = (py - vy) * baseScale;
  const scrW = pw * baseScale;
  const scrH = ph * baseScale;

  // Inner paper padding so text never touches the card edges or the 8px left accent bar
  const padLeft = 22;
  const padRight = 18;
  const padY = 14;
  const cardW = scrW + padLeft + padRight;
  const cardH = scrH + padY * 2;

  // Keep popped-out card safely inside 1920x1080 with >= 60px margin on each side.
  // If a wide box gets clamped below 1.15x, shrink the background page proportionally so relative lift stays ~1.15x.
  const targetRatio = 1.15;
  const maxSafeScale = Math.min(targetRatio, (W - 120) / Math.max(1, cardW), (H - 120) / Math.max(1, cardH));
  const bgShrinkTarget = maxSafeScale < targetRatio ? Math.max(0.84, maxSafeScale / targetRatio) : 1;
  const bgScale = 1 - (1 - bgShrinkTarget) * lift + bgDrift;
  const popScale = 1 + (maxSafeScale - 1) * lift + afterDrift * Math.min(1, maxSafeScale);
  const cardLeft = scrX - padLeft;
  const cardTop = scrY - padY;
  const centerDx = (W / 2 - (cardLeft + cardW / 2)) * lift;

  return (
    <AbsoluteFill style={{backgroundColor: C.ink, overflow: "hidden"}}>
      {/* Background document page */}
      <AbsoluteFill style={{transform: `scale(${bgScale.toFixed(4)})`, transformOrigin: "50% 50%"}}>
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
            boxShadow: bgShrinkTarget < 1 ? "0 20px 60px rgba(0,0,0,0.65)" : undefined,
          }}
        />
      </AbsoluteFill>
      {/* Dim layer (52%) */}
      <AbsoluteFill style={{backgroundColor: `rgba(12, 10, 7, ${(0.52 * lift).toFixed(3)})`}}/>
      {/* Popped-out excerpt */}
      {lift > 0.001 ? (
        <div
          style={{
            position: "absolute",
            left: cardLeft,
            top: cardTop,
            width: cardW,
            height: cardH,
            boxSizing: "border-box",
            padding: `${padY}px ${padRight}px ${padY}px ${padLeft}px`,
            overflow: "hidden",
            transform: `translateX(${centerDx.toFixed(1)}px) scale(${popScale.toFixed(4)})`,
            transformOrigin: "50% 50%",
            boxShadow: `0 ${Math.round(28 * lift)}px ${Math.round(68 * lift)}px rgba(0,0,0,${(0.78 * lift).toFixed(2)}), 0 0 0 3px rgba(239,230,210,${(0.88 * lift).toFixed(2)})`,
            borderRadius: 4,
            backgroundColor: C.paperCard,
          }}
        >
          <div style={{position: "relative", width: scrW, height: scrH, overflow: "hidden"}}>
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
            {children ? (
              <div
                style={{
                  position: "absolute",
                  left: -px * baseScale,
                  top: -py * baseScale,
                  width: imgW,
                  height: imgH,
                  transform: `scale(${baseScale})`,
                  transformOrigin: "0 0",
                }}
              >
                {children}
              </div>
            ) : null}
          </div>
          {/* Subtle left red accent bar */}
          <div style={{position: "absolute", left: 0, top: 0, bottom: 0, width: 8, backgroundColor: C.red, opacity: lift}}/>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** 2. DossierCard: archival person profile — portrait left, typed rows right, dark paper bg + CardDrift + per-row typing tick SFX. */
export const DossierCard: React.FC<{
  src: string;
  title?: string;
  rows: {label: string; value: string; at: number}[];
  dur?: number;
  sourceTag?: string;
  bgSrc?: string;
  sfx?: boolean;
  sfxVol?: number;
}> = ({src, title, rows, dur = 6, sourceTag, bgSrc, sfx = true, sfxVol = 0.24}) => {
  const f = useCurrentFrame();
  const pCard = ap(f, 0.08, 12);
  const maxFrames = Math.round(dur * FPS);
  return (
    <AbsoluteFill style={{backgroundColor: C.inkDossier, fontFamily: FONT.serif, color: C.paper, overflow: "hidden"}}>
      {bgSrc ? (
        <CardDrift dur={dur} to={1.06}>
          <Img
            src={bgSrc}
            style={{width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.06)", filter: "grayscale(1) blur(12px) brightness(0.22)"}}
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
              <div style={{fontSize: 26, letterSpacing: 9, color: C.redOnDark, fontFamily: FONT.sans, fontWeight: 700, opacity: pCard}}>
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
      {sourceTag ? <SourceTag text={sourceTag}/> : null}
      {/* Per-row typewriter tick SFX */}
      {sfx
        ? rows.flatMap((r, i) =>
            [0, 0.11, 0.22].map((off, j) => {
              const fromF = Math.round((r.at + off) * FPS);
              if (fromF < 0 || fromF >= maxFrames) return null;
              return (
                <Sequence key={`dt-${i}-${j}`} from={fromF} durationInFrames={Math.min(12, maxFrames - fromF)}>
                  <Audio src={sfxSrc("tick")} volume={sfxVol * (j === 0 ? 1 : 0.72)}/>
                </Sequence>
              );
            })
          )
        : null}
    </AbsoluteFill>
  );
};

export type DualQuoteClash = string | {w: string; at: number; nth?: number};

/** 3. DualQuote: top quote (promise/claim) vs bottom quote (verdict/reality), top dims to 60%, clash words turn C.redOnDark at their timestamps. */
export const DualQuote: React.FC<{
  top: {text: string; source: string; at: number; clash?: DualQuoteClash[]};
  bottom: {text: string; source: string; at: number; clash?: DualQuoteClash[]};
  dur?: number;
  bgSrc?: string;
  bgTag?: string;
}> = ({top, bottom, dur = 6, bgSrc, bgTag}) => {
  const f = useCurrentFrame();
  const bgScale = interpolate(f, [0, Math.max(1, dur * FPS)], [1.0, 1.1], {extrapolateRight: "clamp"});
  const fgScale = interpolate(f, [0, Math.max(1, dur * FPS)], [1.0, 1.045], {extrapolateRight: "clamp"});
  const pTop = top.at <= 0.05
    ? interpolate(f, [0, 8], [0.8, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})
    : ap(f, top.at, 10);
  const pBot = ap(f, bottom.at, 10);
  const topDim = interpolate(pBot, [0, 1], [1, 0.6]);

  const renderWords = (text: string, clash: DualQuoteClash[] = [], defaultAt: number) => {
    const normalized = clash.map((c) =>
      typeof c === "string"
        ? {clean: cleanWord(c), at: defaultAt, nth: undefined as number | undefined}
        : {clean: cleanWord(c.w), at: c.at, nth: c.nth}
    );
    const seen = new Map<string, number>();
    const words = text.split(" ");
    return words.map((w, i) => {
      const clean = cleanWord(w);
      const occ = seen.get(clean) ?? 0;
      seen.set(clean, occ + 1);
      const hit = normalized.find((c) => c.clean === clean && (c.nth === undefined || c.nth === occ));
      const isLast = i === words.length - 1;
      if (!hit) {
        return (
          <React.Fragment key={i}>
            {w}{isLast ? "" : " "}
          </React.Fragment>
        );
      }
      const cp = ap(f, hit.at, 6);
      const pm = /^([^a-zA-Z0-9]*)(.*?)([^a-zA-Z0-9]*)$/.exec(w);
      const lead = pm?.[1] ?? "";
      const core = pm?.[2] || w;
      const trail = pm?.[3] ?? "";
      const fw = cp > 0.01 ? 700 : 400;
      return (
        <React.Fragment key={i}>
          {lead}
          <span style={{position: "relative", display: "inline-block", fontWeight: fw}}>
            <span style={{color: "#fff", opacity: 1 - cp}}>{core}</span>
            <span style={{position: "absolute", left: 0, top: 0, color: C.redOnDark, opacity: cp}}>{core}</span>
            <span
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 2,
                height: 4,
                backgroundColor: C.redOnDark,
                transform: `scaleX(${cp})`,
                transformOrigin: "0% 50%",
                opacity: cp * 0.85,
              }}
            />
          </span>
          {trail}{isLast ? "" : " "}
        </React.Fragment>
      );
    });
  };

  return (
    <AbsoluteFill style={{backgroundColor: C.ink, fontFamily: FONT.serif, overflow: "hidden"}}>
      {bgSrc ? (
        <AbsoluteFill style={{transform: `scale(${bgScale.toFixed(4)})`, transformOrigin: "50% 50%"}}>
          <Img
            src={bgSrc}
            style={{width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.04)", filter: "grayscale(1) blur(6px) brightness(0.32)"}}
          />
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill style={{background: "linear-gradient(180deg, rgba(12,10,7,0.54) 0%, rgba(12,10,7,0.78) 100%)"}}/>
      <AbsoluteFill style={{transform: `scale(${fgScale.toFixed(4)})`, transformOrigin: "50% 50%", alignItems: "center", justifyContent: "center", padding: "0 120px"}}>
        <div style={{width: 1620, textAlign: "center"}}>
          {/* Top quote */}
          <div style={{opacity: pTop * topDim, transform: `translateY(${(1 - pTop) * 16}px)`}}>
            <div style={{fontSize: 54, lineHeight: 1.3, color: "#fff"}}>
              <span style={{color: C.redOnDark}}>“</span>
              {renderWords(top.text, top.clash, top.at)}
              <span style={{color: C.redOnDark}}>”</span>
            </div>
            <div style={{fontSize: 28, fontStyle: "italic", color: C.paperDim, marginTop: 14}}>— {top.source}</div>
          </div>

          {/* Red divider */}
          <div style={{width: 440 * pBot, height: 4, backgroundColor: C.red, margin: "40px auto"}}/>

          {/* Bottom quote */}
          <div style={{opacity: pBot, transform: `translateY(${(1 - pBot) * 20}px)`}}>
            <div style={{fontSize: 54, lineHeight: 1.3, color: "#fff"}}>
              <span style={{color: C.redOnDark}}>“</span>
              {renderWords(bottom.text, bottom.clash, bottom.at)}
              <span style={{color: C.redOnDark}}>”</span>
            </div>
            <div style={{fontSize: 28, fontStyle: "italic", color: C.paperDim, marginTop: 14}}>— {bottom.source}</div>
          </div>
        </div>
      </AbsoluteFill>
      {bgSrc && bgTag ? <SourceTag text={bgTag}/> : null}
    </AbsoluteFill>
  );
};

/** 4. BarCompare: standardized horizontal comparison bar chart (0.8s animated bars + accurate max scale + single source line). */
export const BarCompare: React.FC<{
  title?: string;
  bars: {label: string; value: number; at: number; accent?: boolean; display?: string; lightAt?: number}[];
  unit?: string;
  prefix?: string;
  max?: number;
  sourceTag: string;
  dur?: number;
  dark?: boolean;
  labelPill?: boolean;
  /** Year labels and empty tracks show from the first frame. Dollars still wait for `at`. */
  tracksFromStart?: boolean;
}> = ({title, bars, unit = "", prefix = "", max, sourceTag, dur = 6, dark = false, labelPill = false, tracksFromStart = false}) => {
  const f = useCurrentFrame();
  const dataMax = Math.max(1, ...bars.map((b) => b.value));
  const maxVal = max ?? (unit === "%" ? Math.max(100, dataMax) : dataMax);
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
            const rowOp = tracksFromStart ? 1 : ap(f, b.at, 6);
            const lit = b.lightAt !== undefined && f >= b.lightAt * FPS;
            const pct = Math.min(100, (b.value / Math.max(1e-6, maxVal)) * 100 * p);
            const decimals = Number.isInteger(b.value) ? 0 : (String(b.value).split(".")[1]?.length ?? 1);
            const curVal = Math.min(b.value, b.value * p);
            const valText = b.display
              ? b.display
              : `${prefix}${p >= 0.999 ? b.value.toLocaleString("en-US") : (decimals === 0 ? Math.min(b.value, Math.round(curVal)).toLocaleString("en-US") : curVal.toFixed(decimals))}${unit}`;
            const valOp = b.display
              ? interpolate(p, [0.68, 1], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})
              : 1;
            return (
              <div key={i} style={{marginBottom: 38, opacity: rowOp}}>
                <div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12}}>
                  <div style={{fontSize: 38, fontWeight: 700, color: fg}}>{b.label}</div>
                  <div style={{fontSize: 44, fontWeight: 700, color: b.accent ? (dark ? C.redOnDark : C.red) : fg, opacity: valOp}}>
                    {valText}
                  </div>
                </div>
                <div style={{width: "100%", height: 54, backgroundColor: trackBg, border: `3px solid ${lit ? (dark ? C.redOnDark : C.red) : dark ? "rgba(239,230,210,0.35)" : C.ink}`, overflow: "hidden"}}>
                  <div style={{width: `${pct}%`, height: "100%", backgroundColor: b.accent ? C.red : (dark ? C.barCool : C.ink)}}/>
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
      <AbsoluteFill style={{backgroundColor: C.inkDark, fontFamily: FONT.serif, color: C.paper, overflow: "hidden"}}>
        {labelPill ? <CardLabel text="Illustration" pill/> : (
          <div style={{position: "absolute", top: 32, left: 40, fontFamily: FONT.serif, fontStyle: "italic", fontSize: 24, color: C.paperDim}}>
            Illustration
          </div>
        )}
        {content}
      </AbsoluteFill>
    );
  }
  return (
    <PaperBg>
      <CardLabel text="Illustration" pill={labelPill}/>
      {content}
    </PaperBg>
  );
};

/** 5. PaperLineChart: progressive SVG line chart on archival paper over Desk, with Y ticks + unit, real calendar X spacing, and per-point `at` timing. */
export const PaperLineChart: React.FC<{
  title?: string;
  points: {x: string | number; y: number; label?: string; at?: number}[];
  marks?: {i: number; label: string; at: number; red?: boolean; pos?: "above" | "below" | "left" | "right"}[];
  yTicks?: number[];
  yFormat?: (v: number) => string;
  yUnit?: string;
  sourceTag?: string;
  at?: number;
  drawDur?: number;
  dur?: number;
  desk?: "wood" | "mat" | "paper";
}> = ({title, points, marks = [], yTicks, yFormat, yUnit, sourceTag, at = 0.2, drawDur = 2.6, dur = 6, desk = "wood"}) => {
  const f = useCurrentFrame();
  const xNums = points.map((p) => parseChartX(p.x));
  const minX = Math.min(...xNums);
  const maxX = Math.max(...xNums);
  const rawMinY = Math.min(0, ...points.map((p) => p.y));
  const rawMaxY = Math.max(1, ...points.map((p) => p.y));
  const ticks = yTicks && yTicks.length > 0 ? yTicks : buildNiceTicks(rawMinY, rawMaxY, 4);
  const minY = Math.min(rawMinY, ...ticks);
  const maxY = Math.max(rawMaxY, ...ticks);

  const W_SVG = 1460;
  const H_SVG = 580;
  const padL = 124;
  const padR = 175;
  const padT = 92;
  const padB = 86;

  const toX = (x: number) => padL + ((x - minX) / Math.max(1e-6, maxX - minX)) * (W_SVG - padL - padR);
  const toY = (y: number) => H_SVG - padB - ((y - minY) / Math.max(1e-6, maxY - minY)) * (H_SVG - padT - padB);

  const coords = points.map((p, i) => [toX(xNums[i]), toY(p.y)] as [number, number]);
  const dPath = coords.map(([cx, cy], i) => `${i === 0 ? "M" : "L"}${cx.toFixed(1)},${cy.toFixed(1)}`).join(" ");
  const cumLen: number[] = [0];
  for (let i = 1; i < coords.length; i++) {
    cumLen.push(cumLen[i - 1] + Math.hypot(coords[i][0] - coords[i - 1][0], coords[i][1] - coords[i - 1][1]));
  }
  const totalLen = cumLen[cumLen.length - 1] ?? 0;

  // Compute drawn length: honor points[i].at when provided; fall back to at + drawDur otherwise.
  const tNow = f / FPS;
  const hasPointAt = points.some((p) => p.at !== undefined);
  let drawnLen = 0;
  if (hasPointAt) {
    const anchors: {t: number; len: number}[] = [];
    points.forEach((p, i) => {
      if (p.at !== undefined) anchors.push({t: p.at, len: cumLen[i]});
    });
    if (points[0]?.at === undefined) {
      anchors.unshift({t: Math.min(at, anchors[0].t), len: 0});
    }
    if (points[points.length - 1]?.at === undefined) {
      anchors.push({t: Math.max(at + drawDur, anchors[anchors.length - 1].t + 0.5), len: totalLen});
    }
    if (tNow <= anchors[0].t) {
      drawnLen = anchors[0].len;
    } else if (tNow >= anchors[anchors.length - 1].t) {
      drawnLen = anchors[anchors.length - 1].len;
    } else {
      for (let k = 0; k < anchors.length - 1; k++) {
        const a0 = anchors[k];
        const a1 = anchors[k + 1];
        if (tNow >= a0.t && tNow <= a1.t) {
          const seg = a1.t > a0.t ? (tNow - a0.t) / (a1.t - a0.t) : 1;
          drawnLen = a0.len + (a1.len - a0.len) * seg;
          break;
        }
      }
    }
  } else {
    const drawP = EASE(interpolate(f, [at * FPS, (at + drawDur) * FPS], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
    drawnLen = totalLen * drawP;
  }

  const dashTotal = totalLen + 4;
  const dashOffset = drawnLen <= 0.01 ? dashTotal : Math.max(0, totalLen - drawnLen);
  const fmtY = yFormat ?? ((v: number) => v.toLocaleString("en-US"));

  return (
    <AbsoluteFill style={{overflow: "hidden"}}>
      <Desk kind={desk}/>
      <CardDrift dur={dur} to={1.03}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div
            style={{
              width: 1560,
              backgroundColor: C.paperChart,
              border: `4px solid ${C.ink}`,
              padding: "40px 48px 32px",
              boxShadow: "0 30px 70px rgba(0,0,0,0.55)",
              transform: "rotate(-0.8deg)",
              fontFamily: FONT.serif,
              color: C.ink,
            }}
          >
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14}}>
              <div style={{fontSize: 44, fontWeight: 700}}>{title ?? "Growth and Collapse"}</div>
              <div style={{fontSize: 22, fontStyle: "italic", color: C.muted}}>
                Illustration{sourceTag ? ` · ${sourceTag}` : ""}
              </div>
            </div>
            <svg width={W_SVG} height={H_SVG} viewBox={`0 0 ${W_SVG} ${H_SVG}`} style={{display: "block", margin: "0 auto"}}>
              {/* Y unit label */}
              {yUnit ? (
                <text x={padL - 10} y={padT - 40} textAnchor="start" fontFamily={FONT.serif} fontStyle="italic" fontSize={28} fill={C.muted}>
                  {yUnit}
                </text>
              ) : null}
              {/* Y ticks & horizontal grid lines */}
              {ticks.map((v, idx) => {
                const gy = toY(v);
                return (
                  <g key={idx}>
                    {v > minY ? (
                      <line x1={padL} y1={gy} x2={W_SVG - padR} y2={gy} stroke={C.muted} strokeWidth={1.5} strokeDasharray="6 8" opacity={0.35}/>
                    ) : null}
                    <line x1={padL - 9} y1={gy} x2={padL} y2={gy} stroke={C.ink} strokeWidth={3}/>
                    <text x={padL - 18} y={gy + 10} textAnchor="end" fontFamily={FONT.serif} fontSize={30} fill={C.muted}>
                      {fmtY(v)}
                    </text>
                  </g>
                );
              })}
              {/* Axes */}
              <line x1={padL} y1={padT - 12} x2={padL} y2={H_SVG - padB} stroke={C.ink} strokeWidth={3.5}/>
              <line x1={padL} y1={H_SVG - padB} x2={W_SVG - padR + 10} y2={H_SVG - padB} stroke={C.ink} strokeWidth={3.5}/>
              {/* X ticks & labels (proportional to real calendar dates) */}
              {points.map((p, i) =>
                p.label ? (
                  <g key={i}>
                    <line x1={coords[i][0]} y1={H_SVG - padB} x2={coords[i][0]} y2={H_SVG - padB + 10} stroke={C.ink} strokeWidth={3}/>
                    <text x={coords[i][0]} y={H_SVG - padB + 44} textAnchor="middle" fontFamily={FONT.serif} fontSize={30} fill={C.muted}>
                      {p.label}
                    </text>
                  </g>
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
                strokeDasharray={dashTotal}
                strokeDashoffset={dashOffset}
              />
              {/* Subtle data dots as line reaches each point */}
              {coords.map(([cx, cy], i) =>
                drawnLen >= cumLen[i] - 0.5 && (i === 0 ? tNow >= (points[0]?.at ?? at) : true) ? (
                  <circle key={`pt-${i}`} cx={cx} cy={cy} r={5.5} fill={C.ink}/>
                ) : null
              )}
              {/* Red/ink callout marks */}
              {marks.map((m, idx) => {
                const pt = coords[m.i];
                if (!pt) return null;
                const mp = ap(f, m.at, 10);
                const col = m.red === false ? C.ink : C.red;
                const pos = m.pos ?? "above";
                const lx = pos === "left" ? pt[0] - 32 : pos === "right" ? pt[0] + 32 : pt[0];
                const ly = pos === "above" ? pt[1] - 34 : pos === "below" ? pt[1] + 50 : pt[1] + 10;
                const anchor = pos === "left" ? "end" : pos === "right" ? "start" : "middle";
                return (
                  <g key={idx} opacity={mp}>
                    <circle cx={pt[0]} cy={pt[1]} r={11} fill={col}/>
                    <circle cx={pt[0]} cy={pt[1]} r={21} fill="none" stroke={col} strokeWidth={3}/>
                    <text
                      x={lx}
                      y={ly}
                      textAnchor={anchor}
                      fontFamily={FONT.serif}
                      fontWeight={700}
                      fontSize={30}
                      fill={col}
                      stroke={C.paperChart}
                      strokeWidth={8}
                      paintOrder="stroke"
                    >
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
            backgroundColor: C.paperFrame,
            boxShadow: "0 32px 72px rgba(0,0,0,0.62)",
            transform: `rotate(${tilt}deg) scale(${k * (0.96 + 0.04 * pIn)})`,
            opacity: pIn,
          }}
        >
          <div style={{width, height, position: "relative", overflow: "hidden", backgroundColor: C.inkDeep}}>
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
