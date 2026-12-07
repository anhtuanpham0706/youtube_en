// T-EN34: Two 1080x1920 vertical Shorts cut from EP01 ("The Ponzi Scheme Before Ponzi").
// Script: research/en-01/ep01-miller/shorts.md
import React from "react";
import {AbsoluteFill, staticFile} from "remotion";
import s1Timing from "./ep01-s1-timing.json";
import s2Timing from "./ep01-s2-timing.json";
import marksJson from "../../public/en-ep01/data/marks.json";
import {
  Box, FPS, Highlight, makeWordClock,
  type Line, type Rect,
} from "../en-fx";
import {
  ShortBadge, ShortBigCallout, ShortCamera, ShortDateTag, ShortEndCard,
  ShortListOverlay, ShortPersonTag, ShortStamp, ShortTrack, ShortVideo,
  focusV, type ShortScene,
} from "./ShortTrack";

type TimingDoc = {total: number; speechEnd: number; splices: number[]; lines: Line[]};
type MarkRec = {page: string; rects: Rect[]; box: Rect; score: number};

const T1 = s1Timing as TimingDoc;
const T2 = s2Timing as TimingDoc;
const M = marksJson as unknown as Record<string, MarkRec & {w: number; h: number}>;

export const EN_EP01_S1_DURATION = Math.round(T1.total * FPS);
export const EN_EP01_S2_DURATION = Math.round(T2.total * FPS);

const raw = (f: string) => staticFile(`en-ep01/raw/${f}`);
const shortsImg = (f: string) => staticFile(`en-ep01/shorts/${f}`);
const film1914 = staticFile("stock-pd/trains/Completi1914.mp4");
const aiClip = (name: string) => staticFile(`en-ep03/ai-clips/${name}.mp4`);

const TRAIN = "Arthur Train, True Stories of Crime (1908)";
const COL_TAG = "The Columbian (Bloomsburg, Pa.), Nov. 30, 1899 · Pennsylvania Newspaper Archive";
const PONZI_TAG = "Charles Ponzi, 1915 · Bain News Service, Library of Congress";
const HERALD_TAG = "New York crowd, 1890 · engraving (illustration)";
const BANKRUN_TAG = "The War of Wealth poster, 1896 · Library of Congress (illustration)";
const NOTE10_TAG = "U.S. $10 note, 1880 · Smithsonian (illustration)";
const FILM_TAG = "Archival film, 1914 · Prelinger Archives (illustrative)";

const mark = (id: string): MarkRec => {
  const m = M[id];
  if (!m || !m.box) throw new Error(`Missing mark ${id}`);
  return m;
};

const padRect = (b: Rect, pad = 12): Rect => [b[0] - pad, b[1] - pad, b[2] + pad * 2, b[3] + pad * 2];

const mkHelpers = (doc: TimingDoc) => {
  const wordAt = makeWordClock(doc.lines);
  const t = (id: string) => {
    const ln = doc.lines.find((l) => l.id === id);
    if (!ln) throw new Error(`Missing line ${id}`);
    return ln.start;
  };
  const cue = (id: string, word: string, nth = 0, edge: "t0" | "t1" = "t0") => wordAt(id, word, nth, edge);
  return {t, cue};
};

// =========================================================================
// SHORT 1: "He promised 10% a week. In 1899." (~45.6s)
// =========================================================================
const buildShort1Scenes = (): ShortScene[] => {
  const {t, cue} = mkHelpers(T1);
  const s: ShortScene[] = [];

  // --- Segment 1 (0:00–0:08): S01 ---
  // "Twenty years before Charles Ponzi, a 21-year-old clerk in Brooklyn promised 10%. Not a year. Every week."
  const s1aEnd = cue("S01", "Charles") - 0.08;
  s.push({
    from: 0,
    to: s1aEnd,
    el: (
      <>
        <ShortVideo src={aiClip("C05")} from={0} rate={0.9} dur={s1aEnd} scaleFrom={1.0} scaleTo={1.06} aiLabel />
      </>
    ),
  });

  const s1bEnd = cue("S01", "clerk") - 0.1;
  s.push({
    from: s1aEnd,
    to: s1bEnd,
    transition: "flash",
    el: (
      <>
        <ShortCamera
          src={raw("loc-bain-1915-ponzi.jpg")}
          w={3840}
          h={5338}
          filter="grayscale(1) contrast(1.08)"
          keys={[
            {at: 0, rect: focusV(1920, 2250, 3100)},
            {at: s1bEnd - s1aEnd, rect: focusV(1920, 1980, 2450)},
          ]}
        />
        <ShortBadge text={PONZI_TAG} />
        <ShortPersonTag title="Charles Ponzi" sub="photographed in 1915" at={Math.max(0.05, cue("S01", "Ponzi") - s1aEnd)} y={1140} />
      </>
    ),
  });

  const s1cStart = s1bEnd;
  const s1cEnd = t("S02") - 0.12;
  const s1cDur = s1cEnd - s1cStart;
  const tenAt = cue("S01", "ten") - s1cStart;
  const notAt = cue("S01", "Not") - s1cStart;
  const yearAt = cue("S01", "year") - s1cStart;
  const everyAt = cue("S01", "Every") - s1cStart;
  s.push({
    from: s1cStart,
    to: s1cEnd,
    sfx: [
      {at: tenAt, name: "tick", vol: 0.55},
      {at: everyAt, name: "thud", vol: 0.5},
    ],
    el: (
      <>
        <ShortVideo
          src={aiClip("C05")}
          from={0.8}
          rate={0.72}
          dur={s1cDur}
          scaleFrom={1.0}
          scaleTo={1.08}
          aiLabel
        />
        <ShortBigCallout
          main="10%"
          at={tenAt}
          sub={{text: "Not a year", at: notAt, red: false, strikeAt: yearAt}}
          sub2={{text: "A WEEK", at: everyAt, accent: true}}
          y={280}
        />
      </>
    ),
  });

  // --- Segment 2 (0:08–0:23): S02 + S03 + S04 ---
  // S02: "And one Friday in 1899, the crowd outside his little house pushed so hard that the front stoop broke down."
  const s2aStart = s1cEnd;
  const s2aEnd = cue("S02", "crowd") - 0.1;
  const mFridays = mark("o_fridays");
  s.push({
    from: s2aStart,
    to: s2aEnd,
    el: (
      <>
        <ShortCamera
          src={raw("train/p131.jpg")}
          w={1706}
          h={2813}
          filter="sepia(.25) contrast(1.06)"
          keys={[
            {at: 0, rect: focusV(853, 1280, 1620)},
            {at: s2aEnd - s2aStart, rect: focusV(810, 1200, 1460)},
          ]}
        >
          {mFridays.rects.map((r, i) => (
            <Highlight key={i} rect={r} at={cue("S02", "Friday") - s2aStart + i * 0.25} dur={0.4} />
          ))}
        </ShortCamera>
        <ShortDateTag text="Brooklyn · 1899" at={cue("S02", "eighteen") - s2aStart} y={200} />
        <ShortBadge text={`${TRAIN}, p. 131`} />
      </>
    ),
  });

  const s2bStart = s2aEnd;
  const s2bEnd = cue("S02", "front") - 0.12;
  s.push({
    from: s2bStart,
    to: s2bEnd,
    el: (
      <>
        <ShortCamera
          src={raw("extra/p2-ny-herald-crowd-1890.jpg")}
          w={2430}
          h={2582}
          filter="contrast(1.1) brightness(1)"
          keys={[
            {at: 0, rect: focusV(1215, 1450, 1440)},
            {at: s2bEnd - s2bStart, rect: focusV(1215, 1850, 1120)},
          ]}
        />
        <ShortBadge text={HERALD_TAG} />
      </>
    ),
  });

  const s2cStart = s2bEnd;
  const s2cEnd = t("S03") - 0.12;
  const mStoop = mark("o_stoop");
  const stoopAt = cue("S02", "stoop") - s2cStart;
  s.push({
    from: s2cStart,
    to: s2cEnd,
    sfx: [
      {at: stoopAt, name: "pen", vol: 0.5},
      {at: cue("S02", "broke") - s2cStart, name: "thud", vol: 0.5},
    ],
    el: (
      <>
        <ShortCamera
          src={raw("train/p131.jpg")}
          w={1706}
          h={2813}
          filter="sepia(.25) contrast(1.08)"
          keys={[
            {at: 0, rect: focusV(820, 1450, 1580)},
            {at: s2cEnd - s2cStart, rect: focusV(780, 1380, 1440)},
          ]}
        >
          {mStoop.rects.map((r, i) => (
            <Highlight key={i} rect={r} at={stoopAt + i * 0.25} dur={0.38} />
          ))}
        </ShortCamera>
        <ShortBadge text={`${TRAIN}, p. 131`} />
      </>
    ),
  });

  // S03: "Nobody went home."
  const s2dStart = s2cEnd;
  const s2dEnd = t("S04") - 0.14;
  s.push({
    from: s2dStart,
    to: s2dEnd,
    el: (
      <ShortVideo
        src={film1914}
        from={721.5}
        rate={0.9}
        dur={s2dEnd - s2dStart}
        scaleFrom={1.04}
        scaleTo={1.12}
        pos="50% 45%"
        filter="grayscale(1) contrast(1.16) brightness(0.95)"
        sourceTag={FILM_TAG}
      />
    ),
  });

  // S04: "Inside, he and his clerks were wading through cash up to their knees." -> C01 counting cash
  const s2eStart = s2dEnd;
  const s2eEnd = t("S05") - 0.12;
  s.push({
    from: s2eStart,
    to: s2eEnd,
    el: (
      <ShortVideo
        src={aiClip("C01")}
        from={0}
        rate={0.95}
        dur={s2eEnd - s2eStart}
        scaleFrom={1.0}
        scaleTo={1.07}
        aiLabel
      />
    ),
  });

  // --- Segment 3 (0:23–0:31): S05 ---
  // "10% a week is 520% a year. So the newspapers gave him a name. 520 Per Cent Miller."
  // Strict rule: C02 ONLY 0–2.5s! Scene dur ~3.65s * rate 0.65 = 2.37s source (< 2.5s), never reaches 2.5s or black.
  const s3aStart = s2eEnd;
  const s3aEnd = cue("S05", "So") - 0.14;
  const fiveAt = cue("S05", "five") - s3aStart;
  const yearAt3 = cue("S05", "year") - s3aStart;
  s.push({
    from: s3aStart,
    to: s3aEnd,
    sfx: [{at: fiveAt, name: "thud", vol: 0.45}],
    el: (
      <>
        <ShortVideo
          src={aiClip("C02")}
          from={0}
          rate={0.65}
          dur={s3aEnd - s3aStart}
          scaleFrom={1.0}
          scaleTo={1.06}
          aiLabel
        />
        <ShortBigCallout
          main="520%"
          at={fiveAt}
          sub2={{text: "A YEAR", at: yearAt3, accent: true}}
          y={270}
        />
      </>
    ),
  });

  const s3bStart = s3aEnd;
  const s3bEnd = cue("S05", "Five", 1) - 0.12;
  const mCol = mark("col_520");
  const newsAt = cue("S05", "newspapers") - s3bStart;
  s.push({
    from: s3bStart,
    to: s3bEnd,
    sfx: [{at: newsAt, name: "pen", vol: 0.45}],
    el: (
      <>
        <ShortCamera
          src={raw("news/pa-sn83032011-1899-11-30-p2.jpg")}
          w={4608}
          h={6732}
          filter="contrast(1.12)"
          keys={[
            {at: 0, rect: focusV(1240, 860, 880)},
            {at: s3bEnd - s3bStart, rect: focusV(1290, 820, 720)},
          ]}
        >
          <Box rect={padRect(mCol.box, 10)} at={newsAt} />
        </ShortCamera>
        <ShortBadge text={COL_TAG} />
      </>
    ),
  });

  const s3cStart = s3bEnd;
  const s3cEnd = t("S38") - 0.16;
  const mN520 = mark("n_520");
  const five2At = cue("S05", "Five", 1) - s3cStart;
  s.push({
    from: s3cStart,
    to: s3cEnd,
    el: (
      <>
        <ShortCamera
          src={raw("train/p127.jpg")}
          w={1706}
          h={2813}
          filter="sepia(.25) contrast(1.06)"
          keys={[
            {at: 0, rect: focusV(853, 1300, 1600)},
            {at: s3cEnd - s3cStart, rect: focusV(820, 1220, 1440)},
          ]}
        >
          {mN520.rects.map((r, i) => (
            <Highlight key={i} rect={r} at={five2At} dur={0.45} />
          ))}
        </ShortCamera>
        <ShortBigCallout main="520%" at={five2At} sub2={{text: "PER CENT MILLER", at: cue("S05", "Miller") - s3cStart, accent: true}} y={230} />
        <ShortBadge text={`${TRAIN}, p. 127`} />
      </>
    ),
  });

  // --- Segment 4 (4:08–4:21): S38 + S39 ---
  // S38: "And here is the strangest part. The crowd itself was the proof."
  const s4aStart = s3cEnd;
  const s4aEnd = cue("S38", "The", 1) - 0.12;
  s.push({
    from: s4aStart,
    to: s4aEnd,
    transition: "flash",
    el: (
      <ShortVideo
        src={film1914}
        from={760}
        rate={0.95}
        dur={s4aEnd - s4aStart}
        scaleFrom={1.04}
        scaleTo={1.12}
        pos="50% 45%"
        filter="grayscale(1) contrast(1.16) brightness(0.95)"
        sourceTag={FILM_TAG}
      />
    ),
  });

  const s4bStart = s4aEnd;
  const s4bEnd = t("S39") - 0.12;
  s.push({
    from: s4bStart,
    to: s4bEnd,
    el: (
      <>
        <ShortCamera
          src={raw("extra/p0-bank-run-poster.jpg")}
          w={2479}
          h={1829}
          filter="contrast(1.08)"
          keys={[
            {at: 0, rect: focusV(860, 915, 1020)},
            {at: s4bEnd - s4bStart, rect: focusV(1520, 915, 1020)},
          ]}
        />
        <ShortBadge text={BANKRUN_TAG} />
      </>
    ),
  });

  // S39a: "Nobody believed Miller because they had checked his books. There were no books."
  const s4cStart = s4bEnd;
  const s4cEnd = cue("S39", "They", 1) - 0.12;
  const booksAt = cue("S39", "books", 0) - s4cStart;
  const noAt = cue("S39", "no") - s4cStart;
  s.push({
    from: s4cStart,
    to: s4cEnd,
    sfx: [
      {at: booksAt, name: "pen", vol: 0.45},
      {at: noAt, name: "thud", vol: 0.55},
    ],
    el: (
      <>
        <ShortCamera
          src={raw("train/p130.jpg")}
          w={1706}
          h={2813}
          filter="sepia(.25) contrast(1.08)"
          keys={[
            {at: 0, rect: focusV(940, 1380, 1680)},
            {at: booksAt, rect: focusV(955, 1320, 1580)},
            {at: s4cEnd - s4cStart, rect: focusV(955, 1270, 1520)},
          ]}
        >
          <Box rect={[270, 800, 1370, 860]} at={booksAt} />
        </ShortCamera>
        <ShortStamp text="NO BOOKS" at={noAt} y={320} angle={-8} />
        <ShortBadge text={`${TRAIN}, p. 130 · Franklin Syndicate receipt`} />
      </>
    ),
  });

  // S39b: "They believed him because a line that long could not be wrong." -> C05 (later part)
  const s4dStart = s4cEnd;
  const s4dEnd = T1.speechEnd;
  s.push({
    from: s4dStart,
    to: s4dEnd,
    el: (
      <ShortVideo
        src={aiClip("C05")}
        from={2.4}
        rate={0.76}
        dur={s4dEnd - s4dStart}
        scaleFrom={1.04}
        scaleTo={1.12}
        aiLabel
      />
    ),
  });

  // --- Silent End Card (2.1s): "Who ended up with the money?" ---
  s.push({
    from: s4dEnd,
    to: T1.total,
    transition: "fade",
    el: (
      <ShortEndCard
        bgSrc={raw("train/p129.jpg")}
        bgTag={`${TRAIN}, p. 129`}
        headline="Who ended up with the money?"
        dur={T1.total - s4dEnd}
      />
    ),
  });

  return s;
};

// =========================================================================
// SHORT 2: "His lawyer told him to run. Then took the money." (~38.2s)
// =========================================================================
const buildShort2Scenes = (): ShortScene[] => {
  const {t, cue} = mkHelpers(T2);
  const s: ShortScene[] = [];

  // --- Segment 1 (6:54–7:01): S61("Billy...") + S62a("But first, the money.") ---
  // Opening text: "New York, 1899"
  // Stitched p136+p137 places "Billy..." at ~45% screen height with real continuation below (no blank bottom margin).
  const s1aEnd = cue("S61", "The") - 0.12;
  const mBilly = mark("r_billy");
  s.push({
    from: 0,
    to: s1aEnd,
    el: (
      <>
        <ShortCamera
          src={shortsImg("p136-137.jpg")}
          w={1706}
          h={5108}
          filter="sepia(.25) contrast(1.06)"
          keys={[
            {at: 0, rect: focusV(880, 2540, 1560)},
            {at: s1aEnd, rect: focusV(870, 2480, 1460)},
          ]}
        >
          {mBilly.rects.map((r, i) => (
            <Highlight key={i} rect={r} at={cue("S61", "Billy")} dur={0.45} />
          ))}
        </ShortCamera>
        <ShortDateTag text="New York, 1899" at={0.05} y={200} />
        <ShortBadge text={`${TRAIN}, pp. 136–137`} />
      </>
    ),
  });

  // "The best thing for you is to go to Canada." (continuous pan down stitched p136-137)
  const s1bStart = s1aEnd;
  const s1bEnd = t("S62") - 0.15;
  const bestAt = cue("S61", "best") - s1bStart;
  const canadaAt = cue("S61", "Canada") - s1bStart;
  s.push({
    from: s1bStart,
    to: s1bEnd,
    sfx: [{at: canadaAt, name: "pen", vol: 0.45}],
    el: (
      <>
        <ShortCamera
          src={shortsImg("p136-137.jpg")}
          w={1706}
          h={5108}
          filter="sepia(.25) contrast(1.06)"
          keys={[
            {at: 0, rect: focusV(880, 2660, 1520)},
            {at: s1bEnd - s1bStart, rect: focusV(880, 2620, 1440)},
          ]}
        >
          <Highlight rect={[741, 2540, 815, 75]} at={bestAt} dur={0.45} />
          <Highlight rect={[196, 2620, 410, 70]} at={canadaAt} dur={0.4} />
        </ShortCamera>
        <ShortBigCallout main="→ CANADA" at={canadaAt} y={320} />
        <ShortBadge text={`${TRAIN}, pp. 136–137`} />
      </>
    ),
  });

  // "But first, the money."
  const s1cStart = s1bEnd;
  const s1cEnd = cue("S62", "Ammon") - 0.12;
  const moneyAt = cue("S62", "money") - s1cStart;
  s.push({
    from: s1cStart,
    to: s1cEnd,
    transition: "flash",
    sfx: [{at: moneyAt, name: "thud", vol: 0.45}],
    el: (
      <>
        <ShortCamera
          src={raw("extra/p1-10dollar-1880-note.jpg")}
          w={3840}
          h={3241}
          filter="contrast(1.08)"
          keys={[
            {at: 0, rect: focusV(1480, 900, 960)},
            {at: s1cEnd - s1cStart, rect: focusV(2320, 900, 920)},
          ]}
        />
        <ShortBadge text={NOTE10_TAG} />
      </>
    ),
  });

  // --- Segment 2 (7:01–7:19): S62b + S63 + S64 ---
  // "Ammon explained that if it was all turned over to him,"
  const s2aStart = s1cEnd;
  const s2aEnd = cue("S62", "no") - 0.12;
  const mAmmon = mark("l_ammon");
  s.push({
    from: s2aStart,
    to: s2aEnd,
    el: (
      <>
        <ShortCamera
          src={raw("train/p125.jpg")}
          w={1706}
          h={2813}
          filter="sepia(.25) contrast(1.06)"
          keys={[
            {at: 0, rect: focusV(853, 1280, 1600)},
            {at: s2aEnd - s2aStart, rect: focusV(853, 1200, 1440)},
          ]}
        >
          {mAmmon.rects.map((r, i) => (
            <Highlight key={i} rect={r} at={cue("S62", "Ammon") - s2aStart + i * 0.25} dur={0.45} />
          ))}
        </ShortCamera>
        <ShortPersonTag title="Col. Robert A. Ammon" sub="Miller's lawyer · New York" at={cue("S62", "Ammon") - s2aStart} y={205} />
        <ShortBadge text={`${TRAIN}, p. 125`} />
      </>
    ),
  });

  // "no creditor would ever see it again." (stitched p137+p138 keeps text high with real continuation below)
  const s2bStart = s2aEnd;
  const s2bEnd = t("S63") - 0.12;
  const mCred = mark("r_creditors");
  const credAt = cue("S62", "creditor") - s2bStart;
  s.push({
    from: s2bStart,
    to: s2bEnd,
    el: (
      <>
        <ShortCamera
          src={shortsImg("p137-138.jpg")}
          w={1706}
          h={5108}
          filter="sepia(.25) contrast(1.06)"
          keys={[
            {at: 0, rect: focusV(810, 2660, 1500)},
            {at: s2bEnd - s2bStart, rect: focusV(810, 2620, 1420)},
          ]}
        >
          {mCred.rects.map((r, i) => (
            <Highlight key={i} rect={r} at={credAt + i * 0.25} dur={0.45} />
          ))}
        </ShortCamera>
        <ShortBadge text={`${TRAIN}, pp. 137–138`} />
      </>
    ),
  });

  // S63: "He did not mention that Miller wouldn't either."
  const s2cStart = s2bEnd;
  const s2cEnd = t("S64") - 0.22;
  const mNeither = mark("r_neither");
  const mentionAt = cue("S63", "mention") - s2cStart;
  s.push({
    from: s2cStart,
    to: s2cEnd,
    sfx: [{at: mentionAt, name: "pen", vol: 0.5}],
    el: (
      <>
        <ShortCamera
          src={shortsImg("p137-138.jpg")}
          w={1706}
          h={5108}
          filter="sepia(.25) contrast(1.08)"
          keys={[
            {at: 0, rect: focusV(785, 2780, 1480)},
            {at: s2cEnd - s2cStart, rect: focusV(785, 2740, 1420)},
          ]}
        >
          {mNeither.rects.map((r, i) => (
            <Highlight key={i} rect={r} at={mentionAt + i * 0.25} dur={0.38} />
          ))}
        </ShortCamera>
        <ShortBadge text={`${TRAIN}, pp. 137–138`} />
      </>
    ),
  });

  // S64a: "Cash, bank certificates, government bonds, railroad bonds." -> C01 counting cash + staged list on word cues
  const s2dStart = s2cEnd;
  const s2dEnd = cue("S64", "In") - 0.16;
  const cashAt = cue("S64", "Cash") - s2dStart;
  const bankAt = cue("S64", "bank") - s2dStart;
  const govAt = cue("S64", "government") - s2dStart;
  const railAt = cue("S64", "railroad") - s2dStart;
  s.push({
    from: s2dStart,
    to: s2dEnd,
    sfx: [
      {at: cashAt, name: "tick", vol: 0.45},
      {at: bankAt, name: "tick", vol: 0.45},
      {at: govAt, name: "tick", vol: 0.45},
      {at: railAt, name: "tick", vol: 0.45},
    ],
    el: (
      <>
        <ShortVideo
          src={aiClip("C01")}
          from={0}
          rate={0.95}
          dur={s2dEnd - s2dStart}
          scaleFrom={1.0}
          scaleTo={1.07}
          aiLabel
        />
        <ShortListOverlay
          y={230}
          items={[
            {text: "Cash", at: cashAt},
            {text: "Bank certificates", at: bankAt},
            {text: "Government bonds", at: govAt},
            {text: "Railroad bonds", at: railAt},
          ]}
        />
      </>
    ),
  });

  // S64b: "In all, about a quarter of a million dollars, moved into the lawyer's name." -> Ammon's real deposit slips (p137) + ≈ $250,000
  const s2eStart = s2dEnd;
  const s2eEnd = t("S73") - 0.16;
  const quarterAt = cue("S64", "quarter") - s2eStart;
  const lawyerAt = cue("S64", "lawyer's") - s2eStart;
  s.push({
    from: s2eStart,
    to: s2eEnd,
    sfx: [
      {at: quarterAt, name: "thud", vol: 0.5},
      {at: lawyerAt, name: "pen", vol: 0.5},
    ],
    el: (
      <>
        <ShortCamera
          src={raw("train/p137.jpg")}
          w={1706}
          h={2813}
          filter="sepia(.25) contrast(1.08)"
          keys={[
            {at: 0, rect: focusV(850, 1280, 1580)},
            {at: s2eEnd - s2eStart, rect: focusV(850, 1340, 1480)},
          ]}
        >
          <Box rect={[300, 1420, 1100, 330]} at={lawyerAt} />
        </ShortCamera>
        <ShortBigCallout
          main="≈ $250,000"
          at={quarterAt}
          sub2={{text: "IN THE LAWYER'S NAME", at: lawyerAt, accent: true}}
          y={220}
        />
        <ShortBadge text={`${TRAIN}, p. 137 · Ammon's deposit slips`} />
      </>
    ),
  });

  // --- Segment 3 (8:20–8:27): S73 ---
  // "Ammon had the money. And the only man who could prove the money was stolen was in Canada, in the custody of Ammon's own man."
  const s3aStart = s2eEnd;
  const s3aEnd = cue("S73", "was", 1) - 0.12;
  const mTainted = mark("k_tainted");
  const taintedRects: Rect[] = [mTainted.rects[0], [188, 1750, 1360, 77]];
  const proveAt = cue("S73", "prove") - s3aStart;
  s.push({
    from: s3aStart,
    to: s3aEnd,
    sfx: [{at: proveAt, name: "pen", vol: 0.45}],
    el: (
      <>
        <ShortCamera
          src={shortsImg("p140-141.jpg")}
          w={1706}
          h={5108}
          filter="sepia(.25) contrast(1.06)"
          keys={[
            {at: 0, rect: focusV(870, 2120, 1560)},
            {at: s3aEnd - s3aStart, rect: focusV(870, 2060, 1460)},
          ]}
        >
          {taintedRects.map((r, i) => (
            <Highlight key={i} rect={r} at={proveAt + i * 0.22} dur={0.38} />
          ))}
        </ShortCamera>
        <ShortBadge text={`${TRAIN}, pp. 140–141`} />
      </>
    ),
  });

  const s3bStart = s3aEnd;
  const s3bEnd = t("S97") - 0.16;
  const mCustody = mark("k_custody");
  const canAt3 = cue("S73", "Canada") - s3bStart;
  const custAt = cue("S73", "custody") - s3bStart;
  s.push({
    from: s3bStart,
    to: s3bEnd,
    sfx: [{at: custAt, name: "pen", vol: 0.5}],
    el: (
      <>
        <ShortCamera
          src={shortsImg("p140-141.jpg")}
          w={1706}
          h={5108}
          filter="sepia(.25) contrast(1.08)"
          keys={[
            {at: 0, rect: focusV(870, 2240, 1540)},
            {at: s3bEnd - s3bStart, rect: focusV(870, 2200, 1440)},
          ]}
        >
          {mCustody.rects.map((r, i) => (
            <Highlight key={i} rect={r} at={custAt + i * 0.25} dur={0.4} />
          ))}
        </ShortCamera>
        <ShortDateTag text="In Canada · Ammon's custody" at={canAt3} y={205} fontSize={34} />
        <ShortBadge text={`${TRAIN}, pp. 140–141`} />
      </>
    ),
  });

  // --- Segment 4 (11:04–11:07): S97 ---
  // "The clerk at the desk, or the lawyer behind him?" -> B04 (16:9, center crop)
  const s4Start = s3bEnd;
  const s4End = T2.speechEnd;
  s.push({
    from: s4Start,
    to: s4End,
    transition: "flash",
    el: (
      <ShortVideo
        src={aiClip("B04")}
        from={0}
        rate={1.0}
        dur={s4End - s4Start}
        scaleFrom={1.0}
        scaleTo={1.08}
        pos="50% 50%"
        aiLabel
      />
    ),
  });

  // --- Silent End Card (2.2s): "Full story on the channel" ---
  s.push({
    from: s4End,
    to: T2.total,
    transition: "fade",
    el: (
      <ShortEndCard
        bgSrc={raw("train/p125.jpg")}
        bgTag={`${TRAIN}, p. 125`}
        headline="Full story on the channel"
        dur={T2.total - s4End}
      />
    ),
  });

  return s;
};

const S1_SCENES = buildShort1Scenes();
const S2_SCENES = buildShort2Scenes();

export const EnEp01Short1: React.FC = () => (
  <AbsoluteFill>
    <ShortTrack
      scenes={S1_SCENES}
      narration={staticFile("en-ep01/shorts/ep01-s1-vo.wav")}
      lines={T1.lines}
    />
  </AbsoluteFill>
);

export const EnEp01Short2: React.FC = () => (
  <AbsoluteFill>
    <ShortTrack
      scenes={S2_SCENES}
      narration={staticFile("en-ep01/shorts/ep01-s2-vo.wav")}
      lines={T2.lines}
    />
  </AbsoluteFill>
);
