// Self-made graphics for EN-EP01 "The Ponzi Scheme Before Ponzi" (520% Miller) — v5b.
// All times are seconds from the scene start (same clock as en-fx marks).
import React from "react";
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from "remotion";
import {C, EASE, FONT, FPS} from "../en-fx";

const ap = (f: number, t: number, d = 10) =>
  EASE(interpolate(f, [t * FPS, t * FPS + d], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
const Label: React.FC<{text?: string}> = ({text = "Illustration"}) => (
  <div style={{position: "absolute", top: 32, left: 40, fontFamily: FONT.serif, fontStyle: "italic", fontSize: 24, color: C.muted}}>{text}</div>
);
const Paper: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${C.paper} 0%, ${C.paperDim} 100%)`, fontFamily: FONT.serif, color: C.ink}}>
    {children}
  </AbsoluteFill>
);
/** slow push so a card is never a still frame */
const Drift: React.FC<{children: React.ReactNode; dur: number; to?: number; origin?: string}> = ({children, dur, to = 1.04, origin = "50% 45%"}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, dur * FPS], [1, to], {extrapolateRight: "clamp"});
  return <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: origin}}>{children}</AbsoluteFill>;
};

/** S07 (v5b): blurred deposit-slip background + open-loop question at `tEnded`, red rule at `tWho`. */
export const ThesisCard: React.FC<{dur: number; bgSrc: string; tEnded: number; tWho: number}> = ({dur, bgSrc, tEnded, tWho}) => {
  const f = useCurrentFrame();
  const qShow = ap(f, tEnded, 12);
  const line = ap(f, tWho, 14);
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, fontFamily: FONT.serif, color: C.paper, overflow: "hidden"}}>
      <Drift dur={dur} to={1.08}>
        <Img
          src={bgSrc}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 45%",
            transform: "scale(1.18)",
            filter: "grayscale(1) blur(16px) brightness(0.32) contrast(1.15)",
          }}
        />
      </Drift>
      <AbsoluteFill style={{background: "radial-gradient(ellipse at center, rgba(16,12,8,0.28) 0%, rgba(16,12,8,0.82) 100%)"}}/>
      <Drift dur={dur} to={1.06}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center", padding: "0 160px"}}>
          <div style={{textAlign: "center"}}>
            <div style={{fontSize: 108, fontWeight: 700, lineHeight: 1.15, opacity: qShow, transform: `translateY(${(1 - qShow) * 22}px)`}}>
              Who ended up with the money?
            </div>
            <div style={{width: 560 * line, height: 6, backgroundColor: C.red, margin: "34px auto 0"}}/>
          </div>
        </AbsoluteFill>
      </Drift>
    </AbsoluteFill>
  );
};

/** Open question card (Q1/Q2/Q3): optional pre-lines timed before the main question appears at `at`. */
export const QuestionCard: React.FC<{
  dur: number;
  question: string;
  at: number;
  iconAt?: number;
  ruleAt?: number;
  pre?: {text: string; at: number}[];
  post?: {text: string; at: number};
}> = ({dur, question, at, iconAt, ruleAt, pre = [], post}) => {
  const f = useCurrentFrame();
  const qOp = ap(f, at, 12);
  const iOp = ap(f, iconAt ?? at, 10);
  const ruleOp = ap(f, ruleAt ?? (at + 0.15), 14);
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, fontFamily: FONT.serif, color: "#fff"}}>
      <Drift dur={dur} to={1.05}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center", padding: "0 180px"}}>
          <div style={{textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center"}}>
            <svg width={88} height={80} viewBox="0 0 88 80" style={{marginBottom: 30, opacity: iOp, transform: `scale(${0.85 + 0.15 * iOp})`}}>
              <path d="M12 14 H76 Q82 14 82 20 V52 Q82 58 76 58 H36 L18 72 V58 H12 Q6 58 6 52 V20 Q6 14 12 14 Z"
                fill="none" stroke={C.red} strokeWidth={4.5} strokeLinejoin="round"/>
              <line x1={22} y1={31} x2={66} y2={31} stroke={C.paper} strokeWidth={3.5} strokeLinecap="round" opacity={0.9}/>
              <line x1={22} y1={43} x2={52} y2={43} stroke={C.paper} strokeWidth={3.5} strokeLinecap="round" opacity={0.9}/>
            </svg>
            {pre.length > 0 ? (
              <div style={{display: "flex", gap: 44, marginBottom: 40, flexWrap: "wrap", justifyContent: "center"}}>
                {pre.map((item, i) => {
                  const p = ap(f, item.at, 10);
                  return (
                    <div key={i} style={{fontSize: 46, color: C.paper, fontStyle: "italic", opacity: p * (1 - 0.12 * qOp),
                      transform: `translateY(${(1 - p) * 16}px)`}}>
                      {item.text}
                    </div>
                  );
                })}
              </div>
            ) : null}
            <div style={{fontSize: 88, fontWeight: 700, lineHeight: 1.2, maxWidth: 1460, color: C.paper, opacity: qOp,
              transform: `translateY(${(1 - qOp) * 20}px)`}}>
              {question}
            </div>
            <div style={{width: 420 * ruleOp, height: 5, backgroundColor: C.red, marginTop: 34}}/>
            {post ? (
              <div style={{fontSize: 40, fontStyle: "italic", color: C.paperDim, marginTop: 28, opacity: ap(f, post.at, 10)}}>
                {post.text}
              </div>
            ) : null}
          </div>
        </AbsoluteFill>
      </Drift>
    </AbsoluteFill>
  );
};

/** D6 (S20–S23): MoneyFlow graphic (Illustration). */
export type FlowT = {dollar: number; thousand: number; still: number; stock: number; line: number; longer: number};
export const MoneyFlow: React.FC<{dur: number; t: FlowT}> = ({dur, t}) => {
  const f = useCurrentFrame();
  const s = f / FPS;
  const GREEN = "#3f6b3a";
  const qN = Math.floor(interpolate(s, [t.line, t.longer, Math.max(t.longer + 0.2, dur)], [4, 10, 18], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  return (
    <Paper><Label text="Illustration"/>
      <Drift dur={dur} to={1.03}>
        <AbsoluteFill style={{alignItems: "center", paddingTop: 95}}>
          <div style={{fontSize: 38, letterSpacing: 10, color: C.muted, opacity: ap(f, 0.1)}}>THE ARITHMETIC</div>
          <div style={{position: "relative", width: 1500, height: 240, marginTop: 26}}>
            <Person x={220} y={120} o={ap(f, 0.15)} label="OLD ($10)"/>
            <div style={{position: "absolute", left: 640, top: 48, width: 220, height: 130, border: `5px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 36, fontWeight: 700, opacity: ap(f, 0.15)}}>MILLER</div>
            <Arrow x1={630} x2={290} y={100} o={ap(f, t.dollar, 14)} text="$1 / week" color={GREEN} up/>
            <Person x={1250} y={120} o={ap(f, t.dollar + 0.35)} label="NEW MONEY" color={C.red}/>
            <Arrow x1={1180} x2={875} y={135} o={ap(f, t.dollar + 0.55, 16)} text="$10 in" color={C.red}/>
          </div>
          <div style={{marginTop: 20, textAlign: "center"}}>
            <div style={{fontSize: 74, fontWeight: 700, color: C.red, opacity: ap(f, t.thousand)}}>
              $1,000 a week <span style={{color: C.ink, fontWeight: 400, fontStyle: "italic", fontSize: 56, opacity: ap(f, t.still)}}>· just to stand still</span>
            </div>
          </div>
          <div style={{position: "absolute", bottom: 130, left: 0, width: "100%", height: 220, opacity: ap(f, t.stock)}}>
            <div style={{position: "absolute", left: 130, top: 36, fontSize: 42}}>
              <span style={{textDecoration: s > t.stock + 0.5 ? "line-through" : "none", textDecorationColor: C.red, textDecorationThickness: 5, opacity: 0.7}}>NOT the stock market</span>
            </div>
            <div style={{position: "absolute", left: 130, top: 102, fontSize: 44, fontWeight: 700, color: C.red, opacity: ap(f, t.line)}}>the line at the door →</div>
            {Array.from({length: qN}).map((_, i) => <Person key={i} x={610 + i * 72} y={125} o={1} size={0.78} color={i < 3 ? C.ink : C.muted}/>)}
          </div>
        </AbsoluteFill>
      </Drift>
    </Paper>
  );
};

/** S09: what a bucket shop was. */
export const BucketShopCard: React.FC<{dur: number; tBroker: number; tShop: number; tBet: number}> = ({dur, tBroker, tShop, tBet}) => {
  const f = useCurrentFrame();
  const col = (t: number, title: string, line: string, t2: number, red?: boolean) => (
    <div style={{width: 640, opacity: ap(f, t), transform: `translateY(${(1 - ap(f, t)) * 30}px)`}}>
      <div style={{fontSize: 34, letterSpacing: 8, color: red ? C.red : C.muted}}>{title}</div>
      <div style={{height: 4, backgroundColor: red ? C.red : C.ink, margin: "14px 0 26px", width: 640 * ap(f, t + 0.2, 16)}}/>
      <div style={{fontSize: 56, lineHeight: 1.25, opacity: ap(f, t2)}}>{line}</div>
    </div>
  );
  return (
    <Paper><Label/>
      <Drift dur={dur}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 140}}>
          {col(tBroker, "BROKERAGE", "Real stock.", tBroker + 0.4)}
          {col(tShop, "BUCKET SHOP", "No real stock. A bet on prices.", tBet, true)}
        </AbsoluteFill>
      </Drift>
    </Paper>
  );
};

/** Plain text card: lines appear on their words. */
export const TextCard: React.FC<{dur: number; lines: {text: string; at: number; red?: boolean; small?: boolean}[]; label?: string}> = ({dur, lines, label}) => {
  const f = useCurrentFrame();
  return (
    <Paper>{label ? <Label text={label}/> : null}
      <Drift dur={dur}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          {lines.map((l, i) => (
            <div key={i} style={{fontSize: l.small ? 46 : 78, fontWeight: l.small ? 400 : 700, color: l.red ? C.red : C.ink, opacity: ap(f, l.at),
              transform: `translateY(${(1 - ap(f, l.at)) * 24}px)`, marginBottom: 30, textAlign: "center", maxWidth: 1500}}>{l.text}</div>
          ))}
        </AbsoluteFill>
      </Drift>
    </Paper>
  );
};

/** Typed transcription of a court record, fragments appear on their words. */
export const CourtQuote: React.FC<{dur: number; lines: {text: string; at: number}[]; cite: string}> = ({dur, lines, cite}) => {
  const f = useCurrentFrame();
  return (
    <Paper><Label text="Court record, transcribed"/>
      <Drift dur={dur}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div style={{width: 1400, backgroundColor: "#f7f1e2", boxShadow: "0 30px 60px rgba(0,0,0,.25)", padding: "70px 90px"}}>
            <div style={{fontFamily: "Courier New, monospace", fontSize: 28, color: C.muted, marginBottom: 30}}>{cite}</div>
            {lines.map((l, i) => (
              <div key={i} style={{fontFamily: "Courier New, monospace", fontSize: 50, lineHeight: 1.35, marginBottom: 20, opacity: ap(f, l.at),
                backgroundImage: `linear-gradient(${C.highlighter}, ${C.highlighter})`, backgroundRepeat: "no-repeat",
                backgroundSize: `${ap(f, l.at + 0.2, 14) * 100}% 100%`}}>“…{l.text}…”</div>
            ))}
          </div>
        </AbsoluteFill>
      </Drift>
    </Paper>
  );
};

// ---- shared diagram primitives -----------------------------------------
const Person: React.FC<{x: number; y: number; o: number; color?: string; label?: string; size?: number}> = ({x, y, o, color = C.ink, label, size = 1}) => (
  <div style={{position: "absolute", left: x, top: y, opacity: o, transform: `translate(-50%,-50%) translateY(${(1 - o) * 30}px) scale(${size})`, textAlign: "center"}}>
    <svg width={70} height={120} viewBox="0 0 70 120"><circle cx={35} cy={24} r={20} fill={color}/><path d="M5 120 Q5 52 35 52 Q65 52 65 120 Z" fill={color}/></svg>
    {label ? <div style={{fontFamily: FONT.sans, fontSize: 22, fontWeight: 700, color, marginTop: 4}}>{label}</div> : null}
  </div>
);
const Arrow: React.FC<{x1: number; x2: number; y: number; o: number; text: string; color: string; up?: boolean}> = ({x1, x2, y, o, text, color, up}) => {
  const len = Math.abs(x2 - x1) * o;
  const dir = x2 > x1 ? 1 : -1;
  return (
    <div style={{position: "absolute", left: Math.min(x1, dir > 0 ? x1 : x1 - len), top: y, width: len, height: 6, backgroundColor: color, opacity: o > 0 ? 1 : 0}}>
      <div style={{position: "absolute", [dir > 0 ? "right" : "left"]: -14, top: -11, width: 0, height: 0, borderTop: "14px solid transparent", borderBottom: "14px solid transparent",
        [dir > 0 ? "borderLeft" : "borderRight"]: `20px solid ${color}`}}/>
      <div style={{position: "absolute", left: "50%", top: up ? -62 : 18, transform: "translateX(-50%)", fontFamily: FONT.serif, fontWeight: 700, fontSize: 44, color, whiteSpace: "nowrap", opacity: o}}>{text}</div>
    </div>
  );
};

export type MachineT = {
  title: number; first: number; real: number; where: number; next: number; friends: number[];
  arith: number; one: number; owe: number; needs: number; ten: number; thousand: number; still: number;
  stock: number; line: number; longer: number; longer2: number;
};
/** S15–S18 (P2 v5c): scaled ×1.25 and centered within 160–1760 px so nothing clips. */
export const MoneyMachine: React.FC<{dur: number; t: MachineT}> = ({dur, t}) => {
  const f = useCurrentFrame();
  const s = f / FPS;
  const GREEN = "#3f6b3a";
  return (
    <Paper><Label/>
      <Drift dur={dur} to={1.03}>
        <AbsoluteFill style={{transform: "scale(1.25)", transformOrigin: "50% 52%"}}>
          <div style={{position: "absolute", top: 225, width: "100%", textAlign: "center", fontSize: 38, letterSpacing: 10, color: C.muted, opacity: ap(f, t.title)}}>
            HOW THE MONEY MOVED
          </div>
          <div style={{position: "absolute", left: 320, top: 470, width: 220, height: 165, border: `5px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 38, fontWeight: 700, opacity: ap(f, t.title)}}>MILLER</div>
          <div style={{position: "absolute", left: 395, top: 360, fontSize: 104, color: C.red, fontWeight: 700, opacity: ap(f, t.where) * (s < t.next + 0.6 ? 1 : 0)}}>?</div>
          <Person x={770} y={550} o={ap(f, t.first)} label="FIRST"/>
          <Arrow x1={555} x2={730} y={495} o={ap(f, t.real, 14)} text="$1 a week" color={GREEN} up/>
          <Person x={1090} y={550} o={ap(f, t.next)} label="NEXT"/>
          <Arrow x1={1050} x2={555} y={635} o={ap(f, t.next + 0.6, 18)} text="$10" color={C.red}/>
          {t.friends.map((ft, i) => <Person key={i} x={1270 + i * 130} y={550} o={ap(f, ft)} color={C.muted}/>)}
        </AbsoluteFill>
      </Drift>
    </Paper>
  );
};

/** S38–S40: the crowd as the proof. */
export const CrowdProof: React.FC<{dur: number; tProof: number; tBooks: number; tHide: number}> = ({dur, tProof, tBooks, tHide}) => {
  const f = useCurrentFrame();
  const s = f / FPS;
  const n = Math.floor(interpolate(s, [0, tHide, dur], [6, 14, 26], {extrapolateRight: "clamp"}));
  return (
    <Paper><Label/>
      <Drift dur={dur} to={1.06} origin="20% 55%">
        <div style={{position: "absolute", top: 170, width: "100%", textAlign: "center", fontSize: 80, fontWeight: 700, opacity: ap(f, tProof)}}>
          The crowd <span style={{color: C.red}}>was</span> the proof.
        </div>
        {Array.from({length: n}).map((_, i) => <Person key={i} x={180 + i * 72} y={620} o={ap(f, i < 6 ? 0 : 0.1 * i)} size={0.9} color={i % 3 ? C.ink : C.muted}/>)}
        <div style={{position: "absolute", left: 160, top: 760, fontSize: 46, opacity: ap(f, tBooks)}}>
          the books: <span style={{color: C.red, fontWeight: 700}}>none</span>
        </div>
      </Drift>
    </Paper>
  );
};

// ---- New self-made archival illustrations (T-EN15) ---------------------

/** S28: Stylized archival North America map (Brooklyn -> Louisiana & Manitoba). */
export const NorthAmericaMap: React.FC<{dur: number; tLou: number; tMan: number}> = ({dur, tLou, tMan}) => {
  const f = useCurrentFrame();
  const pRoute1 = ap(f, Math.max(0.2, tLou - 0.5), 16);
  const pRoute2 = ap(f, Math.max(0.3, tMan - 0.5), 16);
  const pin = (x: number, y: number, at: number, name: string, sub: string) => {
    const p = ap(f, at, 10);
    return (
      <g opacity={p} transform={`translate(${x},${y}) scale(${0.6 + 0.4 * p})`}>
        <circle r={12} fill={C.red}/>
        <circle r={24} fill="none" stroke={C.red} strokeWidth={3} opacity={0.6}/>
        <text x={24} y={-6} fontFamily={FONT.serif} fontWeight={700} fontSize={36} fill={C.ink}>{name}</text>
        <text x={24} y={24} fontFamily={FONT.serif} fontStyle="italic" fontSize={24} fill={C.muted}>{sub}</text>
      </g>
    );
  };
  return (
    <Paper><Label text="Illustration"/>
      <Drift dur={dur} to={1.04}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <svg width={1560} height={840} viewBox="0 0 1560 840">
            {/* Subtle latitude/longitude graticule */}
            {[160, 320, 480, 640].map((y) => <line key={y} x1={80} y1={y} x2={1480} y2={y} stroke={C.muted} strokeWidth={1} strokeDasharray="6 8" opacity={0.35}/>)}
            {[280, 560, 840, 1120, 1400].map((x) => <line key={x} x1={x} y1={60} x2={x} y2={780} stroke={C.muted} strokeWidth={1} strokeDasharray="6 8" opacity={0.35}/>)}
            {/* Stylized North America outline */}
            <path d="M240,140 L1180,120 L1320,250 L1240,340 L1150,410 L1020,570 L840,680 L760,720 L660,640 L520,660 L340,560 L220,380 Z"
              fill="#e6dac0" stroke={C.ink} strokeWidth={3.5} opacity={0.85}/>
            {/* US–Canada border */}
            <path d="M235,345 L720,345 L890,395 L1180,320" fill="none" stroke={C.ink} strokeWidth={2.5} strokeDasharray="10 6" opacity={0.65}/>
            <text x={735} y={325} fontFamily={FONT.serif} fontStyle="italic" fontSize={24} fill={C.muted}>CANADA</text>
            <text x={680} y={475} fontFamily={FONT.serif} fontStyle="italic" fontSize={24} fill={C.muted}>UNITED STATES</text>
            {/* Route Brooklyn (1190, 420) -> Louisiana (780, 635) */}
            <path d="M1190,420 Q1000,560 780,635" fill="none" stroke={C.red} strokeWidth={4.5} strokeDasharray={600} strokeDashoffset={600 * (1 - pRoute1)}/>
            {/* Route Brooklyn (1190, 420) -> Manitoba (660, 265) */}
            <path d="M1190,420 Q920,310 660,265" fill="none" stroke={C.red} strokeWidth={4.5} strokeDasharray={650} strokeDashoffset={650 * (1 - pRoute2)}/>
            {/* Brooklyn origin */}
            <circle cx={1190} cy={420} r={10} fill={C.ink}/>
            <text x={1210} y={428} fontFamily={FONT.serif} fontWeight={700} fontSize={28} fill={C.ink}>Brooklyn</text>
            {pin(780, 635, tLou, "Louisiana", "southern reach")}
            {pin(660, 265, tMan, "Manitoba", "across the border")}
          </svg>
        </AbsoluteFill>
      </Drift>
    </Paper>
  );
};

/** S32–S34: 144 Floyd Street floorplan ("parlor / pantry / bathroom"), filling with depositors + FRIDAY. */
export const HouseFloorPlan: React.FC<{dur: number; tParlor: number; tPantry: number; tBath: number; tFriday: number; tStorm: number}> =
  ({dur, tParlor, tPantry, tBath, tFriday, tStorm}) => {
    const f = useCurrentFrame();
    const s = f / FPS;
    const fillPct = interpolate(s, [tFriday, tStorm, Math.max(tStorm + 1, dur)], [0, 0.55, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
    const room = (x: number, y: number, w: number, h: number, title: string, at: number, count: number) => {
      const p = ap(f, at, 10);
      const shown = Math.floor(fillPct * count);
      return (
        <g opacity={0.35 + 0.65 * p}>
          <rect x={x} y={y} width={w} height={h} fill="#f4ecd8" stroke={C.ink} strokeWidth={5}/>
          <text x={x + w / 2} y={y + 52} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={32} letterSpacing={5} fill={p > 0.5 ? C.red : C.muted}>{title}</text>
          {Array.from({length: shown}).map((_, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            return <circle key={i} cx={x + 68 + col * 72} cy={y + 115 + row * 62} r={16} fill={i % 3 === 0 ? C.red : C.ink} opacity={0.85}/>;
          })}
        </g>
      );
    };
    return (
      <Paper><Label text="Illustration"/>
        <Drift dur={dur} to={1.04}>
          <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
            <div style={{fontSize: 34, letterSpacing: 8, color: C.muted, marginBottom: 12}}>144 FLOYD STREET · FLOOR PLAN</div>
            <svg width={1240} height={540} viewBox="0 0 1320 660" style={{marginBottom: 96}}>
              <rect x={40} y={40} width={1240} height={580} fill="none" stroke={C.ink} strokeWidth={8}/>
              {room(70, 70, 380, 520, "PARLOR", tParlor, 16)}
              {room(470, 70, 380, 520, "PANTRY", tPantry, 16)}
              {room(870, 70, 380, 520, "BATHROOM", tBath, 16)}
            </svg>
            <div style={{position: "absolute", bottom: 215, fontSize: 58, fontWeight: 700, letterSpacing: 10, color: C.red, opacity: ap(f, tFriday, 10)}}>
              FRIDAY · DEPOSIT DAY
            </div>
          </AbsoluteFill>
        </Drift>
      </Paper>
    );
  };

/** S50: NY -> Boston map ("satchel · $50,000", THE POST, POLICE, satchel flash). */
export const NYBostonMap: React.FC<{
  dur: number;
  tBoston: number;
  tSatchel: number;
  tPost: number;
  tPolice: number;
  tBag: number;
}> = ({dur, tBoston, tSatchel, tPost, tPolice, tBag}) => {
  const f = useCurrentFrame();
  const s = f / FPS;
  const r = ap(f, Math.max(0.15, tBoston - 0.6), 18);
  const pB = ap(f, tBoston, 10);
  const pS = ap(f, tSatchel, 12);
  const pPost = ap(f, tPost, 10);
  const pPol = ap(f, tPolice, 10);
  const bagOn = s >= tBag;
  const bagPulse = bagOn ? 1 + 0.06 * Math.sin((s - tBag) * 14) * Math.exp(-(s - tBag) * 2.5) : 1;
  return (
    <Paper><Label text="Illustration"/>
      <Drift dur={dur} to={1.04}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <svg width={1440} height={780} viewBox="0 0 1440 780">
            {[180, 380, 580].map((y) => <line key={y} x1={80} y1={y} x2={1360} y2={y} stroke={C.muted} strokeWidth={1} strokeDasharray="6 8" opacity={0.35}/>)}
            {/* Northeast coast stylized line */}
            <path d="M180,680 L420,560 L660,520 L920,440 L1080,340 L1180,220 L1140,120" fill="none" stroke={C.ink} strokeWidth={3} opacity={0.55}/>
            {/* Route NY (420, 560) -> Boston (1060, 260) */}
            <path d="M420,560 Q720,380 1060,260" fill="none" stroke={C.red} strokeWidth={6} strokeDasharray={750} strokeDashoffset={750 * (1 - r)}/>
            <circle cx={420} cy={560} r={14} fill={C.ink}/>
            <text x={360} y={620} fontFamily={FONT.serif} fontWeight={700} fontSize={40} fill={C.ink}>NEW YORK</text>
            <g opacity={pB}>
              <circle cx={1060} cy={260} r={14} fill={C.red}/>
              <circle cx={1060} cy={260} r={28} fill="none" stroke={C.red} strokeWidth={3}/>
              <text x={1100} y={268} fontFamily={FONT.serif} fontWeight={700} fontSize={44} fill={C.ink}>BOSTON</text>
            </g>
            {/* Boston stops: THE POST & POLICE */}
            <g opacity={pPost}>
              <line x1={1060} y1={260} x2={1010} y2={355} stroke={C.ink} strokeWidth={3} strokeDasharray="6 5"/>
              <circle cx={1010} cy={355} r={10} fill={C.ink}/>
              <text x={1035} y={365} fontFamily={FONT.sans} fontWeight={700} fontSize={30} letterSpacing={3} fill={C.ink}>THE POST</text>
            </g>
            <g opacity={pPol}>
              <line x1={1010} y1={355} x2={1070} y2={440} stroke={C.ink} strokeWidth={3} strokeDasharray="6 5"/>
              <circle cx={1070} cy={440} r={10} fill={C.red}/>
              <text x={1095} y={450} fontFamily={FONT.sans} fontWeight={700} fontSize={30} letterSpacing={3} fill={C.red}>POLICE</text>
            </g>
            <g opacity={pS} transform={`translate(780, 560) scale(${bagPulse}) translate(-220, -55)`}>
              <rect x={0} y={0} width={440} height={110} fill={bagOn ? C.red : "#f7f1e2"} stroke={C.red} strokeWidth={5} rx={4}/>
              <text x={220} y={68} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={42} fill={bagOn ? "#fff" : C.red}>satchel · $50,000</text>
            </g>
          </svg>
        </AbsoluteFill>
      </Drift>
    </Paper>
  );
};

/** S55: Western Union style telegram card ("TO: DEPOSITORS · COLLECT", "INSIDE INFORMATION · BIG PROFITS · REMIT AT ONCE"). */
export const TelegramCard: React.FC<{dur: number; tCollect: number; tInside: number; tBig: number; tRemit: number}> = ({dur, tCollect, tInside, tBig, tRemit}) => {
  const f = useCurrentFrame();
  return (
    <Paper><Label text="Illustration"/>
      <Drift dur={dur}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div style={{width: 1320, backgroundColor: "#ead89b", border: `5px solid ${C.ink}`, boxShadow: "0 30px 60px rgba(0,0,0,.3)", padding: "50px 80px"}}>
            <div style={{borderBottom: `3px solid ${C.ink}`, paddingBottom: 16, marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "baseline"}}>
              <div style={{fontFamily: FONT.sans, fontWeight: 700, fontSize: 34, letterSpacing: 6}}>TELEGRAM · COLLECT</div>
              <div style={{fontFamily: "Courier New, monospace", fontSize: 26, color: C.muted}}>NOV. 1899 · BROOKLYN, N.Y.</div>
            </div>
            <div style={{fontFamily: "Courier New, monospace", fontSize: 34, fontWeight: 700, color: C.red, letterSpacing: 3, marginBottom: 28, opacity: ap(f, tCollect)}}>
              TO: DEPOSITORS · COLLECT
            </div>
            <div style={{fontFamily: "Courier New, monospace", fontSize: 54, fontWeight: 700, lineHeight: 1.5}}>
              <div style={{opacity: ap(f, tInside)}}>INSIDE INFORMATION · BIG TRANSACTION.</div>
              <div style={{opacity: ap(f, tBig), color: C.red, marginTop: 14}}>BIG PROFITS.</div>
              <div style={{opacity: ap(f, tRemit), marginTop: 14, textDecoration: "underline", textDecorationColor: C.red}}>REMIT AT ONCE.</div>
            </div>
          </div>
        </AbsoluteFill>
      </Drift>
    </Paper>
  );
};

/** S61 & S69: Stylized map Brooklyn -> Montreal ("Canada") with optional S69 labels. */
export const BrooklynMontrealMap: React.FC<{
  dur: number;
  tCanada: number;
  dateText?: string;
  tDate?: number;
  tSwapped?: number;
  tEscorted?: number;
}> = ({dur, tCanada, dateText, tDate = 0.2, tSwapped, tEscorted}) => {
  const f = useCurrentFrame();
  const r = ap(f, Math.max(0.15, tCanada - 0.7), 20);
  const pC = ap(f, tCanada, 10);
  return (
    <Paper><Label text="Illustration"/>
      <Drift dur={dur} to={1.04}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <svg width={1360} height={820} viewBox="0 0 1360 820">
            {[180, 410, 640].map((y) => <line key={y} x1={120} y1={y} x2={1240} y2={y} stroke={C.muted} strokeWidth={1} strokeDasharray="6 8" opacity={0.35}/>)}
            {/* NY / Canada border */}
            <line x1={180} y1={350} x2={1180} y2={350} stroke={C.ink} strokeWidth={3} strokeDasharray="12 8" opacity={0.7}/>
            <text x={200} y={325} fontFamily={FONT.serif} fontStyle="italic" fontSize={30} fill={C.red}>CANADA</text>
            <text x={200} y={395} fontFamily={FONT.serif} fontStyle="italic" fontSize={28} fill={C.muted}>NEW YORK STATE</text>
            {/* Route Brooklyn (680, 700) -> Montreal (680, 175) */}
            <path d="M680,700 Q620,460 680,175" fill="none" stroke={C.red} strokeWidth={7} strokeDasharray={600} strokeDashoffset={600 * (1 - r)}/>
            <circle cx={680} cy={700} r={14} fill={C.ink}/>
            <text x={715} y={708} fontFamily={FONT.serif} fontWeight={700} fontSize={40} fill={C.ink}>BROOKLYN</text>
            {tSwapped !== undefined ? (
              <g opacity={ap(f, tSwapped, 10)}>
                <rect x={720} y={560} width={290} height={58} fill="#f7f1e2" stroke={C.ink} strokeWidth={3} rx={4}/>
                <text x={865} y={599} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={32} fill={C.ink}>hats swapped</text>
              </g>
            ) : null}
            {tEscorted !== undefined ? (
              <g opacity={ap(f, tEscorted, 10)}>
                <rect x={720} y={445} width={290} height={58} fill="#f7f1e2" stroke={C.red} strokeWidth={3} rx={4}/>
                <text x={865} y={484} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={32} fill={C.red}>escorted</text>
              </g>
            ) : null}
            <g opacity={pC}>
              <circle cx={680} cy={175} r={16} fill={C.red}/>
              <circle cx={680} cy={175} r={32} fill="none" stroke={C.red} strokeWidth={3.5}/>
              <text x={725} y={185} fontFamily={FONT.serif} fontWeight={700} fontSize={46} fill={C.ink}>MONTREAL · CANADA</text>
            </g>
          </svg>
          {dateText ? (
            <div style={{position: "absolute", top: 96, left: 40, fontFamily: FONT.sans, fontWeight: 700, fontSize: 30, letterSpacing: 8,
              color: "#fff", backgroundColor: "rgba(12,10,7,.8)", padding: "6px 16px", borderRadius: 4, opacity: ap(f, tDate)}}>
              <span style={{color: C.red}}>■ </span>{dateText}
            </div>
          ) : null}
        </AbsoluteFill>
      </Drift>
    </Paper>
  );
};

/** S79–S80: Mini MoneyFlow "Ammon -> Mrs. Miller: $5/week -> $40/month" with own-money & Sing Sing beats. */
export const WifePayments: React.FC<{
  dur: number;
  tWife?: number;
  tFive: number;
  tOwn: number;
  tOwed?: number;
  tForty: number;
  tSing: number;
  tQuiet: number;
}> = ({dur, tWife = 0, tFive, tOwn, tOwed, tForty, tSing, tQuiet}) => {
  const f = useCurrentFrame();
  const s = f / FPS;
  const rose = s >= tForty;
  const ownPulse = s >= tOwn && !rose ? 1 + 0.08 * Math.sin((s - tOwn) * 12) * Math.exp(-(s - tOwn) * 2.5) : 1;
  return (
    <Paper><Label text="Illustration"/>
      <Drift dur={dur} to={1.03}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div style={{fontSize: 38, letterSpacing: 10, color: C.muted, marginBottom: 46}}>KEEPING SILENCE</div>
          <div style={{position: "relative", width: 1200, height: 260}}>
            <div style={{position: "absolute", left: 80, top: 60, width: 280, height: 140, border: `5px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 38, fontWeight: 700}}>AMMON</div>
            <Person x={1020} y={130} o={tWife > 0 ? ap(f, tWife, 10) : 1} label="MRS. MILLER"/>
            <div style={{position: "absolute", left: 0, top: 0, width: "100%", height: "100%", transform: `scale(${ownPulse})`, transformOrigin: "54% 46%"}}>
              <Arrow x1={380} x2={910} y={120} o={ap(f, tFive, 12)} text={rose ? "$40 / month" : "$5 / week"} color={rose ? C.red : "#3f6b3a"} up/>
            </div>
            <div style={{position: "absolute", left: 380, width: 530, top: 148, textAlign: "center", fontSize: 32, fontStyle: "italic", color: C.muted, opacity: ap(f, tOwn, 10)}}>
              “from his own money”
              {tOwed !== undefined ? <span style={{opacity: ap(f, tOwed, 10)}}> — “because her husband owed him”</span> : null}
            </div>
          </div>
          <div style={{marginTop: 20, fontSize: 32, fontWeight: 700, letterSpacing: 6, color: C.ink, opacity: ap(f, tSing, 10)}}>
            SING SING · LAST VISIT
          </div>
          <div style={{marginTop: 22, fontSize: 48, fontStyle: "italic", color: C.red, opacity: ap(f, tQuiet, 10)}}>
            “Now, Billy, you don't want to be shooting off your mouth up here.”
          </div>
        </AbsoluteFill>
      </Drift>
    </Paper>
  );
};

/** S81: Missing link diagram (Miller --X-- Ammon's account). */
export const MissingLinkDiagram: React.FC<{dur: number; tWithout: number; tProve: number}> = ({dur, tWithout, tProve}) => {
  const f = useCurrentFrame();
  const p = ap(f, tWithout, 12);
  const pX = ap(f, tProve, 10);
  return (
    <Paper><Label text="Illustration"/>
      <Drift dur={dur}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div style={{fontSize: 38, letterSpacing: 10, color: C.muted, marginBottom: 60}}>THE PROSECUTION'S PROBLEM</div>
          <div style={{display: "flex", alignItems: "center", gap: 60}}>
            <div style={{width: 340, height: 150, border: `5px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 700}}>
              MILLER
            </div>
            <div style={{width: 320, textAlign: "center", opacity: p}}>
              <div style={{borderTop: `5px dashed ${C.red}`, position: "relative", height: 1}}>
                <div style={{position: "absolute", left: "50%", top: -38, transform: `translateX(-50%) scale(${pX})`, fontSize: 64, fontWeight: 700, color: C.red}}>✕</div>
              </div>
              <div style={{marginTop: 28, fontSize: 32, fontWeight: 700, letterSpacing: 4, color: C.red, opacity: pX}}>MISSING LINK</div>
            </div>
            <div style={{width: 420, height: 150, border: `5px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, fontWeight: 700, textAlign: "center"}}>
              AMMON'S ACCOUNT
            </div>
          </div>
        </AbsoluteFill>
      </Drift>
    </Paper>
  );
};

/** S52: "some took it out" / "some put it back" then Double BigNumber ($28,000 run cost -> $5,000 fee). */
export const RunCostCard: React.FC<{dur: number; tTook: number; tBack: number; tRun: number; tFee: number}> = ({dur, tTook, tBack, tRun, tFee}) => {
  const f = useCurrentFrame();
  const runOp = ap(f, tRun, 10);
  return (
    <Paper><Label text="Illustration"/>
      <Drift dur={dur}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div style={{display: "flex", gap: 60, marginBottom: 34, opacity: 1 - 0.35 * runOp}}>
            <div style={{fontSize: 48, fontStyle: "italic", color: C.ink, opacity: ap(f, tTook, 10)}}>Some took it out.</div>
            <div style={{fontSize: 48, fontStyle: "italic", color: C.red, opacity: ap(f, tBack, 10)}}>Some put it back.</div>
          </div>
          <div style={{textAlign: "center", opacity: runOp}}>
            <div style={{fontSize: 176, fontWeight: 700, color: C.ink}}>$28,000</div>
            <div style={{fontSize: 42, color: C.muted}}>cost of the Boston run</div>
          </div>
          <div style={{textAlign: "center", marginTop: 40, opacity: ap(f, tFee)}}>
            <div style={{fontSize: 120, fontWeight: 700, color: C.red}}>$5,000 fee</div>
            <div style={{fontSize: 38, color: C.ink}}>taken by Ammon</div>
          </div>
        </AbsoluteFill>
      </Drift>
    </Paper>
  );
};

/** S93: the thief vs the man who kept the money. */
export const Sentences: React.FC<{dur: number; tHalf: number; tFour: number; tTen: number}> = ({dur, tHalf, tFour, tTen}) => {
  const f = useCurrentFrame();
  const row = (t: number, who: string, years: string, color: string) => (
    <div style={{display: "flex", alignItems: "baseline", gap: 60, opacity: ap(f, t), marginBottom: 40}}>
      <div style={{width: 760, fontSize: 52, textAlign: "right"}}>{who}</div>
      <div style={{fontSize: 110, fontWeight: 700, color}}>{years}</div>
    </div>
  );
  return (
    <Paper><Label/>
      <Drift dur={dur}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div style={{fontSize: 40, letterSpacing: 8, color: C.muted, marginBottom: 60, opacity: ap(f, Math.min(tHalf, 0.3))}}>HALF THE PUNISHMENT</div>
          {row(tFour, "The man who kept the money", "≥ 4 years", C.ink)}
          {row(tTen, "The man who handed it over", "10 years", C.red)}
        </AbsoluteFill>
      </Drift>
    </Paper>
  );
};

/** S107: closing words over the receipt. */
export const ClosingWords: React.FC<{src: string; dur: number; words: string[]; at: number[]; pos?: string}> = ({src, dur, words, at, pos = "50% 46%"}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, dur * FPS], [1.0, 1.12], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{backgroundColor: C.ink}}>
      <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: "55% 45%"}}>
        <Img src={src} style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, filter: "grayscale(1) brightness(.45) contrast(1.1)"}}/>
      </AbsoluteFill>
      <AbsoluteFill style={{justifyContent: "center", paddingLeft: 170}}>
        {words.map((w, i) => (
          <div key={i} style={{fontFamily: FONT.serif, fontSize: 70, color: i === words.length - 1 ? "#ff7a68" : "#fff", fontWeight: i === words.length - 1 ? 700 : 400, opacity: ap(f, at[i], 12), marginBottom: 18,
            transform: `translateX(${(1 - ap(f, at[i], 12)) * 30}px)`, textShadow: "0 3px 14px rgba(0,0,0,.9)"}}>{w}</div>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** End card (v5b): NEXT TIME + Snake Oil + sources (includes Wikimedia Commons). */
export const EpEndCard: React.FC<{dur: number; tNext: number; tTitle: number; tSnake: number}> = ({dur, tNext, tTitle, tSnake}) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [(dur - 0.8) * FPS, dur * FPS], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, fontFamily: FONT.serif, color: C.paper}}>
      <Drift dur={dur} to={1.09} origin="30% 35%">
        <AbsoluteFill style={{padding: "140px 150px", opacity: out}}>
          <div style={{fontSize: 44, letterSpacing: 12, color: C.paperDim, opacity: ap(f, tNext)}}>NEXT TIME</div>
          <div style={{width: 300 * ap(f, tNext + 0.3, 20), height: 5, backgroundColor: C.red, margin: "18px 0 8px"}}/>
          <div style={{fontSize: 102, fontWeight: 700, marginTop: 14, opacity: ap(f, tTitle), transform: `translateY(${(1 - ap(f, tTitle)) * 24}px)`}}>The Real Snake Oil Salesman</div>
          <div style={{width: 780 * ap(f, tSnake, 16), height: 5, backgroundColor: C.red, marginTop: 12}}/>
          <div style={{position: "absolute", left: 150, right: 150, bottom: 70, fontSize: 24, lineHeight: 1.55, opacity: 0.8 * ap(f, tSnake + 0.5)}}>
            Sources: Arthur Train, <i>True Stories of Crime From the District Attorney's Office</i> (1908), via Internet Archive · <i>People v. Miller</i>, 169 N.Y. 339 (1902) ·
            The Scranton Tribune, The Star (Reynoldsville), The Columbian (Bloomsburg), 1899, and Evening Public Ledger (Philadelphia), 1920, via the Pennsylvania Newspaper Archive ·
            Library of Congress · NYPL · Smithsonian · Wikimedia Commons · Harper's Weekly (1885) · Edison film (1901). All images public domain or CC0. Narration: AI voice. Script and graphics: original.
          </div>
        </AbsoluteFill>
      </Drift>
    </AbsoluteFill>
  );
};
