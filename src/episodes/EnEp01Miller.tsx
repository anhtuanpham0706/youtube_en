// EN-EP01 "The Ponzi Scheme Before Ponzi" — 520% Miller (Brooklyn, 1899), v5 (George voice + extra visuals + Q1–Q3).
// Style: .agents/skills/style-archival-crowd-doc/SKILL.md. Shotlist: research/en-01/ep01-miller/shotlist-v5.md
// Every mark sits on real OCR coordinates (public/en-ep01/data/marks.json) and fires on the spoken word (public/en-ep01/vo/timing.json).
import React from "react";
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from "remotion";
import timing from "../../public/en-ep01/vo/timing.json";
import marksJson from "../../public/en-ep01/data/marks.json";
import {
  BigNumber, Box, C, ChapterCard, Circle, DateTag, Desk, EASE, EpisodeTrack, FilmClip, FONT, FPS,
  Highlight, ImageCamera, KeywordStack, LowerThird, Pin, Print, PullQuote, type Rect, type Scene,
  type SfxName, SourceTag, SplitCompare, Stamp, Underline, focus, makeWordClock, type Line as WLine,
} from "../en-fx";
import {
  BucketShopCard, ClosingWords, CourtQuote, CrowdProof, EpEndCard, MoneyFlow, MoneyMachine,
  QuestionCard, Sentences, TextCard, ThesisCard,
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
export const EN_EP01_DURATION = Math.ceil(LAST * FPS);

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

/** a photograph with a slow camera move */
const photo = (from: number, to: number, file: string, w: number, h: number, a: Rect, b: Rect, tag: string, o: DocOpts = {}): Scene => ({
  from, to, transition: o.tr, sfx: o.sfx, el: (
    <>
      <ImageCamera src={raw(file)} w={w} h={h} filter={o.filter ?? "contrast(1.05)"} keys={[{at: 0, rect: a}, {at: to - from, rect: b}]}>
        {o.extra ? o.extra(from) : null}
      </ImageCamera>
      {o.date ? <DateTag text={o.date.text} at={o.date.at - from}/> : null}
      {o.lower ? <LowerThird title={o.lower.title} sub={o.lower.sub} at={o.lower.at - from}/> : null}
      <SourceTag text={tag}/>
    </>)});

/** a photograph with overlay OUTSIDE ImageCamera (for KeywordStack / Stamp in 1920x1080 coords) */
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

/** I1 (S100): Framed Ponzi 1920 photo (600x360) + KeywordStack -> SplitCompare Miller vs Ponzi. */
const Ponzi1920Scene: React.FC<{dur: number; tFifty: number; tFortyFive: number; tSplit: number}> = ({dur, tFifty, tFortyFive, tSplit}) => {
  const f = useCurrentFrame();
  const s = f / FPS;
  const sp = EASE(interpolate(f, [tSplit * FPS, (tSplit + 0.45) * FPS], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  return (
    <AbsoluteFill>
      {s < tSplit + 0.45 ? (
        <AbsoluteFill style={{opacity: 1 - sp}}>
          <Desk kind="wood"/>
          <Print src={raw("extra/p8-ponzi-1920-photo.jpg")} h={560} x={680} y={530} tilt={-2} at={0.05} dur={dur} from="none" caption="Charles Ponzi, 1920"/>
          <KeywordStack words={["50%", "in 45 days"]} at={[tFifty, tFortyFive]} x={1180} y={390} size={82}/>
          <SourceTag text="Charles Ponzi, 1920 · Wikimedia Commons"/>
        </AbsoluteFill>
      ) : null}
      {s >= tSplit ? (
        <AbsoluteFill style={{opacity: sp}}>
          <SplitCompare
            left={{src: raw("train/p130.jpg"), label: "MILLER 1899 · 10% a week"}}
            right={{src: raw("extra/p8-ponzi-1920-photo.jpg"), label: "PONZI 1920 · 50% in 45 days"}}
            at2={0.25}
            dur={Math.max(1, dur - tSplit)}
          />
          <SourceTag text="Arthur Train (1908), p. 130 · Charles Ponzi, 1920 (Wikimedia Commons)"/>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// photos (source px)
const PONZI = {f: "loc-bain-1915-ponzi.jpg", w: 3840, h: 5338, tag: "Charles Ponzi, 1915 · Bain News Service, Library of Congress"};
const SING = {f: "loc-bain-c1900-sing-sing.jpg", w: 3840, h: 2743, tag: "Sing Sing Prison, Ossining, N.Y. (later aerial view) · Bain News Service, Library of Congress"};
const JAIL = {f: "nypl-1905-raymond-street-jail.jpg", w: 760, h: 617, tag: "Raymond Street Jail, Brooklyn, c. 1905 · NYPL Digital Collections"};
const ELEV = {f: "harpers-1885-brooklyn-elevated.jpg", w: 3622, h: 5456, tag: "Brooklyn elevated railway · W. P. Snyder, Harper's Weekly, 1885"};
// extra visuals (T-EN07, approved in shotlist-v5.md)
const HERALD = {f: "extra/p2-ny-herald-crowd-1890.jpg", w: 2430, h: 2582, tag: "New York crowd, 1890 · engraving (illustration)"};
const BANKRUN = {f: "extra/p0-bank-run-poster.jpg", w: 2479, h: 1829, tag: "Theatre poster, The War of Wealth, 1896 · Library of Congress (illustration)"};
const TICKER = {f: "extra/p1-edison-stock-ticker.jpg", w: 3070, h: 3798, tag: "Edison stock ticker · Smithsonian (illustration)"};
const NOTE10 = {f: "extra/p1-10dollar-1880-note.jpg", w: 3840, h: 3241, tag: "U.S. $10 note, 1880 · Smithsonian (illustration)"};
const BKMAP = {f: "extra/p3-brooklyn-map-nypl.jpg", w: 3840, h: 4938, tag: "Map of Brooklyn, c. 1899 · NYPL (CC0)"};
const BROADST = {f: "extra/p4-broad-street-manhattan.jpg", w: 2428, h: 3520, tag: "Broad Street, New York, c. 1900 · Wikimedia Commons (illustration)"};
const NYPD = {f: "extra/p5-nypd-policemen-c1900.jpg", w: 3840, h: 3078, tag: "New York police, c. 1900 · Library of Congress (illustration)"};
const COURTS = {f: "extra/p6-criminal-courts-nyc.jpg", w: 1516, h: 1026, tag: "Criminal Courts Building, New York · engraving"};
const PONZIED = {f: "extra/p8-dont-be-ponzied-1920.jpg", w: 866, h: 1923, tag: "Newspaper ad, 1920 · Wikimedia Commons"};
const FILM1901 = filmFile("1901-what-happened-1901.mp4");

// hand-measured regions on Train's plates
const RECEIPT: Rect = [270, 800, 1370, 1000]; // Franklin Syndicate receipt, p.130
const RECEIPT_TEXT: Rect = [300, 1560, 1300, 90]; // "dividends paid weekly" line
const SLIPS: Rect = [100, 760, 1360, 1060]; // deposit slips, p.137
const AMMON_SLIP: Rect = [110, 1420, 1340, 330];

const scenes = (): Scene[] => {
  const s: Scene[] = [];
  const add = (x: Scene) => s.push(x);

  // ---------------- cold open (C1–C9) ----------------
  const tS01Ponzi = cue("S01", "Ponzi");
  const tS01Ten = cue("S01", "ten");
  // C1: S01 start -> "Ponzi" (Edison 1901 NYC street crowd)
  add(card(0, tS01Ponzi, (
    <>
      <FilmClip src={FILM1901} from={4} rate={0.8} crop={{scale: 1.12, pos: "50% 45%"}}/>
      <DateTag text="NEW YORK · 1901" at={0.25}/>
      <SourceTag text="Edison film, 1901 (illustration)"/>
    </>
  )));
  // C2: S01 "Ponzi" -> "ten" (flash Ponzi 1915)
  add(photoOverlay(tS01Ponzi, tS01Ten, PONZI.f, PONZI.w, PONZI.h, focus(1920, 1900, 3840), focus(1900, 1550, 2300), PONZI.tag, {
    tr: "flash", filter: "grayscale(1) contrast(1.05)",
    lower: {title: "Charles Ponzi", sub: "photographed in 1915", at: tS01Ponzi + 0.1},
  }));
  // C3: S01 "ten" -> end S01 (different slice of 1901 film + KeywordStack 10% / EVERY WEEK)
  add(card(tS01Ten, t("S02"), (
    <>
      <FilmClip src={FILM1901} from={22} rate={0.8} crop={{scale: 1.15, pos: "50% 50%"}}/>
      <KeywordStack words={["10%", "EVERY WEEK"]} at={[0.05, cue("S01", "week") - tS01Ten]} x={1120} y={360} size={86}/>
      <SourceTag text="Edison film, 1901 (illustration)"/>
    </>
  )));
  // C4: S02 (p131: o_fridays -> o_stoop Circle + thud + DateTag BROOKLYN · 1899)
  add(doc(t("S02"), t("S03"), "p131", [
    {id: "o_fridays", at: cue("S02", "Friday")},
    {id: "o_stoop", at: cue("S02", "stoop"), k: "circle"},
  ], {
    tr: "whip",
    date: {text: "BROOKLYN · 1899", at: cue("S02", "eighteen")},
    sfx: [{at: cue("S02", "stoop") - t("S02"), name: "thud", vol: 0.5}],
  }));
  // C5: S03 (New York crowd 1890 engraving)
  add(photoOverlay(t("S03"), t("S04"), HERALD.f, HERALD.w, HERALD.h, focus(1215, 1650, 2350), focus(1215, 1750, 1850), HERALD.tag));
  // C6: S04 (p131: o_floor -> o_knee)
  add(doc(t("S04"), t("S05"), "p131", [
    {id: "o_floor", at: cue("S04", "cash")},
    {id: "o_knee", at: cue("S04", "knees")},
  ]));
  // C7: S05 (col col_520 -> p127 n_520)
  const s05b = cue("S05", "Five", 1);
  add(doc(t("S05"), s05b, "col", [
    {id: "col_520", at: cue("S05", "five"), k: "box"},
  ], {start: focus(1240, 660, 1900)}));
  add(doc(s05b, t("S06"), "p127", [{id: "n_520", at: s05b + 0.15}]));
  // C8: S06 (War of Wealth bank run poster + KeywordStack NOT GENIUS / A CROWD)
  add(photoOverlay(t("S06"), t("S07"), BANKRUN.f, BANKRUN.w, BANKRUN.h, focus(980, 980, 1750), focus(1420, 1020, 1800), BANKRUN.tag, {
    tr: "slide",
    extra: (from) => <KeywordStack words={["NOT GENIUS", "A CROWD"]} at={[cue("S06", "genius") - from, cue("S06", "crowd") - from]} x={1080} y={360} size={78}/>,
  }));
  // C9: S07 (ThesisCard v5: blurred p137 SLIPS, no channel name, "Who ended up with the money?")
  add(card(t("S07"), t("S08"), (
    <ThesisCard dur={t("S08") - t("S07")} bgSrc={raw("train/p137.jpg")} tMoney={cue("S07", "money") - t("S07")} tWho={cue("S07", "who") - t("S07")}/>
  ), {tr: "dip"}));

  // ---------------- one (S08–S23) ----------------
  const c1 = t("S08") + 2.0;
  add(chapter(t("S08"), c1, "ONE", "Ten Dollars"));
  // S08: p128 without p1_unfit
  add(doc(c1, t("S09"), "p128", [
    {id: "p1_sick", at: cue("S08", "sick")},
  ], {lower: {title: "William F. Miller", sub: "clerk, age 21", at: c1 + 0.2}}));
  // D1: S09 "habit" -> "nobody" (Edison stock ticker)
  const s09b = cue("S09", "nobody");
  add(photoOverlay(t("S09"), s09b, TICKER.f, TICKER.w, TICKER.h, focus(1535, 1900, 2900), focus(1580, 1420, 1950), TICKER.tag));
  // D2: S09 "nobody" -> S10 (BucketShopCard)
  add(card(s09b, t("S10"), (
    <BucketShopCard dur={t("S10") - s09b} tBroker={0.05} tShop={0.15} tBet={cue("S09", "bet") - s09b}/>
  )));
  // S10–S11a: p152 beat the market
  const s11b = cue("S11", "People") - 0.3;
  add(doc(t("S10"), s11b, "p152", [{id: "p1_beat", at: cue("S10", "beat")}]));
  // S11b: TextCard church
  add(card(s11b, t("S12"), (
    <TextCard dur={t("S12") - s11b} label="People v. Miller, 169 N.Y. 339 (1902)" lines={[
      {text: "People at church trusted him.", at: 0.3},
      {text: "President, Christian Endeavor Society", at: cue("S11", "president") - s11b, small: true},
      {text: "a large Brooklyn church", at: cue("S11", "group") - s11b, small: true},
    ]}/>
  )));
  // S12: p128 inside information
  add(doc(t("S12"), t("S13"), "p128", [{id: "p1_inside", at: cue("S12", "inside")}, {id: "p1_tenweek", at: cue("S12", "deals") + 0.8, k: "cam"}]));
  // D3: S13 "ten" -> "receipt" ($10 note front/top half)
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
  // D4: S15–S18 (MoneyMachine phase 1 only)
  add(card(t("S15"), t("S19"), (
    <MoneyMachine dur={t("S19") - t("S15")} t={{
      title: 0.2, first: cue("S16", "first") - t("S15"), real: cue("S16", "real") - t("S15"),
      where: cue("S17", "where") - t("S15"), next: cue("S17", "next") - t("S15"),
      friends: [0, 0.4, 0.8].map((d) => cue("S18", "telling") - t("S15") + d),
      arith: 9990, one: 9991, owe: 9992, needs: 9993, ten: 9994, thousand: 9995, still: 9996,
      stock: 9997, line: 9998, longer: 9999, longer2: 10000,
    }}/>
  ), {tr: "slide", sfx: [{at: cue("S17", "next") - t("S15") + 0.6, name: "paper", vol: 0.5}]}));
  // D5: S19 (Q1 QuestionCard)
  add(card(t("S19"), t("S20"), (
    <QuestionCard dur={t("S20") - t("S19")} question="How many Mondays would you wait?" at={cue("S19", "how") - t("S19")}/>
  ), {tr: "dip"}));
  // D6: S20–S23 (MoneyFlow Illustration)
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
  // S25 first part on p129 -> E1 Brooklyn map at "Floyd" -> S26 "Franklin"
  const s25floyd = cue("S25", "Floyd");
  const s26franklin = cue("S26", "Franklin");
  const s26named = cue("S26", "Named");
  add(doc(t("S25"), s25floyd, "p129", [
    {id: "m_feb", at: cue("S25", "February")},
    {id: "m_four", at: cue("S25", "four")},
  ], {date: {text: "FEBRUARY 1899", at: cue("S25", "February")}}));
  // E1: Brooklyn map c.1899 -> zoom to 144 Floyd Street (1470, 1140) with Pin
  add(photo(s25floyd, s26franklin, BKMAP.f, BKMAP.w, BKMAP.h, focus(1920, 2100, 3600), focus(1470, 1140, 1250), BKMAP.tag, {
    extra: () => <Pin x={1470} y={1140} at={0.35} label="144 Floyd Street" size={44}/>,
  }));
  add(doc(s26franklin, s26named, "p129", [{id: "m_name", at: s26franklin + 0.1}]));
  add(doc(s26named, t("S27"), "p148", [{id: "m_franklin", at: cue("S26", "advice")}]));
  add(doc(t("S27"), t("S29"), "p129", [
    {id: "m_way", at: cue("S27", "way")},
    {id: "m_circ", at: cue("S28", "circulars")},
    {id: "m_manitoba", at: cue("S28", "Manitoba")},
  ]));
  add(card(t("S29"), t("S30"), (
    <CourtQuote dur={t("S30") - t("S29")} cite="People v. Miller, 169 N.Y. 339 (1902)" lines={[
      {text: "six or seven hundred papers throughout the United States", at: cue("S29", "six") - t("S29")},
    ]}/>
  )));
  add(doc(t("S30"), t("S31"), "p130", [
    {id: "m_clerks", at: cue("S30", "clerks")},
    {rect: RECEIPT, at: cue("S30", "Receipts") + 0.2, k: "cam", width: 1700},
    {id: "m_stamp", at: cue("S30", "rubber"), k: "ul"},
    {id: "m_human", at: cue("S30", "human")},
  ]));

  // ---------------- three (S31–S40) ----------------
  const c3 = t("S31") + 2.0;
  add(chapter(t("S31"), c3, "THREE", "The Crowd"));
  add(doc(c3, t("S36"), "p131", [
    {id: "c_house", at: cue("S31", "fifty")},
    {id: "c_parlor", at: cue("S32", "parlor")},
    {id: "c_fridays", at: cue("S33", "deposited")},
    {id: "o_fridays", at: cue("S33", "stormed")},
    {id: "c_stoop", at: cue("S34", "stoop"), k: "circle"},
    {id: "c_books", at: cue("S35", "books")},
    {id: "c_fifty", at: cue("S35", "fifty")},
  ]));
  add(card(t("S36"), t("S37"), (
    <>
      <BigNumber value={430000} prefix="$" label="more in than out, in one month" at={cue("S36", "four") - t("S36")} dur={1.6}/>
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
  // F1: S43 start -> "bull" (Broad Street Wall Street district c. 1900)
  const s43bull = cue("S43", "bull");
  add(photoOverlay(t("S43"), s43bull, BROADST.f, BROADST.w, BROADST.h, focus(1214, 2100, 2350), focus(1214, 2250, 1850), BROADST.tag, {
    lower: {title: "Wall Street district", sub: "c. 1900", at: cue("S43", "Wall")},
  }));
  add(doc(s43bull, t("S45"), "p126", [
    {id: "l_bull", at: s43bull + 0.1},
    {id: "l_swindlers", at: cue("S43", "swindlers")},
    {id: "l_send", at: cue("S44", "send")},
  ]));
  // F2: S45 (PullQuote "…into a state of vacuous credulity.")
  add(card(t("S45"), t("S46"), (
    <PullQuote text="…into a state of vacuous credulity." who="Arthur Train, 1908" at={Math.max(0.2, cue("S45", "vacuous") - t("S45") - 0.8)} perWord={0.16}>
      <Img src={raw("train/p126.jpg")} style={{width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.35) blur(8px) brightness(.4)"}}/>
      <SourceTag text={`${TRAIN}, p. 126`}/>
    </PullQuote>
  )));
  add(doc(t("S46"), t("S47"), "p133", [{id: "l_incrim", at: cue("S46", "incriminating")}, {id: "l_hundred", at: cue("S46", "hundred")}]));
  add(doc(t("S47"), t("S48"), "p134", [{id: "l_puppet", at: cue("S47", "puppet")}]));
  // F3: S48–S50 (p134 + Stamp "SWINDLE" 1/2 at S48 "swindle")
  add(doc(t("S48"), t("S51"), "p134", [
    {id: "b_post", at: cue("S48", "miserable")},
    {id: "b_postname", at: cue("S49", "Remember"), k: "circle"},
    {id: "b_satchel", at: cue("S50", "satchel")},
    {id: "b_police", at: cue("S50", "chief")},
    {id: "b_bag", at: cue("S50", "bag")},
  ], {
    tr: "whip",
    date: {text: "BOSTON · NOVEMBER 1899", at: cue("S48", "Boston")},
    extra: (from) => <Stamp x={1440} y={360} at={cue("S48", "swindle") - from} text="SWINDLE" size={86} angle={-11}/>,
    sfx: [{at: cue("S48", "swindle") - t("S48"), name: "thud", vol: 0.45}],
  }));
  add(doc(t("S51"), t("S54"), "p135", [
    {id: "b_offer", at: cue("S51", "money")},
    {id: "b_yellow", at: cue("S51", "yellow")},
    {id: "b_timid", at: cue("S52", "back")},
    {id: "b_cost", at: cue("S52", "twenty-eight")},
    {id: "b_fee", at: cue("S52", "fee")},
    {id: "b_restored", at: cue("S53", "restored")},
  ]));

  // ---------------- five (S54–S71) ----------------
  const c5 = t("S54") + 2.0;
  add(chapter(t("S54"), c5, "FIVE", "The Run"));
  add(doc(c5, t("S55"), "p135", [{id: "r_advice", at: cue("S54", "pull")}]));
  add(doc(t("S55"), t("S58"), "p136", [
    {id: "r_tel1", at: cue("S55", "inside"), k: "box"},
    {id: "r_tel2", at: cue("S55", "Remit")},
    {id: "r_thousand", at: cue("S56", "thousand")},
    {id: "r_rest", at: cue("S56", "rest")},
    {id: "r_schl", at: cue("S57", "bag")},
  ], {date: {text: "TUESDAY, NOV. 21, 1899", at: cue("S57", "Tuesday")}}));
  add(doc(t("S58"), t("S59"), "p142", [
    {id: "r_175", at: cue("S58", "hundred")},
    {id: "r_race", at: cue("S58", "racetracks")},
    {id: "r_traced", at: cue("S58", "traced")},
  ]));
  const s61b = cue("S61", "best");
  add(doc(t("S59"), s61b, "p136", [
    {id: "r_satchel", at: cue("S59", "satchel")},
    {id: "r_likewise", at: cue("S59", "own")},
    {id: "r_jig", at: cue("S60", "jig's"), k: "box"},
    {id: "r_billy", at: cue("S61", "Billy")},
  ]));
  const s64b = cue("S64", "In");
  add(doc(s61b, s64b, "p137", [
    {id: "r_canada", at: cue("S61", "Canada")},
    {id: "r_creditors", at: cue("S62", "creditor")},
    {id: "r_neither", at: cue("S63", "either")},
    {rect: SLIPS, at: cue("S64", "Cash"), k: "cam", width: 1700},
    {rect: AMMON_SLIP, at: cue("S64", "railroad"), k: "box", width: 1500},
  ]));
  add(doc(s64b, t("S65"), "p138", [{id: "r_245", at: cue("S64", "quarter")}]));
  const s66b = cue("S66", "elevated") - 0.3;
  add(doc(t("S65"), s66b, "p139", [
    {id: "r_crowd", at: cue("S65", "crowd")},
    {id: "r_followed", at: cue("S66", "following")},
    {id: "r_streetcar", at: cue("S66", "streetcar")},
  ]));
  add(photoOverlay(s66b, t("S67"), ELEV.f, ELEV.w, ELEV.h, focus(1811, 2300, 3622), focus(2500, 2050, 2000), ELEV.tag, {
    filter: "grayscale(1) contrast(1.05)", sfx: [{at: 0, name: "whoosh", vol: 0.35}],
  }));
  // G1: S67 (NYPD c.1900 + Stamp "INDICTED" 2/2)
  add(photoOverlay(t("S67"), t("S68"), NYPD.f, NYPD.w, NYPD.h, focus(1920, 1550, 3600), focus(1920, 1480, 2700), NYPD.tag, {
    extra: (from) => <Stamp x={1400} y={320} at={cue("S67", "indicted") - from} text="INDICTED" size={86} angle={-9}/>,
    sfx: [{at: cue("S67", "indicted") - t("S67"), name: "thud", vol: 0.45}],
  }));
  add(doc(t("S68"), t("S70"), "p139", [
    {id: "r_wife", at: cue("S68", "wife")},
    {id: "r_promise", at: cue("S68", "promised")},
    {id: "r_hats", at: cue("S69", "hats")},
  ], {date: {text: "NOV. 24, 1899", at: cue("S69", "November")}}));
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
  add(doc(t("S79"), t("S80"), "p138", [{id: "k_five", at: cue("S79", "five")}, {id: "k_owed", at: cue("S79", "owed")}]));
  add(doc(t("S80"), t("S82"), "p144", [
    {id: "k_forty", at: cue("S80", "forty")},
    {id: "k_billy", at: cue("S80", "Billy")},
    {id: "k_link", at: cue("S81", "Without")},
  ]));
  add(doc(t("S82"), t("S83"), "p145", [{id: "k_ward", at: cue("S82", "hospital")}]));
  add(doc(t("S83"), t("S84"), "p146", [
    {id: "k_swindler", at: cue("S83", "swindler")},
    {id: "k_tears", at: cue("S83", "cried")},
    {id: "k_alone", at: cue("S83", "alone")},
  ]));
  const s84b = cue("S84", "But");
  add(doc(t("S84"), s84b, "p146", [{id: "k_thief", at: cue("S84", "thief"), width: 1300}], {zoom: 1.0}));
  add(doc(s84b, t("S86"), "p147", [
    {id: "k_starve", at: cue("S84", "starvation")},
    {id: "k_pardon", at: cue("S85", "pardon")},
    {id: "k_forty2", at: cue("S85", "forty")},
  ]));
  add(doc(t("S86"), t("S88"), "p148", [{id: "k_word", at: cue("S86", "testify")}, {id: "k_stopped", at: cue("S87", "stopped")}]));

  // ---------------- seven (S88–S99) ----------------
  const c7 = t("S88") + 1.8;
  add(chapter(t("S88"), c7, "SEVEN", "The Verdict"));
  // H1: S88 (Criminal Courts Building engraving + DateTag JUNE 1903)
  add(photoOverlay(c7, t("S89"), COURTS.f, COURTS.w, COURTS.h, focus(620, 513, 1240), focus(920, 513, 1240), COURTS.tag, {
    date: {text: "JUNE 1903", at: c7 + 0.15},
  }));
  add(doc(t("S89"), t("S90"), "p127", [
    {id: "v_25", at: cue("S89", "twenty-five")},
    {id: "v_cough", at: cue("S89", "coughing")},
    {id: "v_glare", at: cue("S89", "glared")},
  ]));
  add(doc(t("S90"), t("S92"), "p150", [{id: "v_counsel", at: cue("S90", "lawyer")}, {id: "v_rule", at: cue("S91", "rule")}]));
  add(doc(t("S92"), t("S93"), "p125", [{id: "v_june", at: cue("S92", "June")}]));
  add(card(t("S93"), t("S94"), (
    <Sentences dur={t("S94") - t("S93")} tHalf={cue("S93", "half") - t("S93")}
      tFour={cue("S93", "four") - t("S93")} tTen={cue("S93", "ten") - t("S93")}/>
  )));
  add(doc(t("S94"), t("S95"), "p153", [{id: "v_eclat", at: cue("S94", "flair")}]));
  add(doc(t("S95"), t("S96"), "p148", [{id: "v_sixty", at: cue("S95", "sixty")}]));
  add(doc(t("S96"), t("S97"), "p151", [
    {id: "v_greater", at: cue("S96", "greater"), k: "ul"},
    {id: "v_weak", at: cue("S96", "weak")},
    {id: "v_shrewd", at: cue("S96", "shrewd")},
  ]));
  // H2: S97 (Q2 QuestionCard)
  add(card(t("S97"), t("S98"), (
    <QuestionCard dur={t("S98") - t("S97")} question="The clerk at the desk — or the lawyer behind him?" at={cue("S97", "clerk") - t("S97")}/>
  ), {tr: "dip"}));
  add(doc(t("S98"), t("S99"), "p153", [{id: "v_pardon", at: cue("S98", "pardoned")}]));
  add(doc(t("S99"), t("S100"), "col", [{id: "col_520", at: cue("S99", "Five"), k: "cam"}, {id: "col_520", at: cue("S99", "faded"), k: "ul"}], {
    tr: "dip", start: focus(1340, 720, 900), zoom: 4, filter: "grayscale(1) contrast(1.1) brightness(.8)",
  }));

  // ---------------- eight (S100–S109) ----------------
  const c8 = t("S100") + 1.8;
  add(chapter(t("S100"), c8, "EIGHT", "Nineteen Twenty"));
  // I1: S100 (Ponzi 1920 framed photo + KeywordStack -> SplitCompare)
  const s100Dur = t("S101") - c8;
  add(card(c8, t("S101"), (
    <Ponzi1920Scene
      dur={s100Dur}
      tFifty={Math.max(0.1, cue("S100", "fifty") - c8)}
      tFortyFive={Math.max(0.3, cue("S100", "forty-five") - c8)}
      tSplit={Math.max(s100Dur * 0.55, cue("S100", "forty-five") - c8 + 0.8)}
    />
  )));
  // S101–S102: epl0802
  add(doc(t("S101"), t("S103"), "epl0802", [
    {id: "z_head", at: cue("S101", "August"), k: "ul", width: 1400},
    {id: "z_sought", at: cue("S101", "Miller")},
    {id: "z_grocery", at: cue("S101", "grocery")},
    {id: "z_jam", at: cue("S102", "jam")},
    {id: "z_italian", at: cue("S102", "Italian's")},
  ], {tr: "slide", start: focus(1180, 1250, 2400), date: {text: "AUG. 2, 1920", at: t("S101") + 0.3}}));
  // I2: S103 (PullQuote over blurred epl0802)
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
  // S104: epl0812 Ponzi arrested
  add(doc(t("S104"), t("S105"), "epl0812", [{id: "z_arrest", at: cue("S104", "surrendered"), k: "box", width: 1500}], {
    tr: "flash", start: focus(1630, 900, 2600), date: {text: "AUG. 12, 1920", at: t("S104") + 0.2}, sfx: [{at: 0, name: "thud", vol: 0.5}],
  }));
  // S105: p134 Boston Post callback
  add(doc(t("S105"), t("S106"), "p134", [
    {id: "b_postname", at: cue("S105", "Post"), k: "circle"},
    {id: "b_post", at: cue("S105", "miserable")},
  ]));
  // I3: S106 (DON'T BE PONZIED newspaper ad 1920)
  add(photoOverlay(t("S106"), t("S107"), PONZIED.f, PONZIED.w, PONZIED.h, focus(433, 360, 866), focus(433, 1060, 866), PONZIED.tag));
  // I4: S107 (ClosingWords)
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
  // I5: S108 (Q3 QuestionCard)
  add(card(t("S108"), t("S109"), (
    <QuestionCard dur={t("S109") - t("S108")} question="Where have you seen this script play out?" at={cue("S108", "Where") - t("S108")}/>
  ), {tr: "dip"}));
  // I6: S109 -> LAST (EpEndCard v5: NEXT TIME, no channel name, no Ponzi line)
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
        [t("S19"), t("S20") - 0.05],
        [t("S97"), t("S98") - 0.05],
        [t("S107"), LAST],
      ]}
    />
  </AbsoluteFill>
);
