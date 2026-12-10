// WriteIn: archival 1930 ballot + wooden graphite pencil writing natural multi-stroke handwriting.
// Every letter is authored as real pen-stroke trajectories (not a machine font clipped left-to-right),
// with the pencil tip physically tracing each stroke and lifting between strokes.
import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {C, EASE, FONT, FPS} from "./theme";
import {CardDrift, CardLabel} from "./cards";
import {Desk} from "./desk";
import {Stamp} from "./marks";

type Pt = [number, number];
type GlyphDef = {w: number; strokes: Pt[][]};

// Hand-crafted natural handwriting strokes in baseline coordinates:
// y = 0 is the ruled baseline, x-height ~ -34, cap height ~ -66, descender ~ +24.
// Slight organic rightward slant (~8-10 deg) mimics real 1930 cursive/print-cursive pencil writing.
const GLYPHS: Record<string, GlyphDef> = {
  J: {
    w: 50,
    strokes: [
      [[18, -64], [32, -66], [44, -65]],
      [[35, -65], [31, -40], [27, -14], [22, 6], [13, 14], [4, 10], [2, 1]],
    ],
  },
  R: {
    w: 56,
    strokes: [
      [[12, -64], [9, -34], [6, -1]],
      [[12, -63], [28, -65], [40, -59], [42, -48], [34, -38], [16, -34], [10, -34]],
      [[22, -34], [32, -20], [42, -5], [49, 0]],
    ],
  },
  B: {
    w: 56,
    strokes: [
      [[13, -64], [10, -32], [7, -1]],
      [[13, -63], [30, -65], [41, -58], [41, -47], [30, -37], [13, -34], [33, -33], [45, -24], [45, -10], [34, -1], [15, 0], [7, -1]],
    ],
  },
  r: {
    w: 32,
    strokes: [
      [[8, -32], [6, -16], [5, -1], [8, -19], [14, -30], [23, -33], [29, -29]],
    ],
  },
  i: {
    w: 22,
    strokes: [
      [[12, -32], [10, -14], [10, -2], [15, -1]],
      [[14, -46], [15, -44]], // dot
    ],
  },
  n: {
    w: 44,
    strokes: [
      [[8, -32], [6, -15], [5, -1], [9, -21], [17, -31], [27, -32], [33, -24], [33, -8], [36, -1], [41, -2]],
    ],
  },
  k: {
    w: 42,
    strokes: [
      [[13, -66], [9, -34], [6, -1]],
      [[34, -34], [21, -23], [11, -16], [22, -11], [32, -2], [38, -1]],
    ],
  },
  l: {
    w: 24,
    strokes: [
      [[6, -18], [13, -44], [17, -64], [13, -66], [10, -48], [8, -18], [9, -2], [16, 0], [21, -3]],
    ],
  },
  e: {
    w: 38,
    strokes: [
      [[8, -16], [22, -18], [32, -23], [30, -31], [21, -34], [11, -29], [6, -17], [9, -5], [19, 0], [32, -3]],
    ],
  },
  y: {
    w: 44,
    strokes: [
      [[8, -32], [7, -14], [12, -2], [21, -2], [29, -14], [34, -31], [30, -4], [24, 15], [14, 24], [4, 21], [5, 11], [17, 4], [36, -3]],
    ],
  },
  ".": {
    w: 18,
    strokes: [
      [[7, -5], [9, -2], [7, -1], [6, -4]],
    ],
  },
  " ": {
    w: 22,
    strokes: [],
  },
  X: {
    w: 48,
    strokes: [
      [[6, -44], [22, -23], [40, -2]],
      [[41, -45], [23, -23], [5, -1]],
    ],
  },
};

type CompiledStroke = {
  pts: Pt[];
  cumLen: number[];
  totalLen: number;
  d: string;
};

/** Smooth SVG path through polyline points using quadratic midpoints (organic hand stroke). */
const ptsToSmoothPath = (pts: Pt[]): string => {
  if (pts.length === 0) return "";
  if (pts.length === 1) return `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)} L ${(pts[0][0] + 0.5).toFixed(1)} ${pts[0][1].toFixed(1)}`;
  if (pts.length === 2) return `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)} L ${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)}`;
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += ` Q ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}, ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
  return d;
};

/** Build compiled strokes for a string starting at (ox, oy) with scale `sc`. */
const compileText = (text: string, ox: number, oy: number, sc: number, seedOffset = 0): {strokes: CompiledStroke[]; endX: number; totalLen: number} => {
  const strokes: CompiledStroke[] = [];
  let cx = ox;
  let totalLen = 0;
  // Tiny deterministic hand jitter per character so repeated letters never look mechanical
  const jitter = (idx: number, k: number) => Math.sin((idx + seedOffset) * 12.7 + k * 4.3) * 1.3;

  for (let ci = 0; ci < text.length; ci++) {
    const ch = text[ci];
    const g = GLYPHS[ch] ?? GLYPHS[" "];
    const yDrift = jitter(ci, 1) * 1.1;
    for (let si = 0; si < g.strokes.length; si++) {
      const raw = g.strokes[si];
      const pts: Pt[] = raw.map(([px, py], pi) => [
        cx + px * sc + jitter(ci * 5 + si, pi) * 0.7,
        oy + py * sc + yDrift + jitter(ci * 7 + pi, si) * 0.6,
      ]);
      const cumLen: number[] = [0];
      for (let i = 1; i < pts.length; i++) {
        const dx = pts[i][0] - pts[i - 1][0];
        const dy = pts[i][1] - pts[i - 1][1];
        cumLen.push(cumLen[i - 1] + Math.hypot(dx, dy));
      }
      const slen = Math.max(1, cumLen[cumLen.length - 1]);
      strokes.push({pts, cumLen, totalLen: slen, d: ptsToSmoothPath(pts)});
      totalLen += slen;
    }
    cx += g.w * sc;
  }
  return {strokes, endX: cx, totalLen};
};

/** Evaluate point along a compiled stroke at local length `dist`. */
const sampleStroke = (st: CompiledStroke, dist: number): Pt => {
  const clamped = Math.max(0, Math.min(st.totalLen, dist));
  for (let i = 1; i < st.cumLen.length; i++) {
    if (clamped <= st.cumLen[i] || i === st.cumLen.length - 1) {
      const seg = Math.max(1e-4, st.cumLen[i] - st.cumLen[i - 1]);
      const u = (clamped - st.cumLen[i - 1]) / seg;
      return [
        st.pts[i - 1][0] + (st.pts[i][0] - st.pts[i - 1][0]) * u,
        st.pts[i - 1][1] + (st.pts[i][1] - st.pts[i - 1][1]) * u,
      ];
    }
  }
  return st.pts[st.pts.length - 1];
};

/** Render a compiled stroke group at progress p in [0,1] and return the current pencil tip position. */
const evaluateStrokes = (strokes: CompiledStroke[], progress: number) => {
  // Insert tiny virtual "lift gap" between strokes so pencil visibly hops between letters
  const LIFT_LEN = 18;
  const totalBudget = strokes.reduce((a, s) => a + s.totalLen + LIFT_LEN, 0) - LIFT_LEN;
  const target = Math.max(0, Math.min(1, progress)) * Math.max(1, totalBudget);

  let acc = 0;
  let tip: Pt = strokes[0]?.pts[0] ?? [0, 0];
  let lifting = progress <= 0 || progress >= 1;
  const dashOffsets: number[] = [];

  for (let i = 0; i < strokes.length; i++) {
    const st = strokes[i];
    if (target <= acc) {
      dashOffsets.push(st.totalLen);
    } else if (target < acc + st.totalLen) {
      const drawn = target - acc;
      dashOffsets.push(st.totalLen - drawn);
      tip = sampleStroke(st, drawn);
      lifting = false;
    } else {
      dashOffsets.push(0);
      // In the lift gap to the next stroke?
      if (i + 1 < strokes.length && target < acc + st.totalLen + LIFT_LEN) {
        const u = (target - (acc + st.totalLen)) / LIFT_LEN;
        const a = st.pts[st.pts.length - 1];
        const b = strokes[i + 1].pts[0];
        tip = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - Math.sin(Math.PI * u) * 14];
        lifting = true;
      } else if (i === strokes.length - 1) {
        tip = st.pts[st.pts.length - 1];
      }
    }
    acc += st.totalLen + LIFT_LEN;
  }
  return {dashOffsets, tip, lifting};
};

/** Archival wooden #2 graphite pencil SVG positioned by its tip (0,0). */
const WoodenPencil: React.FC<{x: number; y: number; lift: number; opacity?: number}> = ({x, y, lift, opacity = 1}) => {
  const dx = lift * 14;
  const dy = -lift * 18;
  const shDist = 10 + lift * 22;
  return (
    <g transform={`translate(${(x + dx).toFixed(1)}, ${(y + dy).toFixed(1)}) rotate(-38)`} opacity={opacity}>
      {/* Soft cast shadow on ballot paper */}
      <g transform={`translate(${shDist.toFixed(1)}, ${(shDist * 0.72).toFixed(1)})`} opacity={Math.max(0.14, 0.34 - lift * 0.14)}>
        <polygon points="0,0 56,-14 430,-14 430,14 56,14" fill="#0e0b08"/>
      </g>
      {/* Graphite tip */}
      <polygon points="0,0 20,-5.2 20,5.2" fill="#23201c"/>
      {/* Sharpened cedar wood cone */}
      <polygon points="20,-5.2 62,-14.5 62,14.5 20,5.2" fill="#d9b482" stroke="#8a6539" strokeWidth={0.9}/>
      {/* Wood collar scallops */}
      <path d="M 62,-14.5 Q 57,-7 62,0 Q 57,7 62,14.5" fill="none" stroke="#a67c46" strokeWidth={1.2}/>
      {/* Hexagonal yellow-ochre archival pencil body (3 facets for 3D shading) */}
      <rect x={62} y={-14.5} width={310} height={8.5} fill="#e0b24a"/>
      <rect x={62} y={-6} width={310} height={12} fill="#c8952e"/>
      <rect x={62} y={6} width={310} height={8.5} fill="#9e701e"/>
      {/* Subtle stamped lettering along barrel */}
      <text x={150} y={3.5} fontFamily={FONT.sans} fontSize={10} letterSpacing={2.5} fill="#5c3e0d" opacity={0.65}>NO. 2 GRAPHITE</text>
      {/* Brass ferrule */}
      <rect x={372} y={-14.5} width={28} height={29} fill="#c4a45a" stroke="#6e5624" strokeWidth={1}/>
      <line x1={379} y1={-14.5} x2={379} y2={14.5} stroke="#78602a" strokeWidth={1.2}/>
      <line x1={386} y1={-14.5} x2={386} y2={14.5} stroke="#78602a" strokeWidth={1.2}/>
      <line x1={393} y1={-14.5} x2={393} y2={14.5} stroke="#78602a" strokeWidth={1.2}/>
      {/* Worn vintage pink eraser */}
      <rect x={400} y={-13.5} width={28} height={27} rx={6} fill="#c87d76" stroke="#7d4742" strokeWidth={1}/>
    </g>
  );
};

export type WriteInProps = {
  /** Text written by the pencil on the active write-in line (e.g. "J. R. Brinkley" or "J. R. Brinkly"). */
  text: string;
  /** Seconds from scene start when the pencil begins writing. */
  startAt: number;
  /** Seconds to finish writing `text`. */
  writeDur?: number;
  /** Optional seconds from scene start when the pencil draws an "X" in the checkbox. */
  checkAt?: number;
  /** Optional reference line already written above (e.g., correct spelling on row 1 while row 2 is misspelled). */
  previousLine?: string;
  /** Optional red squiggle underline under the last N characters (to call out a misspelling). */
  errorFromChar?: number;
  /** Seconds when the misspelling underline appears. */
  errorAt?: number;
  /** Optional red stamp slamming onto the ballot (e.g., "DOESN'T COUNT"). */
  stamp?: {text: string; at: number; size?: number; angle?: number; x?: number; y?: number; bg?: string};
  /** Scene duration in seconds for gentle drift. */
  dur?: number;
  /** Top-left label (defaults to "Illustration"). */
  label?: string;
  /** Optional blur/dim styling for background use (e.g., behind QuestionCard). */
  bgMode?: boolean;
};

export const WriteIn: React.FC<WriteInProps> = ({
  text,
  startAt,
  writeDur = 1.15,
  checkAt,
  previousLine,
  errorFromChar,
  errorAt,
  stamp,
  dur = 3,
  label = "Illustration",
  bgMode = false,
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / FPS;

  // Ballot sheet dimensions inside 1920x1080
  const sheetX = 270;
  const sheetY = 125;
  const sheetW = 1380;
  const sheetH = 830;

  // Baseline for active write-in row; leave generous space below when a stamp is present (P1-3 fix)
  const activeY = previousLine ? (stamp ? 655 : 700) : 685;
  const prevOffset = stamp ? 168 : 190;
  const writeStartX = 415;
  const scale = 1.48;

  const mainCompiled = React.useMemo(() => compileText(text, writeStartX, activeY, scale, 1), [text, activeY]);
  const prevCompiled = React.useMemo(
    () => (previousLine ? compileText(previousLine, writeStartX, activeY - prevOffset, scale * 0.92, 7) : null),
    [previousLine, activeY, prevOffset]
  );

  // Checkbox center on right side of active row
  const boxX = 1445;
  const boxY = activeY - 82;
  const boxSize = 86;
  const xCompiled = React.useMemo(() => compileText("X", boxX + 12, boxY + 75, 1.35, 3), [boxX, boxY]);
  const prevXCompiled = React.useMemo(
    () => (previousLine ? compileText("X", boxX + 16, activeY - prevOffset - 70 + 68, 1.15, 9) : null),
    [previousLine, boxX, activeY, prevOffset]
  );

  // Writing progress
  const writeP = interpolate(t, [startAt, startAt + writeDur], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const mainEval = evaluateStrokes(mainCompiled.strokes, writeP);

  // Optional checkbox X progress
  const hasCheck = checkAt !== undefined;
  const checkDur = 0.38;
  const checkP = hasCheck
    ? interpolate(t, [checkAt, checkAt + checkDur], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})
    : 0;
  const xEval = evaluateStrokes(xCompiled.strokes, checkP);

  // Pencil position & lift state across the whole scene (hover in -> write -> optionally hop to checkbox -> settle back)
  let penX = mainEval.tip[0];
  let penY = mainEval.tip[1];
  let lift = mainEval.lifting ? 0.45 : 0;

  if (t < startAt) {
    // Approach the start of the blank line so frame 0 is already alive with motion
    const approach = EASE(interpolate(t, [0, Math.max(0.05, startAt)], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
    const startPt = mainCompiled.strokes[0]?.pts[0] ?? [writeStartX, activeY];
    penX = startPt[0] + (1 - approach) * 110;
    penY = startPt[1] - (1 - approach) * 85;
    lift = 1 - approach * 0.7;
  } else if (hasCheck && t >= startAt + writeDur && t < checkAt!) {
    // Smooth arc from end of name to checkbox
    const hopU = EASE(interpolate(t, [startAt + writeDur, checkAt!], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
    const fromPt = mainEval.tip;
    const toPt = xCompiled.strokes[0]?.pts[0] ?? [boxX + 20, boxY + 20];
    penX = fromPt[0] + (toPt[0] - fromPt[0]) * hopU;
    penY = fromPt[1] + (toPt[1] - fromPt[1]) * hopU - Math.sin(Math.PI * hopU) * 48;
    lift = 0.35 + Math.sin(Math.PI * hopU) * 0.65;
  } else if (hasCheck && t >= checkAt! && t <= checkAt! + checkDur) {
    penX = xEval.tip[0];
    penY = xEval.tip[1];
    lift = xEval.lifting ? 0.5 : 0;
  } else if (t > (hasCheck ? checkAt! + checkDur : startAt + writeDur)) {
    // Lift away gently after finishing so the handwritten text is unobstructed
    const endT = hasCheck ? checkAt! + checkDur : startAt + writeDur;
    const away = spring({frame: Math.max(0, (t - endT) * fps), fps, config: {damping: 20, stiffness: 90}});
    const endPt = hasCheck ? xEval.tip : mainEval.tip;
    penX = endPt[0] + away * 95;
    penY = endPt[1] + away * 55;
    lift = 0.35 + away * 0.85;
  }

  // Optional red misspelling underline bounds
  let errX0 = 0;
  let errX1 = 0;
  if (errorFromChar !== undefined && errorFromChar < text.length) {
    let accX = writeStartX;
    for (let i = 0; i < text.length; i++) {
      const gw = (GLYPHS[text[i]] ?? GLYPHS[" "]).w * scale;
      if (i === errorFromChar) errX0 = accX - 6;
      accX += gw;
    }
    errX1 = accX + 8;
  }
  const errP = errorAt !== undefined
    ? EASE(interpolate(t, [errorAt, errorAt + 0.32], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}))
    : 0;

  const pencilOpacity = stamp ? interpolate(t, [stamp.at - 0.12, stamp.at + 0.08], [1, 0.2], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}) : 1;

  return (
    <AbsoluteFill>
      <Desk kind="wood"/>
      <CardDrift dur={dur} to={1.045} origin="52% 58%">
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: "absolute", inset: 0}}>
          <defs>
            {/* Subtle graphite-on-newsprint displacement so strokes look like real pencil lead */}
            <filter id="graphite" x="-8%" y="-8%" width="116%" height="116%">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={11} result="noise"/>
              <feDisplacementMap in="SourceGraphic" in2="noise" scale={2.1} xChannelSelector="R" yChannelSelector="G"/>
            </filter>
            <filter id="paperShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="22" stdDeviation="24" floodColor="#090705" floodOpacity="0.65"/>
            </filter>
          </defs>

          {/* Archival 1930 paper ballot sheet */}
          <g transform="rotate(-1.1 960 540)" filter="url(#paperShadow)">
            <rect x={sheetX} y={sheetY} width={sheetW} height={sheetH} rx={3} fill={C.paperCard}/>
            {/* Subtle warm paper vignette */}
            <rect x={sheetX} y={sheetY} width={sheetW} height={sheetH} fill="none" stroke="#c7b897" strokeWidth={6}/>
            {/* Official double-rule ballot frame */}
            <rect x={sheetX + 34} y={sheetY + 34} width={sheetW - 68} height={sheetH - 68} fill="none" stroke={C.ink} strokeWidth={4}/>
            <rect x={sheetX + 44} y={sheetY + 44} width={sheetW - 88} height={sheetH - 88} fill="none" stroke={C.ink} strokeWidth={1.5}/>

            {/* Ballot header */}
            <text x={960} y={sheetY + 106} textAnchor="middle" fontFamily={FONT.serif} fontSize={44} fontWeight={700} letterSpacing={5} fill={C.ink}>
              FOR GOVERNOR
            </text>
            <text x={960} y={sheetY + 144} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={24} letterSpacing={2} fill={C.muted}>
              Vote for One — Make a Cross (X) in the Square
            </text>
            <line x1={sheetX + 52} y1={sheetY + 168} x2={sheetX + sheetW - 52} y2={sheetY + 168} stroke={C.ink} strokeWidth={2.5}/>

            {/* Vertical divider before checkbox column */}
            <line x1={1412} y1={sheetY + 168} x2={1412} y2={sheetY + sheetH - 44} stroke={C.ink} strokeWidth={2}/>

            {/* Muted printed candidate bars above (neutral, never inventing fake names) */}
            {!previousLine ? (
              <>
                <g opacity={0.34}>
                  <rect x={415} y={sheetY + 206} width={520} height={22} rx={2} fill={C.ink}/>
                  <rect x={415} y={sheetY + 238} width={220} height={13} rx={2} fill={C.muted}/>
                  <rect x={boxX} y={sheetY + 194} width={78} height={78} fill="none" stroke={C.ink} strokeWidth={2.5}/>
                </g>
                <line x1={sheetX + 52} y1={sheetY + 294} x2={sheetX + sheetW - 52} y2={sheetY + 294} stroke={C.ink} strokeWidth={1.5} opacity={0.55}/>
                <g opacity={0.34}>
                  <rect x={415} y={sheetY + 328} width={470} height={22} rx={2} fill={C.ink}/>
                  <rect x={415} y={sheetY + 360} width={250} height={13} rx={2} fill={C.muted}/>
                  <rect x={boxX} y={sheetY + 316} width={78} height={78} fill="none" stroke={C.ink} strokeWidth={2.5}/>
                </g>
                <line x1={sheetX + 52} y1={sheetY + 416} x2={sheetX + sheetW - 52} y2={sheetY + 416} stroke={C.ink} strokeWidth={2.2}/>
              </>
            ) : (
              <>
                {/* Reference row 1: correct spelling already written */}
                <text x={415} y={sheetY + 210} fontFamily={FONT.sans} fontSize={19} letterSpacing={3} fill={C.muted}>
                  ACCEPTED SPELLING
                </text>
                <line x1={410} y1={activeY - prevOffset + 5} x2={1360} y2={activeY - prevOffset + 5} stroke={C.ink} strokeWidth={2} strokeDasharray="4 4" opacity={0.45}/>
                <rect x={boxX} y={activeY - prevOffset - 74} width={boxSize} height={boxSize} fill="none" stroke={C.ink} strokeWidth={2.5} opacity={0.55}/>
                <g filter="url(#graphite)" opacity={0.45}>
                  {prevCompiled?.strokes.map((st, i) => (
                    <path key={`p${i}`} d={st.d} fill="none" stroke="#2c2721" strokeWidth={5.2} strokeLinecap="round" strokeLinejoin="round"/>
                  ))}
                  {prevXCompiled?.strokes.map((st, i) => (
                    <path key={`px${i}`} d={st.d} fill="none" stroke="#2c2721" strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round"/>
                  ))}
                </g>
                <line x1={sheetX + 52} y1={activeY - prevOffset + 54} x2={sheetX + sheetW - 52} y2={activeY - prevOffset + 54} stroke={C.ink} strokeWidth={2.2}/>
              </>
            )}

            {/* Active write-in blank line + checkbox */}
            <text x={415} y={activeY + 48} fontFamily={FONT.serif} fontStyle="italic" fontSize={22} fill={C.muted}>
              {previousLine ? "Write-in ballot (misspelled)" : "Write-in line (blank)"}
            </text>
            <line x1={410} y1={activeY + 4} x2={1360} y2={activeY + 4} stroke={C.ink} strokeWidth={2.8}/>
            <rect x={boxX} y={boxY} width={boxSize} height={boxSize} fill="none" stroke={C.ink} strokeWidth={3.2}/>

            {/* Natural handwritten graphite strokes (soft lead halo + dark core); skip unstarted strokes so round linecap leaves zero stray dots */}
            <g filter="url(#graphite)">
              {mainCompiled.strokes.map((st, i) =>
                mainEval.dashOffsets[i] >= st.totalLen - 0.15 ? null : (
                  <React.Fragment key={`m${i}`}>
                    <path
                      d={st.d}
                      fill="none"
                      stroke="rgba(35,31,26,0.28)"
                      strokeWidth={8.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={st.totalLen}
                      strokeDashoffset={mainEval.dashOffsets[i]}
                    />
                    <path
                      d={st.d}
                      fill="none"
                      stroke="#24201b"
                      strokeWidth={5.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={st.totalLen}
                      strokeDashoffset={mainEval.dashOffsets[i]}
                    />
                  </React.Fragment>
                )
              )}
              {hasCheck && xCompiled.strokes.map((st, i) =>
                xEval.dashOffsets[i] >= st.totalLen - 0.15 ? null : (
                  <path
                    key={`x${i}`}
                    d={st.d}
                    fill="none"
                    stroke="#24201b"
                    strokeWidth={6.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={st.totalLen}
                    strokeDashoffset={xEval.dashOffsets[i]}
                  />
                )
              )}
            </g>

            {/* Optional red misspelling callout underline */}
            {errP > 0.01 && errX1 > errX0 ? (
              <g>
                <line
                  x1={errX0}
                  y1={activeY + 14}
                  x2={errX0 + (errX1 - errX0) * errP}
                  y2={activeY + 14}
                  stroke={C.red}
                  strokeWidth={7}
                  strokeLinecap="round"
                />
                <circle
                  cx={errX1 - 36}
                  cy={activeY - 12}
                  r={18}
                  fill="none"
                  stroke={C.red}
                  strokeWidth={3.5}
                  strokeDasharray="6 4"
                  opacity={errP * 0.85}
                />
              </g>
            ) : null}

            {/* Wooden pencil physically tracing every stroke */}
            <WoodenPencil x={penX} y={penY} lift={lift} opacity={pencilOpacity}/>
          </g>
        </svg>
      </CardDrift>

      {stamp ? (
        <Stamp
          text={stamp.text}
          at={stamp.at}
          x={stamp.x ?? 1125}
          y={stamp.y ?? 810}
          size={stamp.size ?? 72}
          angle={stamp.angle ?? -7}
          bg={stamp.bg ?? C.paperCard}
        />
      ) : null}
      {!bgMode ? <CardLabel text={label} pill/> : null}
    </AbsoluteFill>
  );
};
