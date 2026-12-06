// EN-EP02: "The Real Snake Oil Salesman" (Clark Stanley) — v5 (T-EN32c: 5 P1 + 6 P2 fixes after v4 cut-review).
// Narration: George via nov.ai.vn (83 lines, timing.json). Visuals: public-domain scans, photos, Edison films, and self-made illustrations.
import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";
import {
  BigNumber, Box, CardDrift, ChapterCard, Circle, Clipping, DateTag, Desk, DossierCard, DualQuote,
  EpEndCard, EpisodeTrack, ExcerptPopout, FilmClip, FramedFilm, Highlight, ImageCamera, KeywordStack,
  LowerThird, Print, PrintStack, PullQuote, QuestionCard, SourceTag, Stamp, ThesisCard, Underline, focus,
  type Line, type Rect, type Scene, type SfxName,
} from "../en-fx";
import {
  AbileneTimeline, InsideBottleList, PerunaChart, ProofComparison,
  ProvidenceMailMap, PureFoodActCard, RedClauseFlow, RiMaMap, SherleyCard,
} from "./EnEp02Parts";
import TIMING from "../../public/en-ep02/vo/timing.json";
import MARKS from "../../public/en-ep02/marks.json";
import EP1_MARKS from "../../public/en-ep01/data/marks.json";

const raw = (p: string) => staticFile(`en-ep02/raw/${p}`);
const rawEp1 = (p: string) => staticFile(`en-ep01/raw/${p}`);
const filmFile = (p: string) => staticFile(`en-ep02/film/${p}`);

// ---- timing helpers ----------------------------------------------------
const LINES = TIMING.lines as Line[];
const BY_ID = Object.fromEntries(LINES.map((l) => [l.id, l]));
const t = (id: string) => BY_ID[id].start;
const tEnd = (id: string) => BY_ID[id].start + BY_ID[id].dur;
const cue = (id: string, word: string, nth = 0): number => {
  const L = BY_ID[id];
  const want = word.toLowerCase().replace(/[^a-z0-9]/g, "");
  let seen = 0;
  for (const w of L.words ?? []) {
    if (w.w.toLowerCase().replace(/[^a-z0-9]/g, "") === want) {
      if (seen === nth) return L.start + w.t0;
      seen++;
    }
  }
  throw new Error(`cue not found: ${id} "${word}" (#${nth})`);
};

const LAST = tEnd("S85") + 3.2;
export const EN_EP02_DURATION = Math.ceil(LAST * 30);

// ---- page & OCR helpers ------------------------------------------------
const STANLEY = "Clark Stanley, The Life and Adventures of the American Cow-Boy (1897)";
const ADAMS = "Samuel Hopkins Adams, The Great American Fraud (1906)";
const FDA_NJ = "USDA Bureau of Chemistry, Notice of Judgment No. 4944 (1917), p. 592";

type PageInfo = {src: string; w: number; h: number; tag: string; book?: boolean};
type MarkRec = {page: string; rects: Rect[]; box: Rect};
const MK = MARKS as unknown as Record<string, MarkRec & {w: number; h: number}>;
const MK1 = EP1_MARKS as unknown as Record<string, MarkRec & {w: number; h: number}>;

const PAGES: Record<string, PageInfo> = {
  cover: {src: raw("book/stanley-cover.jpg"), w: MK.cover.w, h: MK.cover.h, tag: `${STANLEY}, cover`, book: true},
  p26:   {src: raw("book/stanley-p26-bio.jpg"), w: MK.p26.w, h: MK.p26.h, tag: `${STANLEY}, p. 26`, book: true},
  p29:   {src: raw("book/stanley-p29-fair.jpg"), w: MK.p29.w, h: MK.p29.h, tag: `${STANLEY}, p. 27 (Boston Transcript reprint)`, book: true},
  ad63:  {src: raw("book/stanley-ad-good-for-man-and-beast.jpg"), w: MK.ad63.w, h: MK.ad63.h, tag: `${STANLEY}, leaf 63`, book: true},
  ad66:  {src: raw("book/stanley-ad-paralysis.jpg"), w: MK.ad66.w, h: MK.ad66.h, tag: `${STANLEY}, leaf 66`, book: true},
  ad67:  {src: raw("book/stanley-ad-under-proof.jpg"), w: MK.ad67.w, h: MK.ad67.h, tag: `${STANLEY}, leaf 67`, book: true},
  ad68:  {src: raw("book/stanley-ad-remarkable-discovery.jpg"), w: MK.ad68.w, h: MK.ad68.h, tag: `${STANLEY}, leaf 68`, book: true},
  ad70:  {src: raw("book/stanley-ad-does-all-advertised.jpg"), w: MK.ad70.w, h: MK.ad70.h, tag: `${STANLEY}, leaf 70`, book: true},
  ad71:  {src: raw("book/stanley-ad-lumbago.jpg"), w: MK.ad71.w, h: MK.ad71.h, tag: `${STANLEY}, leaf 71`, book: true},
  ad75:  {src: raw("book/stanley-ad-pain-destroying.jpg"), w: MK.ad75.w, h: MK.ad75.h, tag: `${STANLEY}, leaf 75`, book: true},
  gaf3:  {src: raw("colliers/gaf-1906-p03-gullible.jpg"), w: MK.gaf3.w, h: MK.gaf3.h, tag: `${ADAMS}, p. 3`, book: true},
  gaf4:  {src: raw("colliers/gaf-1906-p04-testimonials.jpg"), w: MK.gaf4.w, h: MK.gaf4.h, tag: `${ADAMS}, p. 4`, book: true},
  gaf5:  {src: raw("colliers/gaf-1906-p05-fake.jpg"), w: MK.gaf5.w, h: MK.gaf5.h, tag: `${ADAMS}, p. 5`, book: true},
  gaf6:  {src: raw("colliers/gaf-1906-p06-prominent.jpg"), w: MK.gaf6.w, h: MK.gaf6.h, tag: `${ADAMS}, p. 6`, book: true},
  gaf12: {src: raw("colliers/gaf-1906-p12-peruna.jpg"), w: MK.gaf12.w, h: MK.gaf12.h, tag: `${ADAMS}, p. 12`, book: true},
  nj:    {src: raw("notice/fda-nj-4944-p592.jpg"), w: MK.nj.w, h: MK.nj.h, tag: FDA_NJ, book: true},
  pa99:  {src: raw("ads/pa-sn83031981-1899-09-01-seq-6.jpg"), w: MK.pa99.w, h: MK.pa99.h, tag: "Democratic Watchman (Bellefonte, PA), Sept. 1, 1899 (illustrative)"},
  pa01:  {src: raw("ads/pa-sn86081854-1901-01-31-seq-1.jpg"), w: MK.pa01.w, h: MK.pa01.h, tag: "Republican News Item (Laporte, PA), Jan. 31, 1901"},
  col:   {src: rawEp1("news/pa-sn83032011-1899-11-30-p2.jpg"), w: MK1.col.w, h: MK1.col.h, tag: "The Columbian (Bloomsburg, PA), Nov. 30, 1899"},
};

type UseMark = {id?: string; rect?: Rect; at: number; k?: "hl" | "ul" | "box" | "circle" | "cam"; width?: number; ep1?: boolean};
type DocOpts = {
  tr?: Scene["transition"];
  start?: Rect;
  zoom?: number;
  filter?: string;
  tag?: string;
  date?: {text: string; at: number; size?: "sm" | "lg"};
  lower?: {title: string; sub?: string; at: number};
  extra?: (from: number) => React.ReactNode;
  sfx?: Scene["sfx"];
  pen?: boolean;
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const shrink = (r: Rect, f: number): Rect => [r[0] + r[2] * (1 - f) / 2, r[1] + r[3] * (1 - f) / 2, r[2] * f, r[3] * f];

const doc = (from: number, to: number, pageKey: string, uses: UseMark[], o: DocOpts = {}): Scene => {
  const P = PAGES[pageKey];
  const dur = to - from;
  const minW = P.book ? Math.min(1800, P.w * 0.72) : Math.min(1300, P.w * 0.55);
  const items = uses.map((u) => {
    const rec = u.id ? (u.ep1 ? MK1[u.id] : MK[u.id]) : undefined;
    const box: Rect = u.rect ?? rec!.box;
    const rects: Rect[] = u.rect ? [u.rect] : rec!.rects;
    const width = clamp(u.width ?? box[2] * (o.zoom ?? 1.25), minW, P.w);
    return {rel: u.at - from, box, rects, width, k: u.k ?? "hl"};
  }).sort((a, b) => a.rel - b.rel);
  const cx = (b: Rect) => b[0] + b[2] / 2;
  const cy = (b: Rect) => b[1] + b[3] / 2;
  const first = items[0];
  const keys: {at: number; rect: Rect}[] = [{at: 0, rect: o.start ?? focus(cx(first.box), cy(first.box) - 140, clamp(first.width * 1.16, minW, P.w))}];
  const events: number[] = [0];
  items.forEach((it, i) => {
    events.push(it.rel);
    const prev = keys[keys.length - 1].at;
    if (it.rel - 0.35 < prev + 0.5) return;
    const target = focus(cx(it.box), cy(it.box), it.width);
    const arrive = Math.max(prev + 0.5, it.rel - 0.8);
    keys.push({at: arrive, rect: target});
    events.push(arrive);
    const next = items[i + 1];
    const hold = it.rel + 1.0;
    if ((!next || next.rel - 0.8 >= hold + 0.5) && hold < dur - 0.3) keys.push({at: hold, rect: shrink(target, 0.97)});
  });
  const lastR = keys[keys.length - 1].rect;
  keys.push({at: Math.max(dur, keys[keys.length - 1].at + 0.5), rect: shrink(lastR, 0.93)});
  events.push(dur);
  events.sort((x, y) => x - y);
  for (let i = 0; i < events.length - 1; i++) {
    const gap = events[i + 1] - events[i];
    if (gap <= 3.6) continue;
    const n = Math.ceil(gap / 3.2) - 1;
    for (let j = 1; j <= n; j++) {
      const m = events[i] + (gap * j) / (n + 1);
      const ki = keys.findIndex((k) => k.at > m);
      if (ki <= 0) continue;
      const A = keys[ki - 1], B = keys[ki];
      if (m - A.at < 0.6 || B.at - m < 0.6) continue;
      const k = (m - A.at) / (B.at - A.at);
      const cur = [0, 1, 2, 3].map((q) => A.rect[q] + (B.rect[q] - A.rect[q]) * k) as Rect;
      keys.splice(ki, 0, {at: m, rect: shrink(cur, j % 2 ? 0.9 : 0.95)});
    }
  }
  const marks = items.filter((it) => it.k !== "cam").map((it, i) => {
    if (it.k === "hl") return it.rects.map((r, j) => <Highlight key={`${i}-${j}`} rect={r} at={it.rel + j * 0.25} dur={0.45}/>);
    const pad = 10;
    const b: Rect = [it.box[0] - pad, it.box[1] - pad, it.box[2] + pad * 2, it.box[3] + pad * 2];
    if (it.k === "ul") return <Underline key={i} rect={it.box} at={it.rel}/>;
    if (it.k === "box") return <Box key={i} rect={b} at={it.rel}/>;
    return <Circle key={i} rect={b} at={it.rel} seed={i + 3}/>;
  });
  const sfx: NonNullable<Scene["sfx"]> = [...(o.sfx ?? [])];
  if (o.pen !== false) for (const it of items) if (it.k === "box" || it.k === "circle" || it.k === "ul") sfx.push({at: it.rel, name: "pen" as SfxName, vol: 0.5});
  return {
    from, to, transition: o.tr, sfx,
    el: (
      <>
        <ImageCamera src={P.src} w={P.w} h={P.h} keys={keys} filter={o.filter ?? (P.book ? "sepia(.2) contrast(1.06)" : "contrast(1.1)")}>{marks}</ImageCamera>
        {o.extra ? o.extra(from) : null}
        {o.date ? <DateTag text={o.date.text} at={o.date.at - from} size={o.date.size}/> : null}
        {o.lower ? <LowerThird title={o.lower.title} sub={o.lower.sub} at={o.lower.at - from} hold={4}/> : null}
        <SourceTag text={o.tag ?? P.tag}/>
      </>
    ),
  };
};

const popout = (
  from: number,
  to: number,
  pageKey: string,
  markId: string,
  popAt: number,
  o: {
    tr?: Scene["transition"];
    ep1?: boolean;
    pad?: number;
    date?: {text: string; at: number; size?: "sm" | "lg"};
    lower?: {title: string; sub?: string; at: number};
    extra?: (from: number) => React.ReactNode;
    sfx?: Scene["sfx"];
    tag?: string;
  } = {}
): Scene => {
  const P = PAGES[pageKey];
  const rec = o.ep1 ? MK1[markId] : MK[markId];
  const sfx: NonNullable<Scene["sfx"]> = [...(o.sfx ?? []), {at: Math.max(0.05, popAt - from), name: "paper", vol: 0.35}];
  return {
    from,
    to,
    transition: o.tr,
    sfx,
    el: (
      <>
        <ExcerptPopout src={P.src} imgW={P.w} imgH={P.h} box={rec.box} at={Math.max(0.05, popAt - from)} dur={to - from} pad={o.pad ?? 28}/>
        {o.extra ? o.extra(from) : null}
        {o.date ? <DateTag text={o.date.text} at={Math.max(0.05, o.date.at - from)} size={o.date.size}/> : null}
        {o.lower ? <LowerThird title={o.lower.title} sub={o.lower.sub} at={Math.max(0.05, o.lower.at - from)} hold={4}/> : null}
        <SourceTag text={o.tag ?? P.tag}/>
      </>
    ),
  };
};

const photoOverlay = (from: number, to: number, src: string, w: number, h: number, a: Rect, b: Rect, tag: string, o: DocOpts = {}): Scene => ({
  from, to, transition: o.tr, sfx: o.sfx,
  el: (
    <>
      <ImageCamera src={src} w={w} h={h} filter={o.filter ?? "contrast(1.06)"} keys={[{at: 0, rect: a}, {at: to - from, rect: b}]}/>
      {o.extra ? o.extra(from) : null}
      {o.date ? <DateTag text={o.date.text} at={o.date.at - from} size={o.date.size}/> : null}
      {o.lower ? <LowerThird title={o.lower.title} sub={o.lower.sub} at={o.lower.at - from} hold={4}/> : null}
      <SourceTag text={tag}/>
    </>
  ),
});

const chapter = (from: number, to: number, n: string, title: string, bgSrc: string, bgTag: string): Scene =>
  ({from, to, transition: "dip", sfx: [{at: 0.1, name: "whoosh", vol: 0.4}], el: <ChapterCard n={n} title={title} bgSrc={bgSrc} bgTag={bgTag} dur={to - from}/>});

const card = (from: number, to: number, el: React.ReactNode, o: {tr?: Scene["transition"]; sfx?: Scene["sfx"]} = {}): Scene =>
  ({from, to, transition: o.tr, sfx: o.sfx, el});

// ---- photos & films (measured px) --------------------------------------
const BOTTLE   = {src: raw("objects/stanley-snake-oil-bottle-1905-cc0.jpg"), w: 1415, h: 1930, tag: "Clark Stanley's Snake Oil Liniment, c. 1905 · CC0"};
const MIDWAY   = {src: raw("fair/chicago-1893-midway-plaisance.jpg"), w: 1940, h: 1392, tag: "Midway Plaisance, World's Columbian Exposition, Chicago, 1893"};
const FAIRVIEW = {src: raw("fair/chicago-1893-midway-views.jpg"), w: 2776, h: 2038, tag: "Views of the World's Fair and Midway Plaisance, 1894"};
const PORTRAIT = {src: raw("book/stanley-portrait.jpg"), w: 3220, h: 5000, tag: `${STANLEY}, frontispiece`};
const ROUNDUP  = {src: raw("book/stanley-p27-bio-rot.jpg"), w: 5000, h: 3154, tag: "From Stanley's booklet, 1897"};
const TONICS   = {src: raw("shows/indian-tonics-fda180.jpg"), w: 3600, h: 2400};
const COLLAD   = {src: raw("colliers/colliers-ad-dec-1905.jpg"), w: 1025, h: 1520, tag: "Collier's ad, Dec. 1905 · Public Opinion"};
const SKULL    = {src: raw("colliers/nostrum-menace-cartoon-fda019.jpg"), w: 5702, h: 7200, tag: "Collier's, June 3, 1905 · E. W. Kemble"};
const POISONSQ = {src: raw("lab/wiley-poison-squad-fda012.jpg"), w: 2048, h: 1487, tag: "Harvey W. Wiley and the Poison Squad, c. 1902 · FDA History"};
const SLOGAN   = {src: raw("lab/poison-squad-slogan-fda004.jpg"), w: 2048, h: 1409, tag: "Poison Squad dining-room slogan · FDA History"};
const FILM_PAN = filmFile("pan-american-expo-1901.mp4");

// Shared PullQuote & DualQuote start cuts (used by both scenes() and hideCaptions)
const S15_Q = cue("S15", "The", 1) - 0.15;
const S35_Q = cue("S35", "Last") - 0.3;
const S39_Q = cue("S39", "doesn't") - 0.15;
const S51_Q = cue("S51", "scandalously") - 0.3;
const S55_Q = cue("S55", "They") - 0.3;
const S71B_Q = cue("S71", "said") - 0.15;

const TRADE_CARDS = [
  raw("shows/patent-med-peculiar-medicine.jpg"),
  raw("shows/patent-med-tarrants-seltzer.jpg"),
  raw("shows/patent-med-thorns-cough-cure.jpg"),
];
const AD_STACK = [
  raw("book/stanley-ad-good-for-man-and-beast.jpg"),
  raw("book/stanley-ad-paralysis.jpg"),
  raw("book/stanley-ad-remarkable-discovery.jpg"),
  raw("book/stanley-ad-pain-destroying.jpg"),
];

const EP2_SOURCES = (
  <>
    Sources: Clark Stanley, <i>The Life and Adventures of the American Cow-Boy</i> (1897), via Internet Archive ·
    Samuel Hopkins Adams, <i>The Great American Fraud</i> (1906), via Internet Archive ·
    USDA Bureau of Chemistry, Notice of Judgment No. 4944 (1917) · FDA History · Boston Public Library ·
    Wikimedia Commons · Edison film (1901). All images public domain or CC0. Narration: AI voice. Script and graphics: original.
  </>
);

const scenes = (): Scene[] => {
  const s: Scene[] = [];
  const add = (x: Scene) => s.push(x);

  // ============== COLD OPEN (Scenes 1–8, 13 fast archival beats in 38.2s: S01–S04, S06–S08) ==============
  // 1a. S01 (0.00–3.45s, 3.45s): Bottle label — pull from "SNAKE OIL LINIMENT" up to Stanley's face
  const s01one = cue("S01", "One") - 0.03;
  add(photoOverlay(0, s01one, BOTTLE.src, BOTTLE.w, BOTTLE.h, focus(710, 1260, 960), focus(710, 740, 1080), BOTTLE.tag));

  // 1b. S01 (3.45–6.31s, 2.86s): Federal lab file (NJ 4944 clipping on desk, visible frame 0) + FEDERAL LAB TEST
  add(card(s01one, t("S02"), (
    <>
      <Desk kind="wood"/>
      <CardDrift dur={t("S02") - s01one} to={1.04}>
        <Clipping src={PAGES.nj.src} imgW={PAGES.nj.w} imgH={PAGES.nj.h} crop={[140, 220, 2320, 1460]} width={1280} x={960} y={510} tilt={-1.5} at={0}/>
      </CardDrift>
      <DateTag text="FEDERAL LAB TEST" at={cue("S01", "federal") - s01one}/>
      <SourceTag text={FDA_NJ}/>
    </>
  )));

  // 2a. S02 (6.31–7.93s, 1.62s): Stanley portrait + LowerThird
  const s02rat = cue("S02", "Rattlesnake");
  const s02fifty = cue("S02", "Fifty") - 0.08;
  add(photoOverlay(t("S02"), s02rat, PORTRAIT.src, PORTRAIT.w, PORTRAIT.h, focus(1610, 1880, 2400), focus(1610, 1620, 1920), PORTRAIT.tag, {
    lower: {title: "Clark Stanley", sub: "self-proclaimed Rattlesnake King", at: cue("S02", "Clark")},
  }));

  // 2b. S02 (7.93–9.26s, 1.33s): Booklet cover underline "the Rattle-Snake King"
  add(doc(s02rat, s02fifty, "cover", [{id: "cov_king", at: s02rat + 0.08, k: "ul"}], {zoom: 1.3}));

  // 2c. S02 (9.26–11.08s, 1.82s): ad63 "50 CENTS PER BOTTLE" Box
  add(doc(s02fifty, t("S03"), "ad63", [{id: "ad63_50", at: cue("S02", "Fifty"), k: "box"}], {zoom: 1.35}));

  // 3a. S03 (11.08–13.70s, 2.62s): Midway Plaisance 1893 + large DateTag CHICAGO · 1893
  const s03he = cue("S03", "He") - 0.04;
  const s03wf = cue("S03", "World's") - 0.08;
  add(photoOverlay(t("S03"), s03he, MIDWAY.src, MIDWAY.w, MIDWAY.h, focus(970, 740, 1820), focus(970, 760, 1360), MIDWAY.tag, {
    tr: "whip", date: {text: "CHICAGO · 1893", at: cue("S03", "Chicago"), size: "lg"},
  }));

  // 3b. S03 (13.70–16.14s, 2.44s): p26 "killed hundreds of snakes" + KeywordStack HUNDREDS
  add(doc(s03he, s03wf, "p26", [{id: "bio_killed", at: cue("S03", "killed")}], {
    extra: (from) => <KeywordStack words={["HUNDREDS"]} at={[cue("S03", "hundreds") - from]} x={1120} y={380} size={92}/>,
  }));

  // 3c. S03 (16.14–17.94s, 1.80s): Edison Pan-Am 1901 crowd film
  add(card(s03wf, t("S04"), (
    <>
      <FilmClip src={FILM_PAN} from={54.5} rate={0.9} crop={{scale: 1.12, pos: "50% 45%"}}/>
      <SourceTag text="Edison film, Buffalo, 1901 (illustrative)"/>
    </>
  ), {tr: "flash"}));

  // 4a. S04 (17.94–20.05s, 2.11s): p26 highlight "made my Snake Oil Liniment in full view of the audience"
  const s04med = cue("S04", "medicine") + 0.12;
  add(doc(t("S04"), s04med, "p26", [{id: "bio_made", at: cue("S04", "turned")}]));

  // 4b. S04 (19.85–21.93s, 2.08s): Leaf 70 bottle engraving push-in ("medicine right there")
  add(photoOverlay(s04med, t("S06"), PAGES.ad70.src, PAGES.ad70.w, PAGES.ad70.h,
    focus(1556, 2400, 2600), focus(1556, 2100, 1950), PAGES.ad70.tag, {filter: "sepia(.2) contrast(1.08)"}));

  // 6a. S06 (21.93–25.45s, 3.52s): ExcerptPopout on NJ 4944 title + DateTag 1915–1916
  const s06they = cue("S06", "They") - 0.11;
  add(popout(t("S06"), s06they, "nj", "nj_title", cue("S06", "government"), {
    tr: "slide",
    date: {text: "1915–1916", at: cue("S06", "twenty")},
  }));

  // 6b. S06 (25.45–28.54s, 3.09s): NJ 4944 analysis lines (mineral oil + capsicum)
  add(doc(s06they, t("S07"), "nj", [
    {id: "nj_mineral", at: cue("S06", "found")},
    {id: "nj_pepper", at: cue("S06", "things")},
  ]));

  // 7. S07 (28.54–31.16s, 2.62s): NJ 4944 analysis area + Stamp NO SNAKE (1/2)
  add(doc(t("S07"), t("S08"), "nj", [{id: "nj_mineral", at: t("S07") + 0.1, k: "cam"}], {
    extra: (from) => <Stamp x={1350} y={380} at={cue("S07", "snake") - from} text="NO SNAKE" size={92} angle={-10}/>,
    sfx: [{at: cue("S07", "snake") - t("S07"), name: "thud", vol: 0.5}],
  }));

  // 8. S08 (31.16–38.22s, 7.06s): ThesisCard (shared) — 3 timed lines on cue
  add(card(t("S08"), t("S09"), (
    <ThesisCard
      dur={t("S09") - t("S08")}
      bgSrc={BOTTLE.src}
      lines={[
        {text: "How did he sell it to crowds", at: cue("S08", "How") - t("S08")},
        {text: "who watched him cut the snake open?", at: cue("S08", "watched") - t("S08")},
        {text: "What happened when the law caught up?", at: cue("S08", "happened") - t("S08"), red: true},
      ]}
      ruleAt={cue("S08", "caught") - t("S08")}
    />
  ), {tr: "dip"}));

  // ============== PART ONE — The Rattlesnake King (Scenes 9–17: S09–S17) ==============
  // 9. S09a: ChapterCard ONE with archival portrait bgSrc
  const c1 = t("S09") + 1.8;
  add(chapter(t("S09"), c1, "ONE", "The Rattlesnake King", PORTRAIT.src, PORTRAIT.tag));

  // 10. S09b–S10: DossierCard for Clark Stanley (Nhóm 1 Row 6: replaces 7.1s static portrait)
  add(card(c1, t("S11"), (
    <DossierCard
      src={PORTRAIT.src}
      bgSrc={PAGES.cover.src}
      title="Clark Stanley"
      sourceTag={PORTRAIT.tag}
      dur={t("S11") - c1}
      rows={[
        {label: "SOURCE", value: "One storyteller: Clark Stanley", at: Math.max(0.15, cue("S09", "storyteller") - c1)},
        {label: "ALIAS", value: "The Rattlesnake King", at: cue("S09", "Clark", 1) - c1},
        {label: "NOTE", value: "A problem right at the start", at: cue("S10", "problem") - c1},
      ]}
    />
  )));

  // 11. S11: p26 Abilene -> upright Round-up Driving (split into 2 angles <= 3.5s each)
  const s11four = cue("S11", "fourteen") - 0.15;
  const s11lived = cue("S11", "lived") - 0.15;
  add(doc(t("S11"), s11four, "p26", [{id: "bio_abilene", at: cue("S11", "Abilene")}]));
  add(photoOverlay(s11four, s11lived, ROUNDUP.src, ROUNDUP.w, ROUNDUP.h, focus(2440, 1620, 3900), focus(2500, 1620, 3400), ROUNDUP.tag, {tr: "whip"}));
  add(photoOverlay(s11lived, t("S12"), ROUNDUP.src, ROUNDUP.w, ROUNDUP.h, focus(1340, 1580, 1760), focus(1220, 1540, 1520), ROUNDUP.tag));

  // 12. S12: AbileneTimeline (Illustration)
  add(card(t("S12"), t("S13"), (
    <AbileneTimeline
      dur={t("S13") - t("S12")}
      tAbilene={cue("S12", "Abilene") - t("S12")}
      t1881={cue("S12", "eighteen") - t("S12")}
      t27={cue("S12", "twenty-seven") - t("S12")}
    />
  )));

  // 13. S13: Cover (2.6s) -> ExcerptPopout cov_title (5.8s) + DateTag 1897 + PRICE: 10¢
  const s13yr = cue("S13", "eighteen") - 0.12;
  add(doc(t("S13"), s13yr, "cover", [{id: "cov_title", at: cue("S13", "himself"), k: "cam"}], {
    start: focus(1650, 2600, 3100),
  }));
  add(popout(s13yr, t("S14"), "cover", "cov_title", cue("S13", "Life"), {
    date: {text: "1897", at: cue("S13", "eighteen")},
    extra: (from) => <KeywordStack words={["PRICE: 10¢"]} at={[cue("S13", "ten") - from]} x={1320} y={360} size={68}/>,
  }));

  // 14. S14: p26 Hopi / Moki / secret (no Hopi imagery) — split into short doc + 2 ExcerptPopouts
  const s14he = cue("S14", "He") - 0.1;
  const s14his = cue("S14", "His") - 0.12;
  const s14and = cue("S14", "And", 1) - 0.12;
  add(doc(t("S14"), s14he, "p26", [{id: "bio_moki", at: t("S14") + 0.1, k: "cam"}]));
  add(popout(s14he, s14his, "p26", "bio_moki", cue("S14", "two")));
  add(popout(s14his, s14and, "p26", "bio_moki_name", cue("S14", "Moki")));
  add(popout(s14and, t("S15"), "p26", "bio_secret", cue("S14", "secret")));

  // 15. S15: ExcerptPopout on p26 "Moki" (3.6s) -> PullQuote
  add(popout(t("S15"), S15_Q, "p26", "bio_moki_name", t("S15") + 0.3));
  add(card(S15_Q, t("S16"), (
    <PullQuote
      text="The only source is his own sales booklet."
      at={0.15}
      perWord={0.16}
      dur={t("S16") - S15_Q}
    >
      <Img src={raw("book/stanley-p26-bio.jpg")} style={{width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.35) blur(9px) brightness(.36)"}}/>
      <SourceTag text={`${STANLEY}, p. 26`}/>
    </PullQuote>
  )));

  // 16. S16: Kickapoo ad (Nhóm 1 Row 6: split 9.5s static into 3 crisp beats <= 3.5s + Clipping)
  const s16in = cue("S16", "In") - 0.12;
  const s16pl = cue("S16", "Plenty") - 0.12;
  add(photoOverlay(t("S16"), s16in, TONICS.src, TONICS.w, TONICS.h, focus(2720, 1220, 1780), focus(2720, 1080, 1600),
    "Kickapoo Indian Medicine Co. advertisement (undated) · FDA History"));
  add(photoOverlay(s16in, s16pl, TONICS.src, TONICS.w, TONICS.h, focus(2720, 620, 1480), focus(2720, 500, 1280),
    "Kickapoo Indian Medicine Co. advertisement (undated) · FDA History", {
      date: {text: "INDIAN REMEDY ADS", at: cue("S16", "Indian")},
    }));
  add(card(s16pl, t("S17"), (
    <>
      <Desk kind="wood"/>
      <CardDrift dur={t("S17") - s16pl} to={1.04}>
        <Clipping src={TONICS.src} imgW={TONICS.w} imgH={TONICS.h} crop={[1840, 220, 1680, 1020]} width={1320} tilt={1.5}/>
      </CardDrift>
      <SourceTag text="Kickapoo Indian Medicine Co. advertisement (undated) · FDA History"/>
    </>
  )));

  // 17. S17: KeywordStack over darkened bottle label
  add(card(t("S17"), t("S18"), (
    <>
      <ImageCamera src={BOTTLE.src} w={BOTTLE.w} h={BOTTLE.h} filter="brightness(.42) contrast(1.1)"
        keys={[{at: 0, rect: focus(710, 960, 1380)}, {at: t("S18") - t("S17"), rect: focus(710, 860, 1200)}]}/>
      <KeywordStack
        words={["A COWBOY.", "A HEALER.", "A SNAKE.", "HE SOLD A STORY."]}
        at={[cue("S17", "cowboy"), cue("S17", "healer"), cue("S17", "snake"), cue("S17", "story")].map((x) => x - t("S17"))}
        x={180} y={260} size={74}
      />
      <SourceTag text={BOTTLE.tag}/>
    </>
  )));

  // ============== PART TWO — The Show (Scenes 18–28: S18–S28) ==============
  // 18. S18a: ChapterCard TWO with FAIRVIEW bgSrc
  const c2 = t("S18") + 1.8;
  add(chapter(t("S18"), c2, "TWO", "The Show", FAIRVIEW.src, FAIRVIEW.tag));

  // 19. S18b: midway-views (2.6s) -> FramedFilm Pan-Am crowd (Nhóm 1 Row 6) -> p26 "as an advertisement" (3.0s)
  const s18chi = cue("S18", "Chicago") - 0.12;
  const s18adv = cue("S18", "advertisement") - 0.3;
  add(photoOverlay(c2, s18chi, FAIRVIEW.src, FAIRVIEW.w, FAIRVIEW.h, focus(1100, 1020, 2100), focus(1420, 1020, 1950), FAIRVIEW.tag));
  add(card(s18chi, s18adv, (
    <>
      <FramedFilm src={FILM_PAN} from={12} rate={0.9} tilt={-1.6} dur={s18adv - s18chi} caption="World's Fair crowd · Buffalo, 1901 (illustrative)"/>
      <SourceTag text="Edison film, Buffalo, 1901 (illustrative)"/>
    </>
  )));
  add(doc(s18adv, t("S19"), "p26", [{id: "bio_adv", at: cue("S18", "advertisement")}]));

  // 20. S19: Same fair photo darkened + 3-line KeywordStack card
  add(card(t("S19"), t("S20"), (
    <>
      <ImageCamera src={FAIRVIEW.src} w={FAIRVIEW.w} h={FAIRVIEW.h} filter="grayscale(1) brightness(.4) contrast(1.15)"
        keys={[{at: 0, rect: focus(1388, 1020, 2400)}, {at: t("S20") - t("S19"), rect: focus(1388, 1020, 2100)}]}/>
      <KeywordStack
        words={["NO NEWSPAPER REPORT FOUND", "NONE HAS TURNED UP", "ONLY STANLEY'S WORD"]}
        at={[cue("S19", "no"), cue("S19", "turned"), cue("S19", "word")].map((x) => x - t("S19"))}
        x={220} y={360} size={60}
      />
      <SourceTag text={FAIRVIEW.tag}/>
    </>
  )));

  // 21. S20: p29-fair (Boston Transcript) — short opener + 2 ExcerptPopouts (Beverly, snakes)
  const s20rep = cue("S20", "A") - 0.12;
  const s20and = cue("S20", "and") - 0.15;
  add(doc(t("S20"), s20rep, "p29", [{id: "fair_beverly", at: t("S20") + 0.1, k: "cam"}]));
  add(popout(s20rep, s20and, "p29", "fair_beverly", cue("S20", "Beverly"), {
    date: {text: "BEVERLY, MASS.", at: cue("S20", "Boston")},
  }));
  add(popout(s20and, t("S21"), "p29", "fair_snakes", cue("S20", "snakes")));

  // 22. S21: Puck medicine show (2 angles <= 3.1s each) -> p29 chloroform/fat/oil [GIỮ #1: 3 sequential highlights]
  const s21wh = cue("S21", "Whenever") - 0.12;
  const s21chl = cue("S21", "chloroform") - 0.3;
  add(photoOverlay(t("S21"), s21wh, TONICS.src, TONICS.w, TONICS.h, focus(890, 1180, 1740), focus(920, 1120, 1520),
    "Puck, 'The Indian Medicine Show' (illustrative) · FDA History", {tr: "slide"}));
  add(photoOverlay(s21wh, s21chl, TONICS.src, TONICS.w, TONICS.h, focus(940, 1020, 1280), focus(940, 960, 1080),
    "Puck, 'The Indian Medicine Show' (illustrative) · FDA History"));
  add(doc(s21chl, t("S22"), "p29", [
    {id: "fair_chloro", at: cue("S21", "chloroform")},
    {id: "fair_fat", at: cue("S21", "fat")},
    {id: "fair_oil", at: cue("S21", "oil")},
  ]));

  // 23. S22: p29 Box "Then he sells the liniment" (2.56s)
  add(doc(t("S22"), t("S23"), "p29", [{id: "fair_sells", at: cue("S22", "sells"), k: "box"}]));

  // 24. S23: Desk with booklet cover + reprinted article on top
  add(card(t("S23"), t("S24"), (
    <>
      <Desk kind="wood"/>
      <Print src={raw("book/stanley-cover.jpg")} h={580} x={680} y={540} tilt={-5} at={0.05} dur={t("S24") - t("S23")} from="left" caption="Stanley's booklet, 1897"/>
      <Print src={raw("book/stanley-p29-fair.jpg")} h={580} x={1180} y={540} tilt={3} at={cue("S23", "reprinted") - t("S23")} dur={t("S24") - t("S23")} from="right" caption="Reprinted by Stanley himself"/>
      <SourceTag text={STANLEY}/>
    </>
  )));

  // 25. S24: Edison Buffalo 1901 crowd film + 4 check labels
  add(card(t("S24"), t("S25"), (
    <>
      <FilmClip src={FILM_PAN} from={32} rate={0.9} crop={{scale: 1.08, pos: "50% 45%"}}/>
      <KeywordStack
        words={["REAL SNAKE ✓", "REAL COWBOY ✓", "REAL FAT ✓", "EVERYTHING YOU SAW WAS REAL"]}
        at={[cue("S24", "snake"), cue("S24", "cowboy"), cue("S24", "fat"), cue("S24", "Everything")].map((x) => x - t("S24"))}
        x={960} y={280} size={56}
      />
      <SourceTag text="Edison film, Buffalo, 1901 (illustrative)"/>
    </>
  ), {tr: "whip"}));

  // 26. S25: Bottle label grayscale + red "?" (3.18s)
  add(photoOverlay(t("S25"), t("S26"), BOTTLE.src, BOTTLE.w, BOTTLE.h, focus(710, 960, 1360), focus(710, 900, 1180), BOTTLE.tag, {
    filter: "grayscale(1) contrast(1.15) brightness(.75)",
    extra: (from) => <Stamp x={1160} y={420} at={cue("S25", "bottle") - from} text="?" size={180} angle={0}/>,
  }));

  // 27. S26–S27: ProofComparison (Illustration)
  add(card(t("S26"), t("S28"), (
    <ProofComparison
      dur={t("S28") - t("S26")}
      tDemo={cue("S26", "demonstration") - t("S26")}
      tDoubt={cue("S26", "doubt") - t("S26")}
      tTrust={cue("S27", "trust") - t("S26")}
      tEyes={cue("S27", "eyes") - t("S26")}
      tTruth={cue("S27", "truth") - t("S26")}
      tSnake={cue("S27", "snake") - t("S26")}
    />
  )));

  // 28. S28: QuestionCard #1 with bgSrc + bgTag (Nhóm 1 Row 1: eliminates black frame)
  add(card(t("S28"), t("S29"), (
    <QuestionCard
      dur={t("S29") - t("S28")}
      bgSrc={BOTTLE.src}
      bgTag={BOTTLE.tag}
      question="Would you have bought one?"
      at={cue("S28", "would") - t("S28")}
      iconAt={cue("S28", "question") - t("S28")}
      ruleAt={cue("S28", "bought") - t("S28")}
      pre={[
        {text: "a real snake", at: cue("S28", "Standing") - t("S28")},
        {text: "cut open", at: cue("S28", "cut") - t("S28")},
        {text: "50¢", at: cue("S28", "fifty") - t("S28")},
      ]}
      post={{text: "Tell me in the comments.", at: cue("S28", "comments") - t("S28")}}
    />
  ), {tr: "dip"}));

  // ============== PART THREE — The Pitch (Scenes 29–44: S29–S45) ==============
  // 29. S29a: ChapterCard THREE with ad63 bgSrc
  const c3 = t("S29") + 1.8;
  add(chapter(t("S29"), c3, "THREE", "The Pitch", PAGES.ad63.src, PAGES.ad63.tag));

  // 30. S29b: PrintStack of 4 Stanley ad pages
  add(card(c3, t("S30"), (
    <>
      <Desk kind="wood"/>
      <PrintStack
        dur={t("S30") - c3}
        items={[
          {src: AD_STACK[0], h: 640, x: 520, y: 540, tilt: -6, at: 0.08, caption: "Stanley's booklet, 1897"},
          {src: AD_STACK[1], h: 640, x: 820, y: 520, tilt: -2, at: Math.max(0.4, cue("S29", "advertising") - c3)},
          {src: AD_STACK[2], h: 640, x: 1120, y: 540, tilt: 2, at: Math.max(0.8, cue("S29", "Page") - c3)},
          {src: AD_STACK[3], h: 640, x: 1400, y: 520, tilt: 5, at: Math.max(1.2, cue("S29", "page", 1) - c3)},
        ]}
      />
      <SourceTag text={STANLEY}/>
    </>
  )));

  // 31. S30: ad63 Good for man and beast, 50 cents, all druggists [GIỮ #2: 3 marks on leaf 63]
  add(doc(t("S30"), t("S31"), "ad63", [
    {id: "ad63_good", at: cue("S30", "Good")},
    {id: "ad63_50", at: cue("S30", "Fifty"), k: "box"},
    {id: "ad63_drug", at: cue("S30", "druggists")},
  ]));

  // 32. S31: ad66 Paralysis (3.47s)
  add(doc(t("S31"), t("S32"), "ad66", [{id: "ad66_para", at: cue("S31", "Paralysis")}]));

  // 33. S32–S33: ad68 split into 2 ExcerptPopouts (remarkable discovery; to the very bone)
  add(popout(t("S32"), t("S33"), "ad68", "ad68_rem", cue("S32", "remarkable")));
  add(popout(t("S33"), t("S34"), "ad68", "ad68_bone", cue("S33", "bone")));

  // 34. S34: ad71 Lumbago — short opener + ExcerptPopout on Lumbago lines
  const s34you = cue("S34", "You", 0) - 0.12;
  add(doc(t("S34"), s34you, "ad71", [{id: "ad71_lum1", at: t("S34") + 0.1, k: "cam"}]));
  add(popout(s34you, t("S35"), "ad71", "ad71_lum1", cue("S34", "Lumbago", 0), {
    extra: (from) => <KeywordStack words={["STILL GOT LUMBAGO"]} at={[cue("S34", "Lumbago", 1) - from]} x={1120} y={760} size={56}/>,
  }));

  // 35. S35: ad71 short doc (2.5s) -> ExcerptPopout (2.3s) -> PullQuote
  const s35one = cue("S35", "The") - 0.12;
  add(doc(t("S35"), s35one, "ad71", [{id: "ad71_lum1", at: t("S35") + 0.1, k: "cam"}]));
  add(popout(s35one, S35_Q, "ad71", "ad71_lum2", cue("S35", "fooled")));
  add(card(S35_Q, t("S36"), (
    <PullQuote
      text="Last time was the fake. This time is the real thing."
      at={0.25}
      perWord={0.18}
      dur={t("S36") - S35_Q}
    >
      <Img src={raw("book/stanley-ad-lumbago.jpg")} style={{width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.3) blur(8px) brightness(.36)"}}/>
      <SourceTag text={`${STANLEY}, leaf 71`}/>
    </PullQuote>
  )));

  // 36. S36: Desk print ad67 (2.6s) -> doc Circle "promises only what it can do under proof" (3.3s)
  const s36it = cue("S36", "It") - 0.12;
  add(card(t("S36"), s36it, (
    <>
      <Desk kind="wood"/>
      <Print src={PAGES.ad67.src} h={760} x={960} y={540} tilt={-2} at={0.05} dur={s36it - t("S36")} from="left" caption="Stanley's booklet, leaf 67"/>
      <SourceTag text={PAGES.ad67.tag}/>
    </>
  )));
  add(doc(s36it, t("S37"), "ad67", [{id: "ad67_proof", at: cue("S36", "proof"), k: "circle"}]));

  // 37. S37: gaf4 opener (2.4s) -> ExcerptPopout TESTIMONIALS (4.1s)
  const s37ans = cue("S37", "The") - 0.12;
  add(doc(t("S37"), s37ans, "gaf4", [{id: "gaf4_test", at: t("S37") + 0.1, k: "cam"}], {start: focus(1236, 1500, 2200)}));
  add(popout(s37ans, t("S38"), "gaf4", "gaf4_test", cue("S37", "Testimonials"), {
    extra: (from) => <KeywordStack words={["TESTIMONIALS"]} at={[cue("S37", "Testimonials") - from]} x={1120} y={400} size={80}/>,
  }));

  // 38. S38 (Nhóm 1 Row 4): ExcerptPopout gaf4 + LowerThird Adams -> Clipping on Desk + Bottle Print
  const s38sick = cue("S38", "A", 2) - 0.15;
  add(popout(t("S38"), s38sick, "gaf4", "gaf4_test", cue("S38", "Adams"), {
    lower: {title: "Samuel Hopkins Adams", sub: "journalist, Collier's", at: cue("S38", "Adams")},
  }));
  add(card(s38sick, t("S39"), (
    <>
      <Desk kind="mat"/>
      <CardDrift dur={t("S39") - s38sick} to={1.04}>
        <Clipping src={PAGES.gaf4.src} imgW={PAGES.gaf4.w} imgH={PAGES.gaf4.h} crop={[170, 2240, 2120, 940]} width={1240} x={740} y={540} tilt={-1.8}/>
      </CardDrift>
      <Print src={BOTTLE.src} h={560} x={1560} y={540} tilt={3.5} at={cue("S38", "bottle") - s38sick} dur={t("S39") - s38sick} from="right" caption="Credits the bottle"/>
      <SourceTag text={`${ADAMS}, p. 4 · ${BOTTLE.tag}`}/>
    </>
  )));

  // 39. S39: gaf4 short doc (2.9s) -> PullQuote
  add(doc(t("S39"), S39_Q, "gaf4", [{id: "gaf4_test", at: cue("S39", "medicine")}]));
  add(card(S39_Q, t("S40"), (
    <PullQuote
      text="…doesn't bear witness to what it did for him."
      who="Samuel Hopkins Adams, 1906"
      at={0.15}
      perWord={0.17}
      dur={t("S40") - S39_Q}
    >
      <Img src={raw("colliers/gaf-1906-p04-testimonials.jpg")} style={{width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.3) blur(8px) brightness(.36)"}}/>
      <SourceTag text={`${ADAMS}, p. 4`}/>
    </PullQuote>
  )));

  // 40. S40 (Nhóm 1 Row 4): gaf4 short opener (2.3s) -> ExcerptPopout Mrs. Smith of Oshkosh (5.7s)
  const s40and = cue("S40", "And") - 0.12;
  add(doc(t("S40"), s40and, "gaf4", [{id: "gaf4_osh", at: t("S40") + 0.1, k: "cam"}]));
  add(popout(s40and, t("S41"), "gaf4", "gaf4_osh", cue("S40", "Oshkosh")));

  // 41. S41 (Nhóm 1 Row 4): Clipping gaf5 on wood Desk -> Newspaper Print (blank spaces) -> ExcerptPopout gaf5_good
  const s41walk = cue("S41", "walked") - 0.15;
  const s41good = cue("S41", "good") - 0.2;
  add(card(t("S41"), s41walk, (
    <>
      <Desk kind="wood"/>
      <CardDrift dur={s41walk - t("S41")} to={1.04}>
        <Clipping src={PAGES.gaf5.src} imgW={PAGES.gaf5.w} imgH={PAGES.gaf5.h} crop={[160, 2500, 2150, 760]} width={1440} tilt={-1.5}/>
      </CardDrift>
      <DateTag text="MANUFACTURED TESTIMONIALS" at={cue("S41", "manufactured") - t("S41")}/>
      <SourceTag text={`${ADAMS}, p. 5`}/>
    </>
  )));
  add(card(s41walk, s41good, (
    <>
      <Desk kind="mat"/>
      <CardDrift dur={s41good - s41walk} to={1.04}>
        <Clipping src={PAGES.pa99.src} imgW={PAGES.pa99.w} imgH={PAGES.pa99.h} crop={[320, 280, 2260, 3450]} width={470} x={540} y={485} tilt={-2.2} at={0.05}/>
      </CardDrift>
      <KeywordStack words={["CHICAGO NEWSPAPER", "BLANK SPACES IN THE MIDDLE"]}
        at={[cue("S41", "Chicago") - s41walk, cue("S41", "blank") - s41walk]} x={920} y={350} size={54}/>
      <SourceTag text={PAGES.pa99.tag}/>
    </>
  )));
  add(popout(s41good, t("S42"), "gaf5", "gaf5_good", cue("S41", "testimonials", 1)));

  // 42. S42 (Nhóm 1 Row 4): Clipping gaf6 on mat Desk -> ExcerptPopout gaf6_prom ("prominent citizens")
  const s42they = cue("S42", "They") - 0.15;
  add(card(t("S42"), s42they, (
    <>
      <Desk kind="mat"/>
      <CardDrift dur={s42they - t("S42")} to={1.04}>
        <Clipping src={PAGES.gaf6.src} imgW={PAGES.gaf6.w} imgH={PAGES.gaf6.h} crop={[160, 260, 2150, 620]} width={1440} tilt={1.4}/>
      </CardDrift>
      <KeywordStack words={["NEVER TASTED THE STUFF"]} at={[cue("S42", "never") - t("S42")]} x={160} y={760} size={58}/>
      <SourceTag text={`${ADAMS}, p. 6`}/>
    </>
  )));
  add(popout(s42they, t("S43"), "gaf6", "gaf6_prom", cue("S42", "prominent")));

  // 43. S43: PrintStack 3 trade cards -> Puck medicine show (2.9s <= 3.5s)
  const s43show = cue("S43", "shows");
  add(card(t("S43"), s43show, (
    <>
      <Desk kind="wood"/>
      <PrintStack
        dur={s43show - t("S43")}
        items={[
          {src: TRADE_CARDS[0], h: 620, x: 540, y: 540, tilt: -5, at: cue("S43", "alone") - t("S43"), caption: "Hood's Sarsaparilla"},
          {src: TRADE_CARDS[1], h: 620, x: 960, y: 520, tilt: 1, at: cue("S43", "bottles") - t("S43"), caption: "Tarrant's Seltzer"},
          {src: TRADE_CARDS[2], h: 620, x: 1380, y: 540, tilt: 4, at: cue("S43", "formulas") - t("S43"), caption: "Thorn's Cough Cure"},
        ]}
      />
      <DateTag text="LATE 1800s · PATENT MEDICINES" at={cue("S43", "eighteen") - t("S43")}/>
      <SourceTag text="Trade cards, 1880s–90s · Boston Public Library (illustrative)"/>
    </>
  ), {tr: "slide"}));
  add(photoOverlay(s43show, t("S44"), TONICS.src, TONICS.w, TONICS.h, focus(1240, 1860, 1120), focus(1160, 1740, 980),
    "Puck, 'The Indian Medicine Show' (illustrative) · FDA History"));

  // 44. S44: ProvidenceMailMap (Illustration) with ad75 inset
  add(card(t("S44"), t("S45"), (
    <ProvidenceMailMap
      dur={t("S45") - t("S44")}
      tMail={cue("S44", "mail") - t("S44")}
      tProv={cue("S44", "Providence") - t("S44")}
      adSrc={raw("book/stanley-ad-pain-destroying.jpg")}
    />
  )));

  // 45. S45: Stanley leaf 75 ad print on Desk
  add(card(t("S45"), t("S46"), (
    <>
      <Desk kind="mat"/>
      <Print
        src={raw("book/stanley-ad-pain-destroying.jpg")}
        h={740}
        x={640}
        y={540}
        tilt={-2}
        at={0.08}
        dur={t("S46") - t("S45")}
        from="left"
        caption="Stanley's own ad page (booklet), 1897"
      />
      <KeywordStack words={["NEWSPAPER ADVERTISING"]} at={[cue("S45", "Newspaper") - t("S45")]} x={1020} y={420} size={62}/>
      <SourceTag text={`${STANLEY}, leaf 75`}/>
    </>
  )));

  // ============== PART FOUR — The Man Who Opened the Bottle (Scenes 46–67: S46–S75) ==============
  // 46a. S46a: ChapterCard FOUR with COLLAD bgSrc
  const c4 = t("S46") + 1.8;
  add(chapter(t("S46"), c4, "FOUR", "The Man Who Opened the Bottle", COLLAD.src, COLLAD.tag));

  // 46b. S46b: Collier's Dec 1905 ad (Nhóm 1 Row 6: split 7.5s into 3 crisp angles <= 2.9s each)
  const s46began = cue("S46", "began") - 0.12;
  const s46he = cue("S46", "He") - 0.12;
  add(photoOverlay(c4, s46began, COLLAD.src, COLLAD.w, COLLAD.h, focus(512, 920, 1020), focus(512, 760, 960), COLLAD.tag, {
    date: {text: "OCTOBER 1905", at: c4 + 0.15},
  }));
  add(photoOverlay(s46began, s46he, COLLAD.src, COLLAD.w, COLLAD.h, focus(512, 540, 920), focus(512, 460, 820), COLLAD.tag));
  add(photoOverlay(s46he, t("S47"), COLLAD.src, COLLAD.w, COLLAD.h, focus(512, 320, 840), focus(512, 260, 740), COLLAD.tag));

  // 47. S47: ExcerptPopout Adams p. 3 "Gullible America" -> BigNumber $75,000,000 at "seventy-five"
  const s47num = cue("S47", "seventy-five") - 0.1;
  add(popout(t("S47"), s47num, "gaf3", "gaf3_gull", cue("S47", "Gullible")));
  add(card(s47num, t("S48"), (
    <>
      <BigNumber value={75000000} prefix="$" kicker="PATENT MEDICINES · 1905" label="spent by Gullible America in one year"
        at={0.1} dur={1.4}/>
      <SourceTag text={`${ADAMS}, p. 3`}/>
    </>
  ), {sfx: [{at: 0.1, name: "tick"}]}));

  // 48. S48–S49 (Nhóm 1 Row 5: break 16.7s gaf6 doc into Clipping + GIỮ #3 Box/Stamp + ExcerptPopout void)
  const s48many = cue("S48", "Many") - 0.15;
  add(card(t("S48"), s48many, (
    <>
      <Desk kind="wood"/>
      <CardDrift dur={s48many - t("S48")} to={1.04}>
        <Clipping src={PAGES.gaf6.src} imgW={PAGES.gaf6.w} imgH={PAGES.gaf6.h} crop={[160, 960, 2150, 520]} width={1440} tilt={-1.2}/>
      </CardDrift>
      <SourceTag text={`${ADAMS}, p. 6`}/>
    </>
  )));
  // [GIỮ #3]: Red Clause contract doc with Box + RED CLAUSE stamp (4.8s)
  add(doc(s48many, t("S49"), "gaf6", [{id: "gaf6_contract", at: cue("S48", "red"), k: "box"}], {
    extra: (from) => <Stamp x={1340} y={320} at={cue("S48", "red") - from + 0.3} text="RED CLAUSE" size={82} angle={-10} hold={3.5}/>,
    sfx: [{at: cue("S48", "red") - s48many + 0.3, name: "thud", vol: 0.45}],
  }));
  // S49: Two ExcerptPopouts on Red Clause — widened gaf6_void ("this Contract is void... by your") + gaf6_restrict ("State restricting... proprietary medicines")
  const s49rest = cue("S49", "restricting") - 0.12;
  add(popout(t("S49"), s49rest, "gaf6", "gaf6_void", cue("S49", "void"), {pad: 8}));
  add(popout(s49rest, t("S50"), "gaf6", "gaf6_restrict", cue("S49", "manufacture"), {pad: 16}));

  // 49. S50: RedClauseFlow (Illustration)
  add(card(t("S50"), t("S51"), (
    <RedClauseFlow
      dur={t("S51") - t("S50")}
      tLaw={cue("S50", "law") - t("S50")}
      tCancel={cue("S50", "cancel") - t("S50")}
      tIncome={cue("S50", "income") - t("S50")}
    />
  )));

  // 50. S51: Clipping gaf3 (South Sea Bubble paragraph, p. 3) with synced highlights -> PullQuote
  add(card(t("S51"), S51_Q, (
    <>
      <Desk kind="wood"/>
      <CardDrift dur={S51_Q - t("S51")} to={1.04}>
        <Clipping src={PAGES.gaf3.src} imgW={PAGES.gaf3.w} imgH={PAGES.gaf3.h} crop={[1100, 2120, 1140, 560]} width={1260} y={510} tilt={-1.3}>
          {MK.gaf3_refuse.rects.map((r, j) => (
            <Highlight key={`r-${j}`} rect={r} at={cue("S51", "refused") - t("S51") + j * 0.2} dur={0.45}/>
          ))}
          {MK.gaf3_five.rects.map((r, j) => (
            <Highlight key={`f-${j}`} rect={r} at={cue("S51", "medicine") - t("S51") + j * 0.2} dur={0.45}/>
          ))}
        </Clipping>
      </CardDrift>
      <SourceTag text={`${ADAMS}, p. 3`}/>
    </>
  )));
  add(card(S51_Q, t("S52"), (
    <PullQuote
      text="…as scandalously historic as the South Sea Bubble."
      who="Samuel Hopkins Adams, 1906"
      at={0.25}
      perWord={0.16}
      dur={t("S52") - S51_Q}
    >
      <Img src={raw("colliers/gaf-1906-p03-gullible.jpg")} style={{width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.3) blur(8px) brightness(.36)"}}/>
      <SourceTag text={`${ADAMS}, p. 3`}/>
    </PullQuote>
  )));

  // 51. S52: Bottle label split into 2 cuts (3.4s + 2.8s <= 3.5s)
  const s52he = cue("S52", "He") - 0.12;
  add(photoOverlay(t("S52"), s52he, BOTTLE.src, BOTTLE.w, BOTTLE.h, focus(710, 960, 1300), focus(710, 840, 1140), BOTTLE.tag));
  add(photoOverlay(s52he, t("S53"), BOTTLE.src, BOTTLE.w, BOTTLE.h, focus(710, 560, 1020), focus(710, 360, 860), BOTTLE.tag));

  // 52. S53–S54: PerunaChart (Illustration)
  add(card(t("S53"), t("S55"), (
    <PerunaChart
      dur={t("S55") - t("S53")}
      tPeruna={cue("S53", "Peruna") - t("S53")}
      tSeven={cue("S53", "seven") - t("S53")}
      tHalf={cue("S53", "half") - t("S53")}
      tWater={cue("S54", "water") - t("S53")}
      tThree={cue("S54", "three") - t("S53")}
      adSrc={raw("colliers/gaf-1906-p12-peruna.jpg")}
    />
  )));

  // 53. S55: Adams p. 12 split (3.39s + Desk Clipping) -> PullQuote
  const s55ad = cue("S55", "Adams") - 0.3;
  add(photoOverlay(t("S55"), s55ad, PAGES.gaf12.src, PAGES.gaf12.w, PAGES.gaf12.h,
    focus(1236, 1500, 2100), focus(1236, 1220, 1780), `${ADAMS}, p. 12`, {
      filter: "sepia(.2) contrast(1.06)",
      extra: (from) => <KeywordStack words={["SOLD TO TEETOTALERS"]} at={[cue("S55", "drink") - from]} x={140} y={760} size={58}/>,
    }));
  add(card(s55ad, S55_Q, (
    <>
      <Desk kind="wood"/>
      <CardDrift dur={S55_Q - s55ad} to={1.04}>
        <Clipping src={PAGES.gaf12.src} imgW={PAGES.gaf12.w} imgH={PAGES.gaf12.h} crop={[160, 860, 2150, 960]} width={1360} tilt={1.2}/>
      </CardDrift>
      <SourceTag text={`${ADAMS}, p. 12`}/>
    </>
  )));
  add(card(S55_Q, t("S56"), (
    <PullQuote
      text="They have faith in Peruna. It gives them a gentle stimulant and so they get well."
      who="Quoted by S. H. Adams, 1906"
      at={0.25}
      perWord={0.17}
      dur={t("S56") - S55_Q}
    >
      <Img src={raw("colliers/gaf-1906-p12-peruna.jpg")} style={{width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.3) blur(8px) brightness(.36)"}}/>
      <SourceTag text={`${ADAMS}, p. 4`}/>
    </PullQuote>
  )));

  // 54. S56: KeywordStack over leaf 75
  add(card(t("S56"), t("S57"), (
    <>
      <ImageCamera src={raw("book/stanley-ad-pain-destroying.jpg")} w={MK.ad75.w} h={MK.ad75.h} filter="brightness(.4) contrast(1.1)"
        keys={[{at: 0, rect: focus(1640, 2200, 3100)}, {at: t("S57") - t("S56"), rect: focus(1640, 1800, 2600)}]}/>
      <KeywordStack
        words={["50¢ BOTTLE", "THE SAME TOOLS:", "THE STORY", "THE SHOW", "THE PROMISE"]}
        at={[cue("S56", "fifty-cent"), cue("S56", "tools"), cue("S56", "story"), cue("S56", "show"), cue("S56", "promise")].map((x) => x - t("S56"))}
        x={220} y={200} size={68}
      />
      <SourceTag text={`${STANLEY}, leaf 75`}/>
    </>
  )));

  // 55. S57: Collier's "Death's Laboratory" (Nhóm 1 Row 6: split 12.1s static into 4 angles <= 3.0s)
  const s57bef = cue("S57", "before") - 0.1;
  const s57drw = cue("S57", "drawing") - 0.1;
  const s57tee = cue("S57", "teeth") - 0.1;
  const s57dt = cue("S57", "Death's") - 0.15;
  add(photoOverlay(t("S57"), s57bef, SKULL.src, SKULL.w, SKULL.h, focus(2850, 2200, 4800), focus(2850, 2450, 4300), SKULL.tag, {
    tr: "dip", date: {text: "JUNE 3, 1905", at: cue("S57", "June")},
  }));
  add(photoOverlay(s57bef, s57drw, SKULL.src, SKULL.w, SKULL.h, focus(2850, 3000, 4200), focus(2850, 3400, 3600), SKULL.tag));
  add(photoOverlay(s57drw, s57tee, SKULL.src, SKULL.w, SKULL.h, focus(2850, 4200, 3500), focus(2850, 4650, 2900), SKULL.tag));
  add(photoOverlay(s57tee, s57dt, SKULL.src, SKULL.w, SKULL.h, focus(2850, 4950, 2700), focus(2850, 5150, 2300), SKULL.tag));
  add(photoOverlay(s57dt, t("S58"), SKULL.src, SKULL.w, SKULL.h, focus(2850, 6200, 3600), focus(2850, 5900, 3100), SKULL.tag));

  // 56. S58: Poison Squad photo (Nhóm 1 Row 6: split 10.2s into 3 angles <= 3.5s) -> SLOGAN
  const s58feed = cue("S58", "had") - 0.05;
  const s58see = cue("S58", "to") - 0.05;
  const s58sq = cue("S58", "Poison");
  add(photoOverlay(t("S58"), s58feed, POISONSQ.src, POISONSQ.w, POISONSQ.h, focus(1024, 740, 1980), focus(1024, 720, 1740), POISONSQ.tag, {
    lower: {title: "Harvey W. Wiley", sub: "Bureau of Chemistry", at: cue("S58", "Wiley")},
  }));
  add(photoOverlay(s58feed, s58see, POISONSQ.src, POISONSQ.w, POISONSQ.h, focus(1260, 820, 1340), focus(1180, 780, 1180), POISONSQ.tag));
  add(photoOverlay(s58see, s58sq, POISONSQ.src, POISONSQ.w, POISONSQ.h, focus(680, 740, 1240), focus(760, 700, 1080), POISONSQ.tag));
  add(photoOverlay(s58sq, t("S59"), SLOGAN.src, SLOGAN.w, SLOGAN.h, focus(1024, 700, 1960), focus(1024, 700, 1650), SLOGAN.tag, {tr: "whip"}));

  // 57. S59–S60: PureFoodActCard (Illustration)
  add(card(t("S59"), t("S61"), (
    <PureFoodActCard
      dur={t("S61") - t("S59")}
      tRoos={cue("S59", "Roosevelt") - t("S59")}
      tSigned={cue("S59", "signed") - t("S59")}
      tLying={cue("S60", "lying") - t("S59")}
      tFederal={cue("S60", "federal") - t("S59")}
    />
  )));

  // 58. S61–S63 (Nhóm 1 Row 2: split 28.6s LawTimeline into 4 scenes <= 9s each)
  // 58a. S61 (8.8s): DualQuote — 1906 contents vs 1911 U.S. v. Johnson cures
  add(card(t("S61"), t("S62"), (
    <DualQuote
      dur={t("S62") - t("S61")}
      bgSrc={PAGES.nj.src}
      bgTag={FDA_NJ}
      top={{
        text: "…only false and misleading statements [about contents]",
        source: "FDA Milestones, on the 1906 Act",
        at: cue("S61", "Supreme") - t("S61"),
        clash: [{w: "contents", at: cue("S61", "medicine") - t("S61")}],
      }}
      bottom={{
        text: "…does not prohibit false therapeutic claims",
        source: "FDA Milestones, on U.S. v. Johnson (1911)",
        at: cue("S61", "not") - t("S61"),
        clash: [
          {w: "not", at: cue("S61", "not") - t("S61")},
          {w: "therapeutic", at: cue("S61", "cure") - t("S61")},
        ],
      }}
    />
  )));
  // 58b. S62 (8.1s): SherleyCard close-up 1912 milestone
  add(card(t("S62"), t("S63"), (
    <SherleyCard
      dur={t("S63") - t("S62")}
      t1912={cue("S62", "twelve") - t("S62")}
      tGap={cue("S62", "gap") - t("S62")}
      tFalsely={cue("S62", "falsely") - t("S62")}
      tLaw={cue("S62", "law") - t("S62")}
    />
  )));
  // 58c. S63a (8.6s): ExcerptPopout on NJ 4944 "falsely and fraudulently" (previews the bar)
  const s63when = cue("S63", "when") - 0.15;
  add(popout(t("S63"), s63when, "nj", "nj_false", cue("S63", "deceive"), {
    date: {text: "THE CATCH · INTENT TO DECEIVE", at: cue("S63", "catch")},
  }));
  // 58d. S63b (3.1s <= 3.5s): NJ 4944 title previewing Stanley charge
  add(doc(s63when, t("S64"), "nj", [{id: "nj_title", at: cue("S63", "charge"), k: "ul"}]));

  // 59. S64: Bottle label (3.21s)
  add(photoOverlay(t("S64"), t("S65"), BOTTLE.src, BOTTLE.w, BOTTLE.h, focus(710, 740, 1100), focus(710, 960, 1300), BOTTLE.tag));

  // 60. S65: RiMaMap (Illustration)
  add(card(t("S65"), t("S66"), (
    <RiMaMap
      dur={t("S66") - t("S65")}
      tJan={cue("S65", "January") - t("S65")}
      tShip={cue("S65", "shipment") - t("S65")}
      tCross={cue("S65", "crossed") - t("S65")}
      tMass={cue("S65", "Massachusetts") - t("S65")}
      tLine={cue("S65", "line") - t("S65")}
    />
  )));

  // 61. S66: Callback Poison Squad (3.2s) -> NJ 4944 (2.5s)
  const s66test = cue("S66", "took") - 0.15;
  add(photoOverlay(t("S66"), s66test, POISONSQ.src, POISONSQ.w, POISONSQ.h, focus(460, 780, 960), focus(500, 740, 840), POISONSQ.tag, {
    filter: "grayscale(1) contrast(1.15)",
    extra: (from) => <KeywordStack words={["BUREAU OF CHEMISTRY"]} at={[cue("S66", "Bureau") - from]} x={140} y={760} size={56}/>,
  }));
  add(doc(s66test, t("S67"), "nj", [{id: "nj_mineral", at: s66test + 0.1, k: "cam"}]));

  // 62. S67–S69: NJ 4944 analysis highlights + right-side "INSIDE THE BOTTLE" tally [GIỮ #4: 4 timed marks + live tally]
  const s67start = t("S67");
  add(doc(s67start, t("S70"), "nj", [
    {id: "nj_mineral", at: cue("S67", "mineral")},
    {id: "nj_fatty", at: cue("S68", "fatty")},
    {id: "nj_pepper", at: cue("S69", "pepper")},
    {id: "nj_camphor", at: cue("S69", "camphor")},
  ], {
    extra: (from) => (
      <InsideBottleList
        items={[
          {text: "Light mineral oil", at: cue("S67", "mineral") - from},
          {text: "~1% fatty oil (beef fat)", at: cue("S68", "fatty") - from},
          {text: "Red pepper (capsicum)", at: cue("S69", "pepper") - from},
          {text: "Camphor & turpentine", at: cue("S69", "camphor") - from},
        ]}
      />
    ),
  }));

  // 63. S70: Full-card "INSIDE THE BOTTLE" + red "SNAKE ✗"
  add(card(t("S70"), t("S71"), (
    <InsideBottleList
      standalone
      dur={t("S71") - t("S70")}
      items={[
        {text: "Light mineral oil", at: 0},
        {text: "~1% fatty oil (beef fat)", at: 0},
        {text: "Red pepper (capsicum)", at: 0},
        {text: "Camphor & turpentine", at: 0},
        {text: "SNAKE", at: cue("S70", "snake") - t("S70"), bad: true},
      ]}
    />
  ), {sfx: [{at: cue("S70", "snake") - t("S70"), name: "thud", vol: 0.55}]}));

  // 64. S71–S72 (Nhóm 1 Row 5: split 18.4s NJ doc into S71a GIỮ #5 charge doc + S71b–S72 DualQuote)
  // [GIỮ #5]: May 20, 1916 federal charge heading on NJ 4944 (8.1s)
  add(doc(t("S71"), S71B_Q, "nj", [{id: "nj_title", at: cue("S71", "charged"), k: "box"}], {
    date: {text: "MAY 20, 1916", at: cue("S71", "May")},
  }));
  add(card(S71B_Q, t("S73"), (
    <DualQuote
      dur={t("S73") - S71B_Q}
      bgSrc={PAGES.nj.src}
      bgTag={FDA_NJ}
      top={{
        text: "…a remedy for all pain and lameness, for rheumatism… and as a cure for partial paralysis…",
        source: "Federal charge, as summarized in N.J. 4944 (1917)",
        at: 0.05,
        clash: [
          {w: "remedy", at: cue("S71", "remedy") - S71B_Q},
          {w: "all", at: cue("S71", "all") - S71B_Q},
          {w: "paralysis", at: cue("S71", "paralysis") - S71B_Q},
        ],
      }}
      bottom={{
        text: "…when, in truth and in fact, it was not.",
        source: "U.S. v. Clark Stanley, Notice of Judgment No. 4944 (1917)",
        at: cue("S72", "And") - S71B_Q,
        clash: [
          {w: "truth", at: cue("S72", "was") - S71B_Q},
          {w: "not", at: cue("S72", "not") - S71B_Q},
        ],
      }}
    />
  )));

  // 65. S73: NJ 4944 short date opener (2.3s) -> ExcerptPopout nolo contendere + NO CONTEST
  const s73st = cue("S73", "Stanley") - 0.12;
  add(doc(t("S73"), s73st, "nj", [{id: "nj_nolo", at: t("S73") + 0.1, k: "cam"}], {
    date: {text: "JUNE 15, 1916", at: cue("S73", "June")},
  }));
  add(popout(s73st, t("S74"), "nj", "nj_nolo", cue("S73", "nolo"), {
    date: {text: "JUNE 15, 1916", at: s73st + 0.05},
    extra: (from) => <KeywordStack words={["NO CONTEST"]} at={[cue("S73", "contest") - from]} x={1220} y={760} size={72}/>,
  }));

  // 66. S74: BigNumber $20
  add(card(t("S74"), t("S75"), (
    <AbsoluteFill style={{backgroundColor: "#16120d"}}>
      <Img src={raw("notice/fda-nj-4944-p592.jpg")} style={{width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.25) blur(6px) brightness(.6)", opacity: 0.55}}/>
      <BigNumber value={20} prefix="$" kicker="FEDERAL FINE · JUNE 15, 1916" label="U.S. v. Clark Stanley (N.J. 4944)"
        at={cue("S74", "twenty") - t("S74")} dur={0.9} color="#efe6d2" bg="transparent"/>
      <SourceTag text={FDA_NJ}/>
    </AbsoluteFill>
  ), {sfx: [{at: cue("S74", "twenty") - t("S74"), name: "thud", vol: 0.45}]}));

  // 67. S75: QuestionCard #2 with bgSrc + bgTag (Nhóm 1 Row 1: eliminates black frame)
  add(card(t("S75"), t("S76"), (
    <QuestionCard
      dur={t("S76") - t("S75")}
      bgSrc={PAGES.nj.src}
      bgTag={FDA_NJ}
      question="Justice — or the cheapest advertising deal he ever got?"
      at={cue("S75", "justice") - t("S75")}
      iconAt={0.15}
      ruleAt={cue("S75", "cheapest") - t("S75")}
      pre={[{text: "$20 fine.", at: cue("S75", "Twenty") - t("S75")}]}
      post={{text: "Tell me in the comments.", at: cue("S75", "got") - t("S75")}}
    />
  ), {tr: "dip"}));

  // ============== END (S77 cut in v4; S81 restored in T-EN32b) ==============
  // 68. S76 (4.35s): split at "No" (2.2s + 2.1s <= 3.5s)
  const s76no = cue("S76", "No") - 0.12;
  add(photoOverlay(t("S76"), s76no, raw("book/stanley-ad-does-all-advertised.jpg"), MK.ad70.w, MK.ad70.h,
    focus(1556, 2350, 2900), focus(1556, 2150, 2600), `${STANLEY}, leaf 70`, {
      filter: "sepia(.25) brightness(.75) contrast(1.1)",
    }));
  add(photoOverlay(s76no, t("S78"), raw("book/stanley-ad-does-all-advertised.jpg"), MK.ad70.w, MK.ad70.h,
    focus(1556, 1950, 2300), focus(1556, 1800, 2050), `${STANLEY}, leaf 70`, {
      filter: "sepia(.25) brightness(.55) contrast(1.1)",
      extra: (from) => (
        <KeywordStack
          words={["NO FIGURES FOUND"]}
          at={[cue("S76", "figures") - from]}
          x={140} y={360} size={74}
        />
      ),
    }));

  // 69. S78 (5.30s): Split at "Two" (2.5s + 2.8s <= 3.5s): Desk Print -> Full bottle label + "SNAKE OIL"
  const s78two = cue("S78", "Two") - 0.12;
  add(card(t("S78"), s78two, (
    <>
      <Desk kind="wood"/>
      <Print src={BOTTLE.src} h={720} x={960} y={540} tilt={-2} at={0.05} dur={s78two - t("S78")} from="bottom" caption="What he left behind"/>
      <SourceTag text={BOTTLE.tag}/>
    </>
  )));
  add(photoOverlay(s78two, t("S79"), BOTTLE.src, BOTTLE.w, BOTTLE.h, focus(710, 965, 1415), focus(710, 965, 1260), BOTTLE.tag, {
    extra: (from) => <KeywordStack words={["SNAKE OIL"]} at={[cue("S78", "Snake") - from]} x={1160} y={400} size={96}/>,
  }));

  // 70. S79: Callback Death's Laboratory (3.1s) -> bottle label (3.4s)
  const s79mid = cue("S79", "name");
  add(photoOverlay(t("S79"), s79mid, SKULL.src, SKULL.w, SKULL.h, focus(2850, 5050, 2600), focus(2850, 4900, 2200), SKULL.tag, {
    filter: "grayscale(1) contrast(1.15)",
  }));
  add(photoOverlay(s79mid, t("S80"), BOTTLE.src, BOTTLE.w, BOTTLE.h, focus(710, 1200, 1080), focus(710, 980, 1220), BOTTLE.tag));

  // 71. S80: 5 quick callback cuts (<= 2.8s each: bottle -> show -> cowboy -> p26 Moki -> Puck)
  const s80prod = cue("S80", "The", 1) - 0.12;
  const s80cow = cue("S80", "cowboy") - 0.15;
  const s80h = cue("S80", "healer") - 0.1;
  const s80s = cue("S80", "snake") - 0.1;
  add(photoOverlay(t("S80"), s80prod, BOTTLE.src, BOTTLE.w, BOTTLE.h, focus(710, 960, 1300), focus(710, 860, 1180), BOTTLE.tag, {
    filter: "grayscale(1) brightness(.72) contrast(1.1)",
  }));
  add(photoOverlay(s80prod, s80cow, BOTTLE.src, BOTTLE.w, BOTTLE.h, focus(710, 740, 1100), focus(710, 680, 980), BOTTLE.tag, {
    filter: "grayscale(1) brightness(.55) contrast(1.1)",
    extra: (from) => <KeywordStack words={["THE PRODUCT WAS THE SHOW"]} at={[cue("S80", "show") - from]} x={180} y={760} size={62}/>,
  }));
  add(photoOverlay(s80cow, s80h, PORTRAIT.src, PORTRAIT.w, PORTRAIT.h, focus(1610, 1850, 2300), focus(1610, 1750, 2100), PORTRAIT.tag));
  add(doc(s80h, s80s, "p26", [{id: "bio_moki_name", at: s80h + 0.1}]));
  add(photoOverlay(s80s, t("S81"), TONICS.src, TONICS.w, TONICS.h, focus(920, 1100, 1450), focus(920, 1020, 1250),
    "Puck, 'The Indian Medicine Show' (illustrative) · FDA History"));

  // 72. S81: Edison Buffalo 1901 crowd film (esplanade walk) + KeywordStack (restored in T-EN32b)
  add(card(t("S81"), t("S82"), (
    <>
      <FilmClip src={FILM_PAN} from={89} rate={0.9} crop={{scale: 1.1, pos: "50% 45%"}}/>
      <KeywordStack
        words={["mineral oil · red pepper", "THE FEELING OF SEEING IT"]}
        at={[cue("S81", "mineral") - t("S81"), cue("S81", "feeling") - t("S81")]}
        x={180} y={380} size={62}
      />
      <SourceTag text="Edison film, Buffalo, 1901 (illustrative)"/>
    </>
  ), {tr: "whip"}));

  // 73. S82: Ep1 callback — Columbian 1899 split into doc (3.4s) + ExcerptPopout col_520 (6.5s)
  const s82mil = cue("S82", "Miller") - 0.15;
  add(doc(t("S82"), s82mil, "col", [{id: "col_520", at: t("S82") + 0.1, k: "cam", ep1: true}], {
    start: focus(1240, 660, 1900),
  }));
  add(popout(s82mil, t("S83"), "col", "col_520", cue("S82", "Miller"), {
    ep1: true,
    date: {text: "BROOKLYN · 1899", at: cue("S82", "Brooklyn")},
  }));

  // 74. S83: PullQuote "Real proof, standing next to a false promise."
  add(card(t("S83"), t("S84"), (
    <PullQuote
      text="Real proof, standing next to a false promise."
      sub="The oldest formula in the business."
      subAt={cue("S83", "oldest") - t("S83")}
      at={cue("S83", "Real") - t("S83")}
      perWord={0.28}
      dur={t("S84") - t("S83")}
    >
      <Img src={BOTTLE.src} style={{width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) blur(10px) brightness(.32)"}}/>
      <SourceTag text={BOTTLE.tag}/>
    </PullQuote>
  )));

  // 75. S84: EpEndCard — bgSrc + bgBrightness 0.30 + captionSize 30 + driftTo 1.05 + "Miller's 520%, 1899"
  add(card(t("S84"), t("S85"), (
    <EpEndCard
      dur={t("S85") - t("S84")}
      bgSrc={PAGES.cover.src}
      bgTag={PAGES.cover.tag}
      bgBrightness={0.3}
      captionSize={30}
      captionBold
      driftTo={1.05}
      tNext={0.1}
      tTitle={cue("S84", "Boston") - t("S84")}
      tSnake={cue("S84", "Ponzi") - t("S84")}
      nextTitle="Boston, 1920"
      nextSub="Charles Ponzi"
      midThumb={{
        src: rawEp1("news/pa-sn83032011-1899-11-30-p2.jpg"),
        caption: "Miller's 520%, 1899",
        at: cue("S84", "Miller's") - t("S84"),
        imgW: MK1.col.w,
        imgH: MK1.col.h,
        crop: [880, 460, 940, 680],
      }}
      thumbSrc={rawEp1("loc-bain-1915-ponzi.jpg")}
      thumbCaption="Charles Ponzi, 1915 · Library of Congress"
      thumbAt={cue("S84", "Ponzi") - t("S84")}
      sources={EP2_SOURCES}
    />
  ), {tr: "dip"}));

  // 76. S85: QuestionCard #3 with bgSrc + bgTag (Nhóm 1 Row 1: eliminates black frame)
  add(card(t("S85"), LAST, (
    <QuestionCard
      dur={LAST - t("S85")}
      bgSrc={BOTTLE.src}
      bgTag={BOTTLE.tag}
      question="What's the one you've seen sold with the best show?"
      at={cue("S85", "What's") - t("S85")}
      iconAt={0.15}
      ruleAt={cue("S85", "best") - t("S85")}
      pre={[{text: "Every era has its snake oil.", at: 0.15}]}
      post={{text: "Tell me in the comments.", at: tEnd("S85") - t("S85") + 0.4}}
    />
  ), {tr: "dip"}));

  return s;
};

const SCENES = scenes();

export const EnEp02SnakeOil: React.FC = () => (
  <AbsoluteFill>
    <EpisodeTrack
      scenes={SCENES}
      narration={staticFile("en-ep02/vo/narration.wav")}
      lines={LINES}
      hideCaptions={[
        [t("S08"), t("S09") - 0.05],
        [cue("S10", "problem") - 0.05, t("S11") - 0.05],
        [S15_Q, t("S16") - 0.05],
        [cue("S28", "would"), t("S29") - 0.05],
        [S35_Q, t("S36") - 0.05],
        [S39_Q, t("S40") - 0.05],
        [S51_Q, t("S52") - 0.05],
        [S55_Q, t("S56") - 0.05],
        [cue("S61", "Supreme") - 0.05, t("S62") - 0.05],
        [S71B_Q, t("S73") - 0.05],
        [cue("S75", "justice"), t("S76") - 0.05],
        [t("S83"), LAST],
      ]}
    />
  </AbsoluteFill>
);
