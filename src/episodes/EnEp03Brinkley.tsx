// EN-EP03: "Why Kansas Almost Elected a Goat Gland Doctor" (Dr. John R. Brinkley)
// T-EN39 Part B: First 60s+ hook cut (Scenes 1–13, S01 through end of S12, ~71.4s).
// Narration: George via ElevenLabs (90 lines, timing.json). Visuals: public-domain scans, photos, archival film, and labelled illustrations.
import React from "react";
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {
  CardDrift, CardLabel, ChapterCard, DateTag, Desk, DossierCard, EpisodeTrack, ExcerptPopout,
  FilmClip, Highlight, ImageCamera, KeywordStack, LowerThird, PaperBg, Print, PullQuote,
  SourceTag, Underline, WriteIn, focus,
  type Line, type Rect, type Scene,
} from "../en-fx";
import {C, EASE, FONT, FPS} from "../en-fx/theme";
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

// Hook ends cleanly after S12 (71.02s) and before S13 begins (71.47s)
const HOOK_END = 71.4;
export const EN_EP03_HOOK_DURATION = Math.floor(HOOK_END * FPS);

// ---- verified image & film assets (measured px) ------------------------
const BALLOT   = {src: raw("context/ballot-1920-dpla.jpg"), w: 3840, h: 8007, tag: "1920 sample ballot · DPLA (illustrative)"};
const TRIB0918 = {src: raw("newspapers/chicago-tribune-1930-09-18-license-revoked.jpg"), w: 1811, h: 2314, tag: "Chicago Daily Tribune, Sept. 18, 1930"};
const BAIN     = {src: raw("brinkley/brinkley-portrait-loc-bain.jpg"), w: 3840, h: 5232, tag: "Dr. J. R. Brinkley · Bain News Service / Library of Congress"};
const GOATS    = {src: raw("brinkley/brinkley-toggenburg-goats-1921.jpg"), w: 990, h: 591, tag: "Toggenburg goats, Milford, Kansas · Flower (1921)"};
const POSTCARD = {src: raw("brinkley/brinkley-postcard-milford.jpg"), w: 2226, h: 3138, tag: "J. R. Brinkley postcard, Milford, KS, c. 1920s · Wikimedia Commons"};
const FARMER   = {src: raw("radio/farmer-crystal-radio-1922.jpg"), w: 1054, h: 822, tag: "Farmer with crystal radio, c. 1922 · USDA (illustrative)"};
const OPROOM   = {src: raw("brinkley/brinkley-operating-room-1921.jpg"), w: 988, h: 790, tag: "Brinkley Hospital operating room, 1921 · Flower (1921)"};
const P1922    = {src: raw("brinkley/brinkley-portrait-1922.jpg"), w: 610, h: 969, tag: "Dr. John R. Brinkley · The Brinkley Operation (1922)"};
const WIFE     = {src: raw("brinkley/brinkley-and-wife-1921.jpg"), w: 1186, h: 1800, tag: "Dr. & Mrs. John R. Brinkley, 1921 · Flower (1921)"};
const HOSPITAL = {src: raw("brinkley/brinkley-hospital-milford.jpg"), w: 3139, h: 2261, tag: "Brinkley Hospital, Milford, Kansas, c. 1920s · Wikimedia Commons"};
const FLOWER32 = {src: raw("docs/flower-1921-billy-page.jpg"), w: 1762, h: 2584, tag: "Sydney B. Flower, The Goat-Gland Transplantation (1921), p. 32"};
const FLOWERCV = {src: raw("docs/flower-1921-title-page.jpg"), w: 1762, h: 2584};

const FILM_KINO  = filmFile("kinograms-newsreel-1924.mp4");
const FILM_WHEAT = filmFile("wheats-worth-1920s-prelinger.mp4");

// ---- episode-local labelled archival illustrations ---------------------

/** Archival parchment Kansas state outline map (replaces the wrong Belleville Sanborn street map). */
const KansasMapCard: React.FC<{
  dur: number;
  mode: "state" | "milford";
  titleAt: number;
  subAt: number;
  pinAt?: number;
}> = ({dur, mode, titleAt, subAt, pinAt = 0.2}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tSec = f / FPS;

  const titleOp = EASE(interpolate(tSec, [titleAt, titleAt + 0.3], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  const subOp = EASE(interpolate(tSec, [subAt, subAt + 0.35], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  const borderP = EASE(interpolate(tSec, [0, 0.7], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  const pinSpring = mode === "milford" && tSec >= pinAt
    ? spring({frame: (tSec - pinAt) * fps, fps, config: {damping: 12, stiffness: 170}})
    : 0;

  // Accurate Kansas outline (102°W..94.6°W, 40°N..37°N) with the northeast Missouri River notch
  const ksPath = "M 360 300 L 1460 300 L 1480 342 L 1515 376 L 1538 422 L 1562 454 L 1560 790 L 360 790 Z";
  // Kansas River & Republican River approximation running past Milford (~39.17°N, 96.91°W) toward Kansas City
  const riverPath = "M 1185 304 Q 1210 380 1236 446 Q 1330 462 1418 456 Q 1495 452 1554 446";
  // Milford, KS real coordinates mapped onto polygon (~73.5% across, ~28.5% down)
  const milX = 1236;
  const milY = 442;
  // Topeka (~95.68°W, 39.05°N)
  const topX = 1412;
  const topY = 456;

  // Camera zoom: gentle push on full state, or zoom smoothly toward Milford
  const scale = mode === "milford"
    ? interpolate(tSec, [0, dur], [1.0, 1.38], {extrapolateRight: "clamp"})
    : interpolate(tSec, [0, dur], [1.0, 1.09], {extrapolateRight: "clamp"});
  const origin = mode === "milford" ? "69% 43%" : "50% 50%";

  return (
    <PaperBg>
      <AbsoluteFill style={{transform: `scale(${scale.toFixed(4)})`, transformOrigin: origin}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {/* Engraved atlas graticule */}
          {[220, 440, 660, 880].map((y) => (
            <line key={`h${y}`} x1={0} y1={y} x2={1920} y2={y} stroke={C.muted} strokeWidth={1} opacity={0.25}/>
          ))}
          {[280, 560, 840, 1120, 1400, 1680].map((x) => (
            <line key={`v${x}`} x1={x} y1={0} x2={x} y2={1080} stroke={C.muted} strokeWidth={1} opacity={0.25}/>
          ))}

          {/* Neighboring state reference labels */}
          <text x={960} y={220} textAnchor="middle" fontFamily={FONT.serif} fontSize={26} letterSpacing={14} fill={C.muted} opacity={0.55}>NEBRASKA</text>
          <text x={960} y={910} textAnchor="middle" fontFamily={FONT.serif} fontSize={26} letterSpacing={14} fill={C.muted} opacity={0.55}>OKLAHOMA</text>
          <text x={1740} y={560} textAnchor="middle" fontFamily={FONT.serif} fontSize={24} letterSpacing={10} fill={C.muted} opacity={0.5}>MISSOURI</text>
          <text x={175} y={560} textAnchor="middle" fontFamily={FONT.serif} fontSize={24} letterSpacing={10} fill={C.muted} opacity={0.5}>COLORADO</text>

          {/* Kansas fill & double border */}
          <path d={ksPath} fill="#e6d6b5" stroke="none"/>
          <path
            d={ksPath}
            fill="none"
            stroke={C.ink}
            strokeWidth={5}
            strokeLinejoin="round"
            strokeDasharray={3600}
            strokeDashoffset={3600 * (1 - borderP)}
          />
          <path d={ksPath} fill="none" stroke={C.red} strokeWidth={2.5} opacity={0.65 * borderP}/>

          {/* Kansas & Republican rivers */}
          <path d={riverPath} fill="none" stroke={C.water} strokeWidth={4} opacity={0.55} strokeLinecap="round"/>

          {/* Topeka reference dot */}
          <circle cx={topX} cy={topY} r={5} fill={C.ink} opacity={0.6}/>
          <text x={topX + 12} y={topY + 24} fontFamily={FONT.serif} fontSize={20} fill={C.ink} opacity={0.65}>Topeka</text>

          {mode === "state" ? (
            <g>
              <text
                x={950}
                y={565}
                textAnchor="middle"
                fontFamily={FONT.serif}
                fontSize={126}
                fontWeight={700}
                letterSpacing={24}
                fill={C.ink}
                opacity={titleOp}
              >
                KANSAS
              </text>
              <line
                x1={660}
                y1={606}
                x2={660 + 580 * subOp}
                y2={606}
                stroke={C.red}
                strokeWidth={5}
              />
              <text
                x={950}
                y={668}
                textAnchor="middle"
                fontFamily={FONT.sans}
                fontSize={34}
                fontWeight={700}
                letterSpacing={9}
                fill={C.red}
                opacity={subOp}
              >
                GOVERNOR&apos;S RACE · 1930
              </text>
            </g>
          ) : (
            <g>
              <text x={690} y={640} textAnchor="middle" fontFamily={FONT.serif} fontSize={78} fontWeight={700} letterSpacing={18} fill={C.ink} opacity={0.22}>
                KANSAS
              </text>
              {/* Expanding locator ring around Milford */}
              {pinSpring > 0.01 ? (
                <g transform={`translate(${milX}, ${milY})`}>
                  <circle r={18 + pinSpring * 26} fill="none" stroke={C.red} strokeWidth={2.5} opacity={Math.max(0, 0.7 - pinSpring * 0.35)}/>
                  <g transform={`translate(0, ${(-38 * (1 - pinSpring)).toFixed(1)}) scale(${pinSpring.toFixed(3)})`}>
                    <path d="M 0 0 C -14 -20 -20 -32 -20 -44 A 20 20 0 1 1 20 -44 C 20 -32 14 -20 0 0 Z" fill={C.red} stroke="#fff" strokeWidth={2.5}/>
                    <circle cx={0} cy={-44} r={7} fill="#fff"/>
                  </g>
                </g>
              ) : null}
              {/* Milford label box */}
              <g opacity={titleOp} transform={`translate(${milX - 180}, ${milY - 128})`}>
                <rect x={0} y={0} width={360} height={62} rx={4} fill={C.ink} opacity={0.9}/>
                <text x={180} y={42} textAnchor="middle" fontFamily={FONT.serif} fontSize={34} fontWeight={700} letterSpacing={3} fill={C.paper}>
                  MILFORD, KS
                </text>
              </g>
              {/* Population callout on "Population" */}
              <g opacity={subOp} transform={`translate(${milX - 190}, ${milY + 26})`}>
                <rect x={0} y={0} width={380} height={58} rx={4} fill={C.red}/>
                <text x={190} y={39} textAnchor="middle" fontFamily={FONT.sans} fontSize={28} fontWeight={700} letterSpacing={4} fill="#fff">
                  POPULATION ~300
                </text>
              </g>
            </g>
          )}
        </svg>
      </AbsoluteFill>
      <CardLabel text="Kansas map · Illustration"/>
    </PaperBg>
  );
};

/** Crowd film + bold archival counting BigNumber overlay (Scene 4, S03). */
const CrowdBigNumber: React.FC<{dur: number; numAt: number; labelAt: number}> = ({dur, numAt, labelAt}) => {
  const f = useCurrentFrame();
  const tSec = f / FPS;
  const countP = EASE(interpolate(tSec, [numAt, numAt + 1.05], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  const numOp = interpolate(tSec, [numAt, numAt + 0.2], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const lblOp = interpolate(tSec, [labelAt, labelAt + 0.25], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const val = Math.round(180000 * countP);
  const drift = interpolate(tSec, [0, dur], [1, 1.06], {extrapolateRight: "clamp"});

  return (
    <AbsoluteFill>
      <FilmClip src={FILM_KINO} from={77.2} rate={0.92} crop={{scale: 1.1, pos: "50% 45%"}} filter="grayscale(1) contrast(1.18) brightness(0.62)"/>
      <AbsoluteFill style={{background: "radial-gradient(ellipse at center, rgba(12,10,7,0.38) 0%, rgba(12,10,7,0.82) 100%)"}}/>
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", transform: `scale(${drift.toFixed(4)})`}}>
        <div style={{textAlign: "center", fontFamily: FONT.serif}}>
          <div style={{
            fontSize: 210,
            fontWeight: 700,
            color: C.paper,
            letterSpacing: -3,
            textShadow: "0 10px 36px rgba(0,0,0,0.9)",
            opacity: numOp,
            transform: `translateY(${((1 - numOp) * 24).toFixed(1)}px)`,
          }}>
            {val.toLocaleString("en-US")}+
          </div>
          <div style={{
            display: "inline-block",
            marginTop: 12,
            padding: "10px 28px",
            backgroundColor: C.red,
            color: "#fff",
            fontFamily: FONT.sans,
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: 7,
            borderRadius: 4,
            opacity: lblOp,
            transform: `translateY(${((1 - lblOp) * 16).toFixed(1)}px)`,
          }}>
            WRITE-IN VOTES
          </div>
        </div>
      </AbsoluteFill>
      <SourceTag text="Kinograms newsreel, 1924 (illustrative)"/>
    </AbsoluteFill>
  );
};

/** Portrait eye push-in + single-word "Why?" thesis overlay (Scene 8, S07). */
const WhyPortraitScene: React.FC<{dur: number; whyAt: number; ruleAt: number}> = ({dur, whyAt, ruleAt}) => {
  const f = useCurrentFrame();
  const tSec = f / FPS;
  const whyOp = EASE(interpolate(tSec, [whyAt, whyAt + 0.3], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  const ruleP = EASE(interpolate(tSec, [ruleAt, ruleAt + 0.4], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));

  return (
    <AbsoluteFill>
      <ImageCamera
        src={POSTCARD.src}
        w={POSTCARD.w}
        h={POSTCARD.h}
        filter="contrast(1.12) brightness(0.9)"
        keys={[
          {at: 0, rect: focus(930, 1220, 2060)},
          {at: dur, rect: focus(970, 1080, 1520)},
        ]}
      />
      <AbsoluteFill style={{background: "linear-gradient(90deg, rgba(12,10,7,0.82) 0%, rgba(12,10,7,0.42) 45%, rgba(12,10,7,0.12) 100%)"}}/>
      <div style={{
        position: "absolute",
        left: 140,
        top: 340,
        fontFamily: FONT.serif,
        opacity: whyOp,
        transform: `translateY(${((1 - whyOp) * 26).toFixed(1)}px)`,
      }}>
        <div style={{fontSize: 156, fontWeight: 700, color: C.paper, lineHeight: 1, textShadow: "0 8px 28px rgba(0,0,0,0.9)"}}>
          Why?
        </div>
        <div style={{width: 340 * ruleP, height: 7, backgroundColor: C.red, marginTop: 22}}/>
      </div>
      <SourceTag text={POSTCARD.tag}/>
    </AbsoluteFill>
  );
};

// ---- scene assembly (Scenes 1–13: S01 → end of S12) --------------------
const scenes = (): Scene[] => {
  const s: Scene[] = [];
  const add = (x: Scene) => s.push(x);

  // ============== COLD OPEN (0:00 – 0:29.05, 11 cuts before 30s) ==============

  // 1a. S01a (0.00 -> 2.80, 2.80s): KINO crowd waiting in line + DateTag NOVEMBER 1930
  const s01kansas = cue("S01", "Kansas") - 0.04;
  add({
    from: 0,
    to: s01kansas,
    el: (
      <>
        <FilmClip src={FILM_KINO} from={72.2} rate={0.92} crop={{scale: 1.08, pos: "50% 48%"}}/>
        <DateTag text="NOVEMBER 1930" at={cue("S01", "November")} size="lg"/>
        <SourceTag text="Kinograms newsreel, 1924 (illustrative)"/>
      </>
    ),
  });

  // 1b. S01b (2.78 -> 5.05, 2.27s): KansasMapCard (Illustration — replaces Belleville street map)
  add({
    from: s01kansas,
    to: t("S02") - 0.04,
    el: (
      <KansasMapCard
        dur={t("S02") - 0.04 - s01kansas}
        mode="state"
        titleAt={Math.max(0.04, cue("S01", "Kansas") - s01kansas)}
        subAt={cue("S01", "governor") - s01kansas}
      />
    ),
  });

  // 2. S02a (5.05 -> 7.50, 2.45s): Ballot-1920 scrolling down candidate list to blank write-in row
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
          {/* Red highlight frame on the blank write-in rows in the right column */}
          <Highlight rect={[2580, 6210, 810, 148]} at={cue("S02", "printed") - (t("S02") - 0.04)} dur={0.5}/>
        </ImageCamera>
        <SourceTag text={BALLOT.tag}/>
      </>
    ),
  });

  // 3. S02b (7.50 -> 9.40, 1.90s): WriteIn — wooden pencil writing "J. R. Brinkley" + X
  add({
    from: s02write,
    to: t("S03") - 0.04,
    sfx: [{at: 0.08, name: "pen", vol: 0.55}, {at: 0.72, name: "pen", vol: 0.45}],
    el: (
      <WriteIn
        text="J. R. Brinkley"
        startAt={Math.max(0.05, cue("S02", "write") - s02write)}
        writeDur={1.08}
        checkAt={Math.max(1.16, cue("S02", "anyway") - s02write + 0.25)}
        dur={t("S03") - 0.04 - s02write}
      />
    ),
  });

  // 4. S03 (9.40 -> 12.20, 2.80s): KINO different crowd angle + BigNumber 180,000+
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

  // 5. S04 (12.20 -> 15.18, 2.98s): WriteIn misspelled "J. R. Brinkly" + red Stamp DOESN'T COUNT
  const s04from = t("S04") - 0.06;
  add({
    from: s04from,
    to: t("S05") - 0.04,
    sfx: [
      {at: 0.12, name: "pen", vol: 0.5},
      {at: cue("S04", "count") - s04from, name: "thud", vol: 0.6},
    ],
    el: (
      <WriteIn
        previousLine="J. R. Brinkley"
        text="J. R. Brinkly"
        startAt={Math.max(0.06, cue("S04", "Spell") - s04from)}
        writeDur={1.15}
        errorFromChar={9}
        errorAt={cue("S04", "wrong") - s04from + 0.45}
        stamp={{text: "DOESN'T COUNT", at: cue("S04", "count") - s04from, size: 78, angle: -9}}
        dur={t("S05") - 0.04 - s04from}
      />
    ),
  });

  // 6a. S05a (15.18 -> 17.50, 2.32s): Chicago Tribune 1930-09-18 ExcerptPopout on headline (col 2 only)
  const s05from = t("S05") - 0.04;
  const s05seven = cue("S05", "seven") - 0.05;
  add({
    from: s05from,
    to: s05seven,
    transition: "slide",
    sfx: [{at: cue("S05", "lost") - s05from, name: "paper", vol: 0.45}],
    el: (
      <>
        <ExcerptPopout
          src={TRIB0918.src}
          imgW={TRIB0918.w}
          imgH={TRIB0918.h}
          box={[378, 464, 206, 150]}
          viewRect={[190, 340, 740, 416]}
          at={cue("S05", "lost") - s05from}
          dur={s05seven - s05from}
          pad={16}
        />
        <SourceTag text={TRIB0918.tag}/>
      </>
    ),
  });

  // 6b. S05b (17.50 -> 19.30, 1.80s): Brinkley LoC Bain glass-negative portrait + DateTag SEPT. 17, 1930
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
        <DateTag text="SEPT. 17, 1930" at={Math.max(0.06, cue("S05", "seven") - s05seven)}/>
        <SourceTag text={BAIN.tag}/>
      </>
    ),
  });

  // 7. S06 (19.30 -> 22.07, 2.77s): Toggenburg goats push-in on "goat" (medium crop to stay sharp)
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
            {at: t("S07") - 0.04 - s06from, rect: focus(540, 360, 610)},
          ]}
        />
        <SourceTag text={GOATS.tag}/>
      </>
    ),
  });

  // 8. S07 (22.07 -> 25.68, 3.61s): Different portrait (Postcard) pushing into eyes + "Why?"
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

  // 9a. S08a (25.68 -> 27.84, 2.16s): Farmer listening to crystal radio + gentle AM radio tuning SFX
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
        <Sequence from={Math.round((cue("S08", "radio") - s08from) * FPS)}>
          <Audio src={staticFile("en-fx/sfx/radio.wav")} volume={0.18}/>
        </Sequence>
        <SourceTag text={FARMER.tag}/>
      </>
    ),
  });

  // 9b. S08b (27.84 -> 29.05, 1.21s): Authentic 1920s home table film (wheats-worth, NOT late-1930s Ford reel)
  const s10chapFrom = 29.05;
  add({
    from: s08kit,
    to: s10chapFrom,
    el: (
      <>
        <FilmClip src={FILM_WHEAT} from={678} rate={0.9} crop={{scale: 1.08, pos: "50% 45%"}}/>
        <SourceTag text="1920s home film · Prelinger Archives (illustrative)"/>
      </>
    ),
  });

  // ============== PART ONE — The Operation (Scenes 10–13: S09–S12) ==============

  // 10a. S09 intro (29.05 -> 30.55, 1.50s): Short ChapterCard ONE — The Operation (<= 2s)
  const s09john = cue("S09", "John") - 0.04;
  add({
    from: s10chapFrom,
    to: s09john,
    transition: "dip",
    sfx: [{at: 0.1, name: "whoosh", vol: 0.4}],
    el: <ChapterCard n="ONE" title="The Operation" bgSrc={OPROOM.src} bgTag={OPROOM.tag} dur={s09john - s10chapFrom}/>,
  });

  // 10b. S09 name + 1917 (30.55 -> 33.95, 3.40s): Brinkley 1922 framed print on Desk + LowerThird + DateTag 1917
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
        <DateTag text="1917" at={cue("S09", "nineteen") - s09john}/>
        <LowerThird title="John Romulus Brinkley" sub="came to Milford, Kansas" at={Math.max(0.06, cue("S09", "John") - s09john)} hold={3.1}/>
        <SourceTag text={P1922.tag}/>
      </>
    ),
  });

  // 10c. S09 Milford + population (33.95 -> 37.92, 3.97s): KansasMapCard zooming to Pin Milford + pop. ~300
  const s09town = cue("S09", "The") - 0.04;
  add({
    from: s09mil,
    to: s09town,
    sfx: [
      {at: Math.max(0.08, cue("S09", "Milford") - s09mil), name: "pen", vol: 0.45},
      {at: cue("S09", "Population") - s09mil, name: "tick", vol: 0.45},
    ],
    el: (
      <KansasMapCard
        dur={s09town - s09mil}
        mode="milford"
        pinAt={Math.max(0.08, cue("S09", "Milford") - s09mil)}
        titleAt={Math.max(0.12, cue("S09", "Milford") - s09mil)}
        subAt={cue("S09", "Population") - s09mil}
      />
    ),
  });

  // 10d. S09 advertised for a doctor (37.92 -> 40.58, 2.66s): Brinkley Milford Postcard print on Desk
  add({
    from: s09town,
    to: t("S10") - 0.05,
    el: (
      <>
        <Desk kind="mat"/>
        <CardDrift dur={t("S10") - 0.05 - s09town} to={1.06} origin="50% 62%">
          <Print src={POSTCARD.src} h={860} x={960} y={530} tilt={-1.2} at={0} dur={0.4} from="bottom" caption="Milford, Kansas"/>
        </CardDrift>
        <KeywordStack words={["DOCTOR WANTED"]} at={[cue("S09", "advertised") - s09town]} x={120} y={420} size={58}/>
        <SourceTag text={POSTCARD.tag}/>
      </>
    ),
  });

  // 11a. S10a (40.58 -> 47.86, 7.28s): DossierCard (no unverified school name; strictly matches script + fact-check)
  const s10from = t("S10") - 0.05;
  const s10quote = cue("S10", "anyone") - 0.15;
  add({
    from: s10from,
    to: s10quote,
    el: (
      <DossierCard
        src={BAIN.src}
        bgSrc={FLOWERCV.src}
        title="John R. Brinkley"
        sourceTag={BAIN.tag}
        dur={s10quote - s10from}
        rows={[
          {label: "TOWN", value: "Milford, Kansas (pop. ~300)", at: 0.05},
          {label: "DIPLOMA", value: "A school in Kansas City", at: cue("S10", "diploma") - s10from},
          {label: "LATER ACCOUNT", value: "One writer put it plainly…", at: cue("S10", "writer") - s10from},
        ]}
      />
    ),
  });

  // 11b. S10b (47.86 -> 50.68, 2.82s): PullQuote "to anyone willing to pay a hundred dollars." (HistoryNet, 2018)
  add({
    from: s10quote,
    to: t("S11") - 0.06,
    el: (
      <PullQuote
        text="to anyone willing to pay a hundred dollars."
        who="HistoryNet, 2018"
        at={Math.max(0.05, cue("S10", "anyone") - s10quote)}
        perWord={0.18}
        dur={t("S11") - 0.06 - s10quote}
      >
        <Img src={FLOWERCV.src} style={{width: "100%", height: "100%", objectFit: "cover", filter: "sepia(.35) blur(8px) brightness(.5)"}}/>
        <SourceTag text="Sydney B. Flower, The Goat-Gland Transplantation (1921)"/>
      </PullQuote>
    ),
  });

  // 12. S11 (50.68 -> 62.32, 11.64s): Brinkley & Minnie 1921 — 4 camera/text beats (Minnie -> Brinkley + REPORTEDLY 4 DAYS -> STILL MARRIED)
  const s11from = t("S11") - 0.06;
  const s11dur = t("S12") - 0.06 - s11from;
  add({
    from: s11from,
    to: t("S12") - 0.06,
    transition: "whip",
    sfx: [
      {at: cue("S11", "four") - s11from, name: "tick", vol: 0.45},
      {at: cue("S11", "divorce") - s11from, name: "thud", vol: 0.45},
    ],
    el: (
      <>
        <ImageCamera
          src={WIFE.src}
          w={WIFE.w}
          h={WIFE.h}
          filter="contrast(1.08)"
          keys={[
            {at: 0, rect: focus(610, 760, 1160)},
            {at: cue("S11", "Minnie") - s11from - 0.3, rect: focus(490, 660, 840)},
            {at: cue("S11", "four") - s11from, rect: focus(600, 650, 920)},
            {at: cue("S11", "divorce") - s11from, rect: focus(790, 620, 800)},
            {at: s11dur, rect: focus(770, 595, 720)},
          ]}
        />
        <DateTag text="1913" at={cue("S11", "nineteen") - s11from}/>
        <KeywordStack
          words={["REPORTEDLY 4 DAYS", "STILL MARRIED"]}
          at={[cue("S11", "four") - s11from, cue("S11", "divorce") - s11from]}
          x={110}
          y={420}
          size={58}
        />
        <SourceTag text={WIFE.tag}/>
      </>
    ),
  });

  // 13a. S12a (62.32 -> 66.85, 4.53s): Brinkley Hospital Milford push-in + LowerThird
  const s12from = t("S12") - 0.06;
  const s12forty = cue("S12", "Forty-six") - 0.35;
  add({
    from: s12from,
    to: s12forty,
    el: (
      <>
        <ImageCamera
          src={HOSPITAL.src}
          w={HOSPITAL.w}
          h={HOSPITAL.h}
          filter="contrast(1.08)"
          keys={[
            {at: 0, rect: focus(1570, 1140, 2940)},
            {at: (s12forty - s12from) * 0.55, rect: focus(1620, 1210, 2320)},
            {at: s12forty - s12from, rect: focus(1650, 1240, 1980)},
          ]}
        />
        <LowerThird title="Brinkley Hospital" sub="Milford, Kansas · by Brinkley's own account" at={cue("S12", "Milford") - s12from} hold={3.6}/>
        <SourceTag text={HOSPITAL.tag}/>
      </>
    ),
  });

  // 13b. S12b (67.25 -> 71.40, 4.15s): Flower 1921 p. 32 — highlight "forty-six years old", "married", underline "childless family"
  add({
    from: s12forty,
    to: HOOK_END,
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
            {at: 0, rect: focus(940, 1185, 1520)},
            {at: 2.0, rect: focus(940, 1150, 1380)},
            {at: HOOK_END - s12forty, rect: focus(920, 1135, 1260)},
          ]}
        >
          <Highlight rect={[765, 1082, 520, 74]} at={cue("S12", "Forty-six") - s12forty} dur={0.5}/>
          <Highlight rect={[1315, 1082, 235, 74]} at={cue("S12", "Married") - s12forty} dur={0.35}/>
          <Highlight rect={[345, 1158, 120, 72]} at={cue("S12", "Married") - s12forty + 0.18} dur={0.28}/>
          <Underline rect={[345, 1084, 395, 70]} at={cue("S12", "children") - s12forty}/>
        </ImageCamera>
        <SourceTag text={FLOWER32.tag}/>
      </>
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
      lines={LINES}
      hideCaptions={[
        [cue("S10", "anyone") - 0.18, t("S11") - 0.06],
      ]}
    />
  </AbsoluteFill>
);
