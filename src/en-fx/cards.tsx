// Shared episode cards: ThesisCard, QuestionCard, TextCard, CourtQuote, EpEndCard.
// All times are seconds from the scene start (same clock as en-fx marks).
import React from "react";
import {AbsoluteFill, Img, interpolate, useCurrentFrame} from "remotion";
import {C, EASE, FONT, FPS} from "./theme";
import {SourceTag} from "./type";

const ap = (f: number, t: number, d = 10) =>
  EASE(interpolate(f, [t * FPS, t * FPS + d], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));

export const CardLabel: React.FC<{text?: string; pill?: boolean}> = ({text = "Illustration", pill = false}) =>
  pill ? (
    <div style={{position: "absolute", top: 32, left: 40, fontFamily: FONT.serif, fontSize: 24, color: C.paper, letterSpacing: 0.5,
      backgroundColor: "rgba(12,10,7,.78)", padding: "6px 14px", borderRadius: 4}}>{text}</div>
  ) : (
    <div style={{position: "absolute", top: 32, left: 40, fontFamily: FONT.serif, fontStyle: "italic", fontSize: 24, color: C.muted}}>{text}</div>
  );

export const PaperBg: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${C.paper} 0%, ${C.paperDim} 100%)`, fontFamily: FONT.serif, color: C.ink}}>
    {children}
  </AbsoluteFill>
);

export const CardDrift: React.FC<{children: React.ReactNode; dur: number; to?: number; origin?: string}> = ({children, dur, to = 1.04, origin = "50% 45%"}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, dur * FPS], [1, to], {extrapolateRight: "clamp"});
  return <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: origin}}>{children}</AbsoluteFill>;
};

/** Blurred archival background + open-loop thesis question(s).
 * Supports Ep1 props (tEnded, tWho) or general multi-line `lines`. */
export const ThesisCard: React.FC<{
  dur: number;
  bgSrc: string;
  tEnded?: number;
  tWho?: number;
  lines?: {text: string; at: number; red?: boolean}[];
  ruleAt?: number;
}> = ({dur, bgSrc, tEnded = 0.2, tWho = 1.5, lines, ruleAt}) => {
  const f = useCurrentFrame();
  const items = lines ?? [{text: "Who ended up with the money?", at: tEnded}];
  const line = ap(f, ruleAt ?? tWho, 14);
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, fontFamily: FONT.serif, color: C.paper, overflow: "hidden"}}>
      <CardDrift dur={dur} to={1.08}>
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
      </CardDrift>
      <AbsoluteFill style={{background: "radial-gradient(ellipse at center, rgba(16,12,8,0.28) 0%, rgba(16,12,8,0.82) 100%)"}}/>
      <CardDrift dur={dur} to={1.06}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center", padding: items.length > 1 ? "0 90px" : "0 150px"}}>
          <div style={{textAlign: "center", maxWidth: items.length > 1 ? 1740 : 1520}}>
            {items.map((it, i) => {
              const qShow = ap(f, it.at, 12);
              return (
                <div
                  key={i}
                  style={{
                    fontSize: items.length > 1 ? 72 : 108,
                    fontWeight: 700,
                    lineHeight: 1.2,
                    color: it.red ? "#ff7a68" : C.paper,
                    marginBottom: i < items.length - 1 ? 30 : 0,
                    opacity: qShow,
                    transform: `translateY(${(1 - qShow) * 22}px)`,
                  }}
                >
                  {it.text}
                </div>
              );
            })}
            <div style={{width: 560 * line, height: 6, backgroundColor: C.red, margin: "34px auto 0"}}/>
          </div>
        </AbsoluteFill>
      </CardDrift>
    </AbsoluteFill>
  );
};

/** Open question card: optional pre-lines timed before the main question appears at `at`. */
export const QuestionCard: React.FC<{
  dur: number;
  question: string;
  at: number;
  iconAt?: number;
  ruleAt?: number;
  pre?: {text: string; at: number}[];
  post?: {text: string; at: number};
  bgSrc?: string;
  bgTag?: string;
  transparentBg?: boolean;
  /** Dark ink, for a card sitting on a light picture. Default stays white. */
  ink?: boolean;
  /** Brightness of `bgSrc`. Default 0.25 keeps other episodes unchanged. */
  bgBrightness?: number;
}> = ({dur, question, at, iconAt, ruleAt, pre = [], post, bgSrc, bgTag, transparentBg = false, ink = false, bgBrightness = 0.25}) => {
  const f = useCurrentFrame();
  const qOp = ap(f, at, 12);
  const iOp = ap(f, iconAt ?? at, 10);
  const ruleOp = ap(f, ruleAt ?? (at + 0.15), 14);
  return (
    <AbsoluteFill style={{backgroundColor: transparentBg ? "transparent" : C.ink, fontFamily: FONT.serif, color: "#fff", overflow: "hidden"}}>
      {bgSrc ? (
        <CardDrift dur={dur} to={1.07}>
          <Img src={bgSrc} style={{width: "100%", height: "100%", objectFit: "cover", filter: `grayscale(1) blur(8px) brightness(${bgBrightness})`}}/>
        </CardDrift>
      ) : null}
      <CardDrift dur={dur} to={1.05}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center", padding: "0 180px"}}>
          <div style={{textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center"}}>
            <svg width={88} height={80} viewBox="0 0 88 80" style={{marginBottom: 30, opacity: iOp, transform: `scale(${0.85 + 0.15 * iOp})`}}>
              <path d="M12 14 H76 Q82 14 82 20 V52 Q82 58 76 58 H36 L18 72 V58 H12 Q6 58 6 52 V20 Q6 14 12 14 Z"
                fill="none" stroke={C.red} strokeWidth={4.5} strokeLinejoin="round"/>
              <line x1={22} y1={31} x2={66} y2={31} stroke={ink ? C.ink : C.paper} strokeWidth={3.5} strokeLinecap="round" opacity={0.9}/>
              <line x1={22} y1={43} x2={52} y2={43} stroke={ink ? C.ink : C.paper} strokeWidth={3.5} strokeLinecap="round" opacity={0.9}/>
            </svg>
            {pre.length > 0 ? (
              <div style={{display: "flex", gap: 44, marginBottom: 40, flexWrap: "wrap", justifyContent: "center"}}>
                {pre.map((item, i) => {
                  const p = ap(f, item.at, 10);
                  return (
                    <div key={i} style={{fontSize: 46, color: ink ? C.ink : C.paper, fontStyle: "italic", opacity: p * (1 - 0.12 * qOp),
                      transform: `translateY(${(1 - p) * 16}px)`}}>
                      {item.text}
                    </div>
                  );
                })}
              </div>
            ) : null}
            <div style={{fontSize: 88, fontWeight: 700, lineHeight: 1.2, maxWidth: 1460, color: ink ? C.ink : C.paper, opacity: qOp,
              transform: `translateY(${(1 - qOp) * 20}px)`}}>
              {question}
            </div>
            <div style={{width: 420 * ruleOp, height: 5, backgroundColor: C.red, marginTop: 34}}/>
            {post ? (
              <div style={{fontSize: 40, fontStyle: "italic", color: ink ? C.muted : C.paperDim, marginTop: 28, opacity: ap(f, post.at, 10)}}>
                {post.text}
              </div>
            ) : null}
          </div>
        </AbsoluteFill>
      </CardDrift>
      {bgSrc && bgTag ? <SourceTag text={bgTag}/> : null}
    </AbsoluteFill>
  );
};

/** Plain text card: lines appear on their words. */
export const TextCard: React.FC<{dur: number; lines: {text: string; at: number; red?: boolean; small?: boolean}[]; label?: string; labelPill?: boolean}> = ({dur, lines, label, labelPill}) => {
  const f = useCurrentFrame();
  return (
    <PaperBg>{label ? <CardLabel text={label} pill={labelPill}/> : null}
      <CardDrift dur={dur}>
        <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
          {lines.map((l, i) => (
            <div key={i} style={{fontSize: l.small ? 46 : 78, fontWeight: l.small ? 400 : 700, color: l.red ? C.red : C.ink, opacity: ap(f, l.at),
              transform: `translateY(${(1 - ap(f, l.at)) * 24}px)`, marginBottom: 30, textAlign: "center", maxWidth: 1500}}>{l.text}</div>
          ))}
        </AbsoluteFill>
      </CardDrift>
    </PaperBg>
  );
};

/** Typed transcription of a court/archival record: citation & rule appear immediately so the card is never blank,
 * while each quote line appears cleanly on its exact cue `l.at`. */
export const CourtQuote: React.FC<{dur: number; lines: {text: string; at: number; quoted?: boolean}[]; cite: string; label?: string; labelPill?: boolean}> =
  ({dur, lines, cite, label = "Court record, transcribed", labelPill}) => {
    const f = useCurrentFrame();
    const head = ap(f, 0.05, 10);
    return (
      <PaperBg><CardLabel text={label} pill={labelPill}/>
        <CardDrift dur={dur}>
          <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
            <div style={{width: 1400, backgroundColor: "#f7f1e2", boxShadow: "0 30px 60px rgba(0,0,0,.25)", padding: "64px 90px", opacity: head}}>
              <div style={{fontFamily: "Courier New, monospace", fontSize: 30, fontWeight: 700, color: C.ink, marginBottom: 14}}>{cite}</div>
              <div style={{width: 360 * ap(f, 0.12, 14), height: 4, backgroundColor: C.red, marginBottom: 30}}/>
              {lines.map((l, i) => {
                const isPara = l.quoted === false;
                return (
                  <div key={i} style={{
                    fontFamily: isPara ? FONT.serif : "Courier New, monospace",
                    fontStyle: isPara ? "italic" : "normal",
                    fontSize: isPara ? 46 : 50,
                    lineHeight: 1.35,
                    marginBottom: 20,
                    opacity: ap(f, l.at),
                    color: isPara ? C.muted : C.ink,
                    backgroundImage: isPara ? undefined : `linear-gradient(${C.highlighter}, ${C.highlighter})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: isPara ? undefined : `${ap(f, l.at + 0.2, 14) * 100}% 100%`,
                  }}>
                    {isPara ? l.text : `“…${l.text}…”`}
                  </div>
                );
              })}
            </div>
          </AbsoluteFill>
        </CardDrift>
      </PaperBg>
    );
  };

/** End card: NEXT TIME + next episode title + optional archival thumbnail(s) + sources. */
export const EpEndCard: React.FC<{
  dur: number;
  tNext: number;
  tTitle: number;
  tSnake: number;
  nextTitle?: string;
  nextSub?: string;
  midThumb?: {src: string; caption?: string; at: number; imgW?: number; imgH?: number; crop?: [number, number, number, number]};
  thumbSrc?: string;
  thumbCaption?: string;
  thumbAt?: number;
  bgSrc?: string;
  bgTag?: string;
  bgBrightness?: number;
  captionSize?: number;
  captionBold?: boolean;
  driftTo?: number;
  sources?: React.ReactNode;
}> = ({
  dur, tNext, tTitle, tSnake,
  nextTitle = "The Real Snake Oil Salesman",
  nextSub,
  midThumb,
  thumbSrc,
  thumbCaption,
  thumbAt,
  bgSrc,
  bgTag,
  bgBrightness = 0.16,
  captionSize = 22,
  captionBold = false,
  driftTo = 1.03,
  sources,
}) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [(dur - 0.8) * FPS, dur * FPS], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const midOp = midThumb ? ap(f, midThumb.at, 12) : 0;
  const thOp = ap(f, thumbAt ?? tSnake, 12);
  const immediateOpen = Boolean(bgSrc && tNext <= 0.1);
  const nextOp = immediateOpen
    ? interpolate(f, [0, 8], [0.8, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})
    : ap(f, tNext);
  const nextRule = immediateOpen
    ? Math.max(0.3, ap(f, tNext, 16))
    : ap(f, tNext + 0.3, 20);
  const renderMidImg = () => {
    if (!midThumb) return null;
    if (midThumb.crop && midThumb.imgW && midThumb.imgH) {
      const [cx, cy, cw, ch] = midThumb.crop;
      const boxW = 332;
      const boxH = Math.round((ch / cw) * boxW);
      const scale = boxW / cw;
      return (
        <div style={{width: boxW, height: boxH, overflow: "hidden", position: "relative", backgroundColor: "#e8dfc8"}}>
          <Img
            src={midThumb.src}
            style={{
              position: "absolute",
              left: -cx * scale,
              top: -cy * scale,
              width: midThumb.imgW * scale,
              height: midThumb.imgH * scale,
              maxWidth: "none",
              filter: "sepia(.15) contrast(1.12)",
            }}
          />
        </div>
      );
    }
    return <Img src={midThumb.src} style={{width: "100%", height: 250, objectFit: "cover", filter: "sepia(.15) contrast(1.1)"}}/>;
  };
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, fontFamily: FONT.serif, color: C.paper, overflow: "hidden"}}>
      {bgSrc ? (
        <CardDrift dur={dur} to={1.06}>
          <Img src={bgSrc} style={{width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.06)", filter: `grayscale(1) blur(14px) brightness(${bgBrightness})`}}/>
        </CardDrift>
      ) : null}
      <CardDrift dur={dur} to={driftTo} origin="50% 48%">
        <AbsoluteFill style={{padding: "130px 150px", opacity: out}}>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 50}}>
            <div style={{flex: 1}}>
              <div style={{fontSize: 44, letterSpacing: 12, color: C.paperDim, opacity: nextOp}}>NEXT TIME</div>
              <div style={{width: 300 * nextRule, height: 5, backgroundColor: C.red, margin: "18px 0 8px"}}/>
              <div style={{fontSize: 98, fontWeight: 700, marginTop: 14, lineHeight: 1.12, opacity: ap(f, tTitle), transform: `translateY(${(1 - ap(f, tTitle)) * 24}px)`}}>
                {nextTitle}
              </div>
              {nextSub ? (
                <div style={{fontSize: 48, fontStyle: "italic", color: C.paperDim, marginTop: 18, opacity: ap(f, tSnake, 12)}}>
                  {nextSub}
                </div>
              ) : null}
              <div style={{width: 720 * ap(f, tSnake, 16), height: 5, backgroundColor: C.red, marginTop: 18}}/>
            </div>
            <div style={{display: "flex", alignItems: "flex-start", gap: 28, flexShrink: 0}}>
              {midThumb ? (
                <div style={{width: 360, opacity: midOp, transform: `translateY(${(1 - midOp) * 20}px) rotate(-2deg)`,
                  backgroundColor: captionBold ? "#fbf7ed" : C.paper, padding: "14px 14px 28px", boxShadow: "0 20px 50px rgba(0,0,0,.6)", marginTop: 40}}>
                  {renderMidImg()}
                  {midThumb.caption ? (
                    <div style={{fontFamily: FONT.serif, fontStyle: captionBold ? "normal" : "italic", fontWeight: captionBold ? 700 : 400, fontSize: captionSize, color: C.ink, textAlign: "center", marginTop: 12}}>
                      {midThumb.caption}
                    </div>
                  ) : null}
                </div>
              ) : null}
              {thumbSrc ? (
                <div style={{width: 360, opacity: thOp, transform: `translateY(${(1 - thOp) * 20}px) rotate(1.5deg)`,
                  backgroundColor: captionBold ? "#fbf7ed" : C.paper, padding: "14px 14px 36px", boxShadow: "0 20px 50px rgba(0,0,0,.6)"}}>
                  <Img src={thumbSrc} style={{width: "100%", height: 420, objectFit: "cover", objectPosition: "50% 25%", filter: "grayscale(1) contrast(1.08)"}}/>
                  {thumbCaption ? (
                    <div style={{fontFamily: FONT.serif, fontStyle: "italic", fontWeight: captionBold ? 600 : 400, fontSize: captionBold ? Math.max(24, captionSize - 4) : captionSize, color: C.ink, textAlign: "center", marginTop: 10}}>
                      {thumbCaption}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
          <div style={{position: "absolute", left: 150, right: 150, bottom: 64, fontSize: 23, lineHeight: 1.55, opacity: 0.8 * ap(f, tSnake + 0.4)}}>
            {sources ?? (
              <>
                Sources: Arthur Train, <i>True Stories of Crime From the District Attorney's Office</i> (1908), via Internet Archive · <i>People v. Miller</i>, 169 N.Y. 339 (1902) ·
                The Scranton Tribune, The Star (Reynoldsville), The Columbian (Bloomsburg), 1899, and Evening Public Ledger (Philadelphia), 1920, via the Pennsylvania Newspaper Archive ·
                Library of Congress · NYPL · Smithsonian · Wikimedia Commons · Harper's Weekly (1885) · Edison film (1901). All images public domain or CC0. Narration: AI voice. Script and graphics: original.
              </>
            )}
          </div>
        </AbsoluteFill>
      </CardDrift>
      {bgSrc && bgTag ? <SourceTag text={bgTag}/> : null}
    </AbsoluteFill>
  );
};
