// EN-EP02: "The Real Snake Oil Salesman" (Clark Stanley) — v3 (fixed per T-EN21 cut-review).
// Narration: George via nov.ai.vn (85 lines, timing.json). Visuals: public-domain scans, photos, Edison films, and self-made illustrations.
import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";
import {
  BigNumber, Box, ChapterCard, Circle, Clipping, DateTag, Desk, EpEndCard, EpisodeTrack,
  FilmClip, Highlight, ImageCamera, KeywordStack, LowerThird, Print, PrintStack, PullQuote,
  QuestionCard, SourceTag, Stamp, TextCard, ThesisCard, Underline, focus,
  type Line, type Rect, type Scene, type SfxName,
} from "../en-fx";
import {
  AbileneTimeline, InsideBottleList, LawTimeline, PerunaChart, ProofComparison,
  ProvidenceMailMap, PureFoodActCard, RedClauseFlow, RiMaMap,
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
  pa99:  {src: raw("ads/pa-sn83031981-1899-09-01-seq-6.jpg"), w: MK.pa99.w, h: MK.pa99.h, tag: "Democratic Watchman (Bellefonte, PA), Sept. 1, 1899"},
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
  date?: {text: string; at: number};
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
        {o.date ? <DateTag text={o.date.text} at={o.date.at - from}/> : null}
        {o.lower ? <LowerThird title={o.lower.title} sub={o.lower.sub} at={o.lower.at - from} hold={4}/> : null}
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
      {o.date ? <DateTag text={o.date.text} at={o.date.at - from}/> : null}
      {o.lower ? <LowerThird title={o.lower.title} sub={o.lower.sub} at={o.lower.at - from} hold={4}/> : null}
      <SourceTag text={tag}/>
    </>
  ),
});

const chapter = (from: number, to: number, n: string, title: string): Scene =>
  ({from, to, transition: "dip", sfx: [{at: 0.1, name: "whoosh", vol: 0.4}], el: <ChapterCard n={n} title={title}/>});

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

// Shared PullQuote start cuts (used by both scenes() and hideCaptions)
const S15_Q = cue("S15", "The", 1) - 0.15;
const S35_Q = cue("S35", "Last") - 0.3;
const S39_Q = cue("S39", "doesn't") - 0.15;
const S51_Q = cue("S51", "scandalously") - 0.3;
const S55_Q = cue("S55", "They") - 0.3;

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

  // ============== COLD OPEN (Scenes 1–8: S01–S08) ==============
  // 1. S01: Bottle label — pull from "SNAKE OIL LINIMENT" up to Stanley's face
  add(photoOverlay(0, t("S02"), BOTTLE.src, BOTTLE.w, BOTTLE.h, focus(710, 1260, 960), focus(710, 740, 1080), BOTTLE.tag));

  // 2. S02a: Midway Plaisance 1893 crowd + DateTag CHICAGO · 1893
  const s02self = cue("S02", "self-proclaimed");
  add(photoOverlay(t("S02"), s02self, MIDWAY.src, MIDWAY.w, MIDWAY.h, focus(970, 740, 1820), focus(970, 760, 1280), MIDWAY.tag, {
    tr: "whip", date: {text: "CHICAGO · 1893", at: cue("S02", "Chicago")},
  }));

  // 3. S02b (p26) -> S03 (Pan-Am 1901 film + KeywordStack HUNDREDS)
  add(doc(s02self, t("S03"), "p26", [
    {id: "bio_fair", at: s02self + 0.2},
    {id: "bio_killed", at: cue("S02", "killed")},
  ]));
  add(card(t("S03"), t("S04"), (
    <>
      <FilmClip src={FILM_PAN} from={54.5} rate={0.9} crop={{scale: 1.12, pos: "50% 45%"}}/>
      <KeywordStack words={["HUNDREDS"]} at={[cue("S03", "Hundreds") - t("S03")]} x={1100} y={400} size={96}/>
      <SourceTag text="Edison film, Buffalo, 1901 (illustrative)"/>
    </>
  ), {tr: "flash"}));

  // 4. S04: ad63 "50 CENTS PER BOTTLE" Box
  add(doc(t("S04"), t("S05"), "ad63", [{id: "ad63_50", at: cue("S04", "Fifty"), k: "box"}], {zoom: 1.35}));

  // 5. S05: Stanley portrait + lower third -> cover underline "the Rattle-Snake King"
  const s05rat = cue("S05", "Rattlesnake");
  add(photoOverlay(t("S05"), s05rat, PORTRAIT.src, PORTRAIT.w, PORTRAIT.h, focus(1610, 1950, 2600), focus(1610, 1650, 1950), PORTRAIT.tag, {
    lower: {title: "Clark Stanley", sub: "author of his own legend", at: cue("S05", "Clark")},
  }));
  add(doc(s05rat, t("S06"), "cover", [{id: "cov_king", at: s05rat + 0.1, k: "ul"}], {zoom: 1.3}));

  // 6. S06: NJ 4944 title + DateTag 1916
  add(doc(t("S06"), t("S07"), "nj", [{id: "nj_title", at: cue("S06", "government")}], {
    tr: "slide", date: {text: "1916", at: cue("S06", "lab")},
  }));

  // 7. S07: NJ 4944 analysis area + Stamp NO SNAKE (1/2)
  add(doc(t("S07"), t("S08"), "nj", [{id: "nj_mineral", at: t("S07") + 0.1, k: "cam"}], {
    extra: (from) => <Stamp x={1350} y={380} at={cue("S07", "snake") - from} text="NO SNAKE" size={92} angle={-10}/>,
    sfx: [{at: cue("S07", "snake") - t("S07"), name: "thud", vol: 0.5}],
  }));

  // 8. S08: ThesisCard (shared) — 3 timed lines on cue (max gap <= 3.3s)
  add(card(t("S08"), t("S09"), (
    <ThesisCard
      dur={t("S09") - t("S08")}
      bgSrc={BOTTLE.src}
      lines={[
        {text: "No snake in it — so how did it sell?", at: cue("S08", "how") - t("S08")},
        {text: "To people who watched you cut the snake open?", at: cue("S08", "watched") - t("S08")},
        {text: "What happened when the law caught up?", at: cue("S08", "government") - t("S08"), red: true},
      ]}
      ruleAt={cue("S08", "caught") - t("S08")}
    />
  ), {tr: "dip"}));

  // ============== PART ONE — The Rattlesnake King (Scenes 9–17: S09–S17) ==============
  // 9. S09a: ChapterCard ONE
  const c1 = t("S09") + 1.8;
  add(chapter(t("S09"), c1, "ONE", "The Rattlesnake King"));

  // 10. S09b–S10: Full-body portrait (different framing from Scene 5) + red rule on S10
  add(photoOverlay(c1, t("S11"), PORTRAIT.src, PORTRAIT.w, PORTRAIT.h, focus(1610, 2600, 3100), focus(1610, 2100, 2500), PORTRAIT.tag, {
    extra: (from) => {
      const s10rel = t("S10") - from;
      return <KeywordStack words={["A PROBLEM AT THE START"]} at={[s10rel]} x={960} y={760} size={52}/>;
    },
  }));

  // 11. S11: p26 Abilene -> upright Round-up Driving at "cattle"
  const s11cat = cue("S11", "cattle");
  add(doc(t("S11"), s11cat, "p26", [{id: "bio_abilene", at: cue("S11", "Abilene")}]));
  add(photoOverlay(s11cat, t("S12"), ROUNDUP.src, ROUNDUP.w, ROUNDUP.h, focus(2500, 1580, 4400), focus(2750, 1500, 3200), ROUNDUP.tag, {tr: "whip"}));

  // 12. S12: AbileneTimeline (Illustration)
  add(card(t("S12"), t("S13"), (
    <AbileneTimeline
      dur={t("S13") - t("S12")}
      tAbilene={cue("S12", "Abilene") - t("S12")}
      t1881={cue("S12", "eighteen") - t("S12")}
      t27={cue("S12", "twenty-seven") - t("S12")}
    />
  )));

  // 13. S13: Cover (different crop) + underline title + DateTag 1897 + "10¢"
  add(doc(t("S13"), t("S14"), "cover", [{id: "cov_title", at: cue("S13", "himself"), k: "ul"}], {
    start: focus(1650, 2600, 3100),
    date: {text: "1897", at: cue("S13", "eighteen")},
    extra: (from) => <KeywordStack words={["PRICE: 10¢"]} at={[cue("S13", "ten") - from]} x={1320} y={360} size={68}/>,
  }));

  // 14. S14: p26 Hopi / Moki / secret (no Hopi imagery)
  add(doc(t("S14"), t("S15"), "p26", [
    {id: "bio_moki", at: cue("S14", "two")},
    {id: "bio_moki_name", at: cue("S14", "Moki")},
    {id: "bio_secret", at: cue("S14", "secret")},
  ]));

  // 15. S15: Keep p26 (highlight "Moki" at +0.3s) until "The only" (98.63s), then cut to PullQuote
  add(doc(t("S15"), S15_Q, "p26", [{id: "bio_moki_name", at: t("S15") + 0.3}]));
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

  // 16. S16: Right half of indian-tonics-fda180.jpg (Kickapoo Indian Prairie Plant ad)
  add(photoOverlay(t("S16"), t("S17"), TONICS.src, TONICS.w, TONICS.h, focus(2720, 1180, 1780), focus(2720, 620, 1450),
    "Kickapoo Indian Medicine Co. advertisement (undated) · FDA History", {
      extra: (from) => <DateTag text="INDIAN REMEDY ADS" at={cue("S16", "Indian") - from}/>,
    }));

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
  // 18. S18a: ChapterCard TWO
  const c2 = t("S18") + 1.8;
  add(chapter(t("S18"), c2, "TWO", "The Show"));

  // 19. S18b: midway-views pan -> p26 "as an advertisement"
  const s18adv = cue("S18", "advertisement") - 0.3;
  add(photoOverlay(c2, s18adv, FAIRVIEW.src, FAIRVIEW.w, FAIRVIEW.h, focus(1100, 1020, 2100), focus(1680, 1020, 2000), FAIRVIEW.tag, {
    date: {text: "CHICAGO · 1893", at: cue("S18", "Chicago")},
  }));
  add(doc(s18adv, t("S19"), "p26", [{id: "bio_adv", at: cue("S18", "advertisement")}]));

  // 20. S19: Same fair photo darkened + "No newspaper report found"
  add(photoOverlay(t("S19"), t("S20"), FAIRVIEW.src, FAIRVIEW.w, FAIRVIEW.h, focus(1388, 1020, 2400), focus(1388, 1020, 2100), FAIRVIEW.tag, {
    filter: "grayscale(1) brightness(.4) contrast(1.15)",
    extra: (from) => (
      <KeywordStack
        words={["NO NEWSPAPER REPORT FOUND", "NONE HAS TURNED UP", "ONLY STANLEY'S WORD"]}
        at={[cue("S19", "no") - from, cue("S19", "turned") - from, cue("S19", "word") - from]}
        x={220} y={360} size={60}
      />
    ),
  }));

  // 21. S20: p29-fair (Boston Transcript) Beverly & snakes
  add(doc(t("S20"), t("S21"), "p29", [
    {id: "fair_beverly", at: cue("S20", "Beverly")},
    {id: "fair_snakes", at: cue("S20", "snakes")},
  ], {date: {text: "BEVERLY, MASS.", at: cue("S20", "Boston")}}));

  // 22. S21: Left half of indian-tonics (Puck "The Indian Medicine Show") -> p29 chloroform/fat/oil
  const s21chl = cue("S21", "chloroform") - 0.3;
  add(photoOverlay(t("S21"), s21chl, TONICS.src, TONICS.w, TONICS.h, focus(890, 1180, 1740), focus(940, 1040, 1280),
    "Puck, 'The Indian Medicine Show' (illustrative) · FDA History", {tr: "slide"}));
  add(doc(s21chl, t("S22"), "p29", [
    {id: "fair_chloro", at: cue("S21", "chloroform")},
    {id: "fair_fat", at: cue("S21", "fat")},
    {id: "fair_oil", at: cue("S21", "oil")},
  ]));

  // 23. S22: p29 Box "Then he sells the liniment"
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

  // 25. S24: Edison Buffalo 1901 crowd film (parasols crowd) + 4 check labels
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

  // 26. S25: Bottle label grayscale + red "?"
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

  // 28. S28: QuestionCard #1 (hideCaptions starts at "would")
  add(card(t("S28"), t("S29"), (
    <QuestionCard
      dur={t("S29") - t("S28")}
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
  // 29. S29a: ChapterCard THREE
  const c3 = t("S29") + 1.8;
  add(chapter(t("S29"), c3, "THREE", "The Pitch"));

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

  // 31. S30: ad63 Good for man and beast, 50 cents, all druggists
  add(doc(t("S30"), t("S31"), "ad63", [
    {id: "ad63_good", at: cue("S30", "Good")},
    {id: "ad63_50", at: cue("S30", "Fifty"), k: "box"},
    {id: "ad63_drug", at: cue("S30", "druggists")},
  ]));

  // 32. S31: ad66 Paralysis
  add(doc(t("S31"), t("S32"), "ad66", [{id: "ad66_para", at: cue("S31", "Paralysis")}]));

  // 33. S32–S33: ad68 remarkable discovery + to the very bone
  add(doc(t("S32"), t("S34"), "ad68", [
    {id: "ad68_rem", at: cue("S32", "remarkable")},
    {id: "ad68_bone", at: cue("S33", "bone")},
  ]));

  // 34. S34: ad71 Lumbago (2 occurrences)
  add(doc(t("S34"), t("S35"), "ad71", [
    {id: "ad71_lum1", at: cue("S34", "Lumbago", 0)},
    {id: "ad71_lum2", at: cue("S34", "Lumbago", 1)},
  ]));

  // 35. S35: Keep ad71 until "Last" - 0.3, then cut to PullQuote (no empty start)
  add(doc(t("S35"), S35_Q, "ad71", [{id: "ad71_lum2", at: cue("S35", "fooled"), k: "ul"}]));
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

  // 36. S36: ad67 Circle "promises only what it can do under proof"
  add(doc(t("S36"), t("S37"), "ad67", [{id: "ad67_proof", at: cue("S36", "proof"), k: "circle"}]));

  // 37. S37: Adams p. 4 testimonials column + TESTIMONIALS (keeps trade cards for S43)
  add(doc(t("S37"), t("S38"), "gaf4", [{id: "gaf4_test", at: cue("S37", "Testimonials"), k: "box"}], {
    start: focus(1236, 1500, 2200),
    extra: (from) => <KeywordStack words={["TESTIMONIALS"]} at={[cue("S37", "Testimonials") - from]} x={1120} y={400} size={80}/>,
  }));

  // 38. S38: Adams p. 4 + LowerThird Samuel Hopkins Adams
  add(doc(t("S38"), t("S39"), "gaf4", [{id: "gaf4_test", at: cue("S38", "Adams")}], {
    lower: {title: "Samuel Hopkins Adams", sub: "journalist, Collier's", at: cue("S38", "Adams")},
  }));

  // 39. S39: Keep Adams p. 4 (highlight "As to Testimonials") until "doesn't", then cut to PullQuote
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

  // 40. S40: Adams p. 4 Mrs. Smith of Oshkosh
  add(doc(t("S40"), t("S41"), "gaf4", [{id: "gaf4_osh", at: cue("S40", "Oshkosh")}]));

  // 41. S41–S42: Adams p. 5 -> p. 6
  add(doc(t("S41"), t("S42"), "gaf5", [{id: "gaf5_good", at: cue("S41", "testimonials")}]));
  add(doc(t("S42"), t("S43"), "gaf6", [{id: "gaf6_prom", at: cue("S42", "prominent")}]));

  // 42. S43: PrintStack 3 trade cards -> Puck medicine show (different crop from Scene 22)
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
  add(photoOverlay(s43show, t("S44"), TONICS.src, TONICS.w, TONICS.h, focus(880, 1520, 1450), focus(880, 1280, 1250),
    "Puck, 'The Indian Medicine Show' (illustrative) · FDA History"));

  // 43. S44: ProvidenceMailMap (Illustration) with ad75 inset
  add(card(t("S44"), t("S45"), (
    <ProvidenceMailMap
      dur={t("S45") - t("S44")}
      tMail={cue("S44", "mail") - t("S44")}
      tProv={cue("S44", "Providence") - t("S44")}
      adSrc={raw("book/stanley-ad-pain-destroying.jpg")}
    />
  )));

  // 44. S45: Stanley leaf 75 ad print on Desk (fallback per T-EN18: PA papers had no Stanley ad)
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

  // ============== PART FOUR — The Man Who Opened the Bottle (Scenes 45–67: S46–S75) ==============
  // 45. S46a: ChapterCard FOUR
  const c4 = t("S46") + 1.8;
  add(chapter(t("S46"), c4, "FOUR", "The Man Who Opened the Bottle"));

  // 46. S46b: Collier's Dec 1905 ad + DateTag OCTOBER 1905
  add(photoOverlay(c4, t("S47"), COLLAD.src, COLLAD.w, COLLAD.h, focus(512, 760, 1020), focus(512, 520, 860), COLLAD.tag, {
    date: {text: "OCTOBER 1905", at: cue("S46", "Collier's")},
  }));

  // 47. S47: Adams p. 3 "Gullible America" -> BigNumber $75,000,000 at "seventy-five"
  const s47num = cue("S47", "seventy-five") - 0.1;
  add(doc(t("S47"), s47num, "gaf3", [{id: "gaf3_gull", at: cue("S47", "Gullible")}]));
  add(card(s47num, t("S48"), (
    <>
      <BigNumber value={75000000} prefix="$" kicker="PATENT MEDICINES · 1905" label="spent by Gullible America in one year"
        at={0.1} dur={1.4}/>
      <SourceTag text={`${ADAMS}, p. 3`}/>
    </>
  ), {sfx: [{at: 0.1, name: "tick"}]}));

  // 48. S48–S49: Red Clause contract (gaf6) + Box + Highlight void + Stamp RED CLAUSE (2/2)
  add(doc(t("S48"), t("S50"), "gaf6", [
    {id: "gaf6_contract", at: cue("S48", "red"), k: "box"},
    {id: "gaf6_void", at: cue("S49", "void")},
  ], {
    extra: (from) => <Stamp x={1340} y={320} at={cue("S48", "red") - from + 0.3} text="RED CLAUSE" size={82} angle={-10} hold={3.5}/>,
    sfx: [{at: cue("S48", "red") - t("S48") + 0.3, name: "thud", vol: 0.45}],
  }));

  // 49. S50: RedClauseFlow (Illustration)
  add(card(t("S50"), t("S51"), (
    <RedClauseFlow
      dur={t("S51") - t("S50")}
      tLaw={cue("S50", "law") - t("S50")}
      tCancel={cue("S50", "cancel") - t("S50")}
      tIncome={cue("S50", "income") - t("S50")}
    />
  )));

  // 50. S51: Keep gaf3 until "scandalously" - 0.3, then cut to PullQuote (no empty start)
  add(doc(t("S51"), S51_Q, "gaf3", [{id: "gaf3_gull", at: cue("S51", "press"), k: "cam"}]));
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

  // 51. S52: Bottle label pushing toward the cap
  add(photoOverlay(t("S52"), t("S53"), BOTTLE.src, BOTTLE.w, BOTTLE.h, focus(710, 920, 1280), focus(710, 420, 960), BOTTLE.tag));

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

  // 53. S55: Keep Adams p. 12 until "They" - 0.3, then cut to PullQuote (no empty start)
  add(photoOverlay(t("S55"), S55_Q, raw("colliers/gaf-1906-p12-peruna.jpg"), MK.gaf12.w, MK.gaf12.h,
    focus(1236, 1500, 2100), focus(1236, 1100, 1650), `${ADAMS}, p. 12`, {
      filter: "sepia(.2) contrast(1.06)",
      extra: (from) => <KeywordStack words={["SOLD TO TEETOTALERS"]} at={[cue("S55", "drink") - from]} x={140} y={760} size={58}/>,
    }));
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

  // 55. S57: Collier's "Death's Laboratory" — skull down to medicine-bottle teeth
  add(photoOverlay(t("S57"), t("S58"), SKULL.src, SKULL.w, SKULL.h, focus(2850, 2700, 4200), focus(2850, 4950, 3400), SKULL.tag, {
    tr: "dip", date: {text: "JUNE 3, 1905", at: cue("S57", "June")},
  }));

  // 56. S58: Poison Squad photo + LowerThird Wiley -> Poison Squad slogan
  const s58sq = cue("S58", "Poison");
  add(photoOverlay(t("S58"), s58sq, POISONSQ.src, POISONSQ.w, POISONSQ.h, focus(1024, 740, 1960), focus(1024, 700, 1620), POISONSQ.tag, {
    lower: {title: "Harvey W. Wiley", sub: "Bureau of Chemistry", at: cue("S58", "Wiley")},
  }));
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

  // 58. S61–S63: LawTimeline (Illustration)
  add(card(t("S61"), t("S64"), (
    <LawTimeline
      dur={t("S64") - t("S61")}
      t1911={cue("S61", "nineteen") - t("S61")}
      tContents={cue("S61", "lies") - t("S61")}
      tCure={cue("S61", "cure") - t("S61")}
      t1912={cue("S62", "twelve") - t("S61")}
      tFalsely={cue("S62", "falsely") - t("S61")}
      tCatch={cue("S63", "catch") - t("S61")}
      tDeceive={cue("S63", "deceive") - t("S61")}
      tCharge={cue("S63", "charge") - t("S61")}
    />
  )));

  // 59. S64: Bottle label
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

  // 61. S66: Callback Poison Squad (tight crop on left dining table, grayscale) -> NJ 4944
  const s66test = cue("S66", "tests") - 0.3;
  add(photoOverlay(t("S66"), s66test, POISONSQ.src, POISONSQ.w, POISONSQ.h, focus(460, 780, 960), focus(500, 740, 840), POISONSQ.tag, {
    filter: "grayscale(1) contrast(1.15)",
    extra: (from) => <KeywordStack words={["BUREAU OF CHEMISTRY"]} at={[cue("S66", "Bureau") - from]} x={140} y={760} size={56}/>,
  }));
  add(doc(s66test, t("S67"), "nj", [{id: "nj_mineral", at: s66test + 0.1, k: "cam"}]));

  // 62. S67–S69: NJ 4944 analysis highlights + right-side "INSIDE THE BOTTLE" tally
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

  // 64. S71–S72: NJ 4944 falsely and fraudulently + underline remedy + DateTag MAY 20, 1916
  add(doc(t("S71"), t("S73"), "nj", [
    {id: "nj_false", at: cue("S71", "falsely")},
    {id: "nj_remedy", at: cue("S72", "not"), k: "ul"},
  ], {date: {text: "MAY 20, 1916", at: cue("S71", "May")}}));

  // 65. S73: NJ 4944 nolo contendere + NO CONTEST + DateTag JUNE 15, 1916
  add(doc(t("S73"), t("S74"), "nj", [{id: "nj_nolo", at: cue("S73", "nolo")}], {
    date: {text: "JUNE 15, 1916", at: cue("S73", "June")},
    extra: (from) => <KeywordStack words={["NO CONTEST"]} at={[cue("S73", "contest") - from]} x={1220} y={380} size={72}/>,
  }));

  // 66. S74: BigNumber $20 (cream on darkened NJ background for high contrast)
  add(card(t("S74"), t("S75"), (
    <AbsoluteFill style={{backgroundColor: "#16120d"}}>
      <Img src={raw("notice/fda-nj-4944-p592.jpg")} style={{width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.25) blur(6px) brightness(.6)", opacity: 0.55}}/>
      <BigNumber value={20} prefix="$" kicker="FEDERAL FINE · JUNE 15, 1916" label="U.S. v. Clark Stanley (N.J. 4944)"
        at={cue("S74", "twenty") - t("S74")} dur={0.9} color="#efe6d2" bg="transparent"/>
      <SourceTag text={FDA_NJ}/>
    </AbsoluteFill>
  ), {sfx: [{at: cue("S74", "twenty") - t("S74"), name: "thud", vol: 0.45}]}));

  // 67. S75: QuestionCard #2
  add(card(t("S75"), t("S76"), (
    <QuestionCard
      dur={t("S76") - t("S75")}
      question="Justice — or the cheapest advertising deal he ever got?"
      at={cue("S75", "justice") - t("S75")}
      iconAt={0.15}
      ruleAt={cue("S75", "cheapest") - t("S75")}
      pre={[{text: "$20 fine.", at: cue("S75", "Twenty") - t("S75")}]}
      post={{text: "Tell me in the comments.", at: cue("S75", "got") - t("S75")}}
    />
  ), {tr: "dip"}));

  // ============== END (Scenes 68–76: S76–S85) ==============
  // 68. S76–S77: ad70 bottle ad + "No figures found" + "before 1893" / "still shipped 1915"
  add(photoOverlay(t("S76"), t("S78"), raw("book/stanley-ad-does-all-advertised.jpg"), MK.ad70.w, MK.ad70.h,
    focus(1556, 2300, 2900), focus(1556, 2000, 2400), `${STANLEY}, leaf 70`, {
      filter: "sepia(.25) brightness(.65) contrast(1.1)",
      extra: (from) => (
        <KeywordStack
          words={["NO FIGURES FOUND", "SELLING BEFORE 1893", "STILL SHIPPED · 1915"]}
          at={[cue("S76", "figures"), cue("S77", "selling"), cue("S77", "fifteen")].map((x) => x - from)}
          x={140} y={320} size={66}
        />
      ),
    }));

  // 69. S78: Full bottle label + big "SNAKE OIL"
  add(photoOverlay(t("S78"), t("S79"), BOTTLE.src, BOTTLE.w, BOTTLE.h, focus(710, 965, 1415), focus(710, 965, 1300), BOTTLE.tag, {
    extra: (from) => <KeywordStack words={["SNAKE OIL"]} at={[cue("S78", "Snake") - from]} x={1160} y={400} size={96}/>,
  }));

  // 70. S79: Callback Death's Laboratory (bottle teeth crop) -> bottle label
  const s79mid = cue("S79", "name");
  add(photoOverlay(t("S79"), s79mid, SKULL.src, SKULL.w, SKULL.h, focus(2850, 5050, 2600), focus(2850, 4900, 2200), SKULL.tag, {
    filter: "grayscale(1) contrast(1.15)",
  }));
  add(photoOverlay(s79mid, t("S80"), BOTTLE.src, BOTTLE.w, BOTTLE.h, focus(710, 1200, 1080), focus(710, 980, 1220), BOTTLE.tag));

  // 71. S80: 3 quick callback cuts: portrait (cowboy) -> p26 Moki -> Puck
  const s80h = cue("S80", "healer");
  const s80s = cue("S80", "snake");
  add(photoOverlay(t("S80"), s80h, PORTRAIT.src, PORTRAIT.w, PORTRAIT.h, focus(1610, 1850, 2300), focus(1610, 1750, 2100), PORTRAIT.tag));
  add(doc(s80h, s80s, "p26", [{id: "bio_moki_name", at: s80h + 0.1}]));
  add(photoOverlay(s80s, t("S81"), TONICS.src, TONICS.w, TONICS.h, focus(920, 1100, 1450), focus(920, 1020, 1250),
    "Puck, 'The Indian Medicine Show' (illustrative) · FDA History"));

  // 72. S81: Edison Buffalo 1901 crowd film (esplanade walk) + KeywordStack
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

  // 73. S82: Ep1 callback — Columbian 1899 (col_520 Box) + DateTag BROOKLYN · 1899
  add(doc(t("S82"), t("S83"), "col", [{id: "col_520", at: cue("S82", "Miller"), k: "box", ep1: true}], {
    start: focus(1240, 660, 1900),
    date: {text: "BROOKLYN · 1899", at: cue("S82", "Brooklyn")},
  }));

  // 74. S83: PullQuote "Real proof, standing next to a false promise." + italic 2nd line on "oldest"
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

  // 75. S84: EpEndCard — NEXT TIME · Boston, 1920 · Ep1 520% clipping at "Miller's" + Ponzi photo at "Ponzi"
  add(card(t("S84"), t("S85"), (
    <EpEndCard
      dur={t("S85") - t("S84")}
      tNext={0.1}
      tTitle={cue("S84", "Boston") - t("S84")}
      tSnake={cue("S84", "Ponzi") - t("S84")}
      nextTitle="Boston, 1920"
      nextSub="Charles Ponzi"
      midThumb={{
        src: rawEp1("news/pa-sn83032011-1899-11-30-p2.jpg"),
        caption: "The Columbian, 1899 (520% Miller)",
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

  // 76. S85: QuestionCard #3 (held >= 3s with gentle drift)
  add(card(t("S85"), LAST, (
    <QuestionCard
      dur={LAST - t("S85")}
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
        [S15_Q, t("S16") - 0.05],
        [cue("S28", "would"), t("S29") - 0.05],
        [S35_Q, t("S36") - 0.05],
        [S39_Q, t("S40") - 0.05],
        [S51_Q, t("S52") - 0.05],
        [S55_Q, t("S56") - 0.05],
        [cue("S75", "justice"), t("S76") - 0.05],
        [t("S83"), LAST],
      ]}
    />
  </AbsoluteFill>
);
