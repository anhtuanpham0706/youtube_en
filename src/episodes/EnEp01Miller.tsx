// EN-EP01 "The Ponzi Scheme Before Ponzi" — 520% Miller (Brooklyn, 1899), v5b (cut-review fixes + <=50% doc()).
// Style: .agents/skills/style-archival-crowd-doc/SKILL.md. Task: docs/tasks/T-EN15-antigravity-ep01-v5b-fixes.md
import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";
import timing from "../../public/en-ep01/vo/timing.json";
import marksJson from "../../public/en-ep01/data/marks.json";
import {
  BigNumber, Box, ChapterCard, Circle, DateTag, Desk, EpisodeTrack, FilmClip,
  Highlight, ImageCamera, KeywordStack, LowerThird, Pin, Print, PullQuote, type Rect, type Scene,
  type SfxName, SourceTag, Stamp, Underline, focus, makeWordClock, type Line as WLine,
} from "../en-fx";
import {
  BrooklynMontrealMap, BucketShopCard, ClosingWords, CourtQuote, CrowdProof, EpEndCard,
  HouseFloorPlan, MissingLinkDiagram, MoneyFlow, MoneyMachine, NYBostonMap, NorthAmericaMap,
  QuestionCard, RunCostCard, Sentences, TelegramCard, TextCard, ThesisCard, WifePayments,
} from "./EnEp01Parts";

type Line = {id: string; text: string; start: number; dur: number};
const LINES = (timing as {lines: Line[]}).lines;
const TOTAL = (timing as {total: number}).total;
const t = (id: string) => LINES.find((l) => l.id === id)!.start;
const wordAt = makeWordClock(LINES as WLine[]);
/** absolute seconds when `word` (nth occurrence) is spoken in line `id` */
const cue = (id: string, word: string, nth = 0) => wordAt(id, word, nth);
const END = 2.5;
const LAST = TOTAL + 0.8 + END;
export const EN_EP01_DURATION = Math.ceil(LAST * FPS_CONST());
function FPS_CONST() { return 30; }

type MarkRec = {page: string; rects: Rect[]; box: Rect; score: number};
const M = marksJson as unknown as Record<string, MarkRec & {w: number; h: number}>;
const mark = (id: string): MarkRec => {
  const m = M[id];
  if (!m || !m.box) throw new Error(`no mark ${id}`);
  return m;
};

// ---- pages -------------------------------------------------------------
const TRAIN = "Arthur Train, True Stories of Crime (1908)";
const NEWS: Record<string, {file: string; tag: string}> = {
  col: {file: "news/pa-sn83032011-1899-11-30-p2.jpg", tag: "The Columbian (Bloomsburg, Pa.), Nov. 30, 1899 · Pennsylvania Newspaper Archive"},
  scr: {file: "news/pa-sn84026355-1899-11-28-p1.jpg", tag: "The Scranton Tribune, Nov. 28, 1899 · Pennsylvania Newspaper Archive"},
  star: {file: "news/pa-sn87078321-1899-11-29-p6.jpg", tag: "The Star (Reynoldsville, Pa.), Nov. 29, 1899 · Pennsylvania Newspaper Archive"},
  epl0802: {file: "news/pa-evening-public-ledger-1920-08-02-p2-miller-interview.jpg", tag: "Evening Public Ledger (Philadelphia), Aug. 2, 1920 · Pennsylvania Newspaper Archive"},
  epl0812: {file: "news/pa-evening-public-ledger-1920-08-12-p1-ponzi.jpg", tag: "Evening Public Ledger (Philadelphia), Aug. 12, 1920 · Pennsylvania Newspaper Archive"},
};
const raw = (f: string) => staticFile(`en-ep01/raw/${f}`);
const filmFile = (f: string) => staticFile(`en-ep01/film/${f}`);
const pageInfo = (key: string) => {
  const size = M[key] as unknown as {w: number; h: number};
  if (key.startsWith("p")) return {src: raw(`train/${key}.jpg`), w: size.w, h: size.h, tag: `${TRAIN}, p. ${key.slice(1)}`, book: true};
  return {src: raw(NEWS[key].file), w: size.w, h: size.h, tag: NEWS[key].tag, book: false};
};

// ---- the document scene builder ---------------------------------------
type Kind = "hl" | "ul" | "box" | "circle" | "cam";
type Use = {id?: string; rect?: Rect; at: number; k?: Kind; width?: number};
type DocOpts = {
  tr?: Scene["transition"]; start?: Rect; filter?: string; tag?: string; date?: {text: string; at: number};
  lower?: {title: string; sub?: string; at: number}; extra?: (from: number) => React.ReactNode; zoom?: number; sfx?: Scene["sfx"];
  pen?: boolean;
};
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const shrink = (r: Rect, k: number): Rect => [r[0] + (r[2] * (1 - k)) / 2, r[1] + (r[3] * (1 - k)) / 2, r[2] * k, r[3] * k];

const doc = (from: number, to: number, page: string, uses: Use[], o: DocOpts = {}): Scene => {
  const P = pageInfo(page);
  const dur = to - from;
  const minW = P.book ? 1150 : 900;
  const items = uses.map((u) => {
    const m = u.id ? mark(u.id) : undefined;
    if (m && m.page !== page) throw new Error(`mark ${u.id} is on ${m.page}, not ${page}`);
    const box = (u.rect ?? m!.box) as Rect;
    const rects = (u.rect ? [u.rect] : m!.rects) as Rect[];
    const width = clamp(u.width ?? box[2] * (o.zoom ?? 1.12), minW, P.w);
    return {rel: u.at - from, box, rects, width, k: u.k ?? "hl"};
  }).sort((a, b) => a.rel - b.rel);
  const cx = (b: Rect) => b[0] + b[2] / 2;
  const cy = (b: Rect) => b[1] + b[3] / 2;
  const first = items[0];
  const keys: {at: number; rect: Rect}[] = [{at: 0, rect: o.start ?? focus(cx(first.box), cy(first.box) - 160, clamp(first.width * 1.18, minW, P.w))}];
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
    if (it.k === "hl") return it.rects.map((r, j) => <Highlight key={`${i}-${j}`} rect={r} at={it.rel + j * 0.3} dur={0.45}/>);
    const pad = 10;
    const b: Rect = [it.box[0] - pad, it.box[1] - pad, it.box[2] + pad * 2, it.box[3] + pad * 2];
    if (it.k === "ul") return <Underline key={i} rect={it.box} at={it.rel}/>;
    if (it.k === "box") return <Box key={i} rect={b} at={it.rel}/>;
    return <Circle key={i} rect={b} at={it.rel} seed={i + 2}/>;
  });
  const sfx: NonNullable<Scene["sfx"]> = [...(o.sfx ?? [])];
  if (o.pen !== false) for (const it of items) if (it.k === "box" || it.k === "circle" || it.k === "ul") sfx.push({at: it.rel, name: "pen" as SfxName, vol: 0.5});
  return {from, to, transition: o.tr, sfx, el: (
    <>
      <ImageCamera src={P.src} w={P.w} h={P.h} keys={keys} filter={o.filter ?? (P.book ? "sepia(.25) contrast(1.05)" : "contrast(1.1)")}>{marks}</ImageCamera>
      {o.extra ? o.extra(from) : null}
      {o.date ? <DateTag text={o.date.text} at={o.date.at - from}/> : null}
      {o.lower ? <LowerThird title={o.lower.title} sub={o.lower.sub} at={o.lower.at - from} hold={4}/> : null}
      <SourceTag text={o.tag ?? P.tag}/>
    </>)};
};

/** a photograph with overlay OUTSIDE ImageCamera */
const photoOverlay = (from: number, to: number, file: string, w: number, h: number, a: Rect, b: Rect, tag: string, o: DocOpts = {}): Scene => ({
  from, to, transition: o.tr, sfx: o.sfx, el: (
    <>
      <ImageCamera src={raw(file)} w={w} h={h} filter={o.filter ?? "contrast(1.05)"} keys={[{at: 0, rect: a}, {at: to - from, rect: b}]}/>
      {o.extra ? o.extra(from) : null}
      {o.date ? <DateTag text={o.date.text} at={o.date.at - from}/> : null}
      {o.lower ? <LowerThird title={o.lower.title} sub={o.lower.sub} at={o.lower.at - from}/> : null}
      <SourceTag text={tag}/>
    </>)});

const chapter = (from: number, to: number, n: string, title: string): Scene =>
  ({from, to, transition: "dip", sfx: [{at: 0.1, name: "whoosh", vol: 0.4}], el: <ChapterCard n={n} title={title}/>});

const card = (from: number, to: number, el: React.ReactNode, o: {tr?: Scene["transition"]; sfx?: Scene["sfx"]} = {}): Scene =>
  ({from, to, transition: o.tr, sfx: o.sfx, el});

// photos (source px)
const PONZI = {f: "loc-bain-1915-ponzi.jpg", w: 3840, h: 5338, tag: "Charles Ponzi, 1915 · Bain News Service, Library of Congress"};
const SING = {f: "loc-bain-c1900-sing-sing.jpg", w: 3840, h: 2743, tag: "Sing Sing Prison, Ossining, N.Y. (later aerial view) · Bain News Service, Library of Congress"};
const JAIL = {f: "nypl-1905-raymond-street-jail.jpg", w: 760, h: 617, tag: "Raymond Street Jail, Brooklyn, c. 1905 · NYPL Digital Collections"};
const ELEV = {f: "harpers-1885-brooklyn-elevated.jpg", w: 3622, h: 5456, tag: "Brooklyn elevated railway · W. P. Snyder, Harper's Weekly, 1885"};
const HERALD = {f: "extra/p2-ny-herald-crowd-1890.jpg", w: 2430, h: 2582, tag: "New York crowd, 1890 · engraving (illustration)"};
const BANKRUN = {f: "extra/p0-bank-run-poster.jpg", w: 2479, h: 1829, tag: "Theatre poster, The War of Wealth, 1896 · Library of Congress (illustration)"};
const TICKER = {f: "extra/p1-edison-stock-ticker.jpg", w: 3070, h: 3798, tag: "Edison stock ticker · Smithsonian (illustration)"};
const NOTE10 = {f: "extra/p1-10dollar-1880-note.jpg", w: 3840, h: 3241, tag: "U.S. $10 note, 1880 · Smithsonian (illustration)"};
const BKMAP = {f: "extra/p3-brooklyn-map-nypl.jpg", w: 3840, h: 4938, tag: "Map of Brooklyn, c. 1899 · NYPL (CC0)"};
const NYPD = {f: "extra/p5-nypd-policemen-c1900.jpg", w: 3840, h: 3078, tag: "New York police, c. 1900 · Library of Congress (illustration)"};
const COURTS = {f: "extra/p6-criminal-courts-nyc.jpg", w: 1516, h: 1026, tag: "Criminal Courts Building, New York · engraving"};
const PONZIED = {f: "extra/p8-dont-be-ponzied-1920.jpg", w: 866, h: 1923, tag: "Newspaper ad, 1920 · Wikimedia Commons"};
const FILM1901 = filmFile("1901-what-happened-1901.mp4");

// hand-measured regions on Train's plates
const RECEIPT: Rect = [270, 800, 1370, 1000];
const RECEIPT_TEXT: Rect = [300, 1560, 1300, 90];
const SLIPS: Rect = [100, 760, 1360, 1060];
const AMMON_SLIP: Rect = [110, 1420, 1340, 330];

const scenes = (): Scene[] => {
  const s: Scene[] = [];
  const add = (x: Scene) => s.push(x);

  // ---------------- cold open (C1–C9) ----------------
  const tS01Ponzi = cue("S01", "Ponzi");
  const tS01Ten = cue("S01", "ten");
  add(card(0, tS01Ponzi, (
    <>
      <FilmClip src={FILM1901} from={4} rate={0.8} crop={{scale: 1.12, pos: "50% 45%"}}/>
      <DateTag text="NEW YORK · 1901" at={0.25}/>
      <SourceTag text="Edison film, 1901 (illustration)"/>
    </>
  )));
  add(photoOverlay(tS01Ponzi, tS01Ten, PONZI.f, PONZI.w, PONZI.h, focus(1920, 1900, 3840), focus(1900, 1550, 2300), PONZI.tag, {
    tr: "flash", filter: "grayscale(1) contrast(1.05)",
    lower: {title: "Charles Ponzi", sub: "photographed in 1915", at: tS01Ponzi + 0.1},
  }));
  add(card(tS01Ten, t("S02"), (
    <>
      <FilmClip src={FILM1901} from={22} rate={0.8} crop={{scale: 1.15, pos: "50% 50%"}}/>
      <KeywordStack words={["10%", "EVERY WEEK"]} at={[0.05, cue("S01", "week") - tS01Ten]} x={1120} y={360} size={86}/>
      <SourceTag text="Edison film, 1901 (illustration)"/>
    </>
  )));
  add(doc(t("S02"), t("S03"), "p131", [
    {id: "o_fridays", at: cue("S02", "Friday")},
    {id: "o_stoop", at: cue("S02", "stoop"), k: "circle"},
  ], {
    tr: "whip",
    date: {text: "BROOKLYN · 1899", at: cue("S02", "eighteen")},
    sfx: [{at: cue("S02", "stoop") - t("S02"), name: "thud", vol: 0.5}],
  }));
  // C5 (P2): brighten Herald engraving so the crowd is clearly visible
  add(photoOverlay(t("S03"), t("S04"), HERALD.f, HERALD.w, HERALD.h, focus(1215, 1650, 2350), focus(1215, 1750, 1850), HERALD.tag, {
    filter: "contrast(1.32) brightness(1.18)",
  }));
  add(doc(t("S04"), t("S05"), "p131", [
    {id: "o_floor", at: cue("S04", "cash")},
    {id: "o_knee", at: cue("S04", "knees")},
  ]));
  const s05b = cue("S05", "Five", 1);
  add(doc(t("S05"), s05b, "col", [{id: "col_520", at: cue("S05", "five"), k: "box"}], {start: focus(1240, 660, 1900)}));
  add(doc(s05b, t("S06"), "p127", [{id: "n_520", at: s05b + 0.15}]));
  add(photoOverlay(t("S06"), t("S07"), BANKRUN.f, BANKRUN.w, BANKRUN.h, focus(980, 980, 1750), focus(1420, 1020, 1800), BANKRUN.tag, {
    tr: "slide",
    extra: (from) => <KeywordStack words={["NOT GENIUS", "A CROWD"]} at={[cue("S06", "genius") - from, cue("S06", "crowd") - from]} x={1080} y={360} size={78}/>,
  }));
  // C9 (P2): question at "ended", red rule at "who" (2nd occurrence)
  add(card(t("S07"), t("S08"), (
    <ThesisCard dur={t("S08") - t("S07")} bgSrc={raw("train/p137.jpg")} tEnded={cue("S07", "ended") - t("S07")} tWho={cue("S07", "who", 1) - t("S07")}/>
  ), {tr: "dip"}));

  // ---------------- one (S08–S23) ----------------
  const c1 = t("S08") + 2.0;
  add(chapter(t("S08"), c1, "ONE", "Ten Dollars"));
  add(doc(c1, t("S09"), "p128", [{id: "p1_sick", at: cue("S08", "sick")}], {
    lower: {title: "William F. Miller", sub: "clerk, age 21", at: c1 + 0.2},
  }));
  const s09b = cue("S09", "nobody");
  add(photoOverlay(t("S09"), s09b, TICKER.f, TICKER.w, TICKER.h, focus(1535, 1900, 2900), focus(1580, 1420, 1950), TICKER.tag));
  add(card(s09b, t("S10"), (
    <BucketShopCard dur={t("S10") - s09b} tBroker={0.05} tShop={0.15} tBet={cue("S09", "bet") - s09b}/>
  )));
  const s11b = cue("S11", "People") - 0.3;
  add(doc(t("S10"), s11b, "p152", [{id: "p1_beat", at: cue("S10", "beat")}]));
  add(card(s11b, t("S12"), (
    <TextCard dur={t("S12") - s11b} label="People v. Miller, 169 N.Y. 339 (1902)" lines={[
      {text: "People at church trusted him.", at: 0.3},
      {text: "President, Christian Endeavor Society", at: cue("S11", "president") - s11b, small: true},
      {text: "a large Brooklyn church", at: cue("S11", "group") - s11b, small: true},
    ]}/>
  )));
  add(doc(t("S12"), t("S13"), "p128", [{id: "p1_inside", at: cue("S12", "inside")}, {id: "p1_tenweek", at: cue("S12", "deals") + 0.8, k: "cam"}]));
  const s13rec = cue("S13", "receipt");
  const s13ev = cue("S13", "every");
  add(photoOverlay(t("S13"), s13rec, NOTE10.f, NOTE10.w, NOTE10.h, focus(1550, 820, 2400), focus(2300, 820, 2400), NOTE10.tag));
  add(doc(s13rec, s13ev, "p130", [
    {rect: RECEIPT, at: s13rec + 0.1, k: "cam", width: 1700},
    {rect: RECEIPT_TEXT, at: s13rec + 0.4, k: "box", width: 1300},
  ], {start: focus(950, 900, 1700), tag: `${TRAIN}, p. 130 · a Franklin Syndicate receipt`}));
  add(doc(s13ev, t("S15"), "p129", [
    {id: "p1_monday", at: cue("S13", "Monday")},
    {id: "p1_pedler", at: cue("S14", "walked")},
  ]));
  add(card(t("S15"), t("S19"), (
    <MoneyMachine dur={t("S19") - t("S15")} t={{
      title: 0.2, first: cue("S16", "first") - t("S15"), real: cue("S16", "real") - t("S15"),
      where: cue("S17", "where") - t("S15"), next: cue("S17", "next") - t("S15"),
      friends: [0, 0.4, 0.8].map((d) => cue("S18", "telling") - t("S15") + d),
      arith: 9990, one: 9991, owe: 9992, needs: 9993, ten: 9994, thousand: 9995, still: 9996,
      stock: 9997, line: 9998, longer: 9999, longer2: 10000,
    }}/>
  ), {tr: "slide", sfx: [{at: cue("S17", "next") - t("S15") + 0.6, name: "paper", vol: 0.5}]}));
  // D5 (P1 v5c): S19 Q1 icon at "question", pre-lines friend / receipt / dollar / Monday, main question at "how"
  add(card(t("S19"), t("S20"), (
    <QuestionCard
      dur={t("S20") - t("S19")}
      question="How many Mondays would you wait?"
      at={cue("S19", "how") - t("S19")}
      iconAt={cue("S19", "question") - t("S19")}
      ruleAt={cue("S19", "ten") - t("S19")}
      pre={[
        {text: "a friend", at: cue("S19", "friend") - t("S19")},
        {text: "a receipt", at: cue("S19", "receipt") - t("S19")},
        {text: "a real dollar", at: cue("S19", "dollar") - t("S19")},
        {text: "every Monday", at: cue("S19", "Monday") - t("S19")},
      ]}
    />
  ), {tr: "dip"}));
  add(card(t("S20"), t("S24"), (
    <MoneyFlow dur={t("S24") - t("S20")} t={{
      dollar: cue("S21", "dollar") - t("S20"),
      thousand: cue("S21", "thousand") - t("S20"),
      still: cue("S21", "still") - t("S20"),
      stock: cue("S22", "stock") - t("S20"),
      line: cue("S22", "line") - t("S20"),
      longer: cue("S23", "longer") - t("S20"),
    }}/>
  )));

  // ---------------- two (S24–S30) ----------------
  add(chapter(t("S24"), t("S25"), "TWO", "The Machine"));
  const s25floyd = cue("S25", "Floyd");
  const s26franklin = cue("S26", "Franklin");
  const s26named = cue("S26", "Named");
  add(doc(t("S25"), s25floyd, "p129", [
    {id: "m_feb", at: cue("S25", "February")},
    {id: "m_four", at: cue("S25", "four")},
  ], {date: {text: "FEBRUARY 1899", at: cue("S25", "February")}}));
  // E1: Brooklyn map + Pin at 144 Floyd Street (1470, 1140)
  add(photoOverlay(s25floyd, s26franklin, BKMAP.f, BKMAP.w, BKMAP.h, focus(1920, 2100, 3600), focus(1470, 1140, 1250), BKMAP.tag, {
    extra: () => (
      <ImageCamera src={raw(BKMAP.f)} w={BKMAP.w} h={BKMAP.h} filter="contrast(1.05)"
        keys={[{at: 0, rect: focus(1920, 2100, 3600)}, {at: s26franklin - s25floyd, rect: focus(1470, 1140, 1250)}]}>
        <Pin x={1470} y={1140} at={0.35} label="144 Floyd Street" size={44}/>
      </ImageCamera>
    ),
  }));
  add(doc(s26franklin, s26named, "p129", [{id: "m_name", at: s26franklin + 0.1}]));
  add(doc(s26named, t("S27"), "p148", [{id: "m_franklin", at: cue("S26", "advice")}]));
  add(doc(t("S27"), t("S28"), "p129", [{id: "m_way", at: cue("S27", "way")}]));
  // S28 (A5): North America map (Louisiana & Manitoba pins)
  add(card(t("S28"), t("S29"), (
    <NorthAmericaMap dur={t("S29") - t("S28")} tLou={cue("S28", "Louisiana") - t("S28")} tMan={cue("S28", "Manitoba") - t("S28")}/>
  )));
  add(card(t("S29"), t("S30"), (
    <CourtQuote dur={t("S30") - t("S29")} cite="People v. Miller, 169 N.Y. 339 (1902)" lines={[
      {text: "six or seven hundred papers throughout the United States", at: cue("S29", "six") - t("S29")},
    ]}/>
  )));
  // S30 (P2): only underline m_stamp, do not re-zoom RECEIPT
  add(doc(t("S30"), t("S31"), "p130", [
    {id: "m_clerks", at: cue("S30", "clerks")},
    {id: "m_stamp", at: cue("S30", "rubber"), k: "ul"},
    {id: "m_human", at: cue("S30", "human")},
  ]));

  // ---------------- three (S31–S40) ----------------
  const c3 = t("S31") + 2.0;
  add(chapter(t("S31"), c3, "THREE", "The Crowd"));
  add(doc(c3, t("S32"), "p131", [{id: "c_house", at: cue("S31", "fifty")}]));
  // S32–S34 (A5): Floorplan parlor / pantry / bathroom -> filling up on FRIDAY
  add(card(t("S32"), t("S35"), (
    <HouseFloorPlan
      dur={t("S35") - t("S32")}
      tParlor={cue("S32", "parlor") - t("S32")}
      tPantry={cue("S32", "pantry") - t("S32")}
      tBath={cue("S32", "bathroom") - t("S32")}
      tFriday={cue("S33", "Fridays") - t("S32")}
      tStorm={cue("S33", "stormed") - t("S32")}
    />
  )));
  add(doc(t("S35"), t("S36"), "p131", [{id: "c_books", at: cue("S35", "books")}, {id: "c_fifty", at: cue("S35", "fifty")}]));
  add(card(t("S36"), t("S37"), (
    <>
      <BigNumber value={430000} prefix="$" kicker="MONTH ENDING NOV. 16" label="more in than out, in one month" at={cue("S36", "four") - t("S36")} dur={1.6}/>
      <SourceTag text="Figure: Arthur Train, True Stories of Crime (1908)"/>
    </>
  ), {sfx: [{at: cue("S36", "four") - t("S36"), name: "tick"}]}));
  add(card(t("S37"), t("S38"), (
    <CourtQuote dur={t("S38") - t("S37")} cite="People v. Miller, 169 N.Y. 339 (1902)" lines={[
      {text: "over one million dollars in deposits", at: cue("S37", "million") - t("S37")},
      {text: "from over twelve thousand depositors", at: cue("S37", "twelve") - t("S37")},
    ]}/>
  )));
  add(card(t("S38"), t("S41"), (
    <CrowdProof dur={t("S41") - t("S38")} tProof={cue("S38", "crowd") - t("S38")}
      tBooks={cue("S39", "books", 1) - t("S38")} tHide={cue("S40", "hide") - t("S38")}/>
  )));

  // ---------------- four (S41–S53) ----------------
  const c4 = t("S41") + 2.0;
  add(chapter(t("S41"), c4, "FOUR", "The Lawyer"));
  add(doc(c4, t("S42"), "p133", [
    {id: "l_agent", at: cue("S41", "advertising")},
    {id: "l_papers", at: cue("S41", "newspapers")},
    {id: "l_office", at: cue("S41", "lawyer")},
  ]));
  add(doc(t("S42"), t("S43"), "p125", [{id: "l_ammon", at: cue("S42", "Ammon")}], {
    lower: {title: "Col. Robert A. Ammon", sub: "lawyer, New York", at: cue("S42", "Robert")},
  }));
  // S43–S44 (P0 fix): removed modern Broad St photo; use p126 from start of S43, no "c. 1900" lower third
  add(doc(t("S43"), t("S45"), "p126", [
    {id: "l_wall", at: cue("S43", "Wall")},
    {id: "l_bull", at: cue("S43", "bull")},
    {id: "l_swindlers", at: cue("S43", "swindlers")},
    {id: "l_send", at: cue("S44", "send")},
  ]));
  // S45 (P1 fix): keep p126 until cue("S45","into") - 0.3, highlight l_police at "Ammon", then cut to PullQuote
  const s45cut = cue("S45", "into") - 0.3;
  add(doc(t("S45"), s45cut, "p126", [{id: "l_police", at: cue("S45", "Ammon")}]));
  add(card(s45cut, t("S46"), (
    <PullQuote text="…into a state of vacuous credulity." who="Arthur Train, 1908" at={0.15} perWord={0.15}>
      <Img src={raw("train/p126.jpg")} style={{width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.35) blur(8px) brightness(.4)"}}/>
      <SourceTag text={`${TRAIN}, p. 126`}/>
    </PullQuote>
  )));
  add(doc(t("S46"), t("S47"), "p133", [{id: "l_incrim", at: cue("S46", "incriminating")}, {id: "l_hundred", at: cue("S46", "hundred")}]));
  add(doc(t("S47"), t("S48"), "p134", [{id: "l_puppet", at: cue("S47", "puppet")}]));
  // S48–S49: p134 + Stamp SWINDLE (fades out after 3 s)
  add(doc(t("S48"), t("S50"), "p134", [
    {id: "b_post", at: cue("S48", "miserable")},
    {id: "b_postname", at: cue("S49", "Remember"), k: "circle"},
  ], {
    tr: "whip",
    date: {text: "BOSTON · NOVEMBER 1899", at: cue("S48", "Boston")},
    extra: (from) => <Stamp x={1440} y={360} at={cue("S48", "swindle") - from} text="SWINDLE" size={86} angle={-11} hold={3}/>,
    sfx: [{at: cue("S48", "swindle") - t("S48"), name: "thud", vol: 0.45}],
  }));
  // S50 (P1 v5c): NY -> Boston map + THE POST + POLICE + satchel flash
  add(card(t("S50"), t("S51"), (
    <NYBostonMap
      dur={t("S51") - t("S50")}
      tBoston={cue("S50", "Boston") - t("S50")}
      tSatchel={cue("S50", "satchel") - t("S50")}
      tPost={cue("S50", "newspaper's") - t("S50")}
      tPolice={cue("S50", "police") - t("S50")}
      tBag={cue("S50", "bag") - t("S50")}
    />
  )));
  // S51 (A5): callback bank-run poster, grayscale, cropped to crowd on steps
  add(photoOverlay(t("S51"), t("S52"), BANKRUN.f, BANKRUN.w, BANKRUN.h, focus(880, 1080, 1450), focus(1380, 1020, 1300), BANKRUN.tag, {
    filter: "grayscale(1) contrast(1.18)",
  }));
  // S52 (P1 v5c): "some took it out" / "some put it back" then $28,000 -> $5,000 fee
  add(card(t("S52"), t("S53"), (
    <RunCostCard
      dur={t("S53") - t("S52")}
      tTook={cue("S52", "took") - t("S52")}
      tBack={cue("S52", "back") - t("S52")}
      tRun={cue("S52", "twenty-eight") - t("S52")}
      tFee={cue("S52", "five") - t("S52")}
    />
  )));
  add(doc(t("S53"), t("S54"), "p135", [{id: "b_restored", at: cue("S53", "restored")}]));

  // ---------------- five (S54–S71) ----------------
  const c5 = t("S54") + 2.0;
  add(chapter(t("S54"), c5, "FIVE", "The Run"));
  add(doc(c5, t("S55"), "p135", [{id: "r_advice", at: cue("S54", "pull")}]));
  // S55 (P2 v5c): TelegramCard with "TO: DEPOSITORS · COLLECT" at "collect"
  add(card(t("S55"), t("S56"), (
    <TelegramCard
      dur={t("S56") - t("S55")}
      tCollect={cue("S55", "collect") - t("S55")}
      tInside={cue("S55", "inside") - t("S55")}
      tBig={cue("S55", "big", 1) - t("S55")}
      tRemit={cue("S55", "Remit") - t("S55")}
    />
  )));
  add(doc(t("S56"), t("S58"), "p136", [
    {id: "r_thousand", at: cue("S56", "thousand")},
    {id: "r_rest", at: cue("S56", "rest")},
    {id: "r_schl", at: cue("S57", "bag")},
  ], {date: {text: "TUESDAY, NOV. 21, 1899", at: cue("S57", "Tuesday")}}));
  // S58 (P1 v5c): BigNumber $175,000 with 3 staged labels
  add(card(t("S58"), t("S59"), (
    <>
      <BigNumber
        value={175000}
        prefix="$"
        at={cue("S58", "hundred") - t("S58")}
        dur={1.4}
        subLabels={[
          {text: "→ Europe", at: cue("S58", "Europe") - t("S58")},
          {text: "racetracks · gambling tables", at: cue("S58", "racetracks") - t("S58")},
          {text: "never traced", at: cue("S58", "never") - t("S58"), red: true},
        ]}
      />
      <SourceTag text={`${TRAIN}, p. 142`}/>
    </>
  )));
  const s61b = cue("S61", "best");
  add(doc(t("S59"), s61b, "p136", [
    {id: "r_satchel", at: cue("S59", "satchel")},
    {id: "r_likewise", at: cue("S59", "own")},
    {id: "r_jig", at: cue("S60", "jig's"), k: "box"},
    {id: "r_billy", at: cue("S61", "Billy")},
  ]));
  // S61b–S61end (A5): Brooklyn -> Montreal map
  add(card(s61b, t("S62"), (
    <BrooklynMontrealMap dur={t("S62") - s61b} tCanada={cue("S61", "Canada") - s61b}/>
  )));
  add(doc(t("S62"), t("S64"), "p137", [
    {id: "r_creditors", at: cue("S62", "creditor")},
    {id: "r_neither", at: cue("S63", "either")},
  ]));
  // S64 (P1 v5c): 4 asset lines on cue, then BigNumber $250,000
  add(card(t("S64"), t("S65"), (
    <>
      <BigNumber
        value={250000}
        prefix="$"
        label="into the lawyer's name"
        at={cue("S64", "quarter") - t("S64")}
        dur={1.4}
        pre={[
          {text: "cash", at: cue("S64", "Cash") - t("S64")},
          {text: "bank certificates", at: cue("S64", "bank") - t("S64")},
          {text: "government bonds", at: cue("S64", "government") - t("S64")},
          {text: "railroad bonds", at: cue("S64", "railroad") - t("S64")},
        ]}
      />
      <SourceTag text={`${TRAIN}, p. 138`}/>
    </>
  )));
  // S65 (A5): p139 -> FilmClip 1901 street crowd at cue("S65","crowd")
  const s65crowd = cue("S65", "crowd") - 0.15;
  add(doc(t("S65"), s65crowd, "p139", [{id: "r_crowd", at: cue("S65", "Floyd")}]));
  add(card(s65crowd, t("S66"), (
    <>
      <FilmClip src={FILM1901} from={45} rate={0.85} crop={{scale: 1.15, pos: "50% 45%"}}/>
      <SourceTag text="Edison film, 1901 (illustrative)"/>
    </>
  )));
  const s66b = cue("S66", "elevated") - 0.3;
  add(doc(t("S66"), s66b, "p139", [
    {id: "r_followed", at: cue("S66", "following")},
    {id: "r_streetcar", at: cue("S66", "streetcar")},
  ]));
  add(photoOverlay(s66b, t("S67"), ELEV.f, ELEV.w, ELEV.h, focus(1811, 2300, 3622), focus(2500, 2050, 2000), ELEV.tag, {
    filter: "grayscale(1) contrast(1.05)", sfx: [{at: 0, name: "whoosh", vol: 0.35}],
  }));
  add(photoOverlay(t("S67"), t("S68"), NYPD.f, NYPD.w, NYPD.h, focus(1920, 1550, 3600), focus(1920, 1480, 2700), NYPD.tag, {
    extra: (from) => <Stamp x={1400} y={320} at={cue("S67", "indicted") - from} text="INDICTED" size={86} angle={-9}/>,
    sfx: [{at: cue("S67", "indicted") - t("S67"), name: "thud", vol: 0.45}],
  }));
  add(doc(t("S68"), t("S69"), "p139", [
    {id: "r_wife", at: cue("S68", "wife")},
    {id: "r_promise", at: cue("S68", "promised")},
  ]));
  // S69 (P2 v5c): Brooklyn -> Montreal map + DateTag + "hats swapped" + "escorted"
  add(card(t("S69"), t("S70"), (
    <BrooklynMontrealMap
      dur={t("S70") - t("S69")}
      tCanada={cue("S69", "Canada") - t("S69")}
      dateText="NOV. 24, 1899"
      tDate={0.2}
      tSwapped={cue("S69", "swapped") - t("S69")}
      tEscorted={cue("S69", "escorted") - t("S69")}
    />
  )));
  add(doc(t("S70"), t("S71"), "scr", [{id: "r_defunct", at: cue("S70", "shut")}], {start: focus(2610, 4600, 1800)}));
  add(doc(t("S71"), t("S72"), "star", [{id: "r_nowhere", at: cue("S71", "nowhere")}, {id: "r_reappear", at: cue("S71", "waiting")}], {
    start: focus(900, 2080, 1500),
  }));

  // ---------------- six (S72–S87) ----------------
  const c6 = t("S72") + 2.0;
  add(chapter(t("S72"), c6, "SIX", "The Man Who Kept the Money"));
  add(doc(c6, t("S74"), "p140", [
    {id: "k_chuckle", at: cue("S72", "chuckling")},
    {id: "k_sheep", at: cue("S72", "sheep")},
    {id: "k_tainted", at: cue("S73", "stolen")},
    {id: "k_custody", at: cue("S73", "custody")},
  ]));
  add(doc(t("S74"), t("S75"), "p141", [{id: "k_clark", at: cue("S74", "district")}, {id: "k_string", at: cue("S74", "string")}]));
  add(photoOverlay(t("S75"), t("S76"), JAIL.f, JAIL.w, JAIL.h, [60, 80, 640, 360], focus(330, 270, 470), JAIL.tag, {
    lower: {title: "Raymond Street Jail", sub: "Brooklyn", at: cue("S75", "border")},
  }));
  add(doc(t("S76"), t("S77"), "p143", [{id: "k_notsent", at: cue("S76", "never")}]));
  add(photoOverlay(t("S77"), t("S78"), SING.f, SING.w, SING.h, focus(1950, 1550, 3000), focus(1900, 1650, 2300), SING.tag, {
    lower: {title: "Sing Sing Prison", sub: "later aerial view", at: cue("S77", "Sing")},
  }));
  add(doc(t("S78"), t("S79"), "p143", [{id: "k_counsel", at: cue("S78", "Ammon")}]));
  // S79–S80 (P1 v5c): WifePayments with own-money pulse, Sing Sing last visit, quote at "Now"
  add(card(t("S79"), t("S81"), (
    <WifePayments
      dur={t("S81") - t("S79")}
      tWife={cue("S79", "wife") - t("S79")}
      tFive={cue("S79", "five") - t("S79")}
      tOwn={cue("S79", "own") - t("S79")}
      tOwed={cue("S79", "owed") - t("S79")}
      tForty={cue("S80", "forty") - t("S79")}
      tSing={cue("S80", "Sing") - t("S79")}
      tQuiet={cue("S80", "Now") - t("S79")}
    />
  )));
  // S81 (A5): MissingLinkDiagram
  add(card(t("S81"), t("S82"), (
    <MissingLinkDiagram dur={t("S82") - t("S81")} tWithout={cue("S81", "Without") - t("S81")} tProve={cue("S81", "prove") - t("S81")}/>
  )));
  // S82 (A5): callback SING (crop 2: prison yard/buildings)
  add(photoOverlay(t("S82"), t("S83"), SING.f, SING.w, SING.h, focus(2150, 1150, 2100), focus(2250, 1250, 1700), SING.tag, {
    filter: "grayscale(1) contrast(1.1)",
  }));
  add(doc(t("S83"), t("S84"), "p146", [
    {id: "k_swindler", at: cue("S83", "swindler")},
    {id: "k_tears", at: cue("S83", "cried")},
    {id: "k_alone", at: cue("S83", "alone")},
  ]));
  // S84 (A5): PullQuote "I am a thief..." over blurred p146
  add(card(t("S84"), t("S85"), (
    <PullQuote
      text="I am a thief. I did rob all those poor people. But the only thing between my wife and baby and starvation is my keeping silence."
      who="William F. Miller, Sing Sing hospital"
      at={cue("S84", "I") - t("S84")}
      perWord={0.22}
    >
      <Img src={raw("train/p146.jpg")} style={{width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.3) blur(9px) brightness(.38)"}}/>
      <SourceTag text={`${TRAIN}, p. 146`}/>
    </PullQuote>
  )));
  add(doc(t("S85"), t("S86"), "p147", [{id: "k_pardon", at: cue("S85", "pardon")}, {id: "k_forty2", at: cue("S85", "forty")}]));
  add(doc(t("S86"), t("S88"), "p148", [{id: "k_word", at: cue("S86", "testify")}, {id: "k_stopped", at: cue("S87", "stopped")}]));

  // ---------------- seven (S88–S99) ----------------
  const c7 = t("S88") + 1.8;
  add(chapter(t("S88"), c7, "SEVEN", "The Verdict"));
  add(photoOverlay(c7, t("S89"), COURTS.f, COURTS.w, COURTS.h, focus(620, 513, 1240), focus(920, 513, 1240), COURTS.tag, {
    date: {text: "JUNE 1903", at: c7 + 0.15},
  }));
  add(doc(t("S89"), t("S90"), "p127", [
    {id: "v_25", at: cue("S89", "twenty-five")},
    {id: "v_cough", at: cue("S89", "coughing")},
    {id: "v_glare", at: cue("S89", "glared")},
  ]));
  add(doc(t("S90"), t("S91"), "p150", [{id: "v_counsel", at: cue("S90", "lawyer")}]));
  // S91 (P2 v5c): CourtQuote appears on cue "I" and "permit"
  add(card(t("S91"), t("S92"), (
    <CourtQuote dur={t("S92") - t("S91")} cite="Judge Newburger, June 1903 · Train (1908), p. 150" lines={[
      {text: "I know of no rule of law", at: cue("S91", "I") - t("S91")},
      {text: "that will permit counsel to advise how a crime can be committed.", at: cue("S91", "permit") - t("S91")},
    ]}/>
  )));
  add(doc(t("S92"), t("S93"), "p125", [{id: "v_june", at: cue("S92", "June")}]));
  add(card(t("S93"), t("S94"), (
    <Sentences dur={t("S94") - t("S93")} tHalf={cue("S93", "half") - t("S93")}
      tFour={cue("S93", "four") - t("S93")} tTen={cue("S93", "ten") - t("S93")}/>
  )));
  // S94 (P2 v5c): callback SING — tight waterfront crop, distinct from S82
  add(photoOverlay(t("S94"), t("S95"), SING.f, SING.w, SING.h, focus(900, 2300, 1400), focus(1050, 2200, 1250), SING.tag, {
    filter: "grayscale(1) contrast(1.1)",
  }));
  // S95 (P1 v5c): BigNumber $60,000 with kicker & staged subLabels
  add(card(t("S95"), t("S96"), (
    <>
      <BigNumber
        value={60000}
        prefix="$"
        kicker="STOLEN MONEY TRACED"
        at={cue("S95", "sixty") - t("S95")}
        dur={1.4}
        subLabels={[
          {text: "of more than $1,000,000", at: cue("S95", "million") - t("S95")},
          {text: "— a small fraction", at: cue("S95", "fraction") - t("S95"), red: true},
        ]}
      />
      <SourceTag text={`${TRAIN}, p. 148`}/>
    </>
  )));
  // S96 + S97a (P2 v5c): dip at 664.2 (after "you", before "The")
  const s97ask = 664.2;
  add(doc(t("S96"), s97ask, "p151", [
    {id: "v_greater", at: cue("S96", "greater"), k: "ul"},
    {id: "v_weak", at: cue("S96", "weak")},
    {id: "v_shrewd", at: cue("S96", "shrewd")},
  ]));
  add(card(s97ask, t("S98"), (
    <QuestionCard
      dur={t("S98") - s97ask}
      question="The clerk at the desk — or the lawyer behind him?"
      at={cue("S97", "clerk") - s97ask}
      ruleAt={cue("S97", "lawyer") - s97ask}
      post={{text: "Tell me in the comments.", at: cue("S97", "comments") - s97ask}}
    />
  ), {tr: "dip"}));
  add(doc(t("S98"), t("S99"), "p153", [{id: "v_pardon", at: cue("S98", "pardoned")}]));
  add(doc(t("S99"), t("S100"), "col", [{id: "col_520", at: cue("S99", "Five"), k: "cam"}, {id: "col_520", at: cue("S99", "faded"), k: "ul"}], {
    tr: "dip", start: focus(1340, 720, 900), zoom: 4, filter: "grayscale(1) contrast(1.1) brightness(.8)",
  }));

  // ---------------- eight (S100–S109) ----------------
  const c8 = t("S100") + 1.8;
  add(chapter(t("S100"), c8, "EIGHT", "Nineteen Twenty"));
  // I1 (P2 fix): dropped SplitCompare, kept Print (h=460, <=1.5x original) + KeywordStack
  const s100Dur = t("S101") - c8;
  add(card(c8, t("S101"), (
    <>
      <Desk kind="wood"/>
      <Print src={raw("extra/p8-ponzi-1920-photo.jpg")} h={460} x={680} y={530} tilt={-2} at={0.05} dur={s100Dur} from="none" caption="Charles Ponzi, 1920"/>
      <KeywordStack words={["50%", "in 45 days"]} at={[Math.max(0.1, cue("S100", "fifty") - c8), Math.max(0.3, cue("S100", "forty-five") - c8)]} x={1180} y={390} size={82}/>
      <SourceTag text="Charles Ponzi, 1920 · Wikimedia Commons"/>
    </>
  )));
  add(doc(t("S101"), t("S103"), "epl0802", [
    {id: "z_head", at: cue("S101", "August"), k: "ul", width: 1400},
    {id: "z_sought", at: cue("S101", "Miller")},
    {id: "z_grocery", at: cue("S101", "grocery")},
    {id: "z_jam", at: cue("S102", "jam")},
    {id: "z_italian", at: cue("S102", "Italian's")},
  ], {tr: "slide", start: focus(1180, 1250, 2400), date: {text: "AUG. 2, 1920", at: t("S101") + 0.3}}));
  add(card(t("S103"), t("S104"), (
    <PullQuote
      text="I may be rather dense, but I cannot understand how Ponzi made so much money in so short a time."
      who="W. F. Miller, 1920"
      at={Math.max(0.15, cue("S103", "dense") - t("S103") - 0.6)}
      perWord={0.14}
    >
      <Img src={raw(NEWS.epl0802.file)} style={{width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) blur(8px) brightness(.38)"}}/>
      <SourceTag text={NEWS.epl0802.tag}/>
    </PullQuote>
  )));
  add(doc(t("S104"), t("S105"), "epl0812", [{id: "z_arrest", at: cue("S104", "surrendered"), k: "box", width: 1500}], {
    tr: "flash", start: focus(1630, 900, 2600), date: {text: "AUG. 12, 1920", at: t("S104") + 0.2}, sfx: [{at: 0, name: "thud", vol: 0.5}],
  }));
  // S105 (P1+P2 v5c): circle exact "a miserable swindle." rect [238,1209,643,61], tight zoom 1.8
  add(doc(t("S105"), t("S106"), "p134", [{rect: [238, 1209, 643, 61], at: cue("S105", "miserable"), k: "circle"}], {
    filter: "grayscale(1) contrast(1.18)", zoom: 1.8,
  }));
  // S106 (P2 v5c): focus y=330 so full "DON'T BE PONZIED" headline stays in frame
  const s106Start = t("S106");
  const s106Stop = cue("S106", "script") - s106Start;
  add({
    from: s106Start, to: t("S107"),
    sfx: [{at: cue("S106", "Ponzi's") - s106Start, name: "pen" as SfxName, vol: 0.5}],
    el: (
      <>
        <ImageCamera src={raw(PONZIED.f)} w={PONZIED.w} h={PONZIED.h} filter="contrast(1.1)"
          keys={[
            {at: 0, rect: focus(433, 330, 866)},
            {at: cue("S106", "Ponzi's") - s106Start + 0.3, rect: focus(433, 330, 866)},
            {at: s106Stop, rect: focus(433, 980, 866)},
          ]}>
          <Underline rect={[68, 275, 470, 80]} at={cue("S106", "Ponzi's") - s106Start}/>
        </ImageCamera>
        <DateTag text="1920" at={cue("S106", "Brooklyn") - s106Start}/>
        <SourceTag text={PONZIED.tag}/>
      </>
    ),
  });
  add(card(t("S107"), t("S108"), (
    <>
      <ClosingWords
        src={raw("train/p130.jpg")}
        dur={t("S108") - t("S107")}
        words={["A promise.", "A few real payments.", "A crowd that believed", "the people ahead of them had been paid.", "Someone holding the bag."]}
        at={[cue("S107", "promise"), cue("S107", "few"), cue("S107", "crowd"), cue("S107", "paid"), cue("S107", "holding")].map((x) => x - t("S107"))}
      />
      <SourceTag text="Background: Franklin Syndicate receipt · Arthur Train (1908), p. 130"/>
    </>
  )));
  // S108 (P1 fix): "The names change." at start, "The script doesn't." at "script", main question at "Where"
  add(card(t("S108"), t("S109"), (
    <QuestionCard
      dur={t("S109") - t("S108")}
      question="Where have you seen it play out in your own lifetime?"
      at={cue("S108", "Where") - t("S108")}
      pre={[
        {text: "The names change.", at: 0.1},
        {text: "The script doesn't.", at: cue("S108", "script") - t("S108")},
      ]}
    />
  ), {tr: "dip"}));
  add(card(t("S109"), LAST, (
    <EpEndCard dur={LAST - t("S109")} tNext={0.1} tTitle={cue("S109", "man") - t("S109")} tSnake={cue("S109", "snake") - t("S109")}/>
  ), {tr: "dip"}));
  return s;
};

const SCENES = scenes();
const s11cap = () => cue("S11", "People") - 0.3;

export const EnEp01Miller: React.FC = () => (
  <AbsoluteFill>
    <EpisodeTrack
      scenes={SCENES}
      narration={staticFile("en-ep01/vo/narration.wav")}
      lines={LINES}
      hideCaptions={[
        [s11cap(), t("S12") - 0.05],
        [cue("S19", "how"), t("S20") - 0.05],
        [664.2, t("S98") - 0.05],
        [t("S107"), LAST],
      ]}
    />
  </AbsoluteFill>
);
