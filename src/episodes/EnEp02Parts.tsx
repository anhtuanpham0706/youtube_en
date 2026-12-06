// Self-made archival illustrations for EN-EP02 "The Real Snake Oil Salesman" (Clark Stanley) — v1.
// All times are seconds from the scene start (same clock as en-fx marks).
import React from "react";
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from "remotion";
import {C, CardDrift, CardLabel, EASE, FONT, FPS, PaperBg} from "../en-fx";

const ap = (f: number, t: number, d = 10) =>
  EASE(interpolate(f, [t * FPS, t * FPS + d], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));

/** Scene 12 (S12): Abilene timeline ("Illustration") — no invented birth year. */
export const AbileneTimeline: React.FC<{dur: number; tAbilene: number; t1881: number; t27: number}> = ({dur, tAbilene, t1881, t27}) => {
  const f = useCurrentFrame();
  const line1 = ap(f, Math.max(0.1, tAbilene), 14);
  const p1881 = ap(f, t1881, 12);
  const p27 = ap(f, t27, 12);
  return (
    <PaperBg><CardLabel text="Illustration"/>
      <CardDrift dur={dur} to={1.03}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div style={{fontSize: 36, letterSpacing: 10, color: C.muted, marginBottom: 70, opacity: ap(f, 0.05)}}>
            STANLEY'S TIMELINE
          </div>
          <svg width={1520} height={360} viewBox="0 0 1520 360">
            {/* Axis */}
            <line x1={140} y1={170} x2={140 + 1240 * line1} y2={170} stroke={C.ink} strokeWidth={5}/>
            {/* Node 1: born (by his account) */}
            <g opacity={ap(f, 0.12)}>
              <circle cx={220} cy={170} r={14} fill={C.ink}/>
              <text x={220} y={120} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={36} fill={C.ink}>Born in Abilene</text>
              <text x={220} y={230} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={28} fill={C.muted}>(by his account)</text>
            </g>
            {/* Node 2: 1881 Abilene founded */}
            <g opacity={p1881}>
              <circle cx={760} cy={170} r={18} fill={C.red}/>
              <circle cx={760} cy={170} r={32} fill="none" stroke={C.red} strokeWidth={3}/>
              <text x={760} y={96} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={54} fill={C.red}>1881</text>
              <text x={760} y={232} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={32} fill={C.ink}>Abilene founded</text>
              <text x={760} y={272} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={28} fill={C.muted}>railroad arrives</text>
            </g>
            {/* Node 3: ≈ 27 years old */}
            <g opacity={p27}>
              <circle cx={1280} cy={170} r={16} fill={C.red}/>
              <text x={1280} y={108} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={52} fill={C.red}>≈ 27 years old</text>
              <text x={1280} y={232} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={28} fill={C.ink}>by his own math</text>
            </g>
          </svg>
        </AbsoluteFill>
      </CardDrift>
    </PaperBg>
  );
};

/** Scene 27 (S26–S27): Two-column Proof graphic ("WHAT YOU SAW" vs "WHAT YOU BOUGHT"). */
export const ProofComparison: React.FC<{dur: number; tDemo: number; tDoubt: number; tTrust: number; tEyes: number; tTruth: number; tSnake: number}> =
  ({dur, tDemo, tDoubt, tTrust, tEyes, tTruth, tSnake}) => {
    const f = useCurrentFrame();
    const GREEN = "#3f6b3a";
    const row = (label: string, at: number) => (
      <div style={{fontSize: 42, marginBottom: 22, display: "flex", alignItems: "center", gap: 18, opacity: ap(f, at, 10),
        transform: `translateY(${(1 - ap(f, at, 10)) * 18}px)`}}>
        <span style={{color: GREEN, fontWeight: 700}}>✓</span>
        <span>{label}</span>
      </div>
    );
    return (
      <PaperBg><CardLabel text="Illustration"/>
        <CardDrift dur={dur} to={1.03}>
          <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
            <div style={{display: "flex", gap: 110, width: 1460, justifyContent: "center", alignItems: "stretch"}}>
              {/* Left column: WHAT YOU SAW */}
              <div style={{flex: 1, backgroundColor: "#f7f1e2", border: `4px solid ${C.ink}`, padding: "44px 50px", boxShadow: "0 20px 50px rgba(0,0,0,.18)"}}>
                <div style={{fontSize: 32, letterSpacing: 6, color: GREEN, fontWeight: 700}}>WHAT YOU SAW</div>
                <div style={{height: 4, backgroundColor: GREEN, margin: "14px 0 32px", width: `${ap(f, 0.1, 14) * 100}%`}}/>
                {row("A live demonstration", tDemo)}
                {row("Doubt answered before asked", tDoubt)}
                {row("No need to trust the man", tTrust)}
                {row("Your own eyes", tEyes)}
                {row("A real snake, cut open", tTruth)}
              </div>
              {/* Right column: WHAT YOU BOUGHT */}
              <div style={{flex: 1, backgroundColor: "#f7f1e2", border: `4px solid ${C.red}`, padding: "44px 50px", boxShadow: "0 20px 50px rgba(0,0,0,.18)",
                display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
                <div>
                  <div style={{fontSize: 32, letterSpacing: 6, color: C.red, fontWeight: 700}}>WHAT YOU BOUGHT</div>
                  <div style={{height: 4, backgroundColor: C.red, margin: "14px 0 32px", width: `${ap(f, tEyes, 14) * 100}%`}}/>
                </div>
                <div style={{textAlign: "center", margin: "auto 0", opacity: ap(f, tSnake, 10), transform: `scale(${0.7 + 0.3 * ap(f, tSnake, 10)})`}}>
                  <div style={{fontSize: 180, fontWeight: 700, color: C.red, lineHeight: 1}}>?</div>
                  <div style={{fontSize: 34, fontStyle: "italic", color: C.muted, marginTop: 12}}>inside the sealed bottle</div>
                </div>
              </div>
            </div>
          </AbsoluteFill>
        </CardDrift>
      </PaperBg>
    );
  };

/** Scene 43 (S44): Mail arrows -> Providence, R.I. ("Illustration") with inset of ad75. */
export const ProvidenceMailMap: React.FC<{dur: number; tMail: number; tProv: number; adSrc: string}> = ({dur, tMail, tProv, adSrc}) => {
  const f = useCurrentFrame();
  const r1 = ap(f, tMail, 16);
  const r2 = ap(f, tMail + 0.25, 16);
  const r3 = ap(f, tMail + 0.5, 16);
  const pProv = ap(f, tProv, 10);
  return (
    <PaperBg><CardLabel text="Illustration"/>
      <CardDrift dur={dur} to={1.04}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div style={{display: "flex", alignItems: "center", gap: 60, width: 1640}}>
            <div style={{width: 460, backgroundColor: "#fff", padding: 12, boxShadow: "0 20px 50px rgba(0,0,0,.3)", transform: "rotate(-1.5deg)", flexShrink: 0}}>
              <Img src={adSrc} style={{width: "100%", height: 640, objectFit: "cover", objectPosition: "50% 85%"}}/>
              <div style={{fontFamily: FONT.serif, fontStyle: "italic", fontSize: 22, color: C.muted, textAlign: "center", marginTop: 8}}>
                Stanley's booklet, 1897 (leaf 75)
              </div>
            </div>
            <svg width={1080} height={680} viewBox="0 0 1080 680">
              {[160, 340, 520].map((y) => <line key={y} x1={40} y1={y} x2={1040} y2={y} stroke={C.muted} strokeWidth={1} strokeDasharray="6 8" opacity={0.35}/>)}
              {/* Simplified Rhode Island outline (west border, north MA border, Narragansett Bay cut on south-east) */}
              <path d="M520,120 L745,112 L795,180 L840,255 L865,360 L820,420 L775,385 L750,470 L725,415 L695,530 L615,575 L525,585 L505,410 Z"
                fill="#e6dac0" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" opacity={0.92}/>
              {/* Aquidneck Island */}
              <path d="M775,405 L810,395 L818,475 L780,485 Z"
                fill="#e6dac0" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" opacity={0.92}/>
              <text x={615} y={405} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={32} letterSpacing={4} fill={C.ink} opacity={0.78}>
                RHODE
              </text>
              <text x={615} y={445} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={32} letterSpacing={4} fill={C.ink} opacity={0.78}>
                ISLAND
              </text>
              {/* Mail routes from across the US converging on Providence (715, 250) */}
              <path d="M80,210 Q380,150 715,250" fill="none" stroke={C.red} strokeWidth={5} strokeDasharray={700} strokeDashoffset={700 * (1 - r1)}/>
              <path d="M80,360 Q390,320 715,250" fill="none" stroke={C.red} strokeWidth={5} strokeDasharray={700} strokeDashoffset={700 * (1 - r2)}/>
              <path d="M120,520 Q420,440 715,250" fill="none" stroke={C.red} strokeWidth={5} strokeDasharray={700} strokeDashoffset={700 * (1 - r3)}/>
              <text x={125} y={325} fontFamily={FONT.serif} fontStyle="italic" fontSize={34} fontWeight={700} fill={C.red} opacity={r1}>50¢ by mail →</text>
              <g opacity={pProv}>
                <circle cx={715} cy={250} r={14} fill={C.red}/>
                <circle cx={715} cy={250} r={28} fill="none" stroke={C.red} strokeWidth={3.5}/>
                <rect x={630} y={24} width={410} height={115} fill="#f7f1e2" stroke={C.red} strokeWidth={4} rx={4}/>
                <text x={835} y={74} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={38} fill={C.ink}>PROVIDENCE, R.I.</text>
                <text x={835} y={116} textAnchor="middle" fontFamily="Courier New, monospace" fontSize={26} fill={C.red}>P.O. Box 1482</text>
              </g>
            </svg>
          </div>
        </AbsoluteFill>
      </CardDrift>
    </PaperBg>
  );
};

/** Scene 49 (S50): "NEW LAW -> CONTRACT VOID -> NO AD MONEY" chain ("Illustration"). */
export const RedClauseFlow: React.FC<{dur: number; tLaw: number; tCancel: number; tIncome: number}> = ({dur, tLaw, tCancel, tIncome}) => {
  const f = useCurrentFrame();
  const box = (title: string, sub: string, at: number, red?: boolean) => {
    const p = ap(f, at, 10);
    return (
      <div style={{width: 410, padding: "44px 32px", backgroundColor: red ? C.red : "#f7f1e2", border: `5px solid ${red ? C.red : C.ink}`,
        color: red ? "#fff" : C.ink, textAlign: "center", opacity: p, transform: `translateY(${(1 - p) * 24}px)`,
        boxShadow: "0 20px 50px rgba(0,0,0,.2)"}}>
        <div style={{fontSize: 44, fontWeight: 700, letterSpacing: 2}}>{title}</div>
        <div style={{fontSize: 28, fontStyle: "italic", marginTop: 14, opacity: 0.85}}>{sub}</div>
      </div>
    );
  };
  const arrow = (at: number) => (
    <div style={{fontSize: 64, fontWeight: 700, color: C.red, opacity: ap(f, at, 8)}}>→</div>
  );
  return (
    <PaperBg><CardLabel text="Illustration"/>
      <CardDrift dur={dur}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <div style={{fontSize: 36, letterSpacing: 10, color: C.muted, marginBottom: 64, opacity: ap(f, 0.08)}}>THE RED CLAUSE</div>
          <div style={{display: "flex", alignItems: "center", gap: 36}}>
            {box("NEW LAW", "paper backs restriction", tLaw)}
            {arrow(tCancel)}
            {box("CONTRACT VOID", "clause triggered", tCancel)}
            {arrow(tIncome)}
            {box("NO AD MONEY", "paper cancels its income", tIncome, true)}
          </div>
        </AbsoluteFill>
      </CardDrift>
    </PaperBg>
  );
};

/** Scene 52 (S53–S54): Peruna bottle breakdown bar + Adams p. 12 inset ("Illustration"). */
export const PerunaChart: React.FC<{dur: number; tPeruna: number; tSeven: number; tHalf: number; tWater: number; tThree: number; adSrc: string}> =
  ({dur, tPeruna, tSeven, tHalf, tWater, tThree, adSrc}) => {
    const f = useCurrentFrame();
    const pHead = ap(f, tPeruna, 10);
    const pSeven = ap(f, tSeven, 10);
    const pHalf = ap(f, tHalf, 12);
    const pWater = ap(f, tWater, 14);
    const pThree = ap(f, tThree, 14);
    return (
      <PaperBg><CardLabel text="Illustration · source: S. H. Adams (1906), p. 12"/>
        <CardDrift dur={dur} to={1.03}>
          <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
            <div style={{position: "absolute", top: 70, right: 80, width: 240, backgroundColor: "#fff", padding: 8,
              boxShadow: "0 16px 40px rgba(0,0,0,.25)", transform: "rotate(2deg)", opacity: pHead}}>
              <Img src={adSrc} style={{width: "100%", height: 320, objectFit: "cover", objectPosition: "50% 45%"}}/>
              <div style={{fontSize: 18, fontStyle: "italic", color: C.muted, textAlign: "center", marginTop: 4}}>Adams (1906), p. 12</div>
            </div>
            <div style={{width: 1320, paddingRight: 160}}>
              <div style={{fontSize: 38, letterSpacing: 10, color: C.muted, opacity: pHead}}>INSIDE PERUNA</div>
              <div style={{fontSize: 64, fontWeight: 700, marginTop: 10, marginBottom: 44, opacity: pSeven}}>By the makers' own formula</div>
              {/* Stacked bar representing 100% of bottle */}
              <div style={{width: 1120, height: 130, border: `5px solid ${C.ink}`, display: "flex", backgroundColor: "#f7f1e2", overflow: "hidden", opacity: pSeven}}>
                {/* <0.5% drugs */}
                <div style={{width: `${2.2 * pHalf}%`, backgroundColor: C.red, height: "100%"}}/>
                {/* ~75% water */}
                <div style={{width: `${73.5 * pWater}%`, backgroundColor: "#7ea1b2", height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontSize: 42, fontWeight: 700, overflow: "hidden", whiteSpace: "nowrap"}}>
                  {pWater > 0.4 ? "WATER (≈ 3 parts)" : ""}
                </div>
                {/* ~25% alcohol */}
                <div style={{width: `${24.3 * pThree}%`, backgroundColor: "#c77b36", height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontSize: 36, fontWeight: 700, overflow: "hidden", whiteSpace: "nowrap"}}>
                  {pThree > 0.4 ? "ALCOHOL (1)" : ""}
                </div>
              </div>
              {/* Callouts below */}
              <div style={{display: "flex", justifyContent: "space-between", marginTop: 34, width: 1120}}>
                <div style={{opacity: pHalf}}>
                  <div style={{fontSize: 44, fontWeight: 700, color: C.red}}>7 drugs &lt; 0.5%</div>
                  <div style={{fontSize: 28, fontStyle: "italic", color: C.muted}}>less than half of one percent</div>
                </div>
                <div style={{textAlign: "right", opacity: pThree}}>
                  <div style={{fontSize: 44, fontWeight: 700, color: C.ink}}>Water 3 : Alcohol 1</div>
                  <div style={{fontSize: 28, fontStyle: "italic", color: C.muted}}>roughly 99.5% of the bottle</div>
                </div>
              </div>
            </div>
          </AbsoluteFill>
        </CardDrift>
      </PaperBg>
    );
  };

/** Scene 57 (S59–S60): Pure Food and Drug Act card ("Illustration"). */
export const PureFoodActCard: React.FC<{dur: number; tRoos: number; tSigned: number; tLying: number; tFederal: number}> =
  ({dur, tRoos, tSigned, tLying, tFederal}) => {
    const f = useCurrentFrame();
    const pR = ap(f, tRoos, 10);
    const pS = ap(f, tSigned, 12);
    const pL = ap(f, tLying, 10);
    const pF = ap(f, tFederal, 12);
    return (
      <PaperBg><CardLabel text="Illustration"/>
        <CardDrift dur={dur}>
          <AbsoluteFill style={{alignItems: "center", justifyContent: "center", padding: "0 160px"}}>
            <div style={{width: 1380, backgroundColor: "#f7f1e2", border: `5px solid ${C.ink}`, padding: "64px 90px",
              boxShadow: "0 24px 60px rgba(0,0,0,.22)", textAlign: "center"}}>
              <div style={{fontSize: 34, letterSpacing: 10, color: C.red, fontWeight: 700, opacity: ap(f, 0.1)}}>JUNE 30, 1906</div>
              <div style={{fontSize: 32, fontStyle: "italic", color: C.muted, marginTop: 10, opacity: pR}}>Signed by President Theodore Roosevelt</div>
              <div style={{fontSize: 78, fontWeight: 700, marginTop: 16, opacity: pS, transform: `translateY(${(1 - pS) * 20}px)`}}>
                PURE FOOD AND DRUG ACT
              </div>
              <div style={{width: 520 * pS, height: 5, backgroundColor: C.red, margin: "30px auto"}}/>
              <div style={{fontSize: 46, lineHeight: 1.35, color: C.ink}}>
                <span style={{opacity: pL}}>Lying about contents across state lines → </span>
                <span style={{color: C.red, fontWeight: 700, opacity: pF}}>federal offense</span>
              </div>
            </div>
          </AbsoluteFill>
        </CardDrift>
      </PaperBg>
    );
  };

/** Scene 58 (S61–S63): Law timeline 1906 -> 1911 U.S. v. Johnson -> 1912 Sherley Amendment ("Illustration"). */
export const LawTimeline: React.FC<{
  dur: number;
  t1911: number;
  tContents: number;
  tCure: number;
  t1912: number;
  tFalsely: number;
  tCatch: number;
  tDeceive: number;
  tCharge: number;
}> =
  ({dur, t1911, tContents, tCure, t1912, tFalsely, tCatch, tDeceive, tCharge}) => {
    const f = useCurrentFrame();
    const p11 = ap(f, t1911, 12);
    const pCon = ap(f, tContents, 10);
    const pCure = ap(f, tCure, 12);
    const p12 = ap(f, t1912, 12);
    const pFal = ap(f, tFalsely, 10);
    const pCat = ap(f, tCatch, 10);
    const pDec = ap(f, tDeceive, 12);
    const pChg = ap(f, tCharge, 10);
    return (
      <PaperBg><CardLabel text="Illustration"/>
        <CardDrift dur={dur} to={1.03}>
          <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
            <div style={{fontSize: 34, letterSpacing: 10, color: C.muted, marginBottom: 42, opacity: ap(f, 0.08)}}>CLOSING THE LOOPHOLE</div>
            <svg width={1580} height={340} viewBox="0 0 1580 340">
              <line x1={120} y1={130} x2={1460} y2={130} stroke={C.ink} strokeWidth={5}/>
              {/* 1906 */}
              <g opacity={ap(f, 0.1)}>
                <circle cx={200} cy={130} r={14} fill={C.ink}/>
                <text x={200} y={86} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={44} fill={C.ink}>1906</text>
                <text x={200} y={190} textAnchor="middle" fontFamily={FONT.serif} fontSize={28} fill={C.muted}>Pure Food &amp; Drug Act</text>
                <text x={200} y={226} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={26} fill={C.muted}>contents only</text>
              </g>
              {/* 1911 */}
              <g opacity={p11}>
                <circle cx={720} cy={130} r={16} fill={C.ink}/>
                <text x={720} y={86} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={48} fill={C.ink}>1911</text>
                <text x={720} y={190} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={30} fill={C.ink}>U.S. v. Johnson</text>
                <text x={720} y={228} textAnchor="middle" fontFamily={FONT.serif} fontSize={26} fill={C.muted} opacity={pCon}>contents covered</text>
                <text x={720} y={266} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={30} fill={C.red} opacity={pCure}>
                  cures not covered
                </text>
              </g>
              {/* 1912 */}
              <g opacity={p12}>
                <circle cx={1280} cy={130} r={18} fill={C.red}/>
                <circle cx={1280} cy={130} r={30} fill="none" stroke={C.red} strokeWidth={3}/>
                <text x={1280} y={86} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={48} fill={C.red}>1912</text>
                <text x={1280} y={190} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={30} fill={C.ink}>Sherley Amendment</text>
                <text x={1280} y={234} textAnchor="middle" fontFamily={FONT.serif} fontSize={30} fill={C.ink} opacity={pFal}>
                  false <tspan fontStyle="italic" fontWeight={700} fill={C.red}>and fraudulent</tspan>
                </text>
              </g>
            </svg>
            <div style={{fontSize: 30, letterSpacing: 6, color: C.muted, fontWeight: 700, marginBottom: 14, opacity: pCat}}>
              THE CATCH · A HIGH BAR TO PROVE
            </div>
            <div style={{padding: "16px 42px", backgroundColor: "#f7f1e2", border: `4px solid ${C.red}`,
              fontSize: 44, fontWeight: 700, color: C.ink, opacity: pDec, transform: `translateY(${(1 - pDec) * 18}px)`}}>
              <span style={{color: C.red, textDecoration: "underline"}}>fraudulent</span> = intent to deceive
            </div>
            <div style={{marginTop: 18, fontSize: 30, fontStyle: "italic", color: C.red, opacity: pChg}}>
              Remember this bar when we read the charge against Stanley.
            </div>
          </AbsoluteFill>
        </CardDrift>
      </PaperBg>
    );
  };

/** Scene 58b (S62): Close-up 1912 Sherley Amendment milestone card ("Illustration"). */
export const SherleyCard: React.FC<{
  dur: number;
  t1912: number;
  tGap: number;
  tFalsely: number;
  tLaw: number;
}> = ({dur, t1912, tGap, tFalsely, tLaw}) => {
  const f = useCurrentFrame();
  const p12 = ap(f, Math.max(0.08, t1912), 12);
  const pGap = ap(f, tGap, 12);
  const pFal = ap(f, tFalsely, 12);
  const pLaw = ap(f, tLaw, 10);
  return (
    <PaperBg><CardLabel text="Illustration · Sherley Amendment, Aug. 23, 1912 (37 Stat. 416)"/>
      <CardDrift dur={dur} to={1.04}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center", padding: "0 140px"}}>
          <div style={{width: 1460, textAlign: "center"}}>
            <div style={{fontSize: 32, letterSpacing: 10, color: C.muted, marginBottom: 24, opacity: p12}}>
              CONGRESS CLOSES THE LOOPHOLE
            </div>
            <svg width={1280} height={190} viewBox="0 0 1280 190" style={{display: "block", margin: "0 auto 18px"}}>
              <line x1={140} y1={95} x2={140 + 1000 * pGap} y2={95} stroke={C.ink} strokeWidth={5}/>
              <g opacity={0.55}>
                <circle cx={260} cy={95} r={14} fill={C.muted}/>
                <text x={260} y={56} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={36} fill={C.muted}>1911</text>
                <text x={260} y={148} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={26} fill={C.muted}>cures not covered</text>
              </g>
              <g opacity={p12}>
                <circle cx={960} cy={95} r={22} fill={C.red}/>
                <circle cx={960} cy={95} r={38} fill="none" stroke={C.red} strokeWidth={4}/>
                <text x={960} y={48} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={58} fill={C.red}>1912</text>
                <text x={960} y={154} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={32} fill={C.ink}>Sherley Amendment</text>
              </g>
            </svg>
            <div style={{
              display: "inline-block",
              backgroundColor: "#f7f1e2",
              border: `5px solid ${C.red}`,
              padding: "28px 60px",
              boxShadow: "0 20px 52px rgba(0,0,0,.22)",
              opacity: pFal,
              transform: `translateY(${(1 - pFal) * 18}px)`,
            }}>
              <div style={{fontSize: 54, fontWeight: 700, color: C.ink}}>
                Cure claims made <span style={{color: C.red, fontStyle: "italic", textDecoration: "underline"}}>falsely and fraudulently</span>
              </div>
              <div style={{fontSize: 34, color: C.muted, marginTop: 14, opacity: pLaw}}>
                now a federal offense across state lines
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </CardDrift>
    </PaperBg>
  );
};

/** Scene 60 (S65): Rhode Island -> Massachusetts state-line map ("Illustration"). */
export const RiMaMap: React.FC<{dur: number; tJan: number; tShip: number; tCross: number; tMass: number; tLine: number}> = ({dur, tJan, tShip, tCross, tMass, tLine}) => {
  const f = useCurrentFrame();
  const s = f / FPS;
  const r = ap(f, tCross, 24);
  const pShip = ap(f, tShip, 10);
  const pM = ap(f, tMass, 10);
  const lineGlow = s >= tLine;
  return (
    <PaperBg><CardLabel text="Illustration"/>
      <CardDrift dur={dur} to={1.04}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          <svg width={1360} height={800} viewBox="0 0 1360 800">
            {[180, 400, 620].map((y) => <line key={y} x1={120} y1={y} x2={1240} y2={y} stroke={C.muted} strokeWidth={1} strokeDasharray="6 8" opacity={0.35}/>)}
            {/* State line between RI and MA */}
            <line x1={180} y1={370} x2={1180} y2={370} stroke={lineGlow ? C.red : C.ink} strokeWidth={lineGlow ? 7 : 3.5}
              strokeDasharray="16 10" opacity={lineGlow ? 1 : 0.7}/>
            <text x={200} y={338} fontFamily={FONT.serif} fontWeight={700} fontSize={34} fill={lineGlow ? C.red : C.ink}>MASSACHUSETTS</text>
            <text x={200} y={422} fontFamily={FONT.serif} fontStyle="italic" fontSize={30} fill={C.muted}>RHODE ISLAND</text>
            {lineGlow ? (
              <g opacity={ap(f, tLine, 8)}>
                <rect x={830} y={336} width={340} height={62} fill={C.red} rx={4}/>
                <text x={1000} y={378} textAnchor="middle" fontFamily={FONT.sans} fontWeight={700} fontSize={26} letterSpacing={3} fill="#fff">FEDERAL JURISDICTION</text>
              </g>
            ) : null}
            {/* Route Providence (620, 620) -> Massachusetts (660, 190) */}
            <path d="M620,620 Q600,400 660,190" fill="none" stroke={C.red} strokeWidth={7} strokeDasharray={520} strokeDashoffset={520 * (1 - r)}/>
            <circle cx={620} cy={620} r={14} fill={C.ink}/>
            <text x={655} y={630} fontFamily={FONT.serif} fontWeight={700} fontSize={40} fill={C.ink}>PROVIDENCE, R.I.</text>
            <g opacity={pShip}>
              <rect x={655} y={475} width={450} height={62} fill="#f7f1e2" stroke={C.ink} strokeWidth={3} rx={4}/>
              <text x={880} y={515} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={28} fill={C.ink}>Snake Oil Liniment shipment</text>
            </g>
            <g opacity={pM}>
              <circle cx={660} cy={190} r={16} fill={C.red}/>
              <circle cx={660} cy={190} r={30} fill="none" stroke={C.red} strokeWidth={3.5}/>
              <text x={700} y={200} fontFamily={FONT.serif} fontWeight={700} fontSize={42} fill={C.ink}>SHIPMENT SEIZED</text>
            </g>
          </svg>
          <div style={{position: "absolute", top: 96, left: 40, fontFamily: FONT.sans, fontWeight: 700, fontSize: 30, letterSpacing: 8,
            color: "#fff", backgroundColor: "rgba(12,10,7,.8)", padding: "6px 16px", borderRadius: 4, opacity: ap(f, tJan)}}>
            <span style={{color: C.red}}>■ </span>JAN. 9, 1915
          </div>
        </AbsoluteFill>
      </CardDrift>
    </PaperBg>
  );
};

/** Scenes 62–63 (S67–S70): "INSIDE THE BOTTLE" tally column (overlay on right in S67–S69, full card in S70). */
export const InsideBottleList: React.FC<{
  items: {text: string; at: number; bad?: boolean}[];
  standalone?: boolean;
  dur?: number;
}> = ({items, standalone = false, dur = 4}) => {
  const f = useCurrentFrame();
  const panel = (
    <div style={{
      width: standalone ? 920 : 470,
      backgroundColor: "rgba(244, 236, 216, 0.96)",
      border: `5px solid ${C.ink}`,
      padding: standalone ? "56px 68px" : "28px 34px",
      boxShadow: "0 24px 60px rgba(0,0,0,.45)",
      fontFamily: FONT.serif,
      color: C.ink,
    }}>
      <div style={{fontSize: standalone ? 36 : 24, letterSpacing: 6, color: C.muted, fontWeight: 700, marginBottom: 14}}>
        INSIDE THE BOTTLE
      </div>
      <div style={{height: 4, backgroundColor: C.ink, marginBottom: standalone ? 34 : 20}}/>
      {items.map((it, i) => {
        const p = ap(f, it.at, 10);
        return (
          <div key={i} style={{
            fontSize: standalone ? (it.bad ? 64 : 40) : 30,
            fontWeight: it.bad ? 700 : 500,
            color: it.bad ? C.red : C.ink,
            marginBottom: standalone ? 20 : 14,
            marginTop: it.bad ? 24 : 0,
            paddingTop: it.bad ? 18 : 0,
            borderTop: it.bad ? `4px solid ${C.red}` : "none",
            opacity: p,
            transform: `translateX(${(1 - p) * 24}px)`,
            display: "flex",
            justifyContent: "space-between",
          }}>
            <span>{it.text}</span>
            {it.bad ? <span>✗</span> : null}
          </div>
        );
      })}
    </div>
  );
  if (standalone) {
    return (
      <PaperBg><CardLabel text="Illustration · USDA Bureau of Chemistry, N.J. 4944"/>
        <CardDrift dur={dur}>
          <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>{panel}</AbsoluteFill>
        </CardDrift>
      </PaperBg>
    );
  }
  return <div style={{position: "absolute", right: 32, top: 110}}>{panel}</div>;
};
