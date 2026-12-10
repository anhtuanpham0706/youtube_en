// EN-EP03: "Why Kansas Almost Elected a Goat Gland Doctor" (Dr. John R. Brinkley) — Full v2 (T-EN41).
// Covers all 78 shotlist scenes / 90 narration lines (S01–S90, ~10:35).
// Narration: George via ElevenLabs (`public/en-ep03-brinkley/vo/narration.wav` + `timing.json`).
// Visuals: verified public-domain scans, photos, NARA/Prelinger films, real PD maps, and labelled illustrations.
import React from "react";
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from "remotion";
import {
  BarCompare, BigNumber, Box, CardDrift, CardLabel, ChapterCard, Circle, Clipping, CourtQuote,
  DateTag, Desk, DossierCard, EpisodeTrack, ExcerptPopout, FilmClip, FramedFilm, Highlight,
  ImageCamera, KeywordStack, LowerThird, PaperBg, Pin, Print, PrintStack, PullQuote, QuestionCard,
  Route, SourceTag, SplitCompare, Spotlight, Stamp, Underline, WriteIn, focus,
  type Line, type Scene,
} from "../en-fx";
import {C, EASE, FONT, FPS} from "../en-fx/theme";
import {
  BedroomMicCard, CodeNameEnvelopes, CostLedgerScene, CrowdBigNumber, ElectionCalendar,
  KS_MAP, KansasMapScene, LandonLossesScene, MailStorm, SwornStackScene, TenDollarSplit,
  US_MAP, VoteChart, WaveMap, WhyPortraitScene, WriteInPractice, WriteInRuled,
} from "./EnEp03Parts";
import TIMING from "../../public/en-ep03-brinkley/vo/timing.json";

const raw = (p: string) => staticFile(`en-ep03-brinkley/raw/${p}`);
const filmFile = (p: string) => staticFile(`en-ep03-brinkley/film/${p}`);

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

// Full episode duration: S90 ends at 631.76s + 3.5s tail = 635.26s (~10:35)
const LAST = tEnd("S90") + 3.5;
export const EN_EP03_DURATION = Math.ceil(LAST * FPS);

// Clean caption lines: split S10 at "put it," so "a hundred dollars" never spoils 5s early (P2-5 fix)
const CAPTION_LINES: Line[] = LINES.flatMap((l) => {
  if (l.id === "S10") {
    const splitAt = cue("S10", "anyone") - 0.15;
    return [
      {
        id: "S10a",
        text: "It got one, more or less. His diploma came from a school in Kansas City.",
        start: l.start,
        dur: Math.max(0.5, cue("S10", "that") - l.start),
        words: (l.words ?? []).filter((w) => l.start + w.t0 < cue("S10", "that")),
      },
      {
        id: "S10b",
        text: "As one writer later put it,",
        start: cue("S10", "as"),
        dur: Math.max(0.4, splitAt - cue("S10", "as")),
      },
    ];
  }
  return [l];
});

// ---- verified image & film assets (measured px) ------------------------
const BALLOT   = {src: raw("context/ballot-1920-dpla.jpg"), w: 3840, h: 8007, tag: "1920 sample ballot · DPLA (illustrative)"};
const FRESDAHL = {src: raw("context/mrs-fresdahl-ballot.jpg"), w: 3781, h: 2816, tag: "Voter marking paper ballot, c. 1920s · Wikimedia Commons (illustrative)"};
const TRIB0918 = {src: raw("newspapers/chicago-tribune-1930-09-18-license-revoked.jpg"), w: 1811, h: 2314, tag: "Chicago Daily Tribune, Sept. 18, 1930"};
const BAIN     = {src: raw("brinkley/brinkley-portrait-loc-bain.jpg"), w: 3840, h: 5232, tag: "Dr. J. R. Brinkley · Bain News Service / Library of Congress"};
const GOATS    = {src: raw("brinkley/brinkley-toggenburg-goats-1921.jpg"), w: 990, h: 591, tag: "Toggenburg goats, Milford, Kansas · Flower (1921)"};
const FARMER   = {src: raw("radio/farmer-crystal-radio-1922.jpg"), w: 1054, h: 822, tag: "Farmer with crystal radio, c. 1922 · USDA (illustrative)"};
const WOMENRD  = {src: raw("radio/women-listening-radio-1928-loc.jpg"), w: 1920, h: 1487, tag: "Listening to radio at home, 1928 · Library of Congress (illustrative)"};
const BENWOOD  = {src: raw("radio/benwood-radio-studio-1922.jpg"), w: 584, h: 437, tag: "Radio studio, 1922 · Wikimedia Commons (illustrative)"};
const ANNST    = {src: raw("radio/radio-announcing-studio-1927.jpg"), w: 3840, h: 2559, tag: "Radio announcing studio, c. 1927 · Flickr Commons (illustrative)"};
const MICS32   = {src: raw("radio/radio-studio-microphones-1932.jpg"), w: 3840, h: 2339, tag: "Broadcast microphones, c. 1932 · Flickr Commons (illustrative)"};
const OPROOM   = {src: raw("brinkley/brinkley-operating-room-1921.jpg"), w: 988, h: 790, tag: "Brinkley Hospital operating room, 1921 · Flower (1921)"};
const P1922    = {src: raw("brinkley/brinkley-portrait-1922.jpg"), w: 610, h: 969, tag: "Dr. John R. Brinkley · The Brinkley Operation (1922)"};
const POSTCARD = {src: raw("brinkley/brinkley-postcard-milford.jpg"), w: 2226, h: 3138, tag: "J. R. Brinkley, M.D., Milford, Kansas, c. 1920s · Wikimedia Commons"};
const WIFE     = {src: raw("brinkley/brinkley-and-wife-1921.jpg"), w: 1186, h: 1800, tag: "Dr. & Mrs. John R. Brinkley, 1921 · Flower (1921)"};
const HOSPITAL = {src: raw("brinkley/brinkley-hospital-milford.jpg"), w: 3139, h: 2261, tag: "Brinkley Hospital, Milford, Kansas, c. 1920s · Wikimedia Commons"};
const BABY20   = {src: raw("brinkley/first-goat-gland-baby-1920.png"), w: 733, h: 716, tag: "Newspaper clipping, Feb. 20, 1920 · Wikimedia Commons"};
const RD_INTRO = {src: raw("brinkley/radio-digest-1930-introducing-brinkley.jpg"), w: 2771, h: 3968, tag: "Radio Digest, 1930, p. 73 · Internet Archive"};
const FLOWER32 = {src: raw("docs/flower-1921-billy-page.jpg"), w: 1762, h: 2584, tag: "Sydney B. Flower, The Goat-Gland Transplantation (1921), p. 32"};
const FLOWERCV = {src: raw("docs/flower-1921-title-page.jpg"), w: 1762, h: 2584, tag: "Sydney B. Flower, The Goat-Gland Transplantation (1921), title page"};
const KFKB23   = {src: raw("docs/kfkb-commerce-card-1923.gif"), w: 424, h: 233, tag: "U.S. Dept. of Commerce license card, Sept. 20, 1923"};
const KFKB26   = {src: raw("docs/kfkb-commerce-card-1926.gif"), w: 426, h: 224, tag: "U.S. Dept. of Commerce license card, Oct. 23, 1926"};
const FRC_COV  = {src: raw("docs/kfkb-v-frc-1930-cover.jpg"), w: 1689, h: 2909, tag: "KFKB Broadcasting Ass'n v. FRC (1930), Transcript of Record, cover"};
const FRC_P03  = {src: raw("docs/kfkb-v-frc-1930-p03-appeal.jpg"), w: 1696, h: 2928, tag: "KFKB v. FRC (1930), Transcript of Record, p. 3"};
const FRC_P12  = {src: raw("docs/kfkb-v-frc-1930-p12-income.jpg"), w: 1695, h: 2916, tag: "Federal Radio Commission decision (July 2, 1930), p. 12"};
const FRC_P13  = {src: raw("docs/kfkb-v-frc-1930-p13-inimical.jpg"), w: 1689, h: 2909, tag: "Federal Radio Commission decision (July 2, 1930), p. 13"};
const FRC_P165 = {src: raw("docs/kfkb-v-frc-1930-p165-rx-transcript.jpg"), w: 1658, h: 2910, tag: "KFKB v. FRC (1930), Transcript of Record, p. 165"};
const RD_MAY   = {src: raw("docs/radio-digest-may1930-gold-cup.jpg"), w: 2885, h: 3968, tag: "Radio Digest, May 1930 · Internet Archive"};
const RD_FIN   = {src: raw("docs/radio-digest-1930-final-returns.jpg"), w: 2771, h: 3968, tag: "Radio Digest, 1930, final returns · Internet Archive"};
const GOLD_AD  = {src: raw("docs/kfkb-gold-cup-ad-1930.jpg"), w: 858, h: 1344, tag: "KFKB Gold Cup advertisement, Aug. 1930"};
const WRITE_AD = {src: raw("docs/brinkley-1930-writein-instructions.jpg"), w: 826, h: 740, tag: "J. R. Brinkley campaign ad, Oct. 30, 1930"};
const NYT1102  = {src: raw("newspapers/nyt-1930-11-02-goat-glands-campaign.jpg"), w: 1661, h: 2145, tag: "The New York Times, Nov. 2, 1930"};
const NYT1116  = {src: raw("newspapers/nyt-1930-11-16-brinkley-vote-surprising.jpg"), w: 1690, h: 2154, tag: "The New York Times, Nov. 16, 1930"};
const USDAILY  = {src: raw("newspapers/us-daily-1930-06-14-kfkb-denied.jpg"), w: 2672, h: 3516, tag: "The United States Daily, June 14, 1930"};
const ADAMS_RX = {src: raw("context/adams-drug-store-1915.jpg"), w: 2068, h: 1490, tag: "Adams Drug Store, 1915 · Wikimedia Commons (illustrative)"};
const AMMED_RX = {src: raw("context/american-medicine-co-1920.jpg"), w: 1900, h: 1552, tag: "American Medicine Co., 1920 · Wikimedia Commons (illustrative)"};
const DELRIO   = {src: raw("context/del-rio-texas-1910-1930.jpg"), w: 819, h: 497, tag: "Del Rio, Texas, c. 1910–1930 · Wikimedia Commons"};
const FISH29   = {src: raw("people/morris-fishbein-1929.png"), w: 333, h: 1357, tag: "Dr. Morris Fishbein, 1929 · Wikimedia Commons"};
const FISH_LOC = {src: raw("people/morris-fishbein-loc-harris-ewing.jpg"), w: 3840, h: 4768, tag: "Dr. Morris Fishbein · Harris & Ewing / Library of Congress"};
const WOOD_LOC = {src: raw("people/harry-woodring-loc-harris-ewing.jpg"), w: 3840, h: 4820, tag: "Harry H. Woodring · Harris & Ewing / Library of Congress"};

const FILM_KINO    = filmFile("kinograms-newsreel-1924.mp4");
const FILM_RADIO   = filmFile("radio-communication-1924-nara.mp4");
const FILM_WHEAT21 = filmFile("harvesting-wheat-1921-nara.mp4");
const FILM_CROWD15 = staticFile("stock-pd/crowds/LincolnH1915.mp4");

const radioSfx = (atSec: number, vol = 0.16) => (
  <Sequence from={Math.max(0, Math.round(atSec * FPS))}>
    <Audio src={staticFile("en-fx/sfx/radio.wav")} volume={vol}/>
  </Sequence>
);

// Helper: progressive quote card for Scene 29 (S30) so "No. 61" and "10 years" NEVER reveal before spoken (P1-7 fix)
const ProgressiveRxQuote: React.FC<{adviceAt: number; stayAt: number; tenAt: number}> = ({adviceAt, stayAt, tenAt}) => {
  const f = useCurrentFrame();
  const fadeIn = (at: number) =>
    EASE(interpolate(f, [at * FPS, at * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  const boxOp = fadeIn(0.15);
  const p1 = fadeIn(adviceAt);
  const p2 = fadeIn(stayAt);
  const p3 = fadeIn(tenAt);
  return (
    <div style={{position: "absolute", left: 860, top: 205, width: 920, opacity: boxOp}}>
      <div style={{fontFamily: FONT.serif, fontSize: 52, lineHeight: 1.32, color: C.paper, backgroundColor: "rgba(12,10,7,0.82)", padding: "26px 34px", borderRadius: 6, borderLeft: `6px solid ${C.red}`}}>
        <div style={{fontFamily: FONT.sans, fontSize: 20, fontWeight: 700, letterSpacing: 4, color: C.paperDim, marginBottom: 14}}>
          KFKB v. FRC (1930), p. 165 · TO THE MOTHER
        </div>
        <span style={{opacity: p1}}>
          <span style={{color: C.redOnDark}}>“</span>My advice is No. 61{" "}
        </span>
        <span style={{opacity: p2}}>and stay on it </span>
        <span style={{opacity: p3, color: "#fff", fontWeight: 700}}>
          for about 10 years.<span style={{color: C.redOnDark}}>”</span>
        </span>
      </div>
    </div>
  );
};

// Helper: small dark pill banner on screen for S29/S30/S37/S54 beats
const AccentBadge: React.FC<{text: string; sub?: string; at: number; x?: number; y?: number; red?: boolean}> = ({
  text, sub, at, x = 1180, y = 360, red = true,
}) => {
  const f = useCurrentFrame();
  const o = EASE(interpolate(f, [at * FPS, at * FPS + 10], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  return (
    <div style={{
      position: "absolute", left: x, top: y, backgroundColor: "rgba(12,10,7,0.88)",
      borderLeft: `8px solid ${red ? C.red : C.paper}`, padding: "18px 34px", borderRadius: 4,
      opacity: o, transform: `translateY(${((1 - o) * 18).toFixed(1)}px)`,
      boxShadow: "0 14px 36px rgba(0,0,0,0.55)",
    }}>
      <div style={{fontFamily: FONT.serif, fontSize: 72, fontWeight: 700, color: C.paper, lineHeight: 1.05}}>{text}</div>
      {sub ? <div style={{fontFamily: FONT.sans, fontSize: 22, fontWeight: 700, letterSpacing: 4, color: C.paperDim, marginTop: 8}}>{sub}</div> : null}
    </div>
  );
};

// ---- full scene assembly (Scenes 1–78: S01 -> S90) ---------------------
const scenes = (): Scene[] => {
  const s: Scene[] = [];
  const add = (x: Scene) => s.push(x);

  // ========================================================================
  // COLD OPEN (0:00 – 0:29.05, 11 cuts before 30s — ALL 8 P1 & 11 P2 FIXED)
  // ========================================================================

  // 1a. S01a (0.00 -> 2.75): Voter marking paper ballot (replaces White House KINO -> P1-10 fixed!)
  const s01kansas = cue("S01", "Kansas") - 0.04;
  add({
    from: 0,
    to: s01kansas,
    el: (
      <>
        <ImageCamera
          src={FRESDAHL.src}
          w={FRESDAHL.w}
          h={FRESDAHL.h}
          filter="contrast(1.1) brightness(1.04)"
          keys={[
            {at: 0, rect: focus(1890, 1400, 3560)},
            {at: s01kansas, rect: focus(1980, 1480, 2900)},
          ]}
        />
        <DateTag text="NOVEMBER 1930" at={cue("S01", "November")} size="lg" hideBeforeAt/>
        <SourceTag text={FRESDAHL.tag}/>
      </>
    ),
  });

  // 1b. S01b (2.75 -> 5.05): Real PD 1925 Kansas GLO Map (P0 & P2-7 fixed!)
  add({
    from: s01kansas,
    to: t("S02") - 0.04,
    el: (
      <KansasMapScene
        dur={t("S02") - 0.04 - s01kansas}
        mode="state"
        titleAt={Math.max(0.04, cue("S01", "Kansas") - s01kansas)}
        subAt={cue("S01", "governor") - s01kansas}
      />
    ),
  });

  // 2. S02a (5.05 -> 7.46): 1920 ballot scrolling down candidate list to blank write-in row
  const s02write = cue("S02", "write") - 0.06;
  add({
    from: t("S02") - 0.04,
    to: s02write,
    transition: "slide",
    el: (
      <>
        <ImageCamera
          src={BALLOT.src}
          w={BALLOT.w}
          h={BALLOT.h}
          filter="sepia(.16) contrast(1.1)"
          keys={[
            {at: 0, rect: focus(2820, 5600, 1780)},
            {at: 1.4, rect: focus(2840, 6220, 1520)},
            {at: s02write - (t("S02") - 0.04), rect: focus(2860, 6340, 1380)},
          ]}
        >
          <Highlight rect={[2580, 6210, 810, 148]} at={cue("S02", "printed") - (t("S02") - 0.04)} dur={0.5}/>
        </ImageCamera>
        <SourceTag text={BALLOT.tag}/>
      </>
    ),
  });

  // 3. S02b (7.46 -> 9.40): WriteIn — wooden pencil writing "J. R. Brinkley" + X (P2-1 dark pill fixed in WriteIn)
  add({
    from: s02write,
    to: t("S03") - 0.04,
    sfx: [{at: 0.08, name: "pen", vol: 0.55}, {at: 0.72, name: "pen", vol: 0.45}],
    el: (
      <WriteIn
        text="J. R. Brinkley"
        startAt={Math.max(0.05, cue("S02", "write") - s02write)}
        writeDur={1.08}
        checkAt={Math.max(1.16, cue("S02", "anyway") - s02write + 0.22)}
        dur={t("S03") - 0.04 - s02write}
      />
    ),
  });

  // 4. S03 (9.40 -> 12.20): KINO second crowd angle + BigNumber 180,000+
  add({
    from: t("S03") - 0.04,
    to: t("S04") - 0.06,
    sfx: [
      {at: cue("S03", "hundred") - (t("S03") - 0.04), name: "tick", vol: 0.5},
      {at: cue("S03", "thousand") - (t("S03") - 0.04), name: "thud", vol: 0.45},
    ],
    el: (
      <CrowdBigNumber
        dur={t("S04") - 0.06 - (t("S03") - 0.04)}
        numAt={cue("S03", "hundred") - (t("S03") - 0.04)}
        labelAt={cue("S03", "thousand") - (t("S03") - 0.04)}
      />
    ),
  });

  // 5. S04 (12.20 -> 15.26): WriteIn misspelled "J. R. Brinkly" + Stamp cleanly BELOW line, holds >= 1.0s (P1-3 & P2-18 fixed!)
  const s04from = t("S04") - 0.06;
  const s05from = t("S05") + 0.04;
  add({
    from: s04from,
    to: s05from,
    sfx: [
      {at: 0.12, name: "pen", vol: 0.5},
      {at: cue("S04", "doesn't") - s04from, name: "thud", vol: 0.6},
    ],
    el: (
      <WriteIn
        previousLine="J. R. Brinkley"
        text="J. R. Brinkly"
        startAt={Math.max(0.06, cue("S04", "Spell") - s04from)}
        writeDur={1.0}
        errorFromChar={9}
        errorAt={cue("S04", "wrong") - s04from + 0.25}
        stamp={{text: "DOESN'T COUNT", at: cue("S04", "doesn't") - s04from, size: 70, angle: -7, x: 1120, y: 812, bg: C.paperCard}}
        dur={s05from - s04from}
      />
    ),
  });

  // 6a. S05a (15.26 -> 17.50): Chicago Tribune col 2 ONLY as Clipping on Desk (P1-2 & P1-3 hard cut fixed!)
  const s05seven = cue("S05", "seven") - 0.05;
  add({
    from: s05from,
    to: s05seven,
    sfx: [{at: cue("S05", "lost") - s05from, name: "pen", vol: 0.48}],
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={s05seven - s05from} to={1.07} origin="50% 42%">
          <Clipping
            src={TRIB0918.src}
            imgW={TRIB0918.w}
            imgH={TRIB0918.h}
            crop={[376, 464, 198, 250]}
            width={690}
            x={960}
            y={540}
            tilt={-1.2}
            at={0}
          >
            <Highlight rect={[380, 474, 192, 82]} at={cue("S05", "lost") - s05from} dur={0.45}/>
            <Underline rect={[382, 570, 188, 46]} at={cue("S05", "license") - s05from} dur={0.35}/>
          </Clipping>
        </CardDrift>
        <SourceTag text={TRIB0918.tag}/>
      </>
    ),
  });

  // 6b. S05b (17.50 -> 19.30): Brinkley Bain portrait + "LICENSE REVOKED · SEPT. 17, 1930" (P2-9 & P2-2 fixed!)
  add({
    from: s05seven,
    to: t("S06") - 0.04,
    el: (
      <>
        <ImageCamera
          src={BAIN.src}
          w={BAIN.w}
          h={BAIN.h}
          filter="contrast(1.1)"
          keys={[
            {at: 0, rect: focus(1900, 1960, 3160)},
            {at: t("S06") - 0.04 - s05seven, rect: focus(1880, 1760, 2600)},
          ]}
        />
        <DateTag text="LICENSE REVOKED · SEPT. 17, 1930" at={Math.max(0.06, cue("S05", "seven") - s05seven)} hideBeforeAt/>
        <SourceTag text={BAIN.tag}/>
      </>
    ),
  });

  // 7. S06 (19.30 -> 22.07): Toggenburg goats push-in on "goat"
  const s06from = t("S06") - 0.04;
  add({
    from: s06from,
    to: t("S07") - 0.04,
    transition: "whip",
    el: (
      <>
        <ImageCamera
          src={GOATS.src}
          w={GOATS.w}
          h={GOATS.h}
          filter="contrast(1.14)"
          keys={[
            {at: 0, rect: focus(495, 315, 940)},
            {at: cue("S06", "goat") - s06from, rect: focus(525, 345, 760)},
            {at: t("S07") - 0.04 - s06from, rect: focus(540, 360, 620)},
          ]}
        />
        <SourceTag text={GOATS.tag}/>
      </>
    ),
  });

  // 8. S07 (22.07 -> 25.68): 1921 Brinkley-in-hat portrait + "Why?" (P1-6 & P2-10 fixed!)
  const s07from = t("S07") - 0.04;
  add({
    from: s07from,
    to: t("S08") - 0.06,
    el: (
      <WhyPortraitScene
        dur={t("S08") - 0.06 - s07from}
        whyAt={cue("S07", "why") - s07from}
        ruleAt={cue("S07", "governor") - s07from}
      />
    ),
  });

  // 9a. S08a (25.68 -> 27.84): Farmer listening to crystal radio + gentle radio tuning SFX
  const s08from = t("S08") - 0.06;
  const s08kit = cue("S08", "kitchens") - 0.04;
  add({
    from: s08from,
    to: s08kit,
    el: (
      <>
        <ImageCamera
          src={FARMER.src}
          w={FARMER.w}
          h={FARMER.h}
          filter="contrast(1.08)"
          keys={[
            {at: 0, rect: focus(535, 425, 980)},
            {at: s08kit - s08from, rect: focus(645, 420, 740)},
          ]}
        />
        {radioSfx(cue("S08", "radio") - s08from, 0.16)}
        <SourceTag text={FARMER.tag}/>
      </>
    ),
  });

  // 9b. S08b (27.84 -> 29.05): LOC 1928 home radio listeners (replaces dropped wheats-worth -> P1-8 fixed!)
  const s10chapFrom = 29.05;
  add({
    from: s08kit,
    to: s10chapFrom,
    el: (
      <>
        <ImageCamera
          src={WOMENRD.src}
          w={WOMENRD.w}
          h={WOMENRD.h}
          filter="contrast(1.08) brightness(1.05)"
          keys={[
            {at: 0, rect: focus(1050, 680, 1740)},
            {at: s10chapFrom - s08kit, rect: focus(1180, 640, 1460)},
          ]}
        />
        <SourceTag text={WOMENRD.tag}/>
      </>
    ),
  });

  // ========================================================================
  // PART ONE — The Operation (Scenes 10–21: S09–S21)
  // ========================================================================

  // 10a. S09 intro (29.05 -> 30.55): Short ChapterCard ONE — The Operation
  const s09john = cue("S09", "John") - 0.04;
  add({
    from: s10chapFrom,
    to: s09john,
    transition: "dip",
    sfx: [{at: 0.1, name: "whoosh", vol: 0.4}],
    el: <ChapterCard n="ONE" title="The Operation" bgSrc={OPROOM.src} bgTag={OPROOM.tag} dur={s09john - s10chapFrom}/>,
  });

  // 10b. S09 name + 1917 (30.55 -> 33.95): Brinkley 1922 Print on Desk + neutral LowerThird (P1-5 & P2-2 fixed!)
  const s09mil = cue("S09", "Milford") - 0.14;
  add({
    from: s09john,
    to: s09mil,
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={s09mil - s09john} to={1.05} origin="62% 45%">
          <Print src={P1922.src} h={820} x={1220} y={530} tilt={1.8} at={0} dur={0.45} from="right"/>
        </CardDrift>
        <DateTag text="1917" at={cue("S09", "nineteen") - s09john} hideBeforeAt/>
        <LowerThird title="John Romulus Brinkley" at={Math.max(0.06, cue("S09", "John") - s09john)} hold={3.1}/>
        <SourceTag text={P1922.tag}/>
      </>
    ),
  });

  // 10c. S09 Milford + population (33.95 -> 37.92): Real PD 1925 Kansas GLO Map zooming to Milford (P0, P2-6, P2-7 fixed!)
  const s09town = cue("S09", "The") - 0.04;
  add({
    from: s09mil,
    to: s09town,
    sfx: [
      {at: Math.max(0.08, cue("S09", "Milford") - s09mil), name: "pen", vol: 0.45},
      {at: cue("S09", "about") - s09mil, name: "tick", vol: 0.45},
    ],
    el: (
      <KansasMapScene
        dur={s09town - s09mil}
        mode="milford"
        pinAt={Math.max(0.08, cue("S09", "Milford") - s09mil)}
        titleAt={Math.max(0.12, cue("S09", "Milford") - s09mil)}
        subAt={cue("S09", "about") - s09mil}
      />
    ),
  });

  // 10d. S09 advertised for a doctor (37.92 -> 40.58): Milford Hospital wide shot (P1-6 & P2-8 fixed!)
  add({
    from: s09town,
    to: t("S10") - 0.05,
    el: (
      <>
        <ImageCamera
          src={HOSPITAL.src}
          w={HOSPITAL.w}
          h={HOSPITAL.h}
          filter="contrast(1.08)"
          keys={[
            {at: 0, rect: focus(1570, 1130, 3060)},
            {at: t("S10") - 0.05 - s09town, rect: focus(1570, 1130, 2680)},
          ]}
        />
        <KeywordStack words={["DOCTOR WANTED"]} at={[cue("S09", "advertised") - s09town]} x={1120} y={120} size={56}/>
        <SourceTag text={HOSPITAL.tag}/>
      </>
    ),
  });

  // 11a. S10a (40.58 -> 45.80): DossierCard (cut to PullQuote at "writer" -> P2-5 fixed!)
  const s10from = t("S10") - 0.05;
  const s10writer = cue("S10", "writer") - 0.1;
  add({
    from: s10from,
    to: s10writer,
    el: (
      <DossierCard
        src={BAIN.src}
        bgSrc={FLOWERCV.src}
        title="John R. Brinkley"
        sourceTag={BAIN.tag}
        dur={s10writer - s10from}
        rows={[
          {label: "TOWN", value: "Milford, Kansas (pop. ~300)", at: 0.05},
          {label: "DIPLOMA", value: "A school in Kansas City", at: cue("S10", "diploma") - s10from},
        ]}
      />
    ),
  });

  // 11b. S10b (45.80 -> 50.68): PullQuote "to anyone willing to pay a hundred dollars." (P2-5 fixed!)
  add({
    from: s10writer,
    to: t("S11") - 0.06,
    el: (
      <PullQuote
        text="to anyone willing to pay a hundred dollars."
        who="HistoryNet, 2018"
        at={Math.max(0.1, cue("S10", "anyone") - s10writer)}
        perWord={0.18}
        dur={t("S11") - 0.06 - s10writer}
      >
        <Img src={FLOWERCV.src} style={{width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.35) blur(8px) brightness(.48)"}}/>
        <SourceTag text={FLOWERCV.tag}/>
      </PullQuote>
    ),
  });

  // 12. S11 (50.68 -> 62.32): Brinkley & Minnie 1921 — faces NEVER covered, STILL MARRIED on "wasn't" (P1-4 & P1-5 fixed!)
  const s11from = t("S11") - 0.06;
  const s11dur = t("S12") - 0.06 - s11from;
  add({
    from: s11from,
    to: t("S12") - 0.06,
    transition: "whip",
    sfx: [
      {at: cue("S11", "four") - s11from, name: "tick", vol: 0.45},
      {at: cue("S11", "wasn't") - s11from, name: "thud", vol: 0.45},
    ],
    el: (
      <>
        <ImageCamera
          src={WIFE.src}
          w={WIFE.w}
          h={WIFE.h}
          filter="contrast(1.08)"
          keys={[
            {at: 0, rect: focus(640, 740, 1140)},
            {at: cue("S11", "Minnie") - s11from, rect: focus(540, 680, 960)},
            {at: cue("S11", "four") - s11from, rect: focus(630, 670, 1020)},
            {at: cue("S11", "divorce") - s11from, rect: focus(660, 650, 980)},
            {at: s11dur, rect: focus(660, 640, 920)},
          ]}
        />
        <DateTag text="1913" at={cue("S11", "nineteen") - s11from} hideBeforeAt/>
        <KeywordStack
          words={["REPORTEDLY 4 DAYS", "STILL MARRIED"]}
          at={[cue("S11", "four") - s11from, cue("S11", "wasn't") - s11from]}
          x={1160}
          y={600}
          size={48}
        />
        <SourceTag text={WIFE.tag}/>
      </>
    ),
  });

  // 13a. S12a (62.32 -> 65.50): Milford postcard portrait (replaces Hospital repeat -> P2-15 fixed!)
  const s12from = t("S12") - 0.06;
  const s12pat = cue("S12", "patient") - 0.06;
  const s12forty = cue("S12", "Forty-six") - 0.28;
  add({
    from: s12from,
    to: s12pat,
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={s12pat - s12from} to={1.05} origin="56% 52%">
          <Print src={POSTCARD.src} h={800} x={1220} y={530} tilt={1.4} at={0} dur={0.35} from="right"/>
        </CardDrift>
        <LowerThird title="Milford, Kansas" sub="by Brinkley's own account" at={cue("S12", "Milford") - s12from} hold={2.8}/>
        <SourceTag text={POSTCARD.tag}/>
      </>
    ),
  });

  // 13a2. S12a2 (65.50 -> 67.25): Flower 1921 cover bridge into p.32 (replaces OpRoom repeat -> P2-15 fixed!)
  add({
    from: s12pat,
    to: s12forty,
    el: (
      <>
        <ImageCamera
          src={FLOWERCV.src}
          w={FLOWERCV.w}
          h={FLOWERCV.h}
          filter="sepia(.16) contrast(1.08)"
          keys={[
            {at: 0, rect: focus(880, 740, 1480)},
            {at: s12forty - s12pat, rect: focus(880, 620, 1220)},
          ]}
        />
        <SourceTag text={FLOWERCV.tag}/>
      </>
    ),
  });

  // 13b. S12b (67.25 -> 71.40): Flower p.32 — tight top-3-lines crop + exact OCR rects (P2-3 & P2-4 fixed!)
  add({
    from: s12forty,
    to: t("S13") - 0.06,
    transition: "slide",
    sfx: [
      {at: cue("S12", "Forty-six") - s12forty, name: "pen", vol: 0.45},
      {at: cue("S12", "children") - s12forty, name: "pen", vol: 0.45},
    ],
    el: (
      <>
        <ImageCamera
          src={FLOWER32.src}
          w={FLOWER32.w}
          h={FLOWER32.h}
          filter="sepia(.16) contrast(1.06)"
          keys={[
            {at: 0, rect: focus(940, 1040, 1340)},
            {at: 2.0, rect: focus(940, 1055, 1240)},
            {at: t("S13") - 0.06 - s12forty, rect: focus(925, 1065, 1180)},
          ]}
        >
          {/* Exact Vision OCR lines: y=1089 h=64 ("childless family, forty-six years old, and mar-"), y=1153 h=53 ("ried for sixteen years.") */}
          <Highlight rect={[742, 1088, 520, 64]} at={cue("S12", "Forty-six") - s12forty} dur={0.48}/>
          <Highlight rect={[1326, 1088, 224, 64]} at={cue("S12", "Married") - s12forty} dur={0.3}/>
          <Highlight rect={[340, 1152, 98, 54]} at={cue("S12", "Married") - s12forty + 0.16} dur={0.25}/>
          <Underline rect={[340, 1090, 396, 62]} at={cue("S12", "children") - s12forty}/>
        </ImageCamera>
        {/* Soft bottom gradient mask so lower lines ("baby boy"/"Billy") never spoil S14-S15 */}
        <AbsoluteFill style={{background: "linear-gradient(180deg, rgba(12,10,7,0) 62%, rgba(12,10,7,0.88) 92%, rgba(12,10,7,0.98) 100%)"}}/>
        <SourceTag text={FLOWER32.tag}/>
      </>
    ),
  });

  // 14. S13 (71.41 -> 78.87): Wide pan across Toggenburg goats + "as the story goes" tag + beat on "laugh" & "operation"
  const s13from = t("S13") - 0.06;
  const s13dur = t("S14") - 0.06 - s13from;
  add({
    from: s13from,
    to: t("S14") - 0.06,
    sfx: [{at: cue("S13", "operation") - s13from, name: "tick", vol: 0.4}],
    el: (
      <>
        <ImageCamera
          src={GOATS.src}
          w={GOATS.w}
          h={GOATS.h}
          filter="contrast(1.1)"
          keys={[
            {at: 0, rect: focus(380, 300, 740)},
            {at: cue("S13", "joke") - s13from, rect: focus(520, 305, 720)},
            {at: cue("S13", "laugh") - s13from, rect: focus(640, 310, 680)},
            {at: s13dur, rect: focus(580, 320, 620)},
          ]}
        />
        <KeywordStack
          words={["A JOKE ABOUT GOATS", "HE ASKED FOR THE OPERATION"]}
          at={[cue("S13", "joke") - s13from, cue("S13", "asked") - s13from]}
          x={96}
          y={140}
          size={44}
        />
        <SourceTag text="Toggenburg goats, Milford, KS · Flower (1921) · as the story goes"/>
      </>
    ),
  });

  // 15a. S14a (78.87 -> 83.20): Operating room pan from doctor to operating table
  const s14from = t("S14") - 0.06;
  const s14wife = cue("S14", "Within") - 0.08;
  add({
    from: s14from,
    to: s14wife,
    el: (
      <>
        <ImageCamera
          src={OPROOM.src}
          w={OPROOM.w}
          h={OPROOM.h}
          filter="contrast(1.12)"
          keys={[
            {at: 0, rect: focus(460, 440, 840)},
            {at: cue("S14", "glands") - s14from, rect: focus(580, 480, 740)},
            {at: s14wife - s14from, rect: focus(620, 520, 680)},
          ]}
        />
        <SourceTag text={OPROOM.tag}/>
      </>
    ),
  });

  // 15b. S14b (83.20 -> 86.70): Flower p.32 — highlight "father of a fine baby boy"
  add({
    from: s14wife,
    to: t("S15") - 0.06,
    transition: "slide",
    sfx: [{at: cue("S14", "baby") - s14wife, name: "pen", vol: 0.45}],
    el: (
      <>
        <ImageCamera
          src={FLOWER32.src}
          w={FLOWER32.w}
          h={FLOWER32.h}
          filter="sepia(.16) contrast(1.06)"
          keys={[
            {at: 0, rect: focus(940, 1445, 1420)},
            {at: t("S15") - 0.06 - s14wife, rect: focus(955, 1455, 1280)},
          ]}
        >
          <Highlight rect={[685, 1429, 862, 58]} at={cue("S14", "baby") - s14wife} dur={0.5}/>
        </ImageCamera>
        <SourceTag text={FLOWER32.tag}/>
      </>
    ),
  });

  // 16. S15 (86.70 -> 89.89): Flower p.32 ExcerptPopout 'The boy was named "Billy" in honor of the goat.'
  const s15from = t("S15") - 0.06;
  add({
    from: s15from,
    to: t("S16") - 0.06,
    sfx: [{at: cue("S15", "Billy") - s15from, name: "paper", vol: 0.42}],
    el: (
      <>
        <ExcerptPopout
          src={FLOWER32.src}
          imgW={FLOWER32.w}
          imgH={FLOWER32.h}
          box={[336, 1532, 1212, 128]}
          viewRect={[160, 1180, 1460, 822]}
          at={cue("S15", "Billy") - s15from}
          dur={t("S16") - 0.06 - s15from}
          pad={14}
        />
        <SourceTag text={FLOWER32.tag}/>
      </>
    ),
  });

  // 17. S16 (89.89 -> 93.52): Goats comedic beat + Stamp "NO EVIDENCE" (2.8s+)
  const s16from = t("S16") - 0.06;
  add({
    from: s16from,
    to: t("S17") - 0.06,
    sfx: [{at: cue("S16", "evidence") - s16from, name: "thud", vol: 0.55}],
    el: (
      <>
        <ImageCamera
          src={GOATS.src}
          w={GOATS.w}
          h={GOATS.h}
          filter="contrast(1.16) brightness(.92)"
          keys={[
            {at: 0, rect: focus(540, 345, 760)},
            {at: t("S17") - 0.06 - s16from, rect: focus(555, 355, 620)},
          ]}
        />
        <Stamp text="NO EVIDENCE" at={cue("S16", "evidence") - s16from} x={960} y={500} size={96} angle={-8} bg={C.paperCard}/>
        <SourceTag text={GOATS.tag}/>
      </>
    ),
  });

  // 18a. S17 (93.52 -> 100.01) [GIỮ 1]: "First Goat-Gland Baby" newspaper picture + underline headline
  const s17from = t("S17") - 0.06;
  const s18trav = cue("S18", "travels") - 0.35;
  add({
    from: s17from,
    to: t("S18") - 0.06,
    transition: "slide",
    sfx: [{at: cue("S17", "First") - s17from, name: "pen", vol: 0.45}],
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={t("S18") - 0.06 - s17from} to={1.06} origin="50% 45%">
          <Clipping
            src={BABY20.src}
            imgW={BABY20.w}
            imgH={BABY20.h}
            crop={[0, 0, BABY20.w, BABY20.h]}
            width={760}
            x={960}
            y={520}
            tilt={-1.0}
            at={0}
          >
            <Underline rect={[48, 8, 650, 42]} at={cue("S17", "First") - s17from} dur={0.55}/>
            <Circle rect={[380, 275, 255, 210]} at={cue("S17", "smiling") - s17from} dur={0.5} seed={3}/>
          </Clipping>
        </CardDrift>
        <SourceTag text={BABY20.tag}/>
      </>
    ),
  });

  // 18b. S18 (100.01 -> 106.82): "An operation is just an operation. A baby is a story. And a story travels." -> PrintStack!
  const s18from = t("S18") - 0.06;
  add({
    from: s18from,
    to: t("S19") - 0.06,
    sfx: [
      {at: cue("S18", "baby") - s18from, name: "paper", vol: 0.45},
      {at: cue("S18", "travels") - s18from, name: "paper", vol: 0.45},
    ],
    el: (
      <>
        <Desk kind="mat"/>
        <PrintStack
          dur={t("S19") - 0.06 - s18from}
          items={[
            {src: OPROOM.src, h: 480, x: 500, y: 500, tilt: -5, at: 0.1, caption: "An operation"},
            {src: BABY20.src, h: 520, x: 960, y: 495, tilt: 1.5, at: cue("S18", "baby") - s18from, caption: "A story"},
            {src: BABY20.src, h: 440, x: 1410, y: 450, tilt: 6, at: s18trav - s18from},
            {src: BABY20.src, h: 400, x: 1510, y: 580, tilt: -4, at: cue("S18", "travels") - s18from},
          ]}
        />
        <SourceTag text="Brinkley Hospital (1921) & First Goat-Gland Baby clipping (Feb. 20, 1920)"/>
      </>
    ),
  });

  // 19. S19 (106.82 -> 115.77): Flower 1921 title page + 3 claims appearing on exact words: STERILITY · ARTERIES · INSANITY
  const s19from = t("S19") - 0.06;
  add({
    from: s19from,
    to: t("S20") - 0.06,
    transition: "slide",
    sfx: [
      {at: cue("S19", "Sterility") - s19from, name: "tick", vol: 0.45},
      {at: cue("S19", "arteries") - s19from, name: "tick", vol: 0.45},
      {at: cue("S19", "insanity") - s19from, name: "thud", vol: 0.48},
    ],
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={t("S20") - 0.06 - s19from} to={1.05} origin="35% 50%">
          <Print src={FLOWERCV.src} h={840} x={560} y={535} tilt={-1.5} at={0} dur={0.35} from="left"/>
        </CardDrift>
        <KeywordStack
          words={["STERILITY", "HARDENING OF THE ARTERIES", "EVEN INSANITY"]}
          at={[
            cue("S19", "Sterility") - s19from,
            cue("S19", "Hardening") - s19from,
            cue("S19", "insanity") - s19from,
          ]}
          x={960}
          y={270}
          size={52}
        />
        <DateTag text="PROMOTIONAL BOOK · 1921" at={cue("S19", "nineteen") - s19from} hideBeforeAt/>
        <SourceTag text={FLOWERCV.tag}/>
      </>
    ),
  });

  // 20a. S20a (115.77 -> 120.75): NYT Nov 2, 1930 + BigNumber "$750"
  const s20from = t("S20") - 0.06;
  const s20he = cue("S20", "He") - 0.08;
  add({
    from: s20from,
    to: s20he,
    sfx: [{at: cue("S20", "seven") - s20from, name: "tick", vol: 0.48}],
    el: (
      <>
        <ImageCamera
          src={NYT1102.src}
          w={NYT1102.w}
          h={NYT1102.h}
          filter="sepia(.16) contrast(1.08) brightness(.75)"
          keys={[
            {at: 0, rect: focus(280, 320, 960)},
            {at: s20he - s20from, rect: focus(260, 260, 780)},
          ]}
        >
          <Highlight rect={[34, 96, 200, 62]} at={cue("S20", "New") - s20from} dur={0.5}/>
        </ImageCamera>
        <AccentBadge text="$750" sub="PER OPERATION (NYT, 1930)" at={cue("S20", "seven") - s20from} x={1020} y={320}/>
        <SourceTag text={NYT1102.tag}/>
      </>
    ),
  });

  // 20b. S20b (120.75 -> 125.84): Brinkley Hospital (different right-wing crop) + "13,000+ patients (his claim)"
  add({
    from: s20he,
    to: t("S21") - 0.06,
    sfx: [{at: cue("S20", "thirteen") - s20he, name: "tick", vol: 0.45}],
    el: (
      <>
        <ImageCamera
          src={HOSPITAL.src}
          w={HOSPITAL.w}
          h={HOSPITAL.h}
          filter="contrast(1.1) brightness(.88)"
          keys={[
            {at: 0, rect: focus(1950, 1220, 2240)},
            {at: t("S21") - 0.06 - s20he, rect: focus(1420, 1180, 1940)},
          ]}
        />
        <AccentBadge text="13,000+" sub="HOSPITAL PATIENTS (HIS CLAIM)" at={cue("S20", "thirteen") - s20he} x={140} y={310}/>
        <SourceTag text={HOSPITAL.tag}/>
      </>
    ),
  });

  // 21a. S21a (125.84 -> 129.40): Hospital entrance -> pull out onto real US Map (S21b)
  const s21from = t("S21") - 0.06;
  const s21brink = cue("S21", "Brinkley") - 0.08;
  add({
    from: s21from,
    to: s21brink,
    el: (
      <>
        <ImageCamera
          src={HOSPITAL.src}
          w={HOSPITAL.w}
          h={HOSPITAL.h}
          filter="contrast(1.08)"
          keys={[
            {at: 0, rect: focus(1580, 1340, 1650)},
            {at: s21brink - s21from, rect: focus(1580, 1220, 2400)},
          ]}
        />
        <SourceTag text={HOSPITAL.tag}/>
      </>
    ),
  });

  // 21b. S21b (129.40 -> 132.45): Real PD EB1911 US Map pulling back from Milford across the country
  const s22chapFrom = 132.45;
  add({
    from: s21brink,
    to: s22chapFrom,
    el: (
      <>
        <ImageCamera
          src={US_MAP.src}
          w={US_MAP.w}
          h={US_MAP.h}
          filter="sepia(.14) contrast(1.06)"
          keys={[
            {at: 0, rect: focus(1275, 818, 920)},
            {at: s22chapFrom - s21brink, rect: focus(1330, 860, 2460)},
          ]}
        />
        <SourceTag text={US_MAP.tag}/>
      </>
    ),
  });

  // ========================================================================
  // PART TWO — The Radio (Scenes 22–38: S22–S41)
  // ========================================================================

  // 22a. S22 intro (132.45 -> 134.05): ChapterCard TWO — The Radio
  const s22in = cue("S22", "nineteen") - 0.08;
  add({
    from: s22chapFrom,
    to: s22in,
    transition: "dip",
    sfx: [{at: 0.1, name: "whoosh", vol: 0.4}],
    el: <ChapterCard n="TWO" title="The Radio" bgSrc={ANNST.src} bgTag={ANNST.tag} dur={s22in - s22chapFrom}/>,
  });

  // 22b. S22 (134.05 -> 139.23): KFKB Commerce Card 1923 (424x233 < 620px -> Print on Desk, desaturated archival card!) + radio SFX
  add({
    from: s22in,
    to: t("S23") - 0.06,
    sfx: [{at: cue("S22", "KFKB") - s22in, name: "thud", vol: 0.5}],
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={t("S23") - 0.06 - s22in} to={1.05} origin="44% 50%">
          <div style={{position: "absolute", left: 170, top: 245, width: 920, padding: "26px 26px 46px", backgroundColor: C.paperCard, boxShadow: "0 24px 60px rgba(0,0,0,0.65)", transform: "rotate(-1.2deg)"}}>
            <Img src={KFKB23.src} style={{width: "100%", height: "auto", filter: "grayscale(1) sepia(.28) contrast(1.18)"}}/>
            <div style={{fontFamily: FONT.serif, fontStyle: "italic", fontSize: 26, color: C.ink, textAlign: "center", marginTop: 14}}>
              Dept. of Commerce Radio License · Milford, Kansas
            </div>
          </div>
        </CardDrift>
        <KeywordStack
          words={["SEPT. 20, 1923", "STATION KFKB"]}
          at={[Math.max(0.05, cue("S22", "twenty-three") - s22in), cue("S22", "KFKB") - s22in]}
          x={1160}
          y={330}
          size={58}
        />
        {radioSfx(cue("S22", "radio") - s22in, 0.16)}
        <SourceTag text={KFKB23.tag}/>
      </>
    ),
  });

  // 23a. S23a (139.23 -> 143.40): Benwood Radio Studio 1922 (584x437 < 620px -> Print on Desk!) + 15 HOURS A DAY
  const s23from = t("S23") - 0.06;
  const s23weather = cue("S23", "weather") - 0.3;
  add({
    from: s23from,
    to: s23weather,
    sfx: [{at: cue("S23", "fifteen") - s23from, name: "tick", vol: 0.45}],
    el: (
      <>
        <Desk kind="mat"/>
        <CardDrift dur={s23weather - s23from} to={1.05} origin="42% 50%">
          <Print src={BENWOOD.src} h={640} x={640} y={535} tilt={-1.8} at={0} dur={0.35} from="left" caption="1920s broadcast studio"/>
        </CardDrift>
        <KeywordStack
          words={["15 HOURS A DAY", "SINGING COWBOY"]}
          at={[cue("S23", "fifteen") - s23from, cue("S23", "cowboy") - s23from]}
          x={1140}
          y={320}
          size={52}
        />
        <SourceTag text={BENWOOD.tag}/>
      </>
    ),
  });

  // 23b. S23b (143.40 -> 147.67): NARA 1921 Wheat Harvest film (real 1921 American wheat field!)
  add({
    from: s23weather,
    to: t("S24") - 0.06,
    el: (
      <>
        <FilmClip src={FILM_WHEAT21} from={145.0} rate={0.95} crop={{scale: 1.08, pos: "50% 48%"}} filter="contrast(1.1)"/>
        <KeywordStack words={["WEATHER · FARM PRICES"]} at={[cue("S23", "farm") - s23weather]} x={110} y={130} size={46}/>
        <SourceTag text="Harvesting and Threshing Wheat, 1921 · NARA (illustrative)"/>
      </>
    ),
  });

  // 24. S24 (147.67 -> 150.58): RADIO 1924 NARA man speaking into round table mic
  const s24from = t("S24") - 0.06;
  add({
    from: s24from,
    to: t("S25") - 0.06,
    el: (
      <>
        <FilmClip src={FILM_RADIO} from={19.0} rate={0.95} crop={{scale: 1.1, pos: "52% 45%"}} filter="contrast(1.12)"/>
        <KeywordStack words={["3 TIMES A DAY"]} at={[Math.max(0.1, cue("S24", "three") - s24from)]} x={1180} y={140} size={54}/>
        <SourceTag text="Radio Communication, 1924 · NARA (illustrative)"/>
      </>
    ),
  });

  // 25. S25 (150.58 -> 158.70): MailStorm (in) — letters -> microphone -> numbered Rx
  const s25from = t("S25") - 0.06;
  add({
    from: s25from,
    to: t("S26") - 0.06,
    transition: "slide",
    sfx: [
      {at: cue("S25", "mailed") - s25from, name: "paper", vol: 0.45},
      {at: cue("S25", "take") - s25from, name: "tick", vol: 0.45},
    ],
    el: (
      <MailStorm
        mode="in"
        dur={t("S26") - 0.06 - s25from}
        at1={Math.max(0.08, cue("S25", "Medical") - s25from)}
        at2={cue("S25", "mailed") - s25from}
        at3={cue("S25", "take") - s25from}
      />
    ),
  });

  // 26. S26 (158.70 -> 166.11): CodeNameEnvelopes — 3 sealed envelopes land on examined/met/knew, flip to code names (P1-5 fixed!)
  const s26from = t("S26") - 0.06;
  add({
    from: s26from,
    to: t("S27") - 0.06,
    sfx: [
      {at: cue("S26", "examined") - s26from, name: "paper", vol: 0.35},
      {at: cue("S26", "met") - s26from, name: "paper", vol: 0.35},
      {at: cue("S26", "knew") - s26from, name: "paper", vol: 0.35},
      {at: cue("S26", "Sunflower") - s26from, name: "paper", vol: 0.48},
      {at: cue("S26", "Luella") - s26from, name: "paper", vol: 0.48},
      {at: cue("S26", "Pansy") - s26from, name: "paper", vol: 0.48},
    ],
    el: (
      <CodeNameEnvelopes
        dur={t("S27") - 0.06 - s26from}
        faceDownAts={[
          cue("S26", "examined") - s26from,
          cue("S26", "met") - s26from,
          cue("S26", "knew") - s26from,
        ]}
        ats={[
          cue("S26", "Sunflower") - s26from,
          cue("S26", "Luella") - s26from,
          cue("S26", "Pansy") - s26from,
        ]}
      />
    ),
  });

  // 27a. S27a (166.11 -> 170.35): KFKB v. FRC 1930 Cover on Desk -> cut to p.165 on "Code"
  const s27from = t("S27") - 0.06;
  const s27code = cue("S27", "Code") - 0.12;
  add({
    from: s27from,
    to: s27code,
    transition: "slide",
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={s27code - s27from} to={1.06} origin="50% 45%">
          <Print src={FRC_COV.src} h={860} x={960} y={530} tilt={-0.8} at={0} dur={0.35} from="bottom"/>
        </CardDrift>
        <DateTag text="U.S. COURT OF APPEALS · 1930" at={cue("S27", "federal") - s27from} hideBeforeAt/>
        <SourceTag text={FRC_COV.tag}/>
      </>
    ),
  });

  // 27b. S27b–S28 (170.35 -> 179.23): p.165 Transcript — Highlight "A peanut of Nebr." + Underline "little girl, 6 years, complains of cramps"
  add({
    from: s27code,
    to: t("S29") - 0.06,
    sfx: [
      {at: cue("S27", "Peanut") - s27code, name: "pen", vol: 0.45},
      {at: cue("S28", "little") - s27code, name: "pen", vol: 0.45},
    ],
    el: (
      <>
        <ImageCamera
          src={FRC_P165.src}
          w={FRC_P165.w}
          h={FRC_P165.h}
          filter="sepia(.16) contrast(1.08)"
          keys={[
            {at: 0, rect: focus(920, 1185, 1520)},
            {at: cue("S28", "little") - s27code, rect: focus(910, 1215, 1380)},
            {at: t("S29") - 0.06 - s27code, rect: focus(910, 1235, 1300)},
          ]}
        >
          <Highlight rect={[940, 1160, 560, 58]} at={cue("S27", "Peanut") - s27code} dur={0.5}/>
          <Underline rect={[335, 1216, 1020, 62]} at={cue("S28", "little") - s27code} dur={0.55}/>
        </ImageCamera>
        <SourceTag text={FRC_P165.tag}/>
      </>
    ),
  });

  // 28. S29 (179.23 -> 188.41) [GIỮ 2]: p.165 ExcerptPopout + Highlight "peanut butter" & "Prescription 94" (P1-13 fixed!)
  const s29from = t("S29") - 0.06;
  add({
    from: s29from,
    to: t("S30") - 0.06,
    sfx: [
      {at: cue("S29", "wormy") - s29from, name: "paper", vol: 0.45},
      {at: cue("S29", "peanut") - s29from, name: "pen", vol: 0.45},
      {at: cue("S29", "ninety-four") - s29from, name: "thud", vol: 0.5},
    ],
    el: (
      <>
        <ExcerptPopout
          src={FRC_P165.src}
          imgW={FRC_P165.w}
          imgH={FRC_P165.h}
          box={[192, 1218, 1362, 178]}
          viewRect={[80, 1020, 1520, 855]}
          at={cue("S29", "wormy") - s29from}
          dur={t("S30") - 0.06 - s29from}
          pad={16}
        >
          <Highlight rect={[1355, 1280, 200, 56]} at={cue("S29", "peanut") - s29from} dur={0.35}/>
          <Highlight rect={[196, 1336, 172, 56]} at={cue("S29", "butter") - s29from} dur={0.35}/>
          <Highlight rect={[555, 1336, 400, 56]} at={cue("S29", "ninety-four") - s29from} dur={0.45}/>
        </ExcerptPopout>
        <AccentBadge text="No. 94" sub="PRESCRIPTION NUMBER" at={cue("S29", "ninety-four") - s29from} x={1320} y={56}/>
        <SourceTag text={FRC_P165.tag}/>
      </>
    ),
  });

  // 29. S30 (188.41 -> 195.50): Brinkley 1922 Print on Desk + progressive verbatim quote timed to words (P1-7 fixed!)
  const s30from = t("S30") - 0.06;
  add({
    from: s30from,
    to: t("S31") - 0.06,
    sfx: [
      {at: cue("S30", "sixty-one") - s30from, name: "tick", vol: 0.48},
      {at: cue("S30", "ten") - s30from, name: "thud", vol: 0.52},
    ],
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={t("S31") - 0.06 - s30from} to={1.04} origin="34% 50%">
          <Print src={P1922.src} h={790} x={470} y={530} tilt={-2.0} at={0} dur={0.35} from="left"/>
        </CardDrift>
        <ProgressiveRxQuote
          adviceAt={cue("S30", "advice") - s30from}
          stayAt={cue("S30", "stay") - s30from}
          tenAt={cue("S30", "ten") - s30from}
        />
        <KeywordStack
          words={["PRESCRIPTION NO. 61", "STAY ON IT · 10 YEARS"]}
          at={[cue("S30", "sixty-one") - s30from, cue("S30", "ten") - s30from]}
          x={860}
          y={540}
          size={54}
        />
        <SourceTag text={P1922.tag}/>
      </>
    ),
  });

  // 30. S31 (195.50 -> 201.22): p.165 ExcerptPopout "It is a very expensive prescription."
  const s31from = t("S31") - 0.06;
  add({
    from: s31from,
    to: t("S32") - 0.06,
    transition: "slide",
    sfx: [{at: cue("S31", "expensive") - s31from, name: "paper", vol: 0.45}],
    el: (
      <>
        <ExcerptPopout
          src={FRC_P165.src}
          imgW={FRC_P165.w}
          imgH={FRC_P165.h}
          box={[192, 1800, 1360, 165]}
          viewRect={[80, 1520, 1520, 855]}
          at={cue("S31", "expensive") - s31from}
          dur={t("S32") - 0.06 - s31from}
          pad={16}
        />
        <SourceTag text={FRC_P165.tag}/>
      </>
    ),
  });

  // 31a. S32a (201.22 -> 205.20): Adams Drug Store 1915
  const s32from = t("S32") - 0.06;
  const s32drug = cue("S32", "druggist") - 0.15;
  const s32five = cue("S32", "There") - 0.1;
  add({
    from: s32from,
    to: s32drug,
    el: (
      <>
        <ImageCamera
          src={ADAMS_RX.src}
          w={ADAMS_RX.w}
          h={ADAMS_RX.h}
          filter="contrast(1.08)"
          keys={[
            {at: 0, rect: focus(1034, 745, 1960)},
            {at: s32drug - s32from, rect: focus(1034, 745, 1660)},
          ]}
        />
        <KeywordStack words={["NUMBERED FORMULA ONLY"]} at={[cue("S32", "number") - s32from]} x={110} y={140} size={46}/>
        <SourceTag text={ADAMS_RX.tag}/>
      </>
    ),
  });

  // 31b. S32b (205.20 -> 208.35): American Medicine Co. 1920
  add({
    from: s32drug,
    to: s32five,
    el: (
      <>
        <ImageCamera
          src={AMMED_RX.src}
          w={AMMED_RX.w}
          h={AMMED_RX.h}
          filter="contrast(1.08)"
          keys={[
            {at: 0, rect: focus(950, 770, 1820)},
            {at: s32five - s32drug, rect: focus(980, 760, 1520)},
          ]}
        />
        <SourceTag text={AMMED_RX.tag}/>
      </>
    ),
  });

  // 31c. S32c (208.35 -> 211.70): Real PD US Map with 500+ red druggist dots spreading
  add({
    from: s32five,
    to: t("S33") - 0.06,
    sfx: [{at: cue("S32", "five") - s32five, name: "tick", vol: 0.48}],
    el: <WaveMap mode="druggists" dur={t("S33") - 0.06 - s32five} at1={Math.max(0.08, cue("S32", "five") - s32five)}/>,
  });

  // 32. S33 (211.70 -> 217.21): TenDollarSplit — $10 bottle splits $5 Druggist / $5 Brinkley
  const s33from = t("S33") - 0.06;
  add({
    from: s33from,
    to: t("S34") - 0.06,
    transition: "slide",
    sfx: [{at: cue("S33", "five") - s33from, name: "thud", vol: 0.5}],
    el: (
      <TenDollarSplit
        dur={t("S34") - 0.06 - s33from}
        bottleAt={Math.max(0.08, cue("S33", "ten-dollar") - s33from)}
        splitAt={cue("S33", "five") - s33from}
      />
    ),
  });

  // 33. S34 (217.21 -> 224.16): FRC p.12 Income — Highlight "Brinkley Pharmaceutical Association" + "$27,856.40"
  const s34from = t("S34") - 0.06;
  add({
    from: s34from,
    to: t("S35") - 0.06,
    sfx: [{at: cue("S34", "twenty-eight") - s34from, name: "pen", vol: 0.48}],
    el: (
      <>
        <ImageCamera
          src={FRC_P12.src}
          w={FRC_P12.w}
          h={FRC_P12.h}
          filter="sepia(.16) contrast(1.08)"
          keys={[
            {at: 0, rect: focus(780, 560, 1520)},
            {at: cue("S34", "druggists") - s34from, rect: focus(760, 600, 1400)},
            {at: t("S35") - 0.06 - s34from, rect: focus(880, 610, 1280)},
          ]}
        >
          <Highlight rect={[25, 583, 895, 60]} at={cue("S34", "druggists") - s34from} dur={0.5}/>
          <Box rect={[1140, 584, 260, 62]} at={cue("S34", "twenty-eight") - s34from} dur={0.45}/>
        </ImageCamera>
        <DateTag text="FEB – APR 1930 · 3 MONTHS" at={cue("S34", "three") - s34from} hideBeforeAt/>
        <SourceTag text={FRC_P12.tag}/>
      </>
    ),
  });

  // ---- TONE SHIFT: S35–S39 (224.16 -> 254.31) — QUIET, EMPATHETIC, ZERO UPBEAT SFX ----

  // 34a. S35 (224.16 -> 228.38): Slow darkening NARA 1921 wheat farm (no Ford 1930s-40s, no wheats-worth!)
  const s35from = t("S35") - 0.06;
  add({
    from: s35from,
    to: t("S36") - 0.06,
    transition: "dip",
    el: (
      <>
        <FilmClip src={FILM_WHEAT21} from={34.0} rate={0.85} crop={{scale: 1.08, pos: "50% 45%"}} filter="contrast(1.08) brightness(.82)"/>
        <SourceTag text="Harvesting and Threshing Wheat, 1921 · NARA (illustrative)"/>
      </>
    ),
  });

  // 34b. S36a (228.38 -> 232.80): Farmer crystal radio — quiet close-in on headphones & weathered hands
  const s36from = t("S36") - 0.06;
  const s36ash = cue("S36", "Maybe", 1) - 0.1;
  add({
    from: s36from,
    to: s36ash,
    el: (
      <>
        <ImageCamera
          src={FARMER.src}
          w={FARMER.w}
          h={FARMER.h}
          filter="contrast(1.08) brightness(.82)"
          keys={[
            {at: 0, rect: focus(540, 440, 920)},
            {at: s36ash - s36from, rect: focus(610, 470, 720)},
          ]}
        />
        <SourceTag text={FARMER.tag}/>
      </>
    ),
  });

  // 34c. S36b (232.80 -> 237.42): NARA 1921 wide quiet farm field, darkening gently
  add({
    from: s36ash,
    to: t("S37") - 0.06,
    el: (
      <>
        <FilmClip src={FILM_WHEAT21} from={122.0} rate={0.85} crop={{scale: 1.08, pos: "50% 48%"}} filter="contrast(1.08) brightness(.74)"/>
        <SourceTag text="Harvesting and Threshing Wheat, 1921 · NARA (illustrative)"/>
      </>
    ),
  });

  // 35a. S37a (237.42 -> 240.65): RADIO 1924 mic ("Then one morning, a doctor on the radio reads your letter.")
  const s37from = t("S37") - 0.06;
  const s37he = cue("S37", "He") - 0.08;
  add({
    from: s37from,
    to: s37he,
    el: (
      <>
        <FilmClip src={FILM_RADIO} from={22.0} rate={0.88} crop={{scale: 1.1, pos: "50% 45%"}} filter="contrast(1.08) brightness(.84)"/>
        <SourceTag text="Radio Communication, 1924 · NARA (illustrative)"/>
      </>
    ),
  });

  // 35b. S37b (240.65 -> 243.53): LOC 1928 home radio listeners ("He doesn't laugh. He gives you an answer.")
  add({
    from: s37he,
    to: t("S38") - 0.06,
    el: (
      <>
        <ImageCamera
          src={WOMENRD.src}
          w={WOMENRD.w}
          h={WOMENRD.h}
          filter="contrast(1.08) brightness(.88)"
          keys={[
            {at: 0, rect: focus(980, 690, 1620)},
            {at: t("S38") - 0.06 - s37he, rect: focus(920, 660, 1340)},
          ]}
        />
        <SourceTag text={WOMENRD.tag}/>
      </>
    ),
  });

  // 36. S38–S39 (243.53 -> 254.31): MailStorm reversed on real Kansas GLO Map -> "Somebody was finally listening."
  const s38from = t("S38") - 0.06;
  add({
    from: s38from,
    to: t("S40") - 0.06,
    el: (
      <MailStorm
        mode="out"
        dur={t("S40") - 0.06 - s38from}
        at1={Math.max(0.1, cue("S38", "wrote") - s38from)}
        at2={cue("S39", "listening") - s38from}
      />
    ),
  });

  // 37a. S40a (254.31 -> 259.60): Radio Digest May 1930 LEFT masthead (no 256,827 spoiler -> P2-12 fixed!)
  const s40from = t("S40") - 0.06;
  const s40coup = cue("S40", "Readers") - 0.08;
  const s40gold = cue("S40", "KFKB") - 0.1;
  add({
    from: s40from,
    to: s40coup,
    transition: "slide",
    sfx: [{at: cue("S40", "Radio") - s40from, name: "pen", vol: 0.45}],
    el: (
      <>
        <ImageCamera
          src={RD_MAY.src}
          w={RD_MAY.w}
          h={RD_MAY.h}
          filter="sepia(.12) contrast(1.08)"
          keys={[
            {at: 0, rect: focus(820, 480, 1460)},
            {at: s40coup - s40from, rect: focus(820, 560, 1340)},
          ]}
        >
          <Highlight rect={[235, 168, 1255, 165]} at={cue("S40", "Radio") - s40from} dur={0.5}/>
          <Underline rect={[250, 345, 1230, 88]} at={cue("S40", "favorite-station") - s40from} dur={0.45}/>
        </ImageCamera>
        <DateTag text="MAY 1930" at={cue("S40", "May") - s40from} hideBeforeAt/>
        <SourceTag text={RD_MAY.tag}/>
      </>
    ),
  });

  // 37b. S40b (259.60 -> 263.45): Radio Digest May 1930 bottom-left clip-out coupon (no 256,827 spoiler -> P2-12 fixed!)
  add({
    from: s40coup,
    to: s40gold,
    sfx: [{at: cue("S40", "coupons") - s40coup, name: "paper", vol: 0.42}],
    el: (
      <>
        <ImageCamera
          src={RD_MAY.src}
          w={RD_MAY.w}
          h={RD_MAY.h}
          filter="sepia(.12) contrast(1.08)"
          keys={[
            {at: 0, rect: focus(820, 3250, 1420)},
            {at: s40gold - s40coup, rect: focus(820, 3360, 1280)},
          ]}
        >
          <Highlight rect={[235, 3055, 535, 62]} at={cue("S40", "coupons") - s40coup} dur={0.5}/>
          <Highlight rect={[340, 3238, 660, 62]} at={cue("S40", "clipped") - s40coup} dur={0.45}/>
        </ImageCamera>
        <SourceTag text={RD_MAY.tag}/>
      </>
    ),
  });

  // 37c. S40c (263.45 -> 269.67): KFKB Gold Cup Ad + BigNumber "256,827 votes" (explicitly "votes", never "people"!)
  add({
    from: s40gold,
    to: t("S41") - 0.06,
    sfx: [{at: cue("S40", "two") - s40gold, name: "tick", vol: 0.48}],
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={t("S41") - 0.06 - s40gold} to={1.05} origin="34% 50%">
          <Print src={GOLD_AD.src} h={840} x={520} y={535} tilt={-1.4} at={0} dur={0.32} from="left"/>
        </CardDrift>
        <AccentBadge
          text="256,827 votes"
          sub="MAGAZINE COUPONS · GOLD CUP WINNER"
          at={cue("S40", "two") - s40gold}
          x={960}
          y={360}
        />
        <SourceTag text={GOLD_AD.tag}/>
      </>
    ),
  });

  // 38. S41 (269.67 -> 278.05): QuestionCard #1 over blurred farmer crystal radio
  const s41from = t("S41") - 0.06;
  const s42chapFrom = 278.05;
  add({
    from: s41from,
    to: s42chapFrom,
    el: (
      <QuestionCard
        dur={s42chapFrom - s41from}
        bgSrc={FARMER.src}
        bgTag={FARMER.tag}
        pre={[{text: "If the only doctor who answered your letters was on the radio...", at: cue("S41", "only") - s41from}]}
        question="Who would you trust?"
        at={cue("S41", "who") - s41from}
        iconAt={0.12}
        ruleAt={cue("S41", "trust") - s41from}
        post={{text: "Tell me in the comments.", at: cue("S41", "comments") - s41from}}
      />
    ),
  });

  // ========================================================================
  // PART THREE — The Doctors (Scenes 39–52: S42–S59)
  // ========================================================================

  // 39a. S42 (278.05 -> 281.49): ChapterCard THREE — The Doctors
  add({
    from: s42chapFrom,
    to: t("S43") - 0.06,
    transition: "dip",
    sfx: [{at: 0.1, name: "whoosh", vol: 0.4}],
    el: <ChapterCard n="THREE" title="The Doctors" bgSrc={FISH_LOC.src} bgTag={FISH_LOC.tag} dur={t("S43") - 0.06 - s42chapFrom}/>,
  });

  // 39b. S43a (281.49 -> 288.20): Straight into high-res LoC Fishbein portrait + LowerThird (P2-2 fixed!)
  const s43from = t("S43") - 0.06;
  const s43brink = cue("S43", "Brinkley") - 0.1;
  add({
    from: s43from,
    to: s43brink,
    el: (
      <>
        <ImageCamera
          src={FISH_LOC.src}
          w={FISH_LOC.w}
          h={FISH_LOC.h}
          filter="contrast(1.1)"
          keys={[
            {at: 0, rect: focus(1920, 1820, 3360)},
            {at: cue("S43", "American") - s43from, rect: focus(1920, 1740, 2900)},
            {at: s43brink - s43from, rect: focus(1920, 1680, 2600)},
          ]}
        />
        <LowerThird title="Dr. Morris Fishbein" sub="Editor, Journal of the American Medical Association" at={cue("S43", "Morris") - s43from} hold={5.6}/>
        <SourceTag text={FISH_LOC.tag}/>
      </>
    ),
  });

  // 39c. S43b (288.20 -> 290.58): Cut to BRINKLEY before slamming "CHARLATAN" (never on Fishbein's face -> P1-1 fixed!)
  add({
    from: s43brink,
    to: t("S44") - 0.06,
    sfx: [{at: cue("S43", "charlatan") - s43brink, name: "thud", vol: 0.55}],
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={t("S44") - 0.06 - s43brink} to={1.06} origin="50% 45%">
          <Print src={P1922.src} h={760} x={680} y={485} tilt={-1.6} at={0} dur={0.28} from="left"/>
        </CardDrift>
        <Stamp text="CHARLATAN" at={cue("S43", "charlatan") - s43brink} x={1280} y={490} size={88} angle={-9} bg={C.paperCard}/>
        <SourceTag text={P1922.tag}/>
      </>
    ),
  });

  // 40. S44 (290.58 -> 295.35): NYT Nov 2, 1930 — Exact Highlight on "The Kansas City Star" & "dissatisfied patients received wide publicity" (P1-3 fixed!)
  const s44from = t("S44") - 0.06;
  add({
    from: s44from,
    to: t("S45") - 0.06,
    transition: "slide",
    sfx: [
      {at: cue("S44", "Star") - s44from, name: "pen", vol: 0.45},
      {at: cue("S44", "unhappy") - s44from, name: "pen", vol: 0.45},
    ],
    el: (
      <>
        <ImageCamera
          src={NYT1102.src}
          w={NYT1102.w}
          h={NYT1102.h}
          filter="sepia(.16) contrast(1.08)"
          keys={[
            {at: 0, rect: focus(130, 1118, 430)},
            {at: t("S45") - 0.06 - s44from, rect: focus(126, 1134, 370)},
          ]}
        >
          <Highlight rect={[109, 1106, 108, 13]} at={cue("S44", "Star") - s44from} dur={0.45}/>
          <Highlight rect={[176, 1127, 42, 11]} at={cue("S44", "unhappy") - s44from} dur={0.25}/>
          <Highlight rect={[35, 1137, 182, 12]} at={cue("S44", "unhappy") - s44from + 0.16} dur={0.45}/>
        </ImageCamera>
        <SourceTag text={NYT1102.tag}/>
      </>
    ),
  });

  // 41a1. S45a1 (295.35 -> 301.10): Gold Cup Ad on Desk + MAY 1930 top DateTag (replaces static SplitCompare -> P1-4 fixed!)
  const s45from = t("S45") - 0.06;
  const s45kfkb = cue("S45", "KFKB") - 0.1;
  const s45frc = cue("S45", "Federal") - 0.12;
  add({
    from: s45from,
    to: s45kfkb,
    sfx: [{at: cue("S45", "gold") - s45from, name: "tick", vol: 0.45}],
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={s45kfkb - s45from} to={1.06} origin="35% 50%">
          <Print src={GOLD_AD.src} h={840} x={560} y={535} tilt={-1.4} at={0} dur={0.35} from="left"/>
        </CardDrift>
        <DateTag text="MAY 1930 · GOLD CUP" at={cue("S45", "May") - s45from} hideBeforeAt/>
        <AccentBadge text="GOLD CUP" sub="BARELY OUT OF ITS BOX" at={cue("S45", "gold") - s45from} x={1000} y={360}/>
        <SourceTag text={GOLD_AD.tag}/>
      </>
    ),
  });

  // 41a2. S45a2 (301.10 -> 303.20): Real PD US Map — route Milford, KS -> Washington, D.C. (P1-4 fixed!)
  add({
    from: s45kfkb,
    to: s45frc,
    sfx: [{at: Math.max(0.08, cue("S45", "Washington") - s45kfkb), name: "pen", vol: 0.45}],
    el: (
      <>
        <ImageCamera
          src={US_MAP.src}
          w={US_MAP.w}
          h={US_MAP.h}
          filter="sepia(.14) contrast(1.08) brightness(.9)"
          keys={[
            {at: 0, rect: focus(1660, 810, 1540)},
            {at: s45frc - s45kfkb, rect: focus(1900, 795, 1480)},
          ]}
        >
          <Pin x={1275} y={818} at={0.05} label="Milford, KS" size={32} color={C.ink}/>
          <Route points={[[1275, 818], [1740, 790], [2205, 765]]} at={0.1} dur={1.15} width={9} color={C.red}/>
          <Pin x={2205} y={765} at={Math.max(0.15, cue("S45", "Washington") - s45kfkb)} label="Washington, D.C." size={36} color={C.red}/>
        </ImageCamera>
        <DateTag text="CALLED TO WASHINGTON" at={0.08} hideBeforeAt/>
        <CardLabel text="Illustration · map: Encyclopaedia Britannica (1911)" pill/>
      </>
    ),
  });

  // 41b. S45b (303.20 -> 308.43): Broadcast studio microphones + "KEEP THE LICENSE?" (breaks 3-paper-pages stretch -> P1-3 & P2-13 fixed!)
  add({
    from: s45frc,
    to: t("S46") - 0.06,
    sfx: [{at: cue("S45", "license") - s45frc, name: "tick", vol: 0.48}],
    el: (
      <>
        <ImageCamera
          src={MICS32.src}
          w={MICS32.w}
          h={MICS32.h}
          filter="contrast(1.12) brightness(.84)"
          keys={[
            {at: 0, rect: focus(1760, 1180, 2900)},
            {at: t("S46") - 0.06 - s45frc, rect: focus(1860, 1140, 2320)},
          ]}
        />
        <KeywordStack
          words={["FEDERAL RADIO COMMISSION", "KEEP THE LICENSE?"]}
          at={[
            Math.max(0.08, cue("S45", "Commission") - s45frc),
            cue("S45", "license") - s45frc,
          ]}
          x={110}
          y={280}
          size={54}
        />
        <SourceTag text={MICS32.tag}/>
      </>
    ),
  });

  // 42. S46 (308.43 -> 315.24): p.165 doctor's testimony — Highlight "unsound and an unsafe procedure"
  const s46from = t("S46") - 0.06;
  add({
    from: s46from,
    to: t("S47") - 0.06,
    transition: "slide",
    sfx: [{at: cue("S46", "unsound") - s46from, name: "pen", vol: 0.48}],
    el: (
      <>
        <ExcerptPopout
          src={FRC_P165.src}
          imgW={FRC_P165.w}
          imgH={FRC_P165.h}
          box={[190, 2354, 1366, 128]}
          viewRect={[80, 2060, 1520, 855]}
          at={cue("S46", "unsound") - s46from}
          dur={t("S47") - 0.06 - s46from}
          pad={14}
        />
        <SourceTag text={FRC_P165.tag}/>
      </>
    ),
  });

  // 43a. S47 (315.24 -> 319.78): US Daily June 14, 1930 + BarCompare 3–2 vote + Stamp "DENIED"
  const s47from = t("S47") - 0.06;
  const s47three = cue("S47", "Three") - 0.1;
  add({
    from: s47from,
    to: s47three,
    el: (
      <>
        <ImageCamera
          src={USDAILY.src}
          w={USDAILY.w}
          h={USDAILY.h}
          filter="sepia(.16) contrast(1.08)"
          keys={[
            {at: 0, rect: focus(280, 3040, 820)},
            {at: s47three - s47from, rect: focus(240, 3020, 680)},
          ]}
        >
          <Highlight rect={[45, 2925, 348, 80]} at={Math.max(0.08, cue("S47", "June") - s47from)} dur={0.45}/>
        </ImageCamera>
        <DateTag text="JUNE 13, 1930" at={Math.max(0.08, cue("S47", "June") - s47from)} hideBeforeAt/>
        <SourceTag text={USDAILY.tag}/>
      </>
    ),
  });

  add({
    from: s47three,
    to: t("S48") - 0.06,
    sfx: [{at: cue("S47", "denied") - s47three, name: "thud", vol: 0.6}],
    el: (
      <>
        <BarCompare
          title="Federal Radio Commission Vote (June 13, 1930)"
          max={4}
          sourceTag="The United States Daily, June 14, 1930"
          dur={t("S48") - 0.06 - s47three}
          labelPill
          bars={[
            {label: "Deny KFKB License", value: 3, at: Math.max(0.06, cue("S47", "Three") - s47three), accent: true},
            {label: "Probationary License", value: 2, at: cue("S47", "two") - s47three},
          ]}
        />
        <Stamp text="DENIED" at={cue("S47", "denied") - s47three} x={1350} y={540} size={96} angle={-10} bg={C.paperCard}/>
      </>
    ),
  });

  // 43b. S48 (319.78 -> 325.47): FRC p.13 — ExcerptPopout "inimical to the public health and safety"
  const s48from = t("S48") - 0.06;
  add({
    from: s48from,
    to: t("S49") - 0.06,
    transition: "slide",
    sfx: [{at: cue("S48", "inimical") - s48from, name: "paper", vol: 0.45}],
    el: (
      <>
        <ExcerptPopout
          src={FRC_P13.src}
          imgW={FRC_P13.w}
          imgH={FRC_P13.h}
          box={[290, 1348, 1370, 128]}
          viewRect={[160, 1080, 1520, 855]}
          at={cue("S48", "inimical") - s48from}
          dur={t("S49") - 0.06 - s48from}
          pad={14}
        />
        <SourceTag text={FRC_P13.tag}/>
      </>
    ),
  });

  // 44. S49 (325.47 -> 333.87): Radio announcing studio 1927 + KeywordStack "APPEALED" -> "STILL ON THE AIR"
  const s49from = t("S49") - 0.06;
  add({
    from: s49from,
    to: t("S50") - 0.06,
    sfx: [{at: cue("S49", "air") - s49from, name: "tick", vol: 0.48}],
    el: (
      <>
        <ImageCamera
          src={ANNST.src}
          w={ANNST.w}
          h={ANNST.h}
          filter="contrast(1.08) brightness(.88)"
          keys={[
            {at: 0, rect: focus(1920, 1280, 3600)},
            {at: cue("S49", "air") - s49from, rect: focus(1960, 1260, 2900)},
            {at: t("S50") - 0.06 - s49from, rect: focus(2020, 1250, 2500)},
          ]}
        />
        <KeywordStack
          words={["BRINKLEY APPEALED", "STILL ON THE AIR", "REMEMBER THAT"]}
          at={[
            cue("S49", "appealed") - s49from,
            cue("S49", "air") - s49from,
            cue("S49", "Remember") - s49from,
          ]}
          x={110}
          y={280}
          size={56}
        />
        <SourceTag text={ANNST.tag}/>
      </>
    ),
  });

  // 45a. S50a (333.87 -> 337.90): Chicago Tribune col 2 clipping ("Next, they came for his medical license.")
  const s50from = t("S50") - 0.06;
  const s50crowd = cue("S50", "one") - 0.08;
  add({
    from: s50from,
    to: s50crowd,
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={s50crowd - s50from} to={1.06} origin="50% 44%">
          <Clipping
            src={TRIB0918.src}
            imgW={TRIB0918.w}
            imgH={TRIB0918.h}
            crop={[376, 464, 198, 250]}
            width={680}
            x={960}
            y={540}
            tilt={1.0}
            at={0}
          >
            <Highlight rect={[382, 570, 188, 48]} at={cue("S50", "license") - s50from} dur={0.45}/>
          </Clipping>
        </CardDrift>
        <SourceTag text={TRIB0918.tag}/>
      </>
    ),
  });

  // 45b. S50b (337.90 -> 341.20): 1915 outdoor American crowd clip (zero White House -> P1-10 fixed!)
  add({
    from: s50crowd,
    to: t("S51") - 0.06,
    el: (
      <>
        <FilmClip src={FILM_CROWD15} from={43.0} rate={0.94} crop={{scale: 1.12, pos: "50% 48%"}} filter="contrast(1.1) brightness(1.06)"/>
        <KeywordStack words={["A CROWD"]} at={[cue("S50", "crowd") - s50crowd]} x={120} y={150} size={66}/>
        <SourceTag text="Lincoln Highway Dedication, 1915 · Prelinger (illustrative)"/>
      </>
    ),
  });

  // 46. S51 (341.20 -> 353.63): SwornStackScene — bright NYT + Highlights on "happy"/"half a dozen" + rising stack (P1-6 fixed!)
  const s51from = t("S51") - 0.06;
  add({
    from: s51from,
    to: t("S52") - 0.06,
    sfx: [
      {at: cue("S51", "happy") - s51from, name: "pen", vol: 0.4},
      {at: cue("S51", "half") - s51from, name: "pen", vol: 0.42},
      {at: cue("S51", "refused") - s51from, name: "tick", vol: 0.42},
      {at: cue("S51", "five") - s51from, name: "paper", vol: 0.48},
    ],
    el: (
      <SwornStackScene
        dur={t("S52") - 0.06 - s51from}
        happyAt={cue("S51", "happy") - s51from}
        halfAt={cue("S51", "half") - s51from}
        refusedAt={cue("S51", "refused") - s51from}
        fiveAt={cue("S51", "five") - s51from}
      />
    ),
  });

  // 47. S52–S53 (353.63 -> 364.19) [GIỮ 3]: Brinkley operating room — no "LIVE", explicit "(illustrative)" (P1-11 fixed!)
  const s52from = t("S52") - 0.06;
  const s52dur = t("S54") - 0.06 - s52from;
  add({
    from: s52from,
    to: t("S54") - 0.06,
    sfx: [{at: cue("S53", "two") - s52from, name: "tick", vol: 0.45}],
    el: (
      <>
        <ImageCamera
          src={OPROOM.src}
          w={OPROOM.w}
          h={OPROOM.h}
          filter="contrast(1.1)"
          keys={[
            {at: 0, rect: focus(494, 410, 960)},
            {at: cue("S52", "Milford") - s52from, rect: focus(450, 440, 740)},
            {at: cue("S52", "table") - s52from, rect: focus(600, 480, 660)},
            {at: cue("S53", "came") - s52from, rect: focus(680, 440, 680)},
            {at: s52dur, rect: focus(560, 450, 760)},
          ]}
        >
          <Spotlight rect={[420, 340, 340, 320]} at={cue("S52", "table") - s52from} imgW={OPROOM.w} imgH={OPROOM.h} strength={0.52}/>
        </ImageCamera>
        <KeywordStack words={["TWO OPERATIONS"]} at={[cue("S53", "two") - s52from]} x={110} y={130} size={48}/>
        <SourceTag text="Brinkley's operating room, 1921 (illustrative)"/>
      </>
    ),
  });

  // 48a. S54 (364.19 -> 367.41): Chicago Tribune col 2 clipping + Stamp "REVOKED"
  const s54from = t("S54") - 0.06;
  add({
    from: s54from,
    to: t("S55") - 0.06,
    transition: "flash",
    sfx: [{at: cue("S54", "license") - s54from, name: "thud", vol: 0.6}],
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={t("S55") - 0.06 - s54from} to={1.06}>
          <Clipping
            src={TRIB0918.src}
            imgW={TRIB0918.w}
            imgH={TRIB0918.h}
            crop={[376, 464, 198, 250]}
            width={680}
            x={960}
            y={540}
            tilt={-0.8}
            at={0}
          />
        </CardDrift>
        <Stamp text="REVOKED" at={cue("S54", "license") - s54from} x={960} y={540} size={110} angle={-10} bg={C.paperCard}/>
        <SourceTag text={TRIB0918.tag}/>
      </>
    ),
  });

  // 48b. S55 (367.41 -> 371.61): Quiet dark beat — small serif text "got well or died" (visible bg avoids blackdetect!)
  const s55from = t("S55") - 0.06;
  add({
    from: s55from,
    to: t("S56") - 0.06,
    el: (
      <PullQuote
        text="got well or died."
        sub="They didn't wait to see."
        subAt={0.02}
        at={cue("S55", "got") - s55from}
        perWord={0.24}
        dur={t("S56") - 0.06 - s55from}
      >
        <Img src={OPROOM.src} style={{width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) blur(10px) brightness(.44) contrast(1.06)"}}/>
        <SourceTag text={OPROOM.tag}/>
      </PullQuote>
    ),
  });

  // 49a. S56a (371.61 -> 373.95): Fishbein LOC portrait ("To the doctors, that was the end of it." — NO "FINISHED" on Fishbein -> P1-1 fixed!)
  const s56from = t("S56") - 0.06;
  const s56man = cue("S56", "The", 1) - 0.08;
  add({
    from: s56from,
    to: s56man,
    el: (
      <>
        <ImageCamera
          src={FISH_LOC.src}
          w={FISH_LOC.w}
          h={FISH_LOC.h}
          filter="contrast(1.1) brightness(.9)"
          keys={[
            {at: 0, rect: focus(1920, 1520, 2240)},
            {at: s56man - s56from, rect: focus(1920, 1780, 2900)},
          ]}
        />
        <SourceTag text={FISH_LOC.tag}/>
      </>
    ),
  });

  // 49b. S56b (373.95 -> 377.17): Cut to BRINKLEY ("The man was dangerous, and now he was finished." -> P1-1 fixed!)
  add({
    from: s56man,
    to: t("S57") - 0.06,
    sfx: [{at: cue("S56", "finished") - s56man, name: "thud", vol: 0.45}],
    el: (
      <>
        <ImageCamera
          src={WIFE.src}
          w={WIFE.w}
          h={WIFE.h}
          filter="grayscale(1) contrast(1.12) brightness(.84)"
          keys={[
            {at: 0, rect: focus(725, 620, 680)},
            {at: t("S57") - 0.06 - s56man, rect: focus(740, 590, 560)},
          ]}
        />
        <KeywordStack words={["BRINKLEY: FINISHED"]} at={[cue("S56", "finished") - s56man]} x={1150} y={590} size={54}/>
        <SourceTag text="Dr. John R. Brinkley, 1921 · Flower (1921), cropped"/>
      </>
    ),
  });

  // 50a. S57a (377.17 -> 381.40): Farmer at kitchen table with crystal radio (keeps WOMENRD <= 2 uses -> P2-14 fixed!)
  const s57from = t("S57") - 0.06;
  const s57sw = cue("S57", "switching") - 1.1;
  add({
    from: s57from,
    to: s57sw,
    el: (
      <>
        <ImageCamera
          src={FARMER.src}
          w={FARMER.w}
          h={FARMER.h}
          filter="contrast(1.08) brightness(.92)"
          keys={[
            {at: 0, rect: focus(640, 460, 740)},
            {at: s57sw - s57from, rect: focus(490, 420, 860)},
          ]}
        />
        <SourceTag text={FARMER.tag}/>
      </>
    ),
  });

  // 50b. S57b (381.40 -> 386.35): WaveMap (kansas-off) — radio waves abruptly cutting off on "switching" + radio static SFX
  add({
    from: s57sw,
    to: t("S58") - 0.06,
    el: (
      <>
        <WaveMap mode="kansas-off" dur={t("S58") - 0.06 - s57sw} at1={cue("S57", "switching") - s57sw}/>
        {radioSfx(cue("S57", "switching") - s57sw, 0.16)}
      </>
    ),
  });

  // 51. S58 (386.35 -> 396.41): Radio Digest 1930 Brinkley + PullQuote (Jesus quote, strictly attributed to HistoryNet, 2018!)
  const s58from = t("S58") - 0.06;
  const s58q = cue("S58", "men") - 0.2;
  add({
    from: s58from,
    to: s58q,
    el: (
      <>
        <ImageCamera
          src={RD_INTRO.src}
          w={RD_INTRO.w}
          h={RD_INTRO.h}
          filter="sepia(.12) contrast(1.08)"
          keys={[
            {at: 0, rect: focus(2260, 2500, 1180)},
            {at: s58q - s58from, rect: focus(2320, 2560, 920)},
          ]}
        />
        <SourceTag text={RD_INTRO.tag}/>
      </>
    ),
  });

  add({
    from: s58q,
    to: t("S59") - 0.06,
    el: (
      <PullQuote
        text="The men in power wanted to do away with Jesus before the common people woke up."
        who="as told by HistoryNet, 2018"
        at={Math.max(0.08, cue("S58", "men") - s58q)}
        perWord={0.26}
        dur={t("S59") - 0.06 - s58q}
      >
        <Img src={RD_INTRO.src} style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "80% 62%", filter: "grayscale(1) blur(10px) brightness(.3)"}}/>
        <SourceTag text={RD_INTRO.tag}/>
      </PullQuote>
    ),
  });

  // 52. S59 (396.41 -> 408.15): Brinkley 1930 campaign ad — Highlight "this prophet", "Truth to the masses", "dangerous procedure"
  const s59from = t("S59") - 0.06;
  const s60chapFrom = 408.15;
  add({
    from: s59from,
    to: s60chapFrom,
    transition: "slide",
    sfx: [
      {at: cue("S59", "prophet") - s59from, name: "pen", vol: 0.45},
      {at: cue("S59", "dangerous") - s59from, name: "pen", vol: 0.45},
    ],
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={s60chapFrom - s59from} to={1.06} origin="46% 72%">
          <Clipping
            src={WRITE_AD.src}
            imgW={WRITE_AD.w}
            imgH={WRITE_AD.h}
            crop={[0, 480, 420, 250]}
            width={1180}
            x={960}
            y={520}
            tilt={-0.6}
            at={0}
          >
            <Highlight rect={[100, 550, 148, 21]} at={cue("S59", "prophet") - s59from} dur={0.45}/>
            <Highlight rect={[16, 571, 226, 21]} at={cue("S59", "Truth") - s59from} dur={0.45}/>
            <Highlight rect={[292, 571, 114, 21]} at={cue("S59", "dangerous") - s59from} dur={0.35}/>
            <Highlight rect={[16, 592, 390, 20]} at={cue("S59", "year") - s59from} dur={0.42}/>
            <Highlight rect={[16, 612, 112, 20]} at={cue("S59", "Lord") - s59from} dur={0.38}/>
          </Clipping>
        </CardDrift>
        <SourceTag text={WRITE_AD.tag}/>
      </>
    ),
  });

  // ========================================================================
  // PART FOUR — The Ballot (Scenes 53–67: S60–S76)
  // ========================================================================

  // 53a. S60a (408.15 -> 410.50): ChapterCard FOUR — The Ballot
  const s60with = cue("S60", "Within") - 0.08;
  add({
    from: s60chapFrom,
    to: s60with,
    transition: "dip",
    sfx: [{at: 0.1, name: "whoosh", vol: 0.4}],
    el: <ChapterCard n="FOUR" title="The Ballot" bgSrc={BALLOT.src} bgTag={BALLOT.tag} dur={s60with - s60chapFrom}/>,
  });

  // 53b. S60b (410.50 -> 415.99): Brinkley Bain portrait (1st & only time in Part 4!) + LowerThird "Candidate for Governor"
  add({
    from: s60with,
    to: t("S61") - 0.06,
    el: (
      <>
        <ImageCamera
          src={BAIN.src}
          w={BAIN.w}
          h={BAIN.h}
          filter="contrast(1.1)"
          keys={[
            {at: 0, rect: focus(1900, 1980, 3240)},
            {at: t("S61") - 0.06 - s60with, rect: focus(1900, 1800, 2680)},
          ]}
        />
        <LowerThird title="John R. Brinkley" sub="Candidate for Governor of Kansas" at={cue("S60", "running") - s60with} hold={4.0}/>
        <SourceTag text={BAIN.tag}/>
      </>
    ),
  });

  // 54. S61 (415.99 -> 425.07): 1920 ballot + 3 Stamps landing on their exact words: NOT ON BALLOT · NO PARTY · NO LICENSE
  const s61from = t("S61") - 0.06;
  add({
    from: s61from,
    to: t("S62") - 0.06,
    sfx: [
      {at: cue("S61", "ballot") - s61from, name: "thud", vol: 0.48},
      {at: cue("S61", "party") - s61from, name: "thud", vol: 0.48},
      {at: cue("S61", "license") - s61from, name: "thud", vol: 0.52},
    ],
    el: (
      <>
        <ImageCamera
          src={BALLOT.src}
          w={BALLOT.w}
          h={BALLOT.h}
          filter="sepia(.16) contrast(1.08) brightness(.85)"
          keys={[
            {at: 0, rect: focus(2820, 5700, 1920)},
            {at: t("S62") - 0.06 - s61from, rect: focus(2820, 6220, 1580)},
          ]}
        />
        <Stamp text="NOT ON BALLOT" at={cue("S61", "ballot") - s61from} x={560} y={320} size={56} angle={-7} bg={C.paperCard}/>
        <Stamp text="NO PARTY" at={cue("S61", "party") - s61from} x={1360} y={480} size={60} angle={6} bg={C.paperCard}/>
        <Stamp text="NO LICENSE" at={cue("S61", "license") - s61from} x={620} y={660} size={60} angle={-5} bg={C.paperCard}/>
        <SourceTag text={BALLOT.tag}/>
      </>
    ),
  });

  // 55. S62 (425.07 -> 427.80): Broadcast studio microphones 1930s push-in ("But Brinkley still had a radio station.")
  const s62from = t("S62") - 0.06;
  add({
    from: s62from,
    to: t("S63") - 0.06,
    transition: "whip",
    el: (
      <>
        <ImageCamera
          src={MICS32.src}
          w={MICS32.w}
          h={MICS32.h}
          filter="contrast(1.12)"
          keys={[
            {at: 0, rect: focus(1920, 1180, 3400)},
            {at: t("S63") - 0.06 - s62from, rect: focus(1960, 1120, 2400)},
          ]}
        />
        <SourceTag text={MICS32.tag}/>
      </>
    ),
  });

  // 56a. S63a (427.80 -> 430.30): RADIO 1924 headphones/mic clip -> 56b BedroomMicCard
  const s63from = t("S63") - 0.06;
  const s63off = cue("S63", "governor's") - 0.1;
  add({
    from: s63from,
    to: s63off,
    el: (
      <>
        <FilmClip src={FILM_RADIO} from={113.0} rate={0.95} crop={{scale: 1.08, pos: "50% 45%"}} filter="contrast(1.1)"/>
        <SourceTag text="Radio Communication, 1924 · NARA (illustrative)"/>
      </>
    ),
  });

  // 56b. S63b (430.30 -> 436.19): BedroomMicCard — mic in office + mic in bedroom
  add({
    from: s63off,
    to: t("S64") - 0.06,
    sfx: [
      {at: Math.max(0.08, cue("S63", "office") - s63off), name: "tick", vol: 0.45},
      {at: cue("S63", "bedroom") - s63off, name: "pop", vol: 0.45},
    ],
    el: (
      <BedroomMicCard
        dur={t("S64") - 0.06 - s63off}
        officeAt={Math.max(0.08, cue("S63", "office") - s63off)}
        bedAt={cue("S63", "bedroom") - s63off}
      />
    ),
  });

  // 57. S64 (436.19 -> 440.63): WaveMap (languages) — ENGLISH · SVENSKA · DEUTSCH
  const s64from = t("S64") - 0.06;
  add({
    from: s64from,
    to: t("S65") - 0.06,
    sfx: [
      {at: cue("S64", "English") - s64from, name: "tick", vol: 0.42},
      {at: cue("S64", "Swedish") - s64from, name: "tick", vol: 0.42},
      {at: cue("S64", "German") - s64from, name: "tick", vol: 0.42},
    ],
    el: (
      <WaveMap
        mode="languages"
        dur={t("S65") - 0.06 - s64from}
        at1={cue("S64", "English") - s64from}
        at2={cue("S64", "Swedish") - s64from}
        at3={cue("S64", "German") - s64from}
      />
    ),
  });

  // 58. S65 (440.63 -> 448.10): NYT Nov 2 col 2 — Highlight "Seventy-five per cent" + 3/4 circle badge
  const s65from = t("S65") - 0.06;
  add({
    from: s65from,
    to: t("S66") - 0.06,
    transition: "slide",
    sfx: [{at: cue("S65", "three") - s65from, name: "pen", vol: 0.45}],
    el: (
      <>
        <ImageCamera
          src={NYT1102.src}
          w={NYT1102.w}
          h={NYT1102.h}
          filter="sepia(.16) contrast(1.08)"
          keys={[
            {at: 0, rect: focus(310, 1030, 480)},
            {at: t("S66") - 0.06 - s65from, rect: focus(310, 1036, 390)},
          ]}
        >
          <Highlight rect={[306, 1023, 103, 11]} at={cue("S65", "three") - s65from} dur={0.4}/>
          <Highlight rect={[224, 1033, 184, 11]} at={cue("S65", "four") - s65from} dur={0.42}/>
          <Highlight rect={[224, 1043, 50, 11]} at={cue("S65", "Brinkley") - s65from} dur={0.3}/>
        </ImageCamera>
        <AccentBadge text="3 in 4" sub="POLITICAL CONVERSATIONS (NYT)" at={cue("S65", "three") - s65from} x={1180} y={140}/>
        <SourceTag text={NYT1102.tag}/>
      </>
    ),
  });

  // 59a. S66a (448.10 -> 453.15): WriteInPractice — writing "J. R. Brinkley" line after line
  const s66from = t("S66") - 0.06;
  const s66school = cue("S66", "back") - 0.12;
  const s66times = cue("S66", "Times") - 0.12;
  add({
    from: s66from,
    to: s66school,
    sfx: [{at: cue("S66", "hand") - s66from, name: "pen", vol: 0.45}],
    el: <WriteInPractice dur={s66school - s66from} startAt={Math.max(0.1, cue("S66", "Every") - s66from)}/>,
  });

  // 59b. S66b (453.15 -> 456.60): Mrs. Fresdahl marking her paper ballot with pencil
  add({
    from: s66school,
    to: s66times,
    el: (
      <>
        <ImageCamera
          src={FRESDAHL.src}
          w={FRESDAHL.w}
          h={FRESDAHL.h}
          filter="contrast(1.08)"
          keys={[
            {at: 0, rect: focus(1890, 1400, 3400)},
            {at: s66times - s66school, rect: focus(1960, 1480, 2600)},
          ]}
        />
        <SourceTag text={FRESDAHL.tag}/>
      </>
    ),
  });

  // 59c. S66c (456.60 -> 462.62): NYT Nov 2 col 2 — Exact Highlights on "Schools of instruction" & "write his name" (no stray underline -> P1-3 fixed!)
  add({
    from: s66times,
    to: t("S67") - 0.06,
    sfx: [
      {at: cue("S66", "schools") - s66times, name: "pen", vol: 0.45},
      {at: cue("S66", "write") - s66times, name: "pen", vol: 0.42},
    ],
    el: (
      <>
        <ImageCamera
          src={NYT1102.src}
          w={NYT1102.w}
          h={NYT1102.h}
          filter="sepia(.16) contrast(1.08)"
          keys={[
            {at: 0, rect: focus(316, 1084, 450)},
            {at: t("S67") - 0.06 - s66times, rect: focus(316, 1090, 380)},
          ]}
        >
          <Highlight rect={[316, 1068, 92, 11]} at={cue("S66", "schools") - s66times} dur={0.32}/>
          <Highlight rect={[224, 1078, 30, 11]} at={cue("S66", "instruction") - s66times} dur={0.25}/>
          <Highlight rect={[224, 1088, 184, 11]} at={cue("S66", "write") - s66times} dur={0.38}/>
          <Highlight rect={[224, 1098, 112, 11]} at={cue("S66", "name") - s66times} dur={0.35}/>
        </ImageCamera>
        <SourceTag text={NYT1102.tag}/>
      </>
    ),
  });

  // 60a. S67a (462.62 -> 467.80): Brinkley 1930 write-in ad + DateTag "DAYS BEFORE THE VOTE" + Underline "to elect him Governor" (P1-13 fixed!)
  const s67from = t("S67") - 0.06;
  const s67jr = cue("S67", "Brinkley") - 0.65;
  add({
    from: s67from,
    to: s67jr,
    transition: "slide",
    sfx: [
      {at: cue("S67", "vote") - s67from, name: "pen", vol: 0.4},
      {at: cue("S67", "version") - s67from, name: "pen", vol: 0.45},
    ],
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={s67jr - s67from} to={1.06} origin="52% 68%">
          <Clipping
            src={WRITE_AD.src}
            imgW={WRITE_AD.w}
            imgH={WRITE_AD.h}
            crop={[406, 468, 405, 160]}
            width={1180}
            x={960}
            y={520}
            tilt={0.7}
            at={0}
          >
            <Underline rect={[530, 493, 232, 20]} at={cue("S67", "vote") - s67from} dur={0.45} weight={3}/>
            <Highlight rect={[414, 517, 388, 22]} at={cue("S67", "version") - s67from} dur={0.5}/>
          </Clipping>
        </CardDrift>
        <DateTag text="DAYS BEFORE THE VOTE" at={cue("S67", "days") - s67from} hideBeforeAt/>
        <SourceTag text={WRITE_AD.tag}/>
      </>
    ),
  });

  // 60b. S67b (467.80 -> 472.42): WriteInRuled — "J. R. Brinkley" accepted, other variants struck through in red
  add({
    from: s67jr,
    to: t("S68") - 0.06,
    sfx: [{at: cue("S67", "Nothing") - s67jr, name: "thud", vol: 0.5}],
    el: (
      <WriteInRuled
        dur={t("S68") - 0.06 - s67jr}
        acceptAt={0.08}
        crossAt={cue("S67", "Nothing") - s67jr}
      />
    ),
  });

  // 61a. S68a (472.42 -> 474.55): Paper ballot top squares (replaces White House KINO -> P1-10 fixed!) -> 61b ElectionCalendar
  const s68from = t("S68") - 0.06;
  const s68it = cue("S68", "It") - 0.06;
  add({
    from: s68from,
    to: s68it,
    el: (
      <>
        <ImageCamera
          src={BALLOT.src}
          w={BALLOT.w}
          h={BALLOT.h}
          filter="sepia(.16) contrast(1.1)"
          keys={[
            {at: 0, rect: focus(1920, 1280, 3240)},
            {at: s68it - s68from, rect: focus(1920, 1480, 2760)},
          ]}
        />
        <DateTag text="NOVEMBER 4, 1930" at={cue("S68", "November") - s68from} size="lg" hideBeforeAt/>
        <SourceTag text={BALLOT.tag}/>
      </>
    ),
  });

  add({
    from: s68it,
    to: t("S69") - 0.06,
    sfx: [{at: cue("S68", "two") - s68it, name: "tick", vol: 0.45}],
    el: <ElectionCalendar dur={t("S69") - 0.06 - s68it} startAt={0.1} endAt={Math.max(1.2, cue("S68", "won") - s68it)}/>,
  });

  // 62a. S69a (477.42 -> 479.85): Harry Woodring LOC portrait -> 62b VoteChart (Woodring & Haucke)
  const s69from = t("S69") - 0.06;
  const s69two = cue("S69", "Two") - 0.1;
  add({
    from: s69from,
    to: s69two,
    el: (
      <>
        <ImageCamera
          src={WOOD_LOC.src}
          w={WOOD_LOC.w}
          h={WOOD_LOC.h}
          filter="contrast(1.08)"
          keys={[
            {at: 0, rect: focus(1920, 1780, 3260)},
            {at: s69two - s69from, rect: focus(1920, 1660, 2800)},
          ]}
        />
        <LowerThird title="Harry H. Woodring" sub="Democrat · Kansas Governor-Elect" at={cue("S69", "Harry") - s69from} hold={2.2}/>
        <SourceTag text={WOOD_LOC.tag}/>
      </>
    ),
  });

  add({
    from: s69two,
    to: t("S70") - 0.06,
    sfx: [
      {at: 0.1, name: "tick", vol: 0.45},
      {at: cue("S69", "Republican") - s69two, name: "tick", vol: 0.45},
    ],
    el: (
      <VoteChart
        stage="top2"
        dur={t("S70") - 0.06 - s69two}
        at1={Math.max(0.06, cue("S69", "Two") - s69two)}
        at2={cue("S69", "Republican") - s69two}
      />
    ),
  });

  // 63. S70–S71 (484.88 -> 494.19): VoteChart adds Brinkley "180,000+" (NO exact number!) + red gap "< 34,000"
  const s70from = t("S70") - 0.06;
  add({
    from: s70from,
    to: t("S72") - 0.06,
    sfx: [
      {at: cue("S70", "hundred") - s70from, name: "tick", vol: 0.48},
      {at: cue("S71", "thirty-four") - s70from, name: "thud", vol: 0.52},
    ],
    el: (
      <VoteChart
        stage="with-brinkley"
        dur={t("S72") - 0.06 - s70from}
        at1={cue("S70", "hundred") - s70from}
        at2={cue("S71", "thirty-four") - s70from}
      />
    ),
  });

  // 64. S72 (494.19 -> 503.79): NYT Nov 16, 1930 — ExcerptPopout centered high above captions + Highlight "35,000 and 50,000" & "spoiled" (P1-2 fixed!)
  const s72from = t("S72") - 0.06;
  add({
    from: s72from,
    to: t("S73") - 0.06,
    transition: "slide",
    sfx: [
      {at: cue("S72", "thirty-five") - s72from, name: "paper", vol: 0.45},
      {at: cue("S72", "spoiled") - s72from, name: "pen", vol: 0.45},
    ],
    el: (
      <>
        <ExcerptPopout
          src={NYT1116.src}
          imgW={NYT1116.w}
          imgH={NYT1116.h}
          box={[470, 1682, 182, 42]}
          viewRect={[395, 1612, 340, 191]}
          at={cue("S72", "thirty-five") - s72from}
          dur={t("S73") - 0.06 - s72from}
          pad={6}
        >
          <Highlight rect={[540, 1683, 78, 13]} at={cue("S72", "thirty-five") - s72from + 0.2} dur={0.45}/>
          <Highlight rect={[498, 1693, 38, 13]} at={cue("S72", "spoiled") - s72from} dur={0.4}/>
          <Underline rect={[472, 1702, 178, 10]} at={cue("S72", "unable") - s72from} dur={0.45} weight={2.2}/>
        </ExcerptPopout>
        <DateTag text="THE NEW YORK TIMES · NOV. 16, 1930" at={cue("S72", "Times") - s72from} hideBeforeAt/>
        <SourceTag text={NYT1116.tag}/>
      </>
    ),
  });

  // 65. S73 (503.79 -> 509.89) [KEY PAYOFF SCENE]: VoteChart — "35,000–50,000 (estimate)" block drops & exceeds 34,000 gap!
  const s73from = t("S73") - 0.06;
  add({
    from: s73from,
    to: t("S74") - 0.06,
    sfx: [{at: cue("S73", "Even") - s73from, name: "thud", vol: 0.6}],
    el: (
      <VoteChart
        stage="spoiled-drop"
        dur={t("S74") - 0.06 - s73from}
        at1={cue("S73", "Even") - s73from}
        at2={cue("S73", "gap") - s73from}
      />
    ),
  });

  // 66. S74 (509.89 -> 517.44): NYT Nov 16 callback — Highlight "Even the politicians admit" & "he would have been elected"
  const s74from = t("S74") - 0.06;
  add({
    from: s74from,
    to: t("S75") - 0.06,
    transition: "slide",
    sfx: [
      {at: cue("S74", "politicians") - s74from, name: "pen", vol: 0.45},
      {at: cue("S74", "elected") - s74from, name: "pen", vol: 0.48},
    ],
    el: (
      <>
        <ImageCamera
          src={NYT1116.src}
          w={NYT1116.w}
          h={NYT1116.h}
          filter="sepia(.16) contrast(1.08)"
          keys={[
            {at: 0, rect: focus(564, 1732, 320)},
            {at: t("S75") - 0.06 - s74from, rect: focus(564, 1742, 270)},
          ]}
        >
          <Highlight rect={[511, 1711, 137, 13]} at={cue("S74", "politicians") - s74from} dur={0.45}/>
          <Highlight rect={[578, 1738, 71, 13]} at={cue("S74", "would") - s74from} dur={0.3}/>
          <Highlight rect={[474, 1748, 66, 12]} at={cue("S74", "elected") - s74from} dur={0.35}/>
        </ImageCamera>
        <SourceTag text={NYT1116.tag}/>
      </>
    ),
  });

  // 67a. S75 (517.44 -> 523.83): Goats callback ("Not because the whole state believed in the goats.")
  const s75from = t("S75") - 0.06;
  add({
    from: s75from,
    to: t("S76") - 0.06,
    el: (
      <>
        <ImageCamera
          src={GOATS.src}
          w={GOATS.w}
          h={GOATS.h}
          filter="grayscale(1) contrast(1.14) brightness(.85)"
          keys={[
            {at: 0, rect: focus(495, 310, 940)},
            {at: t("S76") - 0.06 - s75from, rect: focus(495, 310, 740)},
          ]}
        />
        <Stamp text="NOT THE GOATS" at={cue("S75", "Not") - s75from} x={960} y={500} size={82} angle={-7} bg={C.paperCard}/>
        <SourceTag text={GOATS.tag}/>
      </>
    ),
  });

  // 67b. S76a (523.83 -> 527.55): Farmer at kitchen table with crystal radio (keeps WOMENRD <= 2 uses -> P2-14 fixed!)
  const s76from = t("S76") - 0.06;
  const s76now = cue("S76", "answered") - 0.1;
  add({
    from: s76from,
    to: s76now,
    el: (
      <>
        <ImageCamera
          src={FARMER.src}
          w={FARMER.w}
          h={FARMER.h}
          filter="contrast(1.08) brightness(.9)"
          keys={[
            {at: 0, rect: focus(520, 420, 960)},
            {at: s76now - s76from, rect: focus(640, 445, 760)},
          ]}
        />
        <SourceTag text={FARMER.tag}/>
      </>
    ),
  });

  // 67c. S76b (527.55 -> 532.55): WaveMap (keep-voice) — Thesis "They were voting to keep the voice on." ONLY on "turn"
  const s77chapFrom = 532.55;
  add({
    from: s76now,
    to: s77chapFrom,
    el: <WaveMap mode="keep-voice" dur={s77chapFrom - s76now} at1={cue("S76", "turn") - s76now}/>,
  });

  // ========================================================================
  // PART FIVE — The Border (Scenes 68–74: S77–S84)
  // ========================================================================

  // 68a. S77a (532.55 -> 534.60): ChapterCard FIVE — The Border
  const s77fed = cue("S77", "nineteen") - 0.1;
  add({
    from: s77chapFrom,
    to: s77fed,
    transition: "dip",
    sfx: [{at: 0.1, name: "whoosh", vol: 0.4}],
    el: <ChapterCard n="FIVE" title="The Border" bgSrc={DELRIO.src} bgTag={DELRIO.tag} dur={s77fed - s77chapFrom}/>,
  });

  // 68b. S77b (534.60 -> 540.53): KFKB Commerce Card 1926 cropped tightly onto typed lines (no 60% blank card -> P2-18 fixed!)
  add({
    from: s77fed,
    to: t("S78") - 0.06,
    sfx: [{at: cue("S77", "lost") - s77fed, name: "thud", vol: 0.58}],
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={t("S78") - 0.06 - s77fed} to={1.05}>
          <div style={{position: "absolute", left: 450, top: 270, width: 1020, padding: "30px 34px 36px", backgroundColor: C.paperCard, border: `3px solid ${C.ink}`, boxShadow: "0 24px 60px rgba(0,0,0,0.65)", transform: "rotate(1.1deg)"}}>
            <div style={{width: 952, height: 344, overflow: "hidden", position: "relative", backgroundColor: "#fff", border: "1px solid rgba(22,18,13,0.18)"}}>
              <Img
                src={KFKB26.src}
                style={{
                  position: "absolute", left: -24, top: 8, width: 1340, height: "auto", maxWidth: "none",
                  filter: "grayscale(1) sepia(.28) contrast(1.22)",
                }}
              />
            </div>
            <div style={{fontFamily: FONT.serif, fontStyle: "italic", fontSize: 26, color: C.ink, textAlign: "center", marginTop: 18}}>
              KFKB License Record (cropped) · U.S. Dept. of Commerce
            </div>
          </div>
        </CardDrift>
        <DateTag text="FEB. 1931 · 47 F.2d 670" at={Math.max(0.08, cue("S77", "thirty-one") - s77fed)} hideBeforeAt/>
        <Stamp text="OFF THE AIR" at={cue("S77", "lost") - s77fed} x={960} y={530} size={102} angle={-9} bg={C.paperCard}/>
        <SourceTag text={KFKB26.tag}/>
      </>
    ),
  });

  // 69a. S78a (540.53 -> 547.20): Real PD EB1911 US Map — Route Milford -> Rio Grande -> Mexico + waves reaching Canada
  const s78from = t("S78") - 0.06;
  const s78del = cue("S78", "clear") - 0.1;
  add({
    from: s78from,
    to: s78del,
    sfx: [{at: cue("S78", "Rio") - s78from, name: "pen", vol: 0.45}],
    el: (
      <WaveMap
        mode="border"
        dur={s78del - s78from}
        at1={cue("S78", "Rio") - s78from}
        at2={cue("S78", "Mexico") - s78from}
        at3={cue("S78", "regulators") - s78from}
      />
    ),
  });

  // 69b. S78b (547.20 -> 551.80): Del Rio, Texas photo (1910–1930) + "REPORTEDLY HEARD IN CANADA"
  add({
    from: s78del,
    to: t("S79") - 0.06,
    el: (
      <>
        <ImageCamera
          src={DELRIO.src}
          w={DELRIO.w}
          h={DELRIO.h}
          filter="contrast(1.1)"
          keys={[
            {at: 0, rect: focus(410, 250, 790)},
            {at: t("S79") - 0.06 - s78del, rect: focus(430, 250, 660)},
          ]}
        />
        <LowerThird title="Del Rio, Texas" sub="Across the Rio Grande from Brinkley's Mexican transmitter" at={0.12} hold={3.8}/>
        <KeywordStack words={["REPORTEDLY HEARD IN CANADA"]} at={[cue("S78", "Canada") - s78del]} x={1020} y={130} size={42}/>
        <SourceTag text={DELRIO.tag}/>
      </>
    ),
  });

  // 70. S79 (551.80 -> 555.64): Alf Landon Print on Desk + 1932 LOST / 1934 LOST
  const s79from = t("S79") - 0.06;
  add({
    from: s79from,
    to: t("S80") - 0.06,
    sfx: [{at: cue("S79", "lost") - s79from, name: "thud", vol: 0.48}],
    el: (
      <LandonLossesScene
        dur={t("S80") - 0.06 - s79from}
        twiceAt={cue("S79", "twice") - s79from}
        lostAt={cue("S79", "lost") - s79from}
      />
    ),
  });

  // 71a1. S80a1 (555.64 -> 558.20): Fishbein portrait ("He sued Morris Fishbein for libel." — NO stamp on Fishbein -> P1-1 fixed!)
  const s80from = t("S80") - 0.06;
  const s80lost = cue("S80", "He", 1) - 0.08;
  const s80app = cue("S80", "appeals") - 0.1;
  add({
    from: s80from,
    to: s80lost,
    el: (
      <>
        <ImageCamera
          src={FISH_LOC.src}
          w={FISH_LOC.w}
          h={FISH_LOC.h}
          filter="contrast(1.1)"
          keys={[
            {at: 0, rect: focus(1920, 1740, 3100)},
            {at: s80lost - s80from, rect: focus(1920, 1680, 2740)},
          ]}
        />
        <LowerThird title="Dr. Morris Fishbein" sub="Defendant in Brinkley's libel suit" at={0.08} hold={2.2}/>
        <SourceTag text={FISH_LOC.tag}/>
      </>
    ),
  });

  // 71a2. S80a2 (558.20 -> 560.20): Cut to BRINKLEY before slamming "LIBEL SUIT LOST" (P1-1 fixed!)
  add({
    from: s80lost,
    to: s80app,
    sfx: [{at: cue("S80", "lost") - s80lost, name: "thud", vol: 0.48}],
    el: (
      <>
        <Desk kind="wood"/>
        <CardDrift dur={s80app - s80lost} to={1.06} origin="48% 50%">
          <Print src={POSTCARD.src} h={800} x={640} y={530} tilt={-1.5} at={0} dur={0.25} from="left"/>
        </CardDrift>
        <Stamp text="LIBEL SUIT LOST" at={cue("S80", "lost") - s80lost} x={1300} y={500} size={68} angle={-8} bg={C.paperCard}/>
        <SourceTag text={POSTCARD.tag}/>
      </>
    ),
  });

  // 71b. S80b (560.20 -> 567.93): CourtQuote — Brinkley v. Fishbein, 110 F.2d 62 (exact verbatim quote only in quotes -> P2-8 fixed!)
  add({
    from: s80app,
    to: t("S81") - 0.06,
    transition: "slide",
    el: (
      <CourtQuote
        dur={t("S81") - 0.06 - s80app}
        cite="Brinkley v. Fishbein, 110 F.2d 62 (5th Cir. 1940)"
        label="Court ruling excerpt"
        labelPill
        lines={[
          {text: "Facts supported calling him a charlatan and quack", at: cue("S80", "charlatan") - s80app, quoted: false},
          {text: "in the ordinary, well-understood meaning of those words.", at: cue("S80", "ordinary") - s80app, quoted: true},
        ]}
      />
    ),
  });

  // ---- TONE SHIFT: S81–S82 (567.93 -> 578.71) — SOMBER, QUIET, ZERO UPBEAT SFX ----

  // 72. S81–S82 (567.93 -> 578.71): CostLedgerScene — secondary-source label, 48px readable rows on exact cues (P0-2 & P1-9 fixed!)
  const s81from = t("S81") - 0.06;
  add({
    from: s81from,
    to: t("S83") - 0.06,
    transition: "dip",
    el: (
      <CostLedgerScene
        dur={t("S83") - 0.06 - s81from}
        costAt={cue("S81", "cost") - s81from}
        countedAt={cue("S81", "counted") - s81from}
        suedAt={cue("S81", "sued") - s81from}
        dozenAt={cue("S81", "dozen") - s81from}
        diedAt={cue("S81", "died") - s81from}
        trustedAt={cue("S82", "trusted") - s81from}
      />
    ),
  });

  // 73. S83 (578.71 -> 584.96): Brinkley Bain portrait slowly darkening/fading + DateTag 1941 & 1942
  const s83from = t("S83") - 0.06;
  add({
    from: s83from,
    to: t("S84") - 0.06,
    el: (
      <>
        <ImageCamera
          src={BAIN.src}
          w={BAIN.w}
          h={BAIN.h}
          filter="grayscale(1) contrast(1.14) brightness(.72)"
          keys={[
            {at: 0, rect: focus(1900, 1860, 2900)},
            {at: t("S84") - 0.06 - s83from, rect: focus(1900, 1980, 3400)},
          ]}
        />
        <DateTag text="1941 · BANKRUPT" at={cue("S83", "forty-one") - s83from} hideBeforeAt/>
        <KeywordStack words={["DIED 1942 · AGE 56"]} at={[cue("S83", "dead") - s83from]} x={1180} y={620} size={50}/>
        <SourceTag text={BAIN.tag}/>
      </>
    ),
  });

  // 74. S84 (584.96 -> 596.00): WaveMap (border-fade) — stations bloom from "giant" to "pouring", Acuña shuts last in 1986 (P1-13 & P2-7 fixed!)
  const s84from = t("S84") - 0.06;
  const s85from = t("S85") - 0.06;
  add({
    from: s84from,
    to: s85from,
    el: (
      <>
        <WaveMap
          mode="border-fade"
          dur={s85from - s84from}
          at1={cue("S84", "giant") - s84from}
          at2={cue("S84", "eighty-six") - s84from}
        />
        {radioSfx(cue("S84", "shut") - s84from, 0.14)}
      </>
    ),
  });

  // ========================================================================
  // END / CALLBACKS (Scenes 75–78: S85–S90, 9:56 -> 10:35)
  // ========================================================================

  // 75a. S85a (596.71 -> 600.20): 1920 ballot callback -> 75b WriteIn pencil on empty line
  const s85pen = cue("S85", "pencil") - 0.12;
  add({
    from: s85from,
    to: s85pen,
    transition: "dip",
    el: (
      <>
        <ImageCamera
          src={BALLOT.src}
          w={BALLOT.w}
          h={BALLOT.h}
          filter="sepia(.16) contrast(1.1)"
          keys={[
            {at: 0, rect: focus(2820, 5800, 1740)},
            {at: s85pen - s85from, rect: focus(2850, 6320, 1420)},
          ]}
        />
        <DateTag text="NOVEMBER 1930" at={cue("S85", "November") - s85from} hideBeforeAt/>
        <SourceTag text={BALLOT.tag}/>
      </>
    ),
  });

  // 75b+75c. S85b–S86 (600.20 -> 609.87): Continuous WriteIn finishing full "J. R. Brinkley" + X & "NEARLY 200,000 VOTERS" (replaces 5th White House KINO -> P1-10 fixed!)
  add({
    from: s85pen,
    to: t("S87") - 0.06,
    sfx: [
      {at: Math.max(0.15, cue("S85", "empty") - s85pen), name: "pen", vol: 0.45},
      {at: cue("S86", "Nearly") - s85pen, name: "tick", vol: 0.42},
      {at: cue("S86", "wrote") - s85pen, name: "pen", vol: 0.42},
    ],
    el: (
      <>
        <WriteIn
          text="J. R. Brinkley"
          startAt={Math.max(0.15, cue("S85", "empty") - s85pen)}
          writeDur={2.8}
          checkAt={cue("S86", "name") - s85pen}
          dur={t("S87") - 0.06 - s85pen}
        />
        <KeywordStack words={["NEARLY 200,000 VOTERS"]} at={[cue("S86", "Nearly") - s85pen]} x={1150} y={76} size={46}/>
      </>
    ),
  });

  // 76a. S87 (609.87 -> 614.54): Operating room (different wide grayscale callback)
  const s87from = t("S87") - 0.06;
  add({
    from: s87from,
    to: t("S88") - 0.06,
    el: (
      <>
        <ImageCamera
          src={OPROOM.src}
          w={OPROOM.w}
          h={OPROOM.h}
          filter="grayscale(1) contrast(1.12) brightness(.86)"
          keys={[
            {at: 0, rect: focus(500, 420, 960)},
            {at: t("S88") - 0.06 - s87from, rect: focus(540, 440, 820)},
          ]}
        />
        <SourceTag text={OPROOM.tag}/>
      </>
    ),
  });

  // 76b. S88 (614.54 -> 617.45): Envelopes on Desk callback ("They were voting for the man who read their letters.")
  const s88from = t("S88") - 0.06;
  add({
    from: s88from,
    to: t("S89") - 0.06,
    el: <CodeNameEnvelopes dur={t("S89") - 0.06 - s88from} ats={[0.05, 0.35, 0.65]}/>,
  });

  // 77a. S89a (617.45 -> 620.90): Flower 1921 title page dark callback ("Not the goats." — avoids 5th goats repeat -> P2-15 fixed!)
  const s89from = t("S89") - 0.06;
  const s89not61 = cue("S89", "Not", 1) - 0.08;
  const s89feel = cue("S89", "feeling") - 0.15;
  add({
    from: s89from,
    to: s89not61,
    el: (
      <>
        <ImageCamera
          src={FLOWERCV.src}
          w={FLOWERCV.w}
          h={FLOWERCV.h}
          filter="grayscale(1) contrast(1.14) brightness(.72)"
          keys={[
            {at: 0, rect: focus(880, 680, 1420)},
            {at: s89not61 - s89from, rect: focus(880, 660, 1200)},
          ]}
        />
        <KeywordStack words={["NOT THE GOATS"]} at={[cue("S89", "goats") - s89from]} x={110} y={140} size={52}/>
        <SourceTag text={FLOWERCV.tag}/>
      </>
    ),
  });

  // 77b. S89b (620.90 -> 622.90): "Not number sixty-one." quick card over p.165
  add({
    from: s89not61,
    to: s89feel,
    el: (
      <>
        <ImageCamera
          src={FRC_P165.src}
          w={FRC_P165.w}
          h={FRC_P165.h}
          filter="grayscale(1) contrast(1.08) brightness(.55)"
          keys={[
            {at: 0, rect: focus(900, 1820, 1480)},
            {at: s89feel - s89not61, rect: focus(900, 1820, 1340)},
          ]}
        />
        <AccentBadge text="NOT NO. 61" at={Math.max(0.05, cue("S89", "sixty-one") - s89not61)} x={680} y={420}/>
        <SourceTag text={FRC_P165.tag}/>
      </>
    ),
  });

  // 77c. S89c (622.90 -> 626.40): Farmer listening to crystal radio ("someone was listening.")
  add({
    from: s89feel,
    to: t("S90") - 0.06,
    el: (
      <>
        <ImageCamera
          src={FARMER.src}
          w={FARMER.w}
          h={FARMER.h}
          filter="contrast(1.08) brightness(.9)"
          keys={[
            {at: 0, rect: focus(535, 425, 960)},
            {at: t("S90") - 0.06 - s89feel, rect: focus(600, 415, 780)},
          ]}
        />
        <SourceTag text={FARMER.tag}/>
      </>
    ),
  });

  // 78. S90 (626.40 -> LAST ~635.26): QuestionCard over blurred drifting WriteIn — held ~3.5s with soft fading radio room tone (P2-3 fixed!)
  const s90from = t("S90") - 0.06;
  add({
    from: s90from,
    to: LAST,
    transition: "dip",
    el: (
      <AbsoluteFill>
        <AbsoluteFill style={{filter: "blur(10px) brightness(0.32)"}}>
          <WriteIn text="J. R. Brinkley" startAt={0.05} writeDur={4.5} dur={LAST - s90from} bgMode/>
        </AbsoluteFill>
        <AbsoluteFill style={{backgroundColor: "rgba(10,8,5,0.42)"}}/>
        <QuestionCard
          dur={LAST - s90from}
          transparentBg
          question="So who do you trust more?"
          at={Math.max(0.12, cue("S90", "who") - s90from)}
          iconAt={0.12}
          ruleAt={cue("S90", "trust") - s90from}
          post={{text: "The voice that answers you — or the expert you've never met?", at: cue("S90", "voice") - s90from}}
        />
        <CardLabel text="Illustration" pill/>
        <Sequence from={Math.max(0, Math.round((tEnd("S90") - 0.7 - s90from) * FPS))}>
          <Audio src={staticFile("en-fx/sfx/radio-tail.wav")} volume={0.18}/>
        </Sequence>
      </AbsoluteFill>
    ),
  });

  return s;
};

const SCENES = scenes();

export const EnEp03Brinkley: React.FC = () => (
  <AbsoluteFill>
    <EpisodeTrack
      scenes={SCENES}
      narration={staticFile("en-ep03-brinkley/vo/narration.wav")}
      lines={CAPTION_LINES}
      keepQuotes
      hideCaptions={[
        [cue("S10", "anyone") - 0.18, t("S11") - 0.06],     // PullQuote HistoryNet
        [cue("S39", "listening") - 0.25, t("S40") - 0.06],  // MailStorm thesis "Somebody was finally listening."
        [t("S41") - 0.06, 278.05],                           // QuestionCard #1
        [cue("S55", "got") - 0.1, t("S56") - 0.06],          // PullQuote "got well or died"
        [cue("S58", "men") - 0.2, t("S59") - 0.06],          // PullQuote Jesus (HistoryNet)
        [cue("S80", "appeals") - 0.1, t("S81") - 0.06],      // CourtQuote 110 F.2d 62
        [cue("S82", "trusted") - 0.35, t("S83") - 0.06],     // CostLedgerScene S82 line
        [t("S90") - 0.06, LAST],                             // QuestionCard #2 (End)
      ]}
    />
  </AbsoluteFill>
);
