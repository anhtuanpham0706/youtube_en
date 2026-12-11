// Short 2 v3 (11/12/2026): hook rebuild. Opens on a running man + full headline at frame 0, loops on the closing question.
import React from "react";
import {AbsoluteFill, interpolate, OffthreadVideo, staticFile, useCurrentFrame} from "remotion";
import timing from "./ep01-s2v3-timing.json";
import marksJson from "../../public/en-ep01/data/marks.json";
import {Box, C, EASE_OUT, FPS, Highlight, makeWordClock, type Line, type Rect} from "../en-fx";
import {ShortBadge, ShortBigCallout, ShortCamera, ShortPersonTag, ShortTrack, ShortVideo, focusV, type ShortScene} from "./ShortTrack";

const T = timing as unknown as {total: number; speechEnd: number; lines: Line[]};
const M = marksJson as unknown as Record<string, {rects: Rect[]}>;
export const EN_EP01_S2V3_DURATION = Math.round(T.total * FPS);

const raw = (f: string) => staticFile(`en-ep01/raw/${f}`);
const page = (f: string) => staticFile(`en-ep01/shorts/${f}`);
const chase = staticFile("en-ep01/film/1904-silent-how-a-french-nobleman-got-a-w.mp4");
const TRAIN = "Arthur Train, True Stories of Crime (1908)";
const CHASE_TAG = "Edison comedy film, 1904 (illustrative)";
const BLACK = "'Arial Black', Arial, sans-serif";

const word = makeWordClock(T.lines);
const cue = (id: string, w: string, nth = 0) => word(id, w, nth, "t0");

/** Two-line headline in white + red boxes. Fully visible at `at` (no fade on frame 0). */
const Headline: React.FC<{a: string; b: string; y?: number; size?: number; at?: number; bAt?: number}> = ({a, b, y = 190, size = 104, at = 0, bAt}) => {
  const t = useCurrentFrame() / FPS;
  if (t < at) return null;
  const punch = (s: number) => (s <= 0 ? 1 : 1 + 0.12 * (1 - EASE_OUT(interpolate(t - s, [0, 0.22], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}))));
  const box = (bg: string, fg: string, s: number): React.CSSProperties => ({
    fontFamily: BLACK, fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: -3, color: fg, backgroundColor: bg,
    padding: "12px 24px 18px", whiteSpace: "nowrap", transform: `scale(${punch(s)})`, transformOrigin: "left center",
  });
  return (
    <div style={{position: "absolute", top: y, left: 48, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10}}>
      <div style={box("#fff", "#111", at)}>{a}</div>
      {t >= (bAt ?? at) ? <div style={box("#c4121a", "#fff", bAt ?? at)}>{b}</div> : null}
    </div>
  );
};

/** Film in a tall panel under the headline (4:3 source keeps more detail than a full 9:16 crop). */
const FilmPanel: React.FC<{from: number; rate?: number; pos: string; dur: number; children?: React.ReactNode; tag?: boolean}> = ({from, rate = 1, pos, dur, children, tag = true}) => {
  const f = useCurrentFrame();
  const sc = interpolate(f, [0, dur * FPS], [1, 1.07], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{backgroundColor: C.inkDeep}}>
      <div style={{position: "absolute", left: 0, top: 480, width: 1080, height: 1250, overflow: "hidden"}}>
        <OffthreadVideo src={chase} muted startFrom={Math.round(from * FPS)} playbackRate={rate}
          style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${sc})`, filter: "sepia(.18) contrast(1.15)"}} />
      </div>
      {tag ? <ShortBadge text={CHASE_TAG} /> : null}
      {children}
    </AbsoluteFill>
  );
};

/** Verdict: who kept the money vs who got the longer sentence; each row lands on its spoken number. */
const Verdict: React.FC<{aAt: number; aNum: number; bAt: number; bNum: number}> = ({aAt, aNum, bAt, bNum}) => {
  const t = useCurrentFrame() / FPS;
  const row = (who: string, what: string, num: string, at: number, numAt: number, red: boolean) => t < at ? null : (
    <div style={{width: 880, backgroundColor: "rgba(14,11,8,.88)", borderLeft: `12px solid ${red ? "#c4121a" : "#fff"}`, padding: "26px 34px", opacity: EASE_OUT(interpolate(t - at, [0, 0.2], [0, 1], {extrapolateRight: "clamp"}))}}>
      <div style={{fontFamily: BLACK, fontWeight: 900, fontSize: 50, color: C.paper}}>{who}</div>
      <div style={{fontFamily: "Helvetica, Arial, sans-serif", fontSize: 38, color: C.paperDim, marginTop: 4}}>{what}</div>
      <div style={{fontFamily: BLACK, fontWeight: 900, fontSize: 128, lineHeight: 1.1, color: red ? "#ff6857" : "#fff", visibility: t >= numAt ? "visible" : "hidden"}}>{num}</div>
    </div>
  );
  return (
    <div style={{position: "absolute", top: 250, left: 56, display: "flex", flexDirection: "column", gap: 34}}>
      {row("THE LAWYER", "kept the money", "4+ YEARS", aAt, aNum, false)}
      {row("THE CLERK", "handed it to him", "10 YEARS", bAt, bNum, true)}
    </div>
  );
};

const scenes = ((): ShortScene[] => {
  const s: ShortScene[] = [];
  const add = (from: number, to: number, el: (d: number) => React.ReactNode, extra: Partial<ShortScene> = {}) =>
    s.push({from, to, el: el(to - from), ...extra});

  const a1 = cue("S61", "The") - 0.08;
  const a2 = cue("S62", "But") - 0.1;
  const b1 = cue("S62", "Ammon") - 0.1;
  const b2 = cue("S62", "no") - 0.1;
  const b3 = cue("S63", "He") - 0.12;
  const c1 = cue("S64", "In") - 0.15;
  const d1 = cue("S73", "And") - 0.15;
  const d2 = cue("S73", "in", 1) - 0.1;
  const e1 = cue("S93", "So") - 0.15;
  const f1 = cue("S97", "The") - 0.12;

  // HOOK: a man running straight at the viewer, headline readable on frame 0.
  add(0, a1, (d) => (
    <FilmPanel from={144.3} pos="6% 50%" dur={d}><Headline a="HIS LAWYER" b="SAID: RUN." size={126} /></FilmPanel>
  ), {sfx: [{at: 0, name: "whoosh", vol: 1}, {at: cue("S61", "run"), name: "thud", vol: 0.7}]});
  add(a1, a2, (d) => (
    <FilmPanel from={121} pos="45% 50%" dur={d}><Headline a="HIS LAWYER" b="SAID: RUN." size={126} /></FilmPanel>
  ));
  add(a2, b1, (d) => (
    <>
      <ShortCamera src={raw("extra/p1-10dollar-1880-note.jpg")} w={3840} h={3241} filter="contrast(1.08) brightness(.8)"
        keys={[{at: 0, rect: focusV(1480, 900, 960)}, {at: d, rect: focusV(2320, 900, 900)}]} />
      <Headline a="THEN HE TOOK" b="THE MONEY." size={98} at={cue("S62", "first") - a2} bAt={cue("S62", "money") - a2} />
      <ShortBadge text="U.S. $10 note, 1880 · Smithsonian (illustration)" />
    </>
  ), {transition: "flash", sfx: [{at: cue("S62", "money") - a2, name: "thud", vol: 0.8}]});

  add(b1, b2, (d) => (
    <>
      <ShortVideo src={staticFile("en-ep03/ai-clips/C01.mp4")} rate={0.95} dur={d} scaleTo={1.1} aiLabel />
      <ShortPersonTag title="Col. Robert A. Ammon" sub="the lawyer · New York, 1899" at={0.05} y={200} />
    </>
  ));
  add(b2, b3, (d) => (
    <ShortVideo src={staticFile("stock-pd/trains/Completi1914.mp4")} from={721.5} rate={0.9} dur={d} scaleFrom={1.04} scaleTo={1.14} pos="50% 45%"
      filter="grayscale(1) contrast(1.16)" sourceTag="Archival film, 1914 · Prelinger Archives (illustrative)" />
  ));
  add(b3, c1, (d) => (
    <FilmPanel from={146.4} rate={0.5} pos="6% 50%" dur={d}>
      <Headline a="HE DIDN'T SAY:" b="NEITHER WOULD BILLY" size={74} y={230} at={cue("S63", "did") - b3} bAt={cue("S63", "wouldn't") - b3} />
    </FilmPanel>
  ));
  const lw = cue("S64", "lawyer's") - c1;
  add(c1, d1, (d) => (
    <>
      <ShortCamera src={raw("train/p137.jpg")} w={1706} h={2813} filter="sepia(.25) contrast(1.08)"
        keys={[{at: 0, rect: focusV(850, 1380, 1580)}, {at: d, rect: focusV(850, 1430, 1380)}]}>
        <Box rect={[300, 1420, 1100, 330]} at={lw} />
      </ShortCamera>
      <ShortBigCallout main="≈ $250,000" at={cue("S64", "quarter") - c1} sub2={{text: "in the lawyer's name", at: lw, accent: true}} y={210} />
      <ShortBadge text={`${TRAIN}, p. 137 · Ammon's deposit slips`} />
    </>
  ), {transition: "flash", sfx: [{at: cue("S64", "quarter") - c1, name: "thud", vol: 0.6}]});

  add(d1, d2, (d) => (
    <FilmPanel from={186} rate={0.85} pos="30% 50%" dur={d}>
      <Headline a="THE ONLY" b="WITNESS" size={120} at={cue("S73", "only") - d1} bAt={cue("S73", "man") - d1} />
    </FilmPanel>
  ));
  const cu = cue("S73", "custody") - d2;
  add(d2, e1, (d) => (
    <>
      <ShortCamera src={page("p140-141.jpg")} w={1706} h={5108} filter="sepia(.25) contrast(1.08)"
        keys={[{at: 0, rect: focusV(870, 2240, 1580)}, {at: d, rect: focusV(870, 2190, 1480)}]}>
        {M.k_custody.rects.map((r, i) => <Highlight key={i} rect={r} at={cu + i * 0.25} dur={0.4} />)}
      </ShortCamera>
      <ShortBadge text={`${TRAIN}, pp. 140–141`} />
    </>
  ), {sfx: [{at: cu, name: "pen", vol: 0.5}]});

  add(e1, f1, (d) => (
    <>
      <ShortCamera src={raw("loc-bain-c1900-sing-sing.jpg")} w={3840} h={2743} filter="brightness(.6) contrast(1.1)"
        keys={[{at: 0, rect: focusV(2300, 1500, 1350)}, {at: d, rect: focusV(2000, 1500, 1200)}]} />
      <Verdict aAt={cue("S93", "kept") - e1} aNum={cue("S93", "four") - e1} bAt={cue("S93", "handed") - e1} bNum={cue("S93", "ten") - e1} />
      <ShortBadge text="Sing Sing Prison, later aerial view · Library of Congress" />
    </>
  ), {sfx: [{at: cue("S93", "four") - e1, name: "thud", vol: 0.7}, {at: cue("S93", "ten") - e1, name: "thud", vol: 0.9}]});

  add(f1, T.total, (d) => (
    <FilmPanel from={124} pos="35% 50%" dur={d}>
      <Headline a="WHO WAS" b="WORSE?" size={134} at={0.1} bAt={cue("S97", "lawyer") - f1} />
    </FilmPanel>
  ), {transition: "flash"});
  return s;
})();

export const EnEp01Short2v3: React.FC = () => (
  <AbsoluteFill>
    <ShortTrack scenes={scenes} narration={staticFile("en-ep01/shorts/ep01-s2v3-vo.wav")} lines={T.lines} />
  </AbsoluteFill>
);
