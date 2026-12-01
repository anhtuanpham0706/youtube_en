// EN-EP01 "The Ponzi Scheme Before Ponzi" — 520% Miller (Brooklyn, 1899).
// Style: .agents/skills/style-archival-crowd-doc/SKILL.md. Task: handoff/tasks/T-EN04-claude-code-ep01-miller.md
// Every mark sits on real OCR coordinates (public/en-ep01/data/marks.json, made by scripts/ocr_rects.py)
// and fires on the spoken word (public/en-ep01/vo/timing.json).
import React from "react";
import {AbsoluteFill, staticFile} from "remotion";
import timing from "../../public/en-ep01/vo/timing.json";
import marksJson from "../../public/en-ep01/data/marks.json";
import {
  Box, ChapterCard, Circle, DateTag, EpisodeTrack, FPS, Highlight, ImageCamera, KeywordStack, LowerThird, type Rect,
  type Scene, type SfxName, SourceTag, Underline, focus, makeWordClock, type Line as WLine, BigNumber,
} from "../en-fx";
import {
  BucketShopCard, ClosingWords, CourtQuote, CrowdProof, EpEndCard, MoneyMachine, Sentences, TextCard, ThesisCard,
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
const pageInfo = (key: string) => {
  const size = M[key] as unknown as {w: number; h: number};
  if (key.startsWith("p")) return {src: raw(`train/${key}.jpg`), w: size.w, h: size.h, tag: `${TRAIN}, p. ${key.slice(1)}`, book: true};
  return {src: raw(NEWS[key].file), w: size.w, h: size.h, tag: NEWS[key].tag, book: false};
};

// ---- the document scene builder ---------------------------------------
type Kind = "hl" | "ul" | "box" | "circle" | "cam";
/** one beat on a page: a mark id (or a hand-measured rect) fired at absolute time `at` */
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
    if (it.rel - 0.35 < prev + 0.5) return; // too close: keep moving toward the previous target
    const target = focus(cx(it.box), cy(it.box), it.width);
    const arrive = Math.max(prev + 0.5, it.rel - 0.8);
    keys.push({at: arrive, rect: target});
    events.push(arrive);
    // hold on the mark while it draws, unless the next beat needs the camera sooner
    const next = items[i + 1];
    const hold = it.rel + 1.0;
    if ((!next || next.rel - 0.8 >= hold + 0.5) && hold < dur - 0.3) keys.push({at: hold, rect: shrink(target, 0.97)});
  });
  const lastR = keys[keys.length - 1].rect;
  keys.push({at: Math.max(dur, keys[keys.length - 1].at + 0.5), rect: shrink(lastR, 0.93)});
  // no stretch longer than ~3.5 s without a visual beat: add a gentle push-in between the beats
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
// hand-measured regions on Train's plates
const RECEIPT: Rect = [270, 800, 1370, 1000]; // Franklin Syndicate receipt, p.130
const RECEIPT_TEXT: Rect = [300, 1560, 1300, 90]; // "dividends paid weekly" line
const SLIPS: Rect = [100, 760, 1360, 1060]; // deposit slips, p.137
const AMMON_SLIP: Rect = [110, 1420, 1340, 330];

const scenes = (): Scene[] => {
  const s: Scene[] = [];
  const add = (x: Scene) => s.push(x);

  // ---------------- cold open ----------------
  add(doc(0, t("S05"), "p131", [
    {id: "o_fridays", at: cue("S01", "Friday")}, {id: "o_stoop", at: cue("S01", "stoop")},
    {id: "o_steps", at: cue("S03", "steps")}, {id: "o_sat", at: cue("S03", "sat")}, {id: "o_thrown", at: cue("S03", "throw")},
    {id: "o_noplace", at: cue("S04", "nowhere")}, {id: "o_floor", at: cue("S04", "floor")}, {id: "o_knee", at: cue("S04", "knees")},
  ], {date: {text: "BROOKLYN · 1899", at: 0.4}, sfx: [{at: cue("S01", "stoop"), name: "thud", vol: 0.5}]}));
  const s05b = cue("S05", "And");
  add(doc(t("S05"), s05b, "p128", [{id: "p1_boy", at: cue("S05", "twenty-one")}], {tr: "whip"}));
  add(doc(s05b, cue("S06", "So"), "col", [
    {id: "col_head", at: s05b + 0.3, k: "ul", width: 1300}, {id: "col_ten", at: cue("S05", "ten")},
    {id: "col_520", at: cue("S06", "five"), k: "box"},
  ], {start: focus(1240, 560, 2000)}));
  add(doc(cue("S06", "So"), t("S07"), "p127", [{id: "n_520", at: cue("S06", "Five", 1)}]));
  add(photo(t("S07"), t("S08"), PONZI.f, PONZI.w, PONZI.h, focus(1920, 1900, 3840), focus(1900, 1550, 2300), PONZI.tag,
    {tr: "flash", filter: "grayscale(1) contrast(1.05)", lower: {title: "Charles Ponzi", sub: "photographed in 1915", at: cue("S07", "Charles")}}));
  add(card(t("S08"), t("S09"), <ThesisCard dur={t("S09") - t("S08")} tTitle={0.2} tFirst={cue("S08", "first") - t("S08")} tGenius={cue("S08", "genius") - t("S08")}
    tCrowd={cue("S08", "crowd") - t("S08")} tMoney={cue("S08", "money") - t("S08")}/>, {tr: "dip"}));

  // ---------------- one ----------------
  const c1 = t("S09") + 2.2;
  add(chapter(t("S09"), c1, "ONE", "Ten Dollars"));
  add(doc(c1, t("S11"), "p128", [
    {id: "p1_sick", at: cue("S09", "sick")}, {id: "p1_unfit", at: cue("S09", "training")}, {id: "p1_bucket", at: cue("S10", "bucket")},
  ], {lower: {title: "William F. Miller", sub: "clerk, age 21", at: c1 + 0.3}}));
  add(card(t("S11"), t("S12"), <BucketShopCard dur={t("S12") - t("S11")} tBroker={cue("S11", "brokerage") - t("S11")}
    tShop={cue("S11", "nobody") - t("S11")} tBet={cue("S11", "bet") - t("S11")}/>));
  const s13b = cue("S13", "People") - 0.3;
  add(doc(t("S12"), s13b, "p152", [{id: "p1_beat", at: cue("S12", "beat")}]));
  add(card(s13b, t("S14"), <TextCard dur={t("S14") - s13b} label="People v. Miller, 169 N.Y. 339 (1902)" lines={[
    {text: "People at church trusted him.", at: 0.3},
    {text: "President, Christian Endeavor Society", at: cue("S13", "president") - s13b, small: true},
    {text: "a large Brooklyn church", at: cue("S13", "group") - s13b, small: true},
  ]}/>));
  add(doc(t("S14"), t("S15"), "p128", [{id: "p1_inside", at: cue("S14", "inside")}, {id: "p1_tenweek", at: cue("S14", "deals") + 0.8, k: "cam"}]));
  const s15b = cue("S15", "every");
  add(doc(t("S15"), s15b, "p130", [
    {rect: RECEIPT, at: cue("S15", "receipt") - 0.4, k: "cam", width: 1700}, {rect: RECEIPT_TEXT, at: cue("S15", "receipt") + 0.2, k: "box", width: 1300},
  ], {start: focus(950, 900, 1700), tag: `${TRAIN}, p. 130 · a Franklin Syndicate receipt`}));
  add(doc(s15b, t("S17"), "p129", [
    {id: "p1_monday", at: cue("S15", "Monday")}, {id: "p1_pedler", at: cue("S16", "walked")},
  ]));
  // the machine
  add(card(t("S17"), t("S26"), <MoneyMachine dur={t("S26") - t("S17")} t={{
    title: 0.2, first: cue("S18", "first") - t("S17"), real: cue("S18", "real") - t("S17"), where: cue("S19", "where") - t("S17"),
    next: cue("S19", "next") - t("S17"), friends: [0, 0.4, 0.8].map((d) => cue("S20", "telling") - t("S17") + d),
    arith: t("S21") - t("S17"), one: cue("S22", "one") - t("S17"), owe: cue("S22", "dollar") - t("S17"), needs: cue("S22", "needs") - t("S17"),
    ten: cue("S23", "ten") - t("S17"), thousand: cue("S23", "thousand") - t("S17"), still: cue("S23", "still") - t("S17"),
    stock: cue("S24", "stock") - t("S17"), line: cue("S24", "line") - t("S17"), longer: cue("S25", "longer") - t("S17"),
    longer2: cue("S25", "longer") - t("S17") + 1.5,
  }}/>, {tr: "slide", sfx: [{at: cue("S19", "next") - t("S17") + 0.6, name: "paper", vol: 0.5}]}));

  // ---------------- two ----------------
  add(chapter(t("S26"), t("S27"), "TWO", "The Machine"));
  const s28b = cue("S28", "Named");
  add(doc(t("S27"), s28b, "p129", [
    {id: "m_feb", at: cue("S27", "February")}, {id: "m_four", at: cue("S27", "four")}, {id: "m_floyd", at: cue("S27", "Floyd")},
    {id: "m_name", at: cue("S28", "Franklin")},
  ], {date: {text: "FEBRUARY 1899", at: cue("S27", "February")}}));
  add(doc(s28b, t("S29"), "p148", [{id: "m_franklin", at: cue("S28", "advice")}]));
  add(doc(t("S29"), t("S31"), "p129", [
    {id: "m_way", at: cue("S29", "way")}, {id: "m_circ", at: cue("S30", "circulars")}, {id: "m_manitoba", at: cue("S30", "Manitoba")},
  ]));
  add(card(t("S31"), t("S32"), <CourtQuote dur={t("S32") - t("S31")} cite="People v. Miller, 169 N.Y. 339 (1902)" lines={[
    {text: "six or seven hundred papers throughout the United States", at: cue("S31", "six") - t("S31")},
  ]}/>));
  add(doc(t("S32"), t("S33"), "p130", [
    {id: "m_clerks", at: cue("S32", "clerks")}, {rect: RECEIPT, at: cue("S32", "Receipts") + 0.2, k: "cam", width: 1700},
    {id: "m_stamp", at: cue("S32", "rubber"), k: "ul"}, {id: "m_human", at: cue("S32", "human")},
  ]));

  // ---------------- three ----------------
  const c3 = t("S33") + 2.0;
  add(chapter(t("S33"), c3, "THREE", "The Crowd"));
  add(doc(c3, t("S38"), "p131", [
    {id: "c_house", at: cue("S33", "fifty")}, {id: "c_parlor", at: cue("S34", "parlor")}, {id: "c_fridays", at: cue("S35", "deposited")},
    {id: "o_fridays", at: cue("S35", "stormed")}, {id: "c_stoop", at: cue("S36", "stoop"), k: "circle"},
    {id: "c_books", at: cue("S37", "books")}, {id: "c_fifty", at: cue("S37", "fifty")},
  ]));
  add(card(t("S38"), t("S39"), <><BigNumber value={430000} prefix="$" label="more in than out, in one month" at={cue("S38", "four") - t("S38")} dur={1.6}/>
    <SourceTag text="Figure: Arthur Train, True Stories of Crime (1908)"/></>,
    {sfx: [{at: cue("S38", "four") - t("S38"), name: "tick"}]}));
  add(card(t("S39"), t("S40"), <CourtQuote dur={t("S40") - t("S39")} cite="People v. Miller, 169 N.Y. 339 (1902)" lines={[
    {text: "over one million dollars in deposits", at: cue("S39", "million") - t("S39")},
    {text: "from over twelve thousand depositors", at: cue("S39", "twelve") - t("S39")},
  ]}/>));
  add(card(t("S40"), t("S43"), <CrowdProof dur={t("S43") - t("S40")} tProof={cue("S40", "crowd") - t("S40")}
    tBooks={cue("S41", "books", 1) - t("S40")} tHide={cue("S42", "hide") - t("S40")}/>));

  // ---------------- four ----------------
  const c4 = t("S43") + 2.0;
  add(chapter(t("S43"), c4, "FOUR", "The Lawyer"));
  add(doc(c4, t("S44"), "p133", [
    {id: "l_agent", at: cue("S43", "advertising")}, {id: "l_papers", at: cue("S43", "newspapers")}, {id: "l_office", at: cue("S43", "lawyer")},
  ]));
  add(doc(t("S44"), t("S45"), "p125", [{id: "l_ammon", at: cue("S44", "Ammon")}],
    {lower: {title: "Col. Robert A. Ammon", sub: "lawyer, New York", at: cue("S44", "Robert")}}));
  add(doc(t("S45"), t("S48"), "p126", [
    {id: "l_wall", at: cue("S45", "Wall")}, {id: "l_bull", at: cue("S45", "bull")}, {id: "l_swindlers", at: cue("S45", "swindlers")},
    {id: "l_send", at: cue("S46", "send")}, {id: "l_police", at: cue("S47", "police")},
  ]));
  add(doc(t("S48"), t("S49"), "p133", [{id: "l_incrim", at: cue("S48", "incriminating")}, {id: "l_hundred", at: cue("S48", "hundred")}]));
  add(doc(t("S49"), t("S50"), "p134", [{id: "l_puppet", at: cue("S49", "puppet")}]));
  add(doc(t("S50"), t("S53"), "p134", [
    {id: "b_post", at: cue("S50", "miserable")}, {id: "b_postname", at: cue("S51", "Remember"), k: "circle"},
    {id: "b_satchel", at: cue("S52", "satchel")}, {id: "b_police", at: cue("S52", "chief")}, {id: "b_bag", at: cue("S52", "bag")},
  ], {tr: "whip", date: {text: "BOSTON · NOVEMBER 1899", at: cue("S50", "Boston")}}));
  add(doc(t("S53"), t("S56"), "p135", [
    {id: "b_offer", at: cue("S53", "money")}, {id: "b_yellow", at: cue("S53", "yellow")}, {id: "b_timid", at: cue("S54", "back")},
    {id: "b_cost", at: cue("S54", "twenty-eight")}, {id: "b_fee", at: cue("S54", "fee")}, {id: "b_restored", at: cue("S55", "restored")},
  ]));

  // ---------------- five ----------------
  const c5 = t("S56") + 2.0;
  add(chapter(t("S56"), c5, "FIVE", "The Run"));
  add(doc(c5, t("S57"), "p135", [{id: "r_advice", at: cue("S56", "pull")}]));
  add(doc(t("S57"), t("S60"), "p136", [
    {id: "r_tel1", at: cue("S57", "inside"), k: "box"}, {id: "r_tel2", at: cue("S57", "Remit")},
    {id: "r_thousand", at: cue("S58", "thousand")}, {id: "r_rest", at: cue("S58", "rest")}, {id: "r_schl", at: cue("S59", "bag")},
  ], {date: {text: "TUESDAY, NOV. 21, 1899", at: cue("S59", "Tuesday")}}));
  add(doc(t("S60"), t("S61"), "p142", [
    {id: "r_175", at: cue("S60", "hundred")}, {id: "r_race", at: cue("S60", "racetracks")}, {id: "r_traced", at: cue("S60", "traced")},
  ]));
  const s63b = cue("S63", "best");
  add(doc(t("S61"), s63b, "p136", [
    {id: "r_satchel", at: cue("S61", "satchel")}, {id: "r_likewise", at: cue("S61", "own")}, {id: "r_jig", at: cue("S62", "jig's"), k: "box"},
    {id: "r_billy", at: cue("S63", "Billy")},
  ]));
  const s66b = cue("S66", "In");
  add(doc(s63b, s66b, "p137", [
    {id: "r_canada", at: cue("S63", "Canada")}, {id: "r_creditors", at: cue("S64", "creditor")}, {id: "r_neither", at: cue("S65", "either")},
    {rect: SLIPS, at: cue("S66", "Cash"), k: "cam", width: 1700}, {rect: AMMON_SLIP, at: cue("S66", "railroad"), k: "box", width: 1500},
  ]));
  add(doc(s66b, t("S67"), "p138", [{id: "r_245", at: cue("S66", "quarter")}]));
  const s68b = cue("S68", "elevated") - 0.3;
  add(doc(t("S67"), s68b, "p139", [
    {id: "r_crowd", at: cue("S67", "crowd")}, {id: "r_followed", at: cue("S68", "following")}, {id: "r_streetcar", at: cue("S68", "streetcar")},
  ]));
  add(photo(s68b, t("S69"), ELEV.f, ELEV.w, ELEV.h, focus(1811, 2300, 3622), focus(2500, 2050, 2000), ELEV.tag,
    {filter: "grayscale(1) contrast(1.05)", sfx: [{at: 0, name: "whoosh", vol: 0.35}]}));
  add(doc(t("S69"), t("S72"), "p139", [
    {id: "r_indicted", at: cue("S69", "indicted")}, {id: "r_wife", at: cue("S70", "wife")}, {id: "r_promise", at: cue("S70", "promised")},
    {id: "r_hats", at: cue("S71", "hats")},
  ], {date: {text: "NOV. 24, 1899", at: cue("S71", "November")}}));
  add(doc(t("S72"), t("S73"), "scr", [{id: "r_defunct", at: cue("S72", "shut")}], {start: focus(2610, 4600, 1800)}));
  add(doc(t("S73"), t("S74"), "star", [{id: "r_nowhere", at: cue("S73", "nowhere")}, {id: "r_reappear", at: cue("S73", "waiting")}],
    {start: focus(900, 2080, 1500)}));

  // ---------------- six ----------------
  const c6 = t("S74") + 2.0;
  add(chapter(t("S74"), c6, "SIX", "The Man Who Kept the Money"));
  add(doc(c6, t("S76"), "p140", [
    {id: "k_chuckle", at: cue("S74", "chuckling")}, {id: "k_sheep", at: cue("S74", "sheep")}, {id: "k_tainted", at: cue("S75", "stolen")}, {id: "k_custody", at: cue("S75", "custody")},
  ]));
  add(doc(t("S76"), t("S77"), "p141", [{id: "k_clark", at: cue("S76", "district")}, {id: "k_string", at: cue("S76", "string")}]));
  add(photo(t("S77"), t("S78"), JAIL.f, JAIL.w, JAIL.h, [60, 80, 640, 360], focus(330, 270, 470), JAIL.tag,
    {lower: {title: "Raymond Street Jail", sub: "Brooklyn", at: cue("S77", "border")}}));
  add(doc(t("S78"), t("S79"), "p143", [{id: "k_notsent", at: cue("S78", "never")}]));
  add(photo(t("S79"), t("S80"), SING.f, SING.w, SING.h, focus(1950, 1550, 3000), focus(1900, 1650, 2300), SING.tag,
    {lower: {title: "Sing Sing Prison", sub: "later aerial view", at: cue("S79", "Sing")}}));
  add(doc(t("S80"), t("S81"), "p143", [{id: "k_counsel", at: cue("S80", "Ammon")}]));
  add(doc(t("S81"), t("S82"), "p138", [{id: "k_five", at: cue("S81", "five")}, {id: "k_owed", at: cue("S81", "owed")}]));
  add(doc(t("S82"), t("S84"), "p144", [
    {id: "k_forty", at: cue("S82", "forty")}, {id: "k_billy", at: cue("S82", "Billy")}, {id: "k_link", at: cue("S83", "Without")},
  ]));
  add(doc(t("S84"), t("S85"), "p145", [{id: "k_ward", at: cue("S84", "hospital")}]));
  add(doc(t("S85"), t("S86"), "p146", [
    {id: "k_swindler", at: cue("S85", "swindler")}, {id: "k_tears", at: cue("S85", "cried")}, {id: "k_alone", at: cue("S85", "alone")},
  ]));
  const s86b = cue("S86", "But");
  add(doc(t("S86"), s86b, "p146", [{id: "k_thief", at: cue("S86", "thief"), width: 1300}], {zoom: 1.0}));
  add(doc(s86b, t("S88"), "p147", [
    {id: "k_starve", at: cue("S86", "starvation")}, {id: "k_pardon", at: cue("S87", "pardon")}, {id: "k_forty2", at: cue("S87", "forty")},
  ]));
  add(doc(t("S88"), t("S90"), "p148", [{id: "k_word", at: cue("S88", "testify")}, {id: "k_stopped", at: cue("S89", "stopped")}]));

  // ---------------- seven ----------------
  const c7 = t("S90") + 2.0;
  add(chapter(t("S90"), c7, "SEVEN", "The Verdict"));
  add(doc(c7, t("S92"), "p127", [
    {id: "v_nott", at: cue("S90", "courtroom")}, {id: "v_25", at: cue("S91", "twenty-five")}, {id: "v_cough", at: cue("S91", "coughing")},
    {id: "v_glare", at: cue("S91", "glared")},
  ], {date: {text: "JUNE 1903", at: c7 + 0.2}}));
  add(doc(t("S92"), t("S94"), "p150", [{id: "v_counsel", at: cue("S92", "lawyer")}, {id: "v_rule", at: cue("S93", "rule")}]));
  add(doc(t("S94"), t("S95"), "p125", [{id: "v_june", at: cue("S94", "June")}], {
  }));
  add(card(t("S95"), t("S96"), <Sentences dur={t("S96") - t("S95")} tHalf={cue("S95", "half") - t("S95")}
    tFour={cue("S95", "four") - t("S95")} tTen={cue("S95", "ten") - t("S95")}/>));
  add(doc(t("S96"), t("S97"), "p153", [{id: "v_eclat", at: cue("S96", "flair")}]));
  add(doc(t("S97"), t("S98"), "p148", [{id: "v_sixty", at: cue("S97", "sixty")}]));
  add(doc(t("S98"), t("S99"), "p151", [
    {id: "v_greater", at: cue("S98", "greater"), k: "ul"}, {id: "v_weak", at: cue("S98", "weak")}, {id: "v_shrewd", at: cue("S98", "shrewd")},
  ]));
  add(doc(t("S99"), t("S100"), "p153", [{id: "v_pardon", at: cue("S99", "pardoned")}]));
  add(doc(t("S100"), t("S101"), "col", [{id: "col_520", at: cue("S100", "Five"), k: "cam"}, {id: "col_520", at: cue("S100", "faded"), k: "ul"}],
    {tr: "dip", start: focus(1340, 720, 900), zoom: 4, filter: "grayscale(1) contrast(1.1) brightness(.8)"}));

  // ---------------- eight ----------------
  const c8 = t("S101") + 2.0;
  add(chapter(t("S101"), c8, "EIGHT", "Nineteen Twenty"));
  add(photo(c8, t("S102"), PONZI.f, PONZI.w, PONZI.h, focus(2150, 1500, 2700), focus(2250, 1450, 2200), PONZI.tag, {
    filter: "grayscale(1) contrast(1.2) brightness(.85)",
    extra: (from) => <KeywordStack words={["50%", "in 45 days"]} at={[cue("S101", "fifty") - from, cue("S101", "forty-five") - from]} x={1180} y={600} size={80}/>,
  }));
  add(doc(t("S102"), t("S105"), "epl0802", [
    {id: "z_head", at: cue("S102", "August"), k: "ul", width: 1400}, {id: "z_sought", at: cue("S102", "Miller")},
    {id: "z_grocery", at: cue("S102", "grocery")}, {id: "z_jam", at: cue("S103", "jam")}, {id: "z_italian", at: cue("S103", "Italian's")},
    {id: "z_dense", at: cue("S104", "dense")},
  ], {tr: "slide", start: focus(1180, 1250, 2400), date: {text: "AUG. 2, 1920", at: t("S102") + 0.3}}));
  add(doc(t("S105"), t("S106"), "epl0812", [{id: "z_arrest", at: cue("S105", "surrendered"), k: "box", width: 1500}],
    {tr: "flash", start: focus(1630, 900, 2600), date: {text: "AUG. 12, 1920", at: t("S105") + 0.2}, sfx: [{at: 0, name: "thud", vol: 0.5}]}));
  add(doc(t("S106"), t("S107"), "p134", [
    {id: "b_postname", at: cue("S106", "Post"), k: "circle"}, {id: "b_post", at: cue("S106", "miserable")},
  ]));
  add(doc(t("S107"), t("S108"), "p131", [{id: "c_stoop", at: cue("S107", "Brooklyn"), k: "circle"}],
    {tr: "dip", filter: "grayscale(1) contrast(1.05)"}));
  add(card(t("S108"), t("S109"), <><ClosingWords src={raw("train/p130.jpg")} dur={t("S109") - t("S108")}
    words={["A promise.", "A few real payments.", "A crowd that believed", "the people ahead of them had been paid.", "Someone holding the bag."]}
    at={[cue("S108", "promise"), cue("S108", "few"), cue("S108", "crowd"), cue("S108", "paid"), cue("S108", "holding")].map((x) => x - t("S108"))}/>
    <SourceTag text="Background: Franklin Syndicate receipt · Arthur Train (1908), p. 130"/></>));
  add(card(t("S109"), LAST, <EpEndCard dur={LAST - t("S109")} tNext={0.1} tTitle={cue("S109", "man") - t("S109")} tSnake={cue("S109", "snake") - t("S109")} tPonzi={cue("S110", "Charles") - t("S109")}
    tLesson={cue("S110", "lesson") - t("S109")} tName={cue("S111", "Sold") - t("S109")}/>, {tr: "dip"}));
  return s;
};

const SCENES = scenes();
const s13cap = () => cue("S13", "People") - 0.3;

export const EnEp01Miller: React.FC = () => (
  <AbsoluteFill>
    <EpisodeTrack scenes={SCENES} narration={staticFile("en-ep01/vo/narration.wav")} lines={LINES}
      hideCaptions={[[s13cap(), t("S14") - 0.05], [t("S108"), LAST]]}/>
  </AbsoluteFill>
);
