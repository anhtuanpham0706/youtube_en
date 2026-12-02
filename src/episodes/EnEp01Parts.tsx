// Self-made graphics for EN-EP01 "The Ponzi Scheme Before Ponzi" (520% Miller).
// All times are seconds from the scene start (same clock as en-fx marks).
import React from "react";
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from "remotion";
import {C, EASE, FONT, FPS} from "../en-fx";

const ap = (f: number, t: number, d = 10) => EASE(interpolate(f, [t * FPS, t * FPS + d], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
const Label: React.FC<{text?: string}> = ({text = "Illustration"}) => (
  <div style={{position: "absolute", top: 32, left: 40, fontFamily: FONT.serif, fontStyle: "italic", fontSize: 24, color: C.muted}}>{text}</div>
);
const Paper: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${C.paper} 0%, ${C.paperDim} 100%)`, fontFamily: FONT.serif, color: C.ink}}>{children}</AbsoluteFill>
);
/** slow push so a card is never a still frame */
const Drift: React.FC<{children: React.ReactNode; dur: number; to?: number; origin?: string}> = ({children, dur, to = 1.04, origin = "50% 45%"}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, dur * FPS], [1, to], {extrapolateRight: "clamp"});
  return <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: origin}}>{children}</AbsoluteFill>;
};

/** S07 (v5): blurred deposit-slip background + open-loop question (no channel name, no Ammon name). */
export const ThesisCard: React.FC<{dur: number; bgSrc: string; tMoney: number; tWho: number}> = ({dur, bgSrc, tMoney, tWho}) => {
  const f = useCurrentFrame();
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
            <div style={{fontSize: 108, fontWeight: 700, lineHeight: 1.15, opacity: ap(f, Math.min(tMoney, 0.25), 14),
              transform: `translateY(${(1 - ap(f, Math.min(tMoney, 0.25), 14)) * 22}px)`}}>
              Who ended up with the money?
            </div>
            <div style={{width: 560 * ap(f, Math.max(tWho, 0.5), 18), height: 6, backgroundColor: C.red, margin: "34px auto 0"}}/>
          </div>
        </AbsoluteFill>
      </Drift>
    </AbsoluteFill>
  );
};

/** Open question card (Q1/Q2/Q3) with simple speech-bubble line icon. */
export const QuestionCard: React.FC<{dur: number; question: string; at: number}> = ({dur, question, at}) => {
  const f = useCurrentFrame();
  const p = ap(f, Math.min(at, 0.35), 14);
  const p2 = ap(f, at + 0.15, 16);
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, fontFamily: FONT.serif, color: "#fff"}}>
      <Drift dur={dur} to={1.05}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center", padding: "0 180px"}}>
          <div style={{opacity: p, transform: `translateY(${(1 - p) * 20}px)`, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center"}}>
            <svg width={88} height={80} viewBox="0 0 88 80" style={{marginBottom: 34, opacity: p}}>
              <path d="M12 14 H76 Q82 14 82 20 V52 Q82 58 76 58 H36 L18 72 V58 H12 Q6 58 6 52 V20 Q6 14 12 14 Z"
                fill="none" stroke={C.red} strokeWidth={4.5} strokeLinejoin="round"/>
              <line x1={22} y1={31} x2={66} y2={31} stroke={C.paper} strokeWidth={3.5} strokeLinecap="round" opacity={0.85}/>
              <line x1={22} y1={43} x2={52} y2={43} stroke={C.paper} strokeWidth={3.5} strokeLinecap="round" opacity={0.85}/>
            </svg>
            <div style={{fontSize: 88, fontWeight: 700, lineHeight: 1.2, maxWidth: 1460, color: C.paper}}>{question}</div>
            <div style={{width: 420 * p2, height: 5, backgroundColor: C.red, marginTop: 36}}/>
          </div>
        </AbsoluteFill>
      </Drift>
    </AbsoluteFill>
  );
};

/** D6 (S20–S23): MoneyFlow graphic (Illustration) replacing the arithmetic phase of MoneyMachine. */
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
          {/* Visual money flow row */}
          <div style={{position: "relative", width: 1500, height: 240, marginTop: 26}}>
            <Person x={220} y={120} o={ap(f, 0.15)} label="OLD ($10)"/>
            <div style={{position: "absolute", left: 640, top: 48, width: 220, height: 130, border: `5px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 36, fontWeight: 700, opacity: ap(f, 0.15)}}>MILLER</div>
            <Arrow x1={630} x2={290} y={100} o={ap(f, t.dollar, 14)} text="$1 / week" color={GREEN} up/>
            <Person x={1250} y={120} o={ap(f, t.dollar + 0.35)} label="NEW MONEY" color={C.red}/>
            <Arrow x1={1180} x2={875} y={135} o={ap(f, t.dollar + 0.55, 16)} text="$10 in" color={C.red}/>
          </div>
          {/* $1,000 a week · just to stand still */}
          <div style={{marginTop: 20, textAlign: "center"}}>
            <div style={{fontSize: 74, fontWeight: 700, color: C.red, opacity: ap(f, t.thousand)}}>
              $1,000 a week <span style={{color: C.ink, fontWeight: 400, fontStyle: "italic", fontSize: 56, opacity: ap(f, t.still)}}>· just to stand still</span>
            </div>
          </div>
          {/* NOT the stock market -> the line at the door + growing queue */}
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

/** S11: what a bucket shop was. */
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
              <div key={i} style={{fontFamily: "Courier New, monospace", fontSize: 50, lineHeight: 1.35, marginBottom: 20, opacity: ap(f, Math.min(l.at, 0.3)),
                backgroundImage: `linear-gradient(${C.highlighter}, ${C.highlighter})`, backgroundRepeat: "no-repeat",
                backgroundSize: `${ap(f, l.at + 0.2, 14) * 100}% 100%`}}>“…{l.text}…”</div>
            ))}
          </div>
        </AbsoluteFill>
      </Drift>
    </Paper>
  );
};

// ---- the money machine (S17–S26) and the crowd callback (S40–S42) ----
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
export const MoneyMachine: React.FC<{dur: number; t: MachineT}> = ({dur, t}) => {
  const f = useCurrentFrame();
  const s = f / FPS;
  const part2 = s >= t.arith - 0.2;
  const o2 = ap(f, t.arith - 0.2, 12);
  const GREEN = "#3f6b3a";
  // queue for the end (line at the door)
  const qN = Math.floor(interpolate(s, [t.line, t.longer, Math.max(t.longer + 0.1, Math.min(t.longer2, dur - 0.2)), Math.max(t.longer + 0.2, dur)], [3, 8, 13, 18], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  return (
    <Paper><Label/>
      <Drift dur={dur} to={1.03}>
        {!part2 || o2 < 1 ? (
          <AbsoluteFill style={{opacity: 1 - o2, transform: "scale(1.3)", transformOrigin: "50% 50%"}}>
            <div style={{position: "absolute", top: 190, width: "100%", textAlign: "center", fontSize: 40, letterSpacing: 10, color: C.muted, opacity: ap(f, t.title)}}>HOW THE MONEY MOVED</div>
            <div style={{position: "absolute", left: 230, top: 470, width: 220, height: 180, border: `5px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 40, fontWeight: 700, opacity: ap(f, t.title)}}>MILLER</div>
            <div style={{position: "absolute", left: 300, top: 360, fontSize: 110, color: C.red, fontWeight: 700, opacity: ap(f, t.where) * (s < t.next + 0.6 ? 1 : 0)}}>?</div>
            <Person x={720} y={560} o={ap(f, t.first)} label="FIRST"/>
            <Arrow x1={460} x2={680} y={500} o={ap(f, t.real, 14)} text="$1 a week" color={GREEN} up/>
            <Person x={1080} y={560} o={ap(f, t.next)} label="NEXT"/>
            <Arrow x1={1040} x2={470} y={650} o={ap(f, t.next + 0.6, 18)} text="$10" color={C.red}/>
            {t.friends.map((ft, i) => <Person key={i} x={1300 + i * 150} y={560} o={ap(f, ft)} color={C.muted}/>)}
          </AbsoluteFill>
        ) : null}
        {part2 ? (
          <AbsoluteFill style={{opacity: o2, alignItems: "center", paddingTop: 120}}>
            <div style={{fontSize: 40, letterSpacing: 10, color: C.muted}}>THE ARITHMETIC</div>
            <div style={{marginTop: 50, fontSize: 54, lineHeight: 1.6, width: 1300}}>
              <div style={{opacity: ap(f, t.one)}}>1 depositor gives <b>$10</b></div>
              <div style={{opacity: ap(f, t.owe)}}>He is owed <b style={{color: GREEN}}>$1 every week</b></div>
              <div style={{opacity: ap(f, t.needs) * (s < t.ten ? 1 : 0.35)}}>Paid from: <b style={{color: C.red}}>new money</b></div>
              <div style={{height: 3, backgroundColor: C.ink, margin: "18px 0", width: 1300 * ap(f, t.ten, 14)}}/>
              <div style={{opacity: ap(f, t.ten)}}>10 depositors → <b style={{color: C.red}}>$10</b> of new money a week</div>
              <div style={{opacity: ap(f, t.thousand)}}>1,000 depositors → <b style={{color: C.red}}>$1,000</b> a week</div>
              <div style={{opacity: ap(f, t.still), fontStyle: "italic"}}>…just to stand still.</div>
            </div>
            <div style={{position: "absolute", bottom: 150, left: 0, width: "100%", height: 200, opacity: ap(f, t.stock)}}>
              <div style={{position: "absolute", left: 150, top: 40, fontSize: 40}}>
                <span style={{textDecoration: s > t.stock + 0.8 ? "line-through" : "none", textDecorationColor: C.red, textDecorationThickness: 5}}>the stock market</span>
              </div>
              <div style={{position: "absolute", left: 150, top: 100, fontSize: 40, fontWeight: 700, color: C.red, opacity: ap(f, t.line)}}>the line at the door →</div>
              {Array.from({length: qN}).map((_, i) => <Person key={i} x={620 + i * 75} y={120} o={1} size={0.8} color={i < 3 ? C.ink : C.muted}/>)}
            </div>
          </AbsoluteFill>
        ) : null}
      </Drift>
    </Paper>
  );
};

/** S40–S42: the crowd as the proof (callback to the queue). */
export const CrowdProof: React.FC<{dur: number; tProof: number; tBooks: number; tHide: number}> = ({dur, tProof, tBooks, tHide}) => {
  const f = useCurrentFrame();
  const s = f / FPS;
  const n = Math.floor(interpolate(s, [0, tHide, dur], [6, 14, 26], {extrapolateRight: "clamp"}));
  return (
    <Paper><Label/>
      <Drift dur={dur} to={1.06} origin="20% 55%">
        <div style={{position: "absolute", top: 170, width: "100%", textAlign: "center", fontSize: 80, fontWeight: 700, opacity: ap(f, tProof)}}>The crowd <span style={{color: C.red}}>was</span> the proof.</div>
        {Array.from({length: n}).map((_, i) => <Person key={i} x={180 + i * 72} y={620} o={ap(f, i < 6 ? 0 : 0.1 * i)} size={0.9} color={i % 3 ? C.ink : C.muted}/>)}
        <div style={{position: "absolute", left: 160, top: 760, fontSize: 46, opacity: ap(f, tBooks)}}>
          the books: <span style={{color: C.red, fontWeight: 700}}>none</span>
        </div>
      </Drift>
    </Paper>
  );
};

/** S95: the thief vs the man who kept the money. */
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

/** S107–S108: closing words over the receipt. */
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

/** End card (v5): NEXT TIME + Snake Oil + sources (no channel name, no Ponzi line). */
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
            Library of Congress · NYPL · Smithsonian · Harper's Weekly (1885) · Edison film (1901). All images public domain or CC0. Narration: AI voice. Script and graphics: original.
          </div>
        </AbsoluteFill>
      </Drift>
    </AbsoluteFill>
  );
};
