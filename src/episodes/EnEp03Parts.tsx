// Episode-specific archival components & real-map overlays for EN-EP03 (Dr. John R. Brinkley).
// All custom illustrations carry readable dark-pill "Illustration" tags (`CardLabel pill`).
// All real maps use verified Public Domain scans:
//   - Kansas: U.S. Dept. of the Interior / GLO State of Kansas (1925), NARA 7369110 (3840x2688)
//   - US: Encyclopaedia Britannica 11th ed. United States of America (1911) (2668x1792)
import React from "react";
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {
  CardDrift, CardLabel, DateTag, Desk, FilmClip, Highlight, ImageCamera, PaperBg, Pin, Print, Route,
  SourceTag, Stamp, focus,
} from "../en-fx";
import {C, EASE, FONT, FPS} from "../en-fx/theme";

const raw = (p: string) => staticFile(`en-ep03-brinkley/raw/${p}`);
const filmFile = (p: string) => staticFile(`en-ep03-brinkley/film/${p}`);

export const KS_MAP = {
  src: raw("maps/kansas-state-glo-1925-nara.jpg"),
  w: 3840,
  h: 2688,
  tag: "State of Kansas, General Land Office, 1925 · NARA",
};

export const US_MAP = {
  src: raw("maps/us-map-eb1911.jpg"),
  w: 2668,
  h: 1792,
  tag: "United States map, Encyclopaedia Britannica (1911)",
};

const ap = (f: number, at: number, d = 10) =>
  EASE(interpolate(f, [at * FPS, at * FPS + d], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));

// ---- 1. Real PD Kansas State Map Scene (Scenes 1b & 10c) ---------------
export const KansasMapScene: React.FC<{
  dur: number;
  mode: "state" | "milford";
  titleAt: number;
  subAt: number;
  pinAt?: number;
  dateText?: string;
  dateAt?: number;
}> = ({dur, mode, titleAt, subAt, pinAt = 0.2, dateText, dateAt = 0.6}) => {
  const f = useCurrentFrame();
  const titleOp = ap(f, titleAt, 9);
  const subOp = ap(f, subAt, 10);

  if (mode === "state") {
    return (
      <AbsoluteFill>
        <ImageCamera
          src={KS_MAP.src}
          w={KS_MAP.w}
          h={KS_MAP.h}
          filter="sepia(.12) contrast(1.06) brightness(.92)"
          keys={[
            {at: 0, rect: focus(1920, 1380, 3660)},
            {at: dur, rect: focus(1920, 1340, 2940)},
          ]}
        />
        <AbsoluteFill style={{background: "radial-gradient(ellipse at center, rgba(14,10,6,0.48) 0%, rgba(14,10,6,0.18) 60%, rgba(14,10,6,0.55) 100%)"}}/>
        {dateText ? <DateTag text={dateText} at={dateAt} size="lg" hideBeforeAt/> : null}
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div style={{textAlign: "center", fontFamily: FONT.serif}}>
            <div style={{
              fontSize: 136, fontWeight: 700, letterSpacing: 24, color: C.paper,
              textShadow: "0 8px 30px rgba(0,0,0,0.92)", opacity: titleOp,
              transform: `translateY(${((1 - titleOp) * 20).toFixed(1)}px)`,
            }}>
              KANSAS
            </div>
            <div style={{width: 560 * subOp, height: 6, backgroundColor: C.red, margin: "14px auto 20px"}}/>
            <div style={{
              display: "inline-block", padding: "8px 26px", backgroundColor: "rgba(12,10,7,0.82)",
              fontFamily: FONT.sans, fontSize: 32, fontWeight: 700, letterSpacing: 8, color: C.paper,
              borderRadius: 4, opacity: subOp,
            }}>
              GOVERNOR&apos;S RACE · 1930
            </div>
          </div>
        </AbsoluteFill>
        <SourceTag text={KS_MAP.tag}/>
      </AbsoluteFill>
    );
  }

  // mode === "milford": zoom straight onto Milford (2512, 1148) in Geary County on the real 1925 GLO map
  return (
    <AbsoluteFill>
      <ImageCamera
        src={KS_MAP.src}
        w={KS_MAP.w}
        h={KS_MAP.h}
        filter="sepia(.1) contrast(1.08)"
        keys={[
          {at: 0, rect: focus(2260, 1280, 2900)},
          {at: Math.min(dur * 0.55, 1.8), rect: focus(2520, 1165, 1480)},
          {at: dur, rect: focus(2515, 1152, 1180)},
        ]}
      >
        <Pin x={2512} y={1148} at={pinAt} label="Milford, KS" size={44}/>
      </ImageCamera>
      <div style={{
        position: "absolute", left: 100, bottom: 230,
        opacity: subOp, transform: `translateY(${((1 - subOp) * 18).toFixed(1)}px)`,
        backgroundColor: C.red, padding: "12px 28px", borderRadius: 4,
        boxShadow: "0 10px 28px rgba(0,0,0,0.55)",
      }}>
        <div style={{fontFamily: FONT.sans, fontSize: 32, fontWeight: 700, letterSpacing: 5, color: "#fff"}}>
          POPULATION ~300
        </div>
      </div>
      <SourceTag text={KS_MAP.tag}/>
    </AbsoluteFill>
  );
};

// ---- 2. Crowd BigNumber (Scene 4, S03) ---------------------------------
export const CrowdBigNumber: React.FC<{dur: number; numAt: number; labelAt: number}> = ({dur, numAt, labelAt}) => {
  const f = useCurrentFrame();
  const tSec = f / FPS;
  const countP = EASE(interpolate(tSec, [numAt, numAt + 0.95], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  const numOp = interpolate(tSec, [numAt, numAt + 0.2], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const lblOp = interpolate(tSec, [labelAt, labelAt + 0.25], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const val = countP >= 0.99 ? 180000 : Math.min(180000, Math.round((180000 * countP) / 5000) * 5000);
  const plus = countP >= 0.99 ? "+" : "";
  const drift = interpolate(tSec, [0, dur], [1, 1.06], {extrapolateRight: "clamp"});

  return (
    <AbsoluteFill>
      <FilmClip src={filmFile("kinograms-newsreel-1924.mp4")} from={78.5} rate={0.92} crop={{scale: 2.1, pos: "42% 100%", origin: "50% 100%"}} filter="grayscale(1) contrast(1.16) brightness(0.68)"/>
      <AbsoluteFill style={{background: "radial-gradient(ellipse at center, rgba(12,10,7,0.34) 0%, rgba(12,10,7,0.82) 100%)"}}/>
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", transform: `scale(${drift.toFixed(4)})`}}>
        <div style={{textAlign: "center", fontFamily: FONT.serif}}>
          <div style={{
            fontSize: 210, fontWeight: 700, color: C.paper, letterSpacing: -3,
            textShadow: "0 10px 36px rgba(0,0,0,0.9)", opacity: numOp,
            transform: `translateY(${((1 - numOp) * 24).toFixed(1)}px)`,
          }}>
            {val.toLocaleString("en-US")}{plus}
          </div>
          <div style={{
            display: "inline-block", marginTop: 12, padding: "10px 28px", backgroundColor: C.red, color: "#fff",
            fontFamily: FONT.sans, fontSize: 34, fontWeight: 700, letterSpacing: 7, borderRadius: 4,
            opacity: lblOp, transform: `translateY(${((1 - lblOp) * 16).toFixed(1)}px)`,
          }}>
            WRITE-IN VOTES
          </div>
        </div>
      </AbsoluteFill>
      <SourceTag text="Kinograms newsreel, 1924 (illustrative)"/>
    </AbsoluteFill>
  );
};

// ---- 3. Portrait "Why?" Scene (Scene 8, S07 — P1-6 & P2-10 fixed) ------
// Uses 1921 Brinkley-in-hat portrait cropped from brinkley-and-wife-1921.jpg (distinct from Bain/Postcard 1920!)
export const WhyPortraitScene: React.FC<{dur: number; whyAt: number; ruleAt: number}> = ({dur, whyAt, ruleAt}) => {
  const f = useCurrentFrame();
  const whyOp = ap(f, whyAt, 9);
  const ruleP = ap(f, ruleAt, 12);

  return (
    <AbsoluteFill>
      <ImageCamera
        src={raw("brinkley/brinkley-and-wife-1921.jpg")}
        w={1186}
        h={1800}
        filter="contrast(1.12) brightness(0.9)"
        keys={[
          {at: 0, rect: focus(725, 610, 660)},
          {at: dur, rect: focus(748, 575, 560)},
        ]}
      />
      <AbsoluteFill style={{background: "linear-gradient(90deg, rgba(12,10,7,0.88) 0%, rgba(12,10,7,0.52) 44%, rgba(12,10,7,0.08) 100%)"}}/>
      <div style={{
        position: "absolute", left: 100, top: 340, fontFamily: FONT.serif,
        opacity: whyOp, transform: `translateY(${((1 - whyOp) * 26).toFixed(1)}px)`,
      }}>
        <div style={{fontSize: 156, fontWeight: 700, color: C.paper, lineHeight: 1, textShadow: "0 8px 28px rgba(0,0,0,0.9)"}}>
          Why?
        </div>
        <div style={{width: 400 * ruleP, height: 7, backgroundColor: C.red, marginTop: 22}}/>
      </div>
      <SourceTag text="Dr. John R. Brinkley, 1921 · Flower (1921), cropped"/>
    </AbsoluteFill>
  );
};

// ---- 4. MailStorm (Scene 25 "in" & Scene 36 "out" + Thesis) ------------
export const MailStorm: React.FC<{
  mode: "in" | "out";
  dur: number;
  at1: number; // "Medical" (in) | "wrote" (out)
  at2: number; // "mailed"  (in) | "listening" (out)
  at3?: number; // "take"   (in)
}> = ({mode, dur, at1, at2, at3 = at2 + 1.5}) => {
  const f = useCurrentFrame();
  const t = f / FPS;

  if (mode === "out") {
    // Reversed: warm radio waves + letters radiating out from Milford on REAL Kansas GLO map -> darkens for Thesis
    const waveP = Math.max(0, t - at1);
    const thesisOp = ap(f, at2, 12);
    const dimOp = interpolate(t, [at2 - 0.25, at2 + 0.35], [0.22, 0.78], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
    const envs = [
      {dx: -420, dy: -160, d: 0.0},
      {dx: -540, dy: 120, d: 0.25},
      {dx: -260, dy: 240, d: 0.5},
      {dx: 280, dy: -150, d: 0.35},
      {dx: 310, dy: 170, d: 0.65},
      {dx: -700, dy: -20, d: 0.8},
    ];
    return (
      <AbsoluteFill style={{overflow: "hidden"}}>
        <ImageCamera
          src={KS_MAP.src}
          w={KS_MAP.w}
          h={KS_MAP.h}
          filter="sepia(.2) contrast(1.06) brightness(.85)"
          keys={[
            {at: 0, rect: focus(2380, 1220, 2200)},
            {at: dur, rect: focus(2020, 1320, 3200)},
          ]}
        />
        <AbsoluteFill style={{backgroundColor: `rgba(12,10,7,${dimOp.toFixed(3)})`}}/>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: "absolute", inset: 0}}>
          {/* Concentric warm waves from Milford center-right */}
          {[0, 1, 2, 3].map((k) => {
            const cyc = ((t * 0.65 + k * 0.25) % 1);
            const r = 30 + cyc * 680;
            const op = (1 - cyc) * 0.7 * (1 - thesisOp * 0.55);
            return <circle key={k} cx={1160} cy={490} r={r} fill="none" stroke={C.paper} strokeWidth={3.5} opacity={op}/>;
          })}
          {/* Little letters floating outward from the station toward Kansas homes */}
          {envs.map((e, i) => {
            const u = EASE(interpolate(waveP - e.d, [0, 2.2], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
            const ex = 1160 + e.dx * u;
            const ey = 490 + e.dy * u;
            const op = u > 0.02 ? Math.min(1, u * 3) * (1 - thesisOp * 0.7) : 0;
            return (
              <g key={i} transform={`translate(${ex.toFixed(1)}, ${ey.toFixed(1)}) rotate(${(i % 2 ? 6 : -6) * u})`} opacity={op}>
                <rect x={-34} y={-22} width={68} height={44} rx={3} fill={C.paperCard} stroke={C.ink} strokeWidth={2.5}/>
                <polyline points="-34,-22 0,4 34,-22" fill="none" stroke={C.ink} strokeWidth={2}/>
              </g>
            );
          })}
          <circle cx={1160} cy={490} r={14} fill={C.red} opacity={1 - thesisOp * 0.4}/>
        </svg>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center", padding: "0 160px"}}>
          <div style={{
            textAlign: "center", fontFamily: FONT.serif, opacity: thesisOp,
            transform: `translateY(${((1 - thesisOp) * 24).toFixed(1)}px)`,
          }}>
            <div style={{fontSize: 92, fontWeight: 700, color: C.paper, lineHeight: 1.18, textShadow: "0 8px 30px rgba(0,0,0,0.9)"}}>
              Somebody was finally listening.
            </div>
            <div style={{width: 520 * thesisOp, height: 6, backgroundColor: C.red, margin: "28px auto 0"}}/>
          </div>
        </AbsoluteFill>
        <CardLabel text="Illustration · map: State of Kansas, GLO (1925), NARA" pill/>
      </AbsoluteFill>
    );
  }

  // mode === "in": enlarged (~1.4x) envelopes flying into broadcast mic -> Prescription #
  const titleOp = ap(f, at1, 10);
  const mailOp = ap(f, at2, 10);
  const rxPreview = ap(f, at2 + 0.9, 12) * 0.35;
  const rxOp = Math.max(rxPreview, ap(f, at3, 10));
  const rxActive = ap(f, at3, 10);
  const letters = [
    {y0: 330, delay: 0.0, rot: -8},
    {y0: 500, delay: 0.22, rot: 5},
    {y0: 660, delay: 0.44, rot: -4},
    {y0: 410, delay: 0.68, rot: 7},
    {y0: 585, delay: 0.92, rot: -6},
  ];
  return (
    <PaperBg>
      <CardDrift dur={dur} to={1.04} origin="50% 48%">
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Header */}
          <g opacity={titleOp}>
            <text x={960} y={162} textAnchor="middle" fontFamily={FONT.serif} fontSize={84} fontWeight={700} fill={C.ink}>
              The Medical Question Box
            </text>
            <line x1={460} y1={194} x2={1460} y2={194} stroke={C.red} strokeWidth={6}/>
          </g>

          {/* Left label: LISTENER LETTERS */}
          <g opacity={mailOp}>
            <text x={300} y={805} textAnchor="middle" fontFamily={FONT.sans} fontSize={32} fontWeight={700} letterSpacing={4} fill={C.muted}>
              LISTENER LETTERS
            </text>
            {letters.map((lt, i) => {
              const p = EASE(interpolate(t - (at2 + lt.delay), [0, 1.35], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
              const lx = 190 + p * 570;
              const ly = lt.y0 + (505 - lt.y0) * p;
              const op = p > 0.01 ? (p < 0.85 ? 1 : (1 - p) / 0.15) : 0;
              return (
                <g key={i} transform={`translate(${lx.toFixed(1)}, ${ly.toFixed(1)}) rotate(${lt.rot})`} opacity={op}>
                  <rect x={-90} y={-56} width={180} height={112} rx={5} fill={C.paperCard} stroke={C.ink} strokeWidth={4}/>
                  <polyline points="-90,-56 0,10 90,-56" fill="none" stroke={C.ink} strokeWidth={3}/>
                  <rect x={42} y={-40} width={30} height={34} fill={C.red} opacity={0.85}/>
                </g>
              );
            })}
            {/* Arrow 1 */}
            <line x1={450} y1={505} x2={450 + 260 * mailOp} y2={505} stroke={C.ink} strokeWidth={6} strokeDasharray="14 9"/>
            <polygon points="730,505 702,487 702,523" fill={C.ink} opacity={mailOp}/>
          </g>

          {/* Center: 1920s carbon broadcast microphone (1.4x larger) */}
          <g transform="translate(945, 505)" opacity={Math.max(0.25, titleOp)}>
            <circle cx={0} cy={-38} r={120} fill="none" stroke={C.ink} strokeWidth={9}/>
            <circle cx={0} cy={-38} r={88} fill={C.paperCard} stroke={C.ink} strokeWidth={5}/>
            {[-52, -26, 0, 26, 52].map((dy) => (
              <line key={dy} x1={-66} y1={-38 + dy} x2={66} y2={-38 + dy} stroke={C.muted} strokeWidth={3.5}/>
            ))}
            {/* Suspension springs */}
            <line x1={-120} y1={-38} x2={-88} y2={-38} stroke={C.red} strokeWidth={5}/>
            <line x1={88} y1={-38} x2={120} y2={-38} stroke={C.red} strokeWidth={5}/>
            <line x1={0} y1={82} x2={0} y2={200} stroke={C.ink} strokeWidth={11}/>
            <rect x={-82} y={196} width={164} height={24} rx={5} fill={C.ink}/>
            <text x={0} y={300} textAnchor="middle" fontFamily={FONT.sans} fontSize={32} fontWeight={700} letterSpacing={4} fill={C.ink}>
              KFKB ON THE AIR
            </text>
          </g>

          {/* Right: Arrow -> Prescription Number (1.4x larger) */}
          <g opacity={rxOp}>
            <line x1={1120} y1={505} x2={1120 + 215 * Math.max(0.4, rxActive)} y2={505} stroke={C.red} strokeWidth={7}/>
            <polygon points="1352,505 1322,486 1322,524" fill={C.red}/>
            <g transform="translate(1590, 505)">
              <rect x={-195} y={-152} width={390} height={304} rx={8} fill={C.paperCard} stroke={rxActive > 0.3 ? C.red : C.ink} strokeWidth={rxActive > 0.3 ? 6 : 4}/>
              <text x={0} y={-64} textAnchor="middle" fontFamily={FONT.serif} fontSize={48} fontStyle="italic" fill={C.muted}>Rx</text>
              <text x={0} y={40} textAnchor="middle" fontFamily={FONT.serif} fontSize={106} fontWeight={700} fill={C.red}>No. __</text>
              <text x={0} y={110} textAnchor="middle" fontFamily={FONT.sans} fontSize={26} fontWeight={700} letterSpacing={3} fill={C.ink}>NUMBERED FORMULA</text>
            </g>
            <text x={1590} y={805} textAnchor="middle" fontFamily={FONT.sans} fontSize={32} fontWeight={700} letterSpacing={4} fill={C.red} opacity={rxActive}>
              WHAT TO TAKE
            </text>
          </g>
        </svg>
      </CardDrift>
      <CardLabel text="Illustration · KFKB v. FRC, court record (1930)" pill/>
    </PaperBg>
  );
};

// ---- 5. CodeNameEnvelopes (Scene 26, S26) ------------------------------
export const CodeNameEnvelopes: React.FC<{
  dur: number;
  ats: [number, number, number];
  faceDownAts?: [number, number, number];
}> = ({dur, ats, faceDownAts}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cards = [
    {name: "Sunflower State", sub: "CODE NAME", x: 420, y: 490, tilt: -4.2},
    {name: "Luella", sub: "CODE NAME", x: 960, y: 455, tilt: 1.6},
    {name: "Pansy", sub: "CODE NAME", x: 1500, y: 505, tilt: 3.8},
  ];
  return (
    <AbsoluteFill>
      <Desk kind="wood"/>
      <CardDrift dur={dur} to={1.04}>
        <AbsoluteFill>
          {cards.map((c, i) => {
            const landAt = faceDownAts ? faceDownAts[i] : ats[i];
            const localLand = f - landAt * FPS;
            const s = localLand < 0 ? 0 : spring({frame: localLand, fps, config: {damping: 14, stiffness: 130}});
            const op = ap(f, landAt, 6);
            // If faceDownAts is provided, envelope lands sealed face-down then flips to front at ats[i]
            const flipP = faceDownAts
              ? EASE(interpolate(f, [ats[i] * FPS, ats[i] * FPS + 10], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}))
              : 1;
            const scaleX = Math.max(0.06, Math.abs(Math.cos(flipP * Math.PI)));
            const showFront = flipP >= 0.5;
            return (
              <div key={c.name} style={{
                position: "absolute", left: c.x - 240, top: c.y - 165, width: 480, height: 310,
                backgroundColor: showFront ? C.paperCard : "#dfd1b4", border: `3px solid ${C.ink}`, borderRadius: 4,
                boxShadow: "0 24px 55px rgba(0,0,0,0.6)", padding: "28px 34px",
                opacity: op,
                transform: `translateY(${((1 - s) * 140).toFixed(1)}px) rotate(${c.tilt}deg) scale(${(0.92 + 0.08 * s).toFixed(3)}) scaleX(${faceDownAts ? scaleX.toFixed(3) : "1"})`,
                display: "flex", flexDirection: "column", justifyContent: "space-between",
                overflow: "hidden",
              }}>
                {showFront ? (
                  <>
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                      <span style={{fontFamily: FONT.sans, fontSize: 18, letterSpacing: 4, color: C.muted, fontWeight: 700}}>{c.sub}</span>
                      <div style={{width: 54, height: 64, border: `2px dashed ${C.red}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.sans, fontSize: 14, color: C.red, fontWeight: 700}}>2¢</div>
                    </div>
                    <div style={{textAlign: "center", fontFamily: FONT.serif, fontSize: 52, fontWeight: 700, color: C.ink, borderBottom: `2px solid ${C.ink}`, paddingBottom: 14}}>
                      “{c.name}”
                    </div>
                    <div style={{fontFamily: FONT.serif, fontStyle: "italic", fontSize: 22, color: C.muted, textAlign: "right"}}>
                      Station KFKB · Milford, Kan.
                    </div>
                  </>
                ) : (
                  <svg width={480} height={310} viewBox="0 0 480 310" style={{position: "absolute", inset: 0}}>
                    {/* Sealed back of archival envelope */}
                    <polygon points="0,0 240,162 480,0" fill="#d3c2a1" stroke={C.ink} strokeWidth={2.5}/>
                    <line x1={0} y1={310} x2={195} y2={132} stroke="rgba(22,18,13,0.35)" strokeWidth={2}/>
                    <line x1={480} y1={310} x2={285} y2={132} stroke="rgba(22,18,13,0.35)" strokeWidth={2}/>
                    <circle cx={240} cy={162} r={26} fill={C.red} stroke={C.ink} strokeWidth={2.5}/>
                    <text x={240} y={170} textAnchor="middle" fontFamily={FONT.serif} fontSize={22} fontWeight={700} fill={C.paper}>?</text>
                  </svg>
                )}
              </div>
            );
          })}
        </AbsoluteFill>
      </CardDrift>
      <CardLabel text="Illustration · KFKB v. FRC, court record (1930)" pill/>
    </AbsoluteFill>
  );
};

// ---- 6. TenDollarSplit (Scene 32, S33) ---------------------------------
export const TenDollarSplit: React.FC<{dur: number; bottleAt: number; splitAt: number}> = ({dur, bottleAt, splitAt}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const bOp = ap(f, bottleAt, 10);
  const local = f - splitAt * FPS;
  const sp = local < 0 ? 0 : spring({frame: local, fps, config: {damping: 14, stiffness: 120}});
  const sep = sp * 255;

  return (
    <PaperBg>
      <CardDrift dur={dur} to={1.04}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <text x={960} y={175} textAnchor="middle" fontFamily={FONT.serif} fontSize={70} fontWeight={700} fill={C.ink} opacity={bOp}>
            One $10 Prescription Bottle
          </text>
          <line x1={620} y1={206} x2={1300} y2={206} stroke={C.red} strokeWidth={5} opacity={bOp}/>

          {/* Left half -> Druggist ($5) */}
          <g transform={`translate(${(960 - sep).toFixed(1)}, 540)`} opacity={bOp}>
            <clipPath id="leftHalf"><rect x={-260} y={-250} width={260} height={500}/></clipPath>
            <g clipPath="url(#leftHalf)">
              <rect x={-40} y={-210} width={80} height={50} rx={4} fill="#5c4a35"/>
              <rect x={-52} y={-165} width={104} height={35} rx={3} fill={C.ink}/>
              <path d="M -52 -130 Q -120 -90 -120 -30 L -120 190 Q -120 215 -95 215 L 95 215 Q 120 215 120 190 L 120 -30 Q 120 -90 52 -130 Z" fill="#6b5130" stroke={C.ink} strokeWidth={5}/>
              <rect x={-94} y={-40} width={188} height={175} rx={4} fill={C.paperCard} stroke={C.ink} strokeWidth={3}/>
            </g>
            <g opacity={sp}>
              <rect x={-350} y={-90} width={250} height={180} rx={6} fill={C.paperCard} stroke={C.ink} strokeWidth={4}/>
              <text x={-225} y={-10} textAnchor="middle" fontFamily={FONT.serif} fontSize={92} fontWeight={700} fill={C.ink}>$5</text>
              <text x={-225} y={52} textAnchor="middle" fontFamily={FONT.sans} fontSize={26} fontWeight={700} letterSpacing={4} fill={C.muted}>DRUGGIST</text>
            </g>
          </g>

          {/* Right half -> Brinkley ($5) */}
          <g transform={`translate(${(960 + sep).toFixed(1)}, 540)`} opacity={bOp}>
            <clipPath id="rightHalf"><rect x={0} y={-250} width={260} height={500}/></clipPath>
            <g clipPath="url(#rightHalf)">
              <rect x={-40} y={-210} width={80} height={50} rx={4} fill="#5c4a35"/>
              <rect x={-52} y={-165} width={104} height={35} rx={3} fill={C.ink}/>
              <path d="M -52 -130 Q -120 -90 -120 -30 L -120 190 Q -120 215 -95 215 L 95 215 Q 120 215 120 190 L 120 -30 Q 120 -90 52 -130 Z" fill="#6b5130" stroke={C.ink} strokeWidth={5}/>
              <rect x={-94} y={-40} width={188} height={175} rx={4} fill={C.paperCard} stroke={C.ink} strokeWidth={3}/>
            </g>
            <g opacity={sp}>
              <rect x={100} y={-90} width={250} height={180} rx={6} fill={C.red} stroke={C.ink} strokeWidth={4}/>
              <text x={225} y={-10} textAnchor="middle" fontFamily={FONT.serif} fontSize={92} fontWeight={700} fill="#fff">$5</text>
              <text x={225} y={52} textAnchor="middle" fontFamily={FONT.sans} fontSize={26} fontWeight={700} letterSpacing={4} fill={C.paper}>BRINKLEY</text>
            </g>
          </g>

          {/* Center $10 badge before split */}
          <g opacity={bOp * Math.max(0, 1 - sp * 1.4)}>
            <text x={960} y={592} textAnchor="middle" fontFamily={FONT.serif} fontSize={78} fontWeight={700} fill={C.ink}>$10</text>
          </g>
          {/* Dashed split line */}
          <line x1={960} y1={310} x2={960} y2={780} stroke={C.red} strokeWidth={4} strokeDasharray="12 10" opacity={sp * 0.85}/>
        </svg>
      </CardDrift>
      <CardLabel text="Illustration · KFKB v. FRC, court record (1930)" pill/>
    </PaperBg>
  );
};

// ---- 7. WaveMap (Real PD EB1911 US Map + animated radio waves/routes) ---
// Milford, KS on us-map-eb1911.jpg (2668x1792) = (1275, 818)
// Del Rio / Villa Acuña on Rio Grande = (1090, 1412)
// Canada border = y ~ 200
export const WaveMap: React.FC<{
  mode: "kansas-off" | "languages" | "keep-voice" | "border" | "border-fade" | "druggists";
  dur: number;
  at1?: number;
  at2?: number;
  at3?: number;
}> = ({mode, dur, at1 = 0.3, at2 = 1.8, at3 = 3.2}) => {
  const f = useCurrentFrame();
  const t = f / FPS;

  if (mode === "druggists") {
    // Scene 31c: 500+ red druggist dots spreading across Midwest from Milford on REAL US map
    const dots: [number, number][] = [
      [1275, 818], [1325, 816], [1235, 845], [1295, 875], [1190, 825], [1255, 760], [1345, 795],
      [1220, 720], [1310, 715], [1380, 835], [1365, 895], [1265, 935], [1205, 920], [1155, 865],
      [1135, 780], [1290, 665], [1375, 735], [1425, 795], [1415, 875], [1335, 965], [1240, 995],
      [1160, 960], [1110, 905], [1085, 815], [1185, 675], [1250, 615], [1340, 625], [1455, 730],
    ];
    const numOp = ap(f, at1, 10);
    return (
      <AbsoluteFill>
        <ImageCamera
          src={US_MAP.src}
          w={US_MAP.w}
          h={US_MAP.h}
          filter="sepia(.16) contrast(1.06) brightness(.88)"
          keys={[
            {at: 0, rect: focus(1275, 825, 1150)},
            {at: dur, rect: focus(1285, 830, 1550)},
          ]}
        >
          {dots.map(([dx, dy], i) => {
            const dt = at1 + (i / dots.length) * 1.3;
            const p = ap(f, dt, 6);
            return (
              <div key={i} style={{
                position: "absolute", left: dx - 9, top: dy - 9, width: 18, height: 18,
                borderRadius: "50%", backgroundColor: C.red, border: "2px solid #fff",
                transform: `scale(${p})`, opacity: p,
              }}/>
            );
          })}
        </ImageCamera>
        <div style={{
          position: "absolute", right: 90, top: 120, backgroundColor: "rgba(12,10,7,0.86)",
          padding: "22px 38px", borderRadius: 6, borderLeft: `8px solid ${C.red}`,
          opacity: numOp, transform: `translateY(${((1 - numOp) * 20).toFixed(1)}px)`,
        }}>
          <div style={{fontFamily: FONT.serif, fontSize: 96, fontWeight: 700, color: C.paper, lineHeight: 1}}>500+</div>
          <div style={{fontFamily: FONT.sans, fontSize: 24, fontWeight: 700, letterSpacing: 4, color: C.paperDim, marginTop: 8}}>
            ASSOCIATED DRUGGISTS
          </div>
        </div>
        <CardLabel text="Illustration · map: Encyclopaedia Britannica (1911)" pill/>
      </AbsoluteFill>
    );
  }

  if (mode === "kansas-off") {
    // Scene 50b (S57): Radio waves pulsing from Milford across Kansas, abruptly switching OFF at `at1`
    const offP = interpolate(t, [at1, at1 + 0.35], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
    const darkP = interpolate(t, [at1, at1 + 0.5], [0.22, 0.72], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
    const tagOp = ap(f, at1, 8);
    return (
      <AbsoluteFill>
        <ImageCamera
          src={US_MAP.src}
          w={US_MAP.w}
          h={US_MAP.h}
          filter="sepia(.18) contrast(1.08)"
          keys={[
            {at: 0, rect: focus(1275, 818, 1280)},
            {at: dur, rect: focus(1275, 818, 1140)},
          ]}
        >
          <svg width={US_MAP.w} height={US_MAP.h} style={{position: "absolute", left: 0, top: 0}}>
            {[0, 1, 2, 3].map((k) => {
              const cyc = ((t * 0.75 + k * 0.25) % 1);
              return (
                <circle
                  key={k}
                  cx={1275}
                  cy={818}
                  r={22 + cyc * 380}
                  fill="none"
                  stroke={C.red}
                  strokeWidth={5}
                  opacity={(1 - cyc) * 0.85 * offP}
                />
              );
            })}
            <circle cx={1275} cy={818} r={14} fill={offP > 0.2 ? C.red : "#555"} stroke="#fff" strokeWidth={3}/>
          </svg>
        </ImageCamera>
        <AbsoluteFill style={{backgroundColor: `rgba(10,8,6,${darkP.toFixed(3)})`}}/>
        <div style={{
          position: "absolute", left: "50%", top: "48%", transform: "translate(-50%, -50%)",
          opacity: tagOp, textAlign: "center",
        }}>
          <div style={{
            display: "inline-block", padding: "14px 36px", border: `4px solid ${C.redOnDark}`,
            backgroundColor: "rgba(12,10,7,0.88)", fontFamily: FONT.sans, fontSize: 44, fontWeight: 700,
            letterSpacing: 8, color: C.redOnDark,
          }}>
            SIGNAL CUT OFF
          </div>
        </div>
        <CardLabel text="Illustration · map: Encyclopaedia Britannica (1911)" pill/>
      </AbsoluteFill>
    );
  }

  if (mode === "languages") {
    // Scene 57 (S64): English, Svenska, Deutsch wave tags from Milford
    const langs = [
      {txt: "ENGLISH", at: at1, x: 1120, y: 310},
      {txt: "SVENSKA", at: at2, x: 520, y: 470},
      {txt: "DEUTSCH", at: at3, x: 1160, y: 630},
    ];
    return (
      <AbsoluteFill>
        <ImageCamera
          src={US_MAP.src}
          w={US_MAP.w}
          h={US_MAP.h}
          filter="sepia(.15) contrast(1.08) brightness(.78)"
          keys={[
            {at: 0, rect: focus(1275, 818, 1240)},
            {at: dur, rect: focus(1275, 818, 1480)},
          ]}
        >
          <svg width={US_MAP.w} height={US_MAP.h} style={{position: "absolute", left: 0, top: 0}}>
            {[0, 1, 2, 3].map((k) => {
              const cyc = ((t * 0.7 + k * 0.25) % 1);
              return <circle key={k} cx={1275} cy={818} r={24 + cyc * 460} fill="none" stroke={C.paper} strokeWidth={4.5} opacity={(1 - cyc) * 0.75}/>;
            })}
            <circle cx={1275} cy={818} r={14} fill={C.red} stroke="#fff" strokeWidth={3}/>
          </svg>
        </ImageCamera>
        {langs.map((lg) => {
          const o = ap(f, lg.at, 8);
          return (
            <div key={lg.txt} style={{
              position: "absolute", left: lg.x, top: lg.y,
              backgroundColor: "rgba(12,10,7,0.88)", borderLeft: `7px solid ${C.red}`,
              padding: "14px 32px", fontFamily: FONT.serif, fontSize: 60, fontWeight: 700,
              letterSpacing: 6, color: C.paper, opacity: o,
              transform: `translateY(${((1 - o) * 20).toFixed(1)}px)`,
            }}>
              {lg.txt}
            </div>
          );
        })}
        <CardLabel text="Illustration · map: Encyclopaedia Britannica (1911)" pill/>
      </AbsoluteFill>
    );
  }

  if (mode === "keep-voice") {
    // Scene 67c (S76): Radio waves across Kansas -> darkens on "turn" -> Thesis "They were voting to keep the voice on."
    const thOp = ap(f, at1, 12);
    const dim = interpolate(t, [at1 - 0.2, at1 + 0.35], [0.28, 0.8], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
    return (
      <AbsoluteFill>
        <ImageCamera
          src={US_MAP.src}
          w={US_MAP.w}
          h={US_MAP.h}
          filter="sepia(.2) contrast(1.06)"
          keys={[
            {at: 0, rect: focus(1275, 818, 1260)},
            {at: dur, rect: focus(1275, 818, 1460)},
          ]}
        >
          <svg width={US_MAP.w} height={US_MAP.h} style={{position: "absolute", left: 0, top: 0}}>
            {[0, 1, 2, 3].map((k) => {
              const cyc = ((t * 0.55 + k * 0.25) % 1);
              return <circle key={k} cx={1275} cy={818} r={24 + cyc * 450} fill="none" stroke={C.paper} strokeWidth={4} opacity={(1 - cyc) * 0.7 * (1 - thOp * 0.85)}/>;
            })}
            <circle cx={1275} cy={818} r={14} fill={C.red} opacity={1 - thOp}/>
          </svg>
        </ImageCamera>
        <AbsoluteFill style={{backgroundColor: `rgba(10,8,6,${dim.toFixed(3)})`}}/>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center", padding: "0 140px"}}>
          <div style={{textAlign: "center", fontFamily: FONT.serif, opacity: thOp, transform: `translateY(${((1 - thOp) * 24).toFixed(1)}px)`}}>
            <div style={{fontSize: 76, fontWeight: 700, color: C.paper, lineHeight: 1.24, textShadow: "0 8px 28px rgba(0,0,0,0.9)"}}>
              They were voting<br/>to keep the voice on.
            </div>
            <div style={{width: 560 * thOp, height: 6, backgroundColor: C.red, margin: "28px auto 0"}}/>
          </div>
        </AbsoluteFill>
        <CardLabel text="Illustration · map: Encyclopaedia Britannica (1911)" pill/>
      </AbsoluteFill>
    );
  }

  if (mode === "border") {
    // Scene 69a (S78a): Route Milford -> Villa Acuña across Rio Grande; keep pin well above captions & no early "Canada" tag (P1-8 fix)
    const regOp = ap(f, at3, 10);
    return (
      <AbsoluteFill>
        <ImageCamera
          src={US_MAP.src}
          w={US_MAP.w}
          h={US_MAP.h}
          filter="sepia(.14) contrast(1.08) brightness(.88)"
          keys={[
            {at: 0, rect: focus(1230, 1020, 1420)},
            {at: Math.max(0.8, at2), rect: focus(1120, 1260, 1340)},
            {at: dur, rect: focus(1160, 1200, 1960)},
          ]}
        >
          <Pin x={1275} y={818} at={0.05} label="Milford, KS" size={32} color={C.ink}/>
          <Route points={[[1275, 818], [1180, 1120], [1090, 1412]]} at={at1} dur={1.4} width={9} color={C.red}/>
          <Pin x={1090} y={1412} at={at2} label="Villa Acuña, MX" size={36} color={C.red}/>
          <svg width={US_MAP.w} height={US_MAP.h} style={{position: "absolute", left: 0, top: 0}}>
            {[0, 1, 2, 3, 4].map((k) => {
              const local = Math.max(0, t - at2);
              if (local <= 0) return null;
              const cyc = ((local * 0.45 + k * 0.2) % 1);
              const r = 30 + cyc * 1320;
              return <circle key={k} cx={1090} cy={1412} r={r} fill="none" stroke={C.red} strokeWidth={5.5} opacity={(1 - cyc) * 0.78}/>;
            })}
          </svg>
        </ImageCamera>
        <div style={{
          position: "absolute", right: 70, top: 96, backgroundColor: "rgba(12,10,7,0.88)",
          padding: "14px 28px", borderLeft: `7px solid ${C.red}`, borderRadius: 4,
          opacity: regOp, transform: `translateY(${((1 - regOp) * 16).toFixed(1)}px)`,
        }}>
          <div style={{fontFamily: FONT.sans, fontSize: 28, fontWeight: 700, letterSpacing: 4, color: C.paper}}>
            BEYOND U.S. REGULATORS
          </div>
        </div>
        <CardLabel text="Illustration · map: Encyclopaedia Britannica (1911)" pill/>
      </AbsoluteFill>
    );
  }

  // mode === "border-fade" (Scene 74, S84): stations bloom sequentially from at1 (giant->pouring), then shut down ending with Ciudad Acuña (XERF) LAST at at2 (1986) (P1-13 & P2-7 fix)
  const stations: {x: number; y: number; onAt: number; offAt: number; label?: string}[] = [
    {x: 1090, y: 1412, onAt: Math.max(0.1, at1 - 0.5), offAt: at2},       // Ciudad Acuña / XERF (LAST to shut down, 1986!)
    {x: 820,  y: 1235, onAt: at1 + 0.15, offAt: at2 - 2.1},               // Ciudad Juárez / El Paso (accurate coord!)
    {x: 1102, y: 1452, onAt: at1 + 0.75, offAt: at2 - 1.4},               // Piedras Negras / Eagle Pass
    {x: 1148, y: 1522, onAt: at1 + 1.35, offAt: at2 - 0.8},               // Nuevo Laredo / Laredo
    {x: 1198, y: 1575, onAt: at1 + 1.95, offAt: at2 - 0.35},              // Reynosa / Rio Grande Valley
  ];
  return (
    <AbsoluteFill>
      <ImageCamera
        src={US_MAP.src}
        w={US_MAP.w}
        h={US_MAP.h}
        filter="sepia(.2) contrast(1.08) brightness(.74)"
        keys={[
          {at: 0, rect: focus(1090, 1260, 1740)},
          {at: dur, rect: focus(1070, 1340, 1460)},
        ]}
      >
        <svg width={US_MAP.w} height={US_MAP.h} style={{position: "absolute", left: 0, top: 0}}>
          {stations.map((st, idx) => {
            const onP = interpolate(t, [st.onAt, st.onAt + 0.35], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
            const alive = interpolate(t, [st.offAt, st.offAt + 0.45], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
            const strength = onP * alive;
            const cyc = ((t * 0.55 + idx * 0.19) % 1);
            if (onP <= 0.01) return null;
            return (
              <g key={idx}>
                <circle cx={st.x} cy={st.y} r={20 + cyc * 460} fill="none" stroke={C.redOnDark} strokeWidth={4.5} opacity={(1 - cyc) * 0.76 * strength}/>
                <circle cx={st.x} cy={st.y} r={14 * (0.6 + 0.4 * onP)} fill={alive > 0.2 ? C.red : "#555"} stroke="#fff" strokeWidth={2.5} opacity={(0.35 + 0.65 * alive) * onP}/>
              </g>
            );
          })}
        </svg>
      </ImageCamera>
      <DateTag text="1986" at={at2} size="lg" hideBeforeAt/>
      <CardLabel text="Illustration · map: Encyclopaedia Britannica (1911)" pill/>
    </AbsoluteFill>
  );
};

// ---- 8. BedroomMicCard (Scene 56b, S63) --------------------------------
export const BedroomMicCard: React.FC<{dur: number; officeAt: number; bedAt: number}> = ({dur, officeAt, bedAt}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const oS = f < officeAt * FPS ? 0 : spring({frame: f - officeAt * FPS, fps, config: {damping: 14, stiffness: 130}});
  const bS = f < bedAt * FPS ? 0 : spring({frame: f - bedAt * FPS, fps, config: {damping: 14, stiffness: 130}});
  const MicIcon = ({x, y, s}: {x: number; y: number; s: number}) => (
    <g transform={`translate(${x}, ${(y - (1 - s) * 180).toFixed(1)})`} opacity={s}>
      <circle cx={0} cy={-40} r={42} fill={C.paperCard} stroke={C.red} strokeWidth={6}/>
      <line x1={-24} y1={-40} x2={24} y2={-40} stroke={C.ink} strokeWidth={3}/>
      <line x1={-20} y1={-54} x2={20} y2={-54} stroke={C.ink} strokeWidth={2.5}/>
      <line x1={-20} y1={-26} x2={20} y2={-26} stroke={C.ink} strokeWidth={2.5}/>
      <line x1={0} y1={2} x2={0} y2={70} stroke={C.ink} strokeWidth={6}/>
      <rect x={-34} y={68} width={68} height={12} rx={3} fill={C.ink}/>
    </g>
  );
  return (
    <PaperBg>
      <CardDrift dur={dur} to={1.04}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Vertical divider */}
          <line x1={960} y1={170} x2={960} y2={860} stroke={C.muted} strokeWidth={2} strokeDasharray="10 10" opacity={0.5}/>

          {/* Left: Governor's Office */}
          <g opacity={Math.max(0.2, oS)}>
            <text x={500} y={240} textAnchor="middle" fontFamily={FONT.serif} fontSize={48} fontWeight={700} fill={C.ink}>
              Governor&apos;s Office
            </text>
            {/* Desk silhouette */}
            <rect x={260} y={590} width={480} height={26} rx={3} fill={C.ink}/>
            <rect x={285} y={616} width={110} height={160} fill="#44382b"/>
            <rect x={605} y={616} width={110} height={160} fill="#44382b"/>
            <MicIcon x={500} y={510} s={oS}/>
          </g>

          {/* Right: Governor's Bedroom */}
          <g opacity={Math.max(0.15, bS)}>
            <text x={1420} y={240} textAnchor="middle" fontFamily={FONT.serif} fontSize={48} fontWeight={700} fill={C.red}>
              Governor&apos;s Bedroom
            </text>
            {/* Vintage iron bedstead */}
            <rect x={1150} y={610} width={520} height={85} rx={10} fill="#d7c7a7" stroke={C.ink} strokeWidth={5}/>
            <rect x={1175} y={565} width={125} height={50} rx={18} fill="#f7f1e2" stroke={C.ink} strokeWidth={4}/>
            <line x1={1150} y1={470} x2={1150} y2={775} stroke={C.ink} strokeWidth={10} strokeLinecap="round"/>
            <line x1={1670} y1={540} x2={1670} y2={775} stroke={C.ink} strokeWidth={10} strokeLinecap="round"/>
            <circle cx={1150} cy={465} r={12} fill={C.ink}/>
            <circle cx={1670} cy={535} r={12} fill={C.ink}/>
            <MicIcon x={1460} y={520} s={bS}/>
          </g>
        </svg>
      </CardDrift>
      <CardLabel text="Illustration · campaign promise (NYT, Nov. 2, 1930)" pill/>
    </PaperBg>
  );
};

// ---- 9. WriteInPractice (Scene 59a, S66) -------------------------------
export const WriteInPractice: React.FC<{dur: number; startAt: number; rowAts?: number[]}> = ({dur, startAt, rowAts}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const rows = [0, 1, 2, 3];
  return (
    <AbsoluteFill>
      <Desk kind="wood"/>
      <CardDrift dur={dur} to={1.05}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div style={{
            width: 1320, height: 760, backgroundColor: C.paperCard, padding: "60px 90px",
            boxShadow: "0 26px 64px rgba(0,0,0,0.6)", border: `3px solid ${C.ink}`,
            transform: "rotate(-0.8deg)",
          }}>
            <div style={{fontFamily: FONT.sans, fontSize: 24, fontWeight: 700, letterSpacing: 6, color: C.red, marginBottom: 24}}>
              WRITE-IN PRACTICE SHEET
            </div>
            {rows.map((r) => {
              const rStart = rowAts?.[r] ?? (startAt + r * 0.55);
              const rDur = rowAts ? 1.05 : 0.7;
              const p = EASE(interpolate(t - rStart, [0, rDur], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
              return (
                <div key={r} style={{
                  borderBottom: `2.5px solid rgba(22,18,13,0.45)`, height: 132,
                  display: "flex", alignItems: "flex-end", paddingBottom: 14, overflow: "hidden",
                }}>
                  <div style={{
                    fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 72, color: "#26211b",
                    letterSpacing: 3, whiteSpace: "nowrap", clipPath: `inset(0 ${((1 - p) * 100).toFixed(1)}% 0 0)`,
                  }}>
                    J. R. Brinkley &nbsp;&nbsp;&nbsp; J. R. Brinkley
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </CardDrift>
      <CardLabel text="Illustration" pill/>
    </AbsoluteFill>
  );
};

// ---- 10. WriteInRuled (Scene 60b, S67) ---------------------------------
export const WriteInRuled: React.FC<{dur: number; acceptAt: number; crossAt: number}> = ({dur, acceptAt, crossAt}) => {
  const f = useCurrentFrame();
  const accOp = ap(f, acceptAt, 8);
  const bad = ["Dr. Brinkley", "John Brinkley", "J. R. Brinkly", "Brinkley"];
  return (
    <AbsoluteFill>
      <Desk kind="wood"/>
      <CardDrift dur={dur} to={1.04}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div style={{
            width: 1260, backgroundColor: C.paperCard, padding: "54px 86px",
            boxShadow: "0 26px 64px rgba(0,0,0,0.65)", border: `4px solid ${C.ink}`,
          }}>
            <div style={{fontFamily: FONT.sans, fontSize: 24, fontWeight: 700, letterSpacing: 5, color: C.muted, marginBottom: 26}}>
              AS HISTORIANS TELL IT · ONE SPELLING ONLY
            </div>
            {/* Accepted row */}
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "20px 28px", backgroundColor: "rgba(246,216,74,0.42)", border: `3px solid ${C.ink}`,
              marginBottom: 26, opacity: accOp,
            }}>
              <span style={{fontFamily: FONT.serif, fontStyle: "italic", fontSize: 68, fontWeight: 700, color: C.ink}}>
                J. R. Brinkley
              </span>
              <span style={{fontFamily: FONT.sans, fontSize: 28, fontWeight: 700, letterSpacing: 4, color: "#1d5c2e", border: "3px solid #1d5c2e", padding: "6px 18px"}}>
                COUNTS
              </span>
            </div>
            {/* Struck-through variants */}
            <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20}}>
              {bad.map((txt, i) => {
                const p = ap(f, crossAt + i * 0.16, 7);
                return (
                  <div key={txt} style={{
                    position: "relative", padding: "18px 24px", border: "2px solid rgba(22,18,13,0.3)",
                    backgroundColor: "rgba(22,18,13,0.04)",
                  }}>
                    <span style={{fontFamily: FONT.serif, fontStyle: "italic", fontSize: 48, color: C.muted}}>{txt}</span>
                    <div style={{
                      position: "absolute", left: 16, top: "50%", width: `${(p * 88).toFixed(1)}%`,
                      height: 7, backgroundColor: C.red, transform: "translateY(-50%) rotate(-1.5deg)",
                    }}/>
                  </div>
                );
              })}
            </div>
          </div>
        </AbsoluteFill>
      </CardDrift>
      <CardLabel text="Illustration" pill/>
    </AbsoluteFill>
  );
};

// ---- 11. ElectionCalendar (Scene 61b, S68 — Nov 1, 1930 = SAT, Nov 4 = TUE, Nov 17 = MON — P0-1 fix) ---
export const ElectionCalendar: React.FC<{dur: number; startAt: number; endAt: number}> = ({dur, startAt, endAt}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const dayP = interpolate(t, [startAt, endAt], [4, 17], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const curDay = Math.round(dayP);
  // Real Nov 1930 calendar: Nov 1 was Saturday -> 6 leading blanks, 4 rows covering 1..22
  const cells: (number | null)[] = [
    null, null, null, null, null, null, 1,
    ...Array.from({length: 21}, (_, i) => i + 2),
  ];

  return (
    <AbsoluteFill>
      <Desk kind="wood"/>
      <CardDrift dur={dur} to={1.04}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center", paddingBottom: 92}}>
          <div style={{
            width: 1160, backgroundColor: C.paperCard, border: `4px solid ${C.ink}`,
            boxShadow: "0 28px 64px rgba(0,0,0,0.65)", overflow: "hidden",
          }}>
            <div style={{backgroundColor: C.red, color: "#fff", padding: "18px 40px", display: "flex", justifyContent: "space-between", alignItems: "baseline"}}>
              <span style={{fontFamily: FONT.serif, fontSize: 50, fontWeight: 700, letterSpacing: 6}}>NOVEMBER 1930</span>
              <span style={{fontFamily: FONT.sans, fontSize: 24, fontWeight: 700, letterSpacing: 4}}>COUNTING THE VOTES</span>
            </div>
            <div style={{display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 9, padding: "22px 34px 28px"}}>
              {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d) => (
                <div key={d} style={{textAlign: "center", fontFamily: FONT.sans, fontSize: 19, fontWeight: 700, color: C.muted, paddingBottom: 6}}>{d}</div>
              ))}
              {cells.map((d, idx) => {
                if (d === null) {
                  return <div key={`b-${idx}`} style={{height: 94, border: "1.5px solid rgba(22,18,13,0.1)", backgroundColor: "rgba(22,18,13,0.03)"}}/>;
                }
                const isStart = d === 4;
                const isEnd = d === 17 && curDay >= 17;
                const inSpan = d >= 4 && d <= curDay;
                return (
                  <div key={d} style={{
                    height: 94, border: `2px solid ${isStart || isEnd ? C.red : "rgba(22,18,13,0.22)"}`,
                    backgroundColor: isEnd ? C.red : (isStart ? "rgba(194,59,46,0.18)" : (inSpan ? "rgba(246,216,74,0.34)" : "transparent")),
                    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                    fontFamily: FONT.serif,
                  }}>
                    <div style={{fontSize: 40, fontWeight: 700, color: isEnd ? "#fff" : C.ink, lineHeight: 1.05}}>{d}</div>
                    {isStart ? <div style={{fontFamily: FONT.sans, fontSize: 12, fontWeight: 700, color: C.red, letterSpacing: 1, marginTop: 2}}>ELECTION</div> : null}
                    {isEnd ? <div style={{fontFamily: FONT.sans, fontSize: 12, fontWeight: 700, color: "#fff", letterSpacing: 1, marginTop: 2}}>FINAL</div> : null}
                  </div>
                );
              })}
            </div>
          </div>
        </AbsoluteFill>
      </CardDrift>
      <CardLabel text="Illustration" pill/>
    </AbsoluteFill>
  );
};

// ---- 12. VoteChart (Scenes 62b, 63, 65 — NEVER exact count for Brinkley!) ----
// Zero-based axis (0..250,000). Brinkley strictly shows "180,000+" per T-EN40 & fact-check.
export const VoteChart: React.FC<{
  stage: "top2" | "with-brinkley" | "spoiled-drop";
  dur: number;
  at1: number;
  at2: number;
  at3?: number;
}> = ({stage, dur, at1, at2, at3 = at2 + 1.0}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const MAX_V = 250000;
  const chartTop = 264;
  const chartBot = 768;
  const chartH = chartBot - chartTop;
  const yFor = (v: number) => chartBot - (v / MAX_V) * chartH;

  const wP = stage === "top2" ? ap(f, at1, 20) : 1;
  const hP = stage === "top2" ? ap(f, at2, 20) : 1;
  const bP = stage === "with-brinkley" ? ap(f, at1, 22) : (stage === "spoiled-drop" ? 1 : 0);
  const brinLblOp = stage === "with-brinkley" ? ap(f, at1, 8) : (stage === "spoiled-drop" ? 1 : 0);
  const gapOp = stage === "with-brinkley" ? ap(f, at2, 12) : (stage === "spoiled-drop" ? 1 : 0);
  const dropLocal = f - at1 * FPS;
  const dropS = stage === "spoiled-drop" && dropLocal >= 0
    ? spring({frame: dropLocal, fps, config: {damping: 13, stiffness: 120}})
    : 0;
  const exceedOp = stage === "spoiled-drop" ? ap(f, at2, 10) : 0;

  // Bar heights (Woodring 217,171; Haucke 216,920; Brinkley plotted at 183,278 baseline labelled strictly "180,000+")
  const woodH = (217171 / MAX_V) * chartH * wP;
  const haukH = (216920 / MAX_V) * chartH * hP;
  const brinH = (183300 / MAX_V) * chartH * bP;
  const spoiledLowH = (35000 / MAX_V) * chartH; // +35,000 low end -> 218,300 > 217,171!
  const spoiledHighH = (50000 / MAX_V) * chartH; // +50,000 high end -> 233,300!

  const woodTopY = yFor(217171);
  const brinTopY = chartBot - brinH;

  return (
    <PaperBg>
      <CardDrift dur={dur} to={1.03} origin="55% 48%">
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <defs>
            <pattern id="redHatch" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width={14} height={14} fill="rgba(194,59,46,0.22)"/>
              <line x1={0} y1={0} x2={0} y2={14} stroke={C.red} strokeWidth={5}/>
            </pattern>
          </defs>

          <text x={960} y={146} textAnchor="middle" fontFamily={FONT.serif} fontSize={52} fontWeight={700} fill={C.ink}>
            Kansas Governor&apos;s Race — November 1930
          </text>
          {stage === "spoiled-drop" ? (
            <text x={960} y={188} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={24} fill={C.muted}>
              Official count, 1930 · Spoiled-ballot estimate: The New York Times, Nov. 16, 1930
            </text>
          ) : stage === "top2" ? (
            <text x={960} y={188} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={24} fill={C.muted}>
              Official count, 1930
            </text>
          ) : (
            <>
              <text x={960} y={188} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={24} fill={C.muted} opacity={1 - brinLblOp}>
                Official count, 1930
              </text>
              <text x={960} y={188} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={24} fill={C.muted} opacity={brinLblOp}>
                Official count, 1930 · Brinkley write-in total reported above 180,000
              </text>
            </>
          )}

          {/* Zero-based Y-axis & grid ticks */}
          {[0, 50000, 100000, 150000, 200000, 250000].map((v) => {
            const yy = yFor(v);
            return (
              <g key={v}>
                <line x1={230} y1={yy} x2={1520} y2={yy} stroke={v === 0 ? C.ink : C.muted} strokeWidth={v === 0 ? 4 : 1.5} opacity={v === 0 ? 1 : 0.35}/>
                <text x={210} y={yy + 9} textAnchor="end" fontFamily={FONT.sans} fontSize={24} fill={C.muted}>
                  {v === 0 ? "0" : `${v / 1000}k`}
                </text>
              </g>
            );
          })}

          {/* Bar 1: Harry Woodring (Democrat) */}
          <rect x={310} y={chartBot - woodH} width={240} height={woodH} fill="#2f4a66" stroke={C.ink} strokeWidth={3}/>
          <text x={430} y={chartBot + 48} textAnchor="middle" fontFamily={FONT.serif} fontSize={35} fontWeight={700} fill={C.ink}>Harry Woodring</text>
          <text x={430} y={chartBot + 82} textAnchor="middle" fontFamily={FONT.sans} fontSize={22} letterSpacing={3} fill={C.muted}>DEMOCRAT</text>
          {wP > 0.2 ? (
            <text x={430} y={chartBot - woodH - 18} textAnchor="middle" fontFamily={FONT.serif} fontSize={38} fontWeight={700} fill={C.ink}>
              {Math.round(217171 * wP).toLocaleString("en-US")}
            </text>
          ) : null}

          {/* Bar 2: Frank Haucke (Republican) */}
          <rect x={670} y={chartBot - haukH} width={240} height={haukH} fill="#5c5347" stroke={C.ink} strokeWidth={3}/>
          <text x={790} y={chartBot + 48} textAnchor="middle" fontFamily={FONT.serif} fontSize={35} fontWeight={700} fill={C.ink}>Frank Haucke</text>
          <text x={790} y={chartBot + 82} textAnchor="middle" fontFamily={FONT.sans} fontSize={22} letterSpacing={3} fill={C.muted}>REPUBLICAN</text>
          {hP > 0.2 ? (
            <text x={790} y={chartBot - haukH - 18} textAnchor="middle" fontFamily={FONT.serif} fontSize={38} fontWeight={700} fill={C.ink}>
              {Math.round(216920 * hP).toLocaleString("en-US")}
            </text>
          ) : null}

          {/* Bar 3: J. R. Brinkley (Write-in — strictly "180,000+", label appears ONLY at at1 per P1-12) */}
          {stage !== "top2" ? (
            <g>
              <rect x={1030} y={brinTopY} width={240} height={brinH} fill={C.red} stroke={C.ink} strokeWidth={3}/>
              <g opacity={brinLblOp}>
                <text x={1150} y={chartBot + 48} textAnchor="middle" fontFamily={FONT.serif} fontSize={35} fontWeight={700} fill={C.red}>J. R. Brinkley</text>
                <text x={1150} y={chartBot + 82} textAnchor="middle" fontFamily={FONT.sans} fontSize={22} letterSpacing={3} fill={C.red}>WRITE-IN ONLY</text>
              </g>
              {bP > 0.2 ? (
                <text x={1150} y={stage === "spoiled-drop" ? brinTopY + 56 : brinTopY - 18} textAnchor="middle" fontFamily={FONT.serif} fontSize={40} fontWeight={700} fill={stage === "spoiled-drop" ? "#fff" : C.red}>
                  180,000+
                </text>
              ) : null}

              {/* Winning threshold dashed line from Woodring */}
              <line x1={550} y1={woodTopY} x2={1460} y2={woodTopY} stroke={C.red} strokeWidth={3.5} strokeDasharray="10 8" opacity={gapOp}/>

              {/* Gap bracket in stage "with-brinkley" */}
              {stage === "with-brinkley" ? (
                <g opacity={gapOp}>
                  <line x1={1310} y1={woodTopY} x2={1310} y2={brinTopY} stroke={C.red} strokeWidth={4}/>
                  <line x1={1298} y1={woodTopY} x2={1322} y2={woodTopY} stroke={C.red} strokeWidth={4}/>
                  <line x1={1298} y1={brinTopY} x2={1322} y2={brinTopY} stroke={C.red} strokeWidth={4}/>
                  <rect x={1336} y={(woodTopY + brinTopY) / 2 - 36} width={310} height={74} rx={4} fill={C.ink}/>
                  <text x={1491} y={(woodTopY + brinTopY) / 2 - 4} textAnchor="middle" fontFamily={FONT.sans} fontSize={22} fontWeight={700} letterSpacing={2} fill={C.paper}>
                    GAP: UNDER
                  </text>
                  <text x={1491} y={(woodTopY + brinTopY) / 2 + 26} textAnchor="middle" fontFamily={FONT.serif} fontSize={28} fontWeight={700} fill={C.redOnDark}>
                    34,000 VOTES
                  </text>
                </g>
              ) : null}

              {/* Falling spoiled-ballots estimate block in stage "spoiled-drop" */}
              {stage === "spoiled-drop" && dropS > 0.01 ? (
                <g transform={`translate(0, ${(-(1 - dropS) * 260).toFixed(1)})`}>
                  {/* High-end translucent range (up to +50,000) */}
                  <rect x={1030} y={brinTopY - spoiledHighH} width={240} height={spoiledHighH} fill="url(#redHatch)" stroke={C.red} strokeWidth={3} strokeDasharray="8 5"/>
                  {/* Low-end solid band (+35,000 — STILL ABOVE WOODRING'S LINE!) */}
                  <rect x={1030} y={brinTopY - spoiledLowH} width={240} height={spoiledLowH} fill="rgba(194,59,46,0.52)" stroke={C.red} strokeWidth={4}/>
                  {/* Callout right */}
                  <g opacity={exceedOp}>
                    <rect x={1310} y={brinTopY - spoiledHighH - 6} width={390} height={118} rx={5} fill={C.ink} stroke={C.red} strokeWidth={3}/>
                    <text x={1505} y={brinTopY - spoiledHighH + 34} textAnchor="middle" fontFamily={FONT.serif} fontSize={34} fontWeight={700} fill={C.paper}>
                      +35,000–50,000
                    </text>
                    <text x={1505} y={brinTopY - spoiledHighH + 68} textAnchor="middle" fontFamily={FONT.sans} fontSize={21} fontWeight={700} letterSpacing={2} fill={C.redOnDark}>
                      SPOILED (ESTIMATE)
                    </text>
                    <text x={1505} y={brinTopY - spoiledHighH + 98} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={21} fill={C.paperDim}>
                      Low end exceeds 34k gap
                    </text>
                  </g>
                </g>
              ) : null}
            </g>
          ) : null}

        </svg>
      </CardDrift>
      <CardLabel text={stage === "spoiled-drop" ? "Illustration · NYT estimate, Nov. 16, 1930" : "Illustration"} pill/>
    </PaperBg>
  );
};

// ---- 13. Landon & 1932/1934 Losses (Scene 70, S79) ---------------------
// Verified LoC Harris & Ewing photo (1936, Gov. Alf Landon by console radio at Kansas State Capitol Library).
export const LandonLossesScene: React.FC<{dur: number; twiceAt: number; lostAt: number}> = ({dur, twiceAt, lostAt}) => {
  const f = useCurrentFrame();
  const r1 = ap(f, twiceAt, 8);
  const r2 = ap(f, lostAt, 8);
  return (
    <AbsoluteFill>
      <Desk kind="wood"/>
      <CardDrift dur={dur} to={1.04} origin="48% 50%">
        <div style={{
          position: "absolute", left: 165, top: 215, width: 760,
          backgroundColor: C.paperCard, padding: "22px 22px 32px",
          boxShadow: "0 24px 60px rgba(0,0,0,0.62)", transform: "rotate(-2.0deg)",
        }}>
          <div style={{width: 716, height: 530, overflow: "hidden", backgroundColor: "#14110e"}}>
            <Img
              src={raw("people/alf-landon-1936-loc.jpg")}
              style={{
                width: "100%", height: "100%", objectFit: "cover", objectPosition: "54% 46%",
                transform: "scale(1.12)", filter: "contrast(1.08)",
              }}
            />
          </div>
          <div style={{fontFamily: FONT.serif, fontStyle: "italic", fontSize: 28, color: C.ink, textAlign: "center", marginTop: 14}}>
            Alf Landon, Kansas Governor (1936)
          </div>
        </div>
        <div style={{
          position: "absolute", left: 1030, top: 285, width: 730,
          backgroundColor: C.paperCard, border: `4px solid ${C.ink}`, padding: "40px 48px",
          boxShadow: "0 24px 60px rgba(0,0,0,0.55)",
        }}>
          <div style={{fontFamily: FONT.sans, fontSize: 22, fontWeight: 700, letterSpacing: 5, color: C.muted, marginBottom: 24}}>
            LATER KANSAS CAMPAIGNS
          </div>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0", borderBottom: `2px solid rgba(22,18,13,0.22)`, opacity: r1}}>
            <span style={{fontFamily: FONT.serif, fontSize: 56, fontWeight: 700, color: C.ink}}>1932</span>
            <span style={{fontFamily: FONT.serif, fontSize: 42, fontWeight: 700, color: C.red, border: `4px solid ${C.red}`, padding: "4px 20px", transform: "rotate(-4deg)"}}>LOST</span>
          </div>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0", opacity: r2}}>
            <span style={{fontFamily: FONT.serif, fontSize: 56, fontWeight: 700, color: C.ink}}>1934</span>
            <span style={{fontFamily: FONT.serif, fontSize: 42, fontWeight: 700, color: C.red, border: `4px solid ${C.red}`, padding: "4px 20px", transform: "rotate(3deg)"}}>LOST</span>
          </div>
        </div>
      </CardDrift>
      <SourceTag text="Gov. Alf Landon, 1936 · Harris & Ewing / Library of Congress (chart: Illustration)"/>
    </AbsoluteFill>
  );
};

// ---- 14. Sworn Statements Stack (Scene 46, S51 — P1-6 fixed!) ----------
export const SwornStackScene: React.FC<{
  dur: number;
  happyAt: number;
  halfAt: number;
  refusedAt: number;
  fiveAt: number;
}> = ({dur, happyAt, halfAt, refusedAt, fiveAt}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tSec = f / FPS;
  const countP = ap(f, fiveAt, 20);
  const numOp = ap(f, fiveAt, 8);
  const refOp = ap(f, refusedAt, 10);
  const scrimP = EASE(interpolate(tSec, [refusedAt - 0.55, refusedAt + 0.1], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  const sheets = Array.from({length: 10}, (_, i) => i);

  return (
    <AbsoluteFill style={{overflow: "hidden"}}>
      <ImageCamera
        src={raw("newspapers/nyt-1930-11-02-goat-glands-campaign.jpg")}
        w={1661}
        h={2145}
        filter={`sepia(.16) contrast(1.08) brightness(${(0.96 - 0.14 * scrimP).toFixed(3)})`}
        keys={[
          {at: 0, rect: focus(145, 1345, 440)},
          {at: halfAt + 1.0, rect: focus(145, 1365, 430)},
          {at: refusedAt, rect: focus(195, 1435, 520)},
          {at: dur, rect: focus(205, 1455, 490)},
        ]}
      >
        <Highlight rect={[85, 1338, 92, 9]} at={happyAt} dur={0.45}/>
        <Highlight rect={[62, 1328, 104, 9]} at={halfAt} dur={0.5}/>
      </ImageCamera>
      <AbsoluteFill style={{background: `linear-gradient(90deg, rgba(12,10,7,${(0.08 + 0.24 * scrimP).toFixed(3)}) 0%, rgba(12,10,7,${(0.88 * scrimP).toFixed(3)}) 54%, rgba(12,10,7,${(0.92 * scrimP).toFixed(3)}) 100%)`}}/>
      {/* Animated stack of white affidavits rising on the right */}
      <div style={{position: "absolute", right: 110, top: 140, width: 700, textAlign: "center"}}>
        <div style={{
          fontFamily: FONT.sans, fontSize: 26, fontWeight: 700, letterSpacing: 5, color: C.paperDim,
          marginBottom: 20, opacity: refOp,
        }}>
          MEDICAL BOARD REFUSED MORE WITNESSES
        </div>
        <div style={{position: "relative", height: 220, margin: "10px auto 52px", width: 420}}>
          {sheets.map((i) => {
            const stAt = fiveAt + i * 0.08;
            const local = f - stAt * FPS;
            const s = local < 0 ? 0 : spring({frame: local, fps, config: {damping: 16, stiffness: 150}});
            return (
              <div key={i} style={{
                position: "absolute", left: 30 + (i % 3 - 1) * 8, bottom: i * 16, width: 360, height: 64,
                backgroundColor: C.paperCard, border: `2px solid ${C.ink}`,
                boxShadow: "0 6px 14px rgba(0,0,0,0.45)",
                opacity: s, transform: `translateY(${((1 - s) * -80).toFixed(1)}px) rotate(${(i % 2 ? 1.2 : -1.2)}deg)`,
              }}/>
            );
          })}
        </div>
        <div style={{fontFamily: FONT.serif, fontSize: 144, fontWeight: 700, color: C.paper, lineHeight: 1, opacity: numOp}}>
          {Math.round(500 * countP)}
        </div>
        <div style={{fontFamily: FONT.sans, fontSize: 30, fontWeight: 700, letterSpacing: 6, color: C.redOnDark, marginTop: 10, opacity: numOp}}>
          SWORN STATEMENTS
        </div>
      </div>
      <SourceTag text="The New York Times, Nov. 2, 1930 · stack: Illustration"/>
    </AbsoluteFill>
  );
};

// ---- 15. CostLedgerScene (Scene 72, S81–S82 — P0-2 & P1-9 fixed!) ------
export const CostLedgerScene: React.FC<{
  dur: number;
  costAt: number;
  countedAt: number;
  suedAt: number;
  dozenAt: number;
  diedAt: number;
  trustedAt: number;
}> = ({dur, costAt, countedAt, suedAt, dozenAt, diedAt, trustedAt}) => {
  const f = useCurrentFrame();
  const headOp = ap(f, costAt, 12);
  const ruleP = ap(f, countedAt, 14);
  const rows = [
    {label: "SUED, 1930–1941", at: suedAt},
    {label: "MORE THAN A DOZEN TIMES", at: dozenAt},
    {label: "OVER PATIENTS WHO HAD DIED", at: diedAt},
  ];
  const trustOp = ap(f, trustedAt, 14);
  return (
    <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 45%, #27221c 0%, #17130f 100%)", fontFamily: FONT.serif, overflow: "hidden"}}>
      <CardDrift dur={dur} to={1.04} origin="50% 50%">
        <Img
          src={raw("brinkley/brinkley-hospital-milford.jpg")}
          style={{width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) blur(14px) brightness(.26) contrast(1.08)"}}
        />
      </CardDrift>
      <CardDrift dur={dur} to={1.03} origin="50% 50%">
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center", padding: "0 160px 64px"}}>
          <div style={{width: 1440}}>
            <div style={{
              fontFamily: FONT.sans, fontSize: 32, fontWeight: 700, letterSpacing: 8, color: C.paper,
              marginBottom: 16, opacity: headOp,
            }}>
              THE COST
            </div>
            <div style={{width: `${(ruleP * 100).toFixed(1)}%`, height: 3, backgroundColor: "rgba(239,230,210,0.55)", marginBottom: 18}}/>
            {rows.map((r, i) => {
              const o = ap(f, r.at, 12);
              return (
                <div key={i} style={{
                  borderBottom: "1.5px solid rgba(239,230,210,0.32)",
                  padding: "22px 6px",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  opacity: o, transform: `translateY(${((1 - o) * 14).toFixed(1)}px)`,
                }}>
                  <span style={{fontFamily: FONT.serif, fontSize: 48, fontWeight: 700, letterSpacing: 2, color: i === 2 ? "#ffffff" : "#f5efe2"}}>
                    {r.label}
                  </span>
                  <div style={{width: 150 * o, height: 3, backgroundColor: i === 2 ? C.redOnDark : "rgba(239,230,210,0.45)"}}/>
                </div>
              );
            })}
            <div style={{
              marginTop: 48, textAlign: "center", fontFamily: FONT.serif, fontStyle: "italic",
              fontSize: 64, color: "#fff", opacity: trustOp,
              transform: `translateY(${((1 - trustOp) * 16).toFixed(1)}px)`,
            }}>
              They&apos;d trusted the voice, too.
            </div>
          </div>
        </AbsoluteFill>
      </CardDrift>
      <CardLabel text="Illustration · per later biographies" pill/>
    </AbsoluteFill>
  );
};
