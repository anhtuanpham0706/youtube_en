// EN-EP04 hook: "Why Sears Took Back Houses It Sold by Mail" — scenes 1–13 (S01–S13, T-EN46).
// Narration: George via ElevenLabs (`public/en-ep04-sears/vo/narration.wav` + `timing.json`).
import React from "react";
import {AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {
  BigNumber, ChapterCard, Circle, EpisodeTrack, ExcerptPopout, FilmClip, HouseKey,
  ImageCamera, LowerThird, Print, SourceTag, Stamp, focus,
  type Line, type Scene,
} from "../en-fx";
import {C, FONT, FPS} from "../en-fx/theme";
import TIMING from "../../public/en-ep04-sears/vo/timing.json";

const raw = (p: string) => staticFile(`en-ep04-sears/raw/${p}`);
const film = (p: string) => staticFile(`en-ep04-sears/film/${p}`);

const LINES = (TIMING.lines as Line[]).filter((l) => l.id <= "S13");
const BY_ID = Object.fromEntries((TIMING.lines as Line[]).map((l) => [l.id, l]));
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

const LAST = tEnd("S13") + 0.45;
export const EN_EP04_DURATION = Math.ceil(LAST * FPS);

const COVER30 = {src: raw("catalogs/1930-catalog-cover.jpg"), w: 1518, h: 2000, tag: "Sears Honor Bilt Modern Homes catalog, 1930"};
const STOP = {src: raw("catalogs/1930-catalog-stop-paying-rent.jpg"), w: 2755, h: 3820, tag: "Sears catalog · “Stop Paying Rent”"};
const HOUSE = raw("catalogs/1928-catalog-cover.jpg");
const LUMBER = {src: raw("photos/stamped-lumber-sears-house.jpg"), w: 2000, h: 1500, tag: "Stamped lumber from a Sears house · Rosemary Thornton (illustrative)"};
const MERCH = {src: raw("photos/1914-visit-merchandise-building.jpg"), w: 2000, h: 1206, tag: "A Visit to Sears, Roebuck and Co., 1914"};
const COVER25 = {src: raw("catalogs/1925-catalog-cover.jpg"), w: 1426, h: 2000, tag: "Sears Honor Bilt Modern Homes catalog, 1925"};
const FARM = {src: raw("photos/1915-farm-family-georgia-hine.jpg"), w: 3840, h: 2481, tag: "Farm family (illustrative)"};
const SEEDS = {src: raw("catalogs/1919-seeds-catalog-cover.jpg"), w: 2749, h: 3724, tag: "Sears seed catalog (illustrative)"};
const SHIRTS = {src: raw("catalogs/1922-general-shirts.jpg"), w: 2254, h: 3309, tag: "Sears catalog · shirts (illustrative)"};
const STOVES = {src: raw("catalogs/1922-general-stoves.jpg"), w: 2254, h: 3309, tag: "Sears catalog · stoves (illustrative)"};
const VIOLINS = {src: raw("catalogs/1922-general-violins.jpg"), w: 2254, h: 3309, tag: "Sears catalog · violins (illustrative)"};
const TOMB = {src: raw("catalogs/1906-catalog-tombstones-monuments.jpg"), w: 3267, h: 5392, tag: "Sears tombstone catalog (illustrative)"};
const COVER11 = {src: raw("catalogs/1911-catalog-cover.jpg"), w: 1705, h: 1214, tag: "Sears Modern Homes catalog, 1911"};
const CHICORA = {src: raw("catalogs/1918-catalog-chicora-543.jpg"), w: 1452, h: 2000, tag: "Sears Honor Bilt catalog, 1918 · The Chicora"};
const VALLONIA = {src: raw("catalogs/1925-catalog-vallonia.jpg"), w: 1426, h: 2000, tag: "Sears Honor Bilt catalog, 1925 · The Vallonia"};
// dti-railroad is 60 fps. FilmClip multiplies `from` by 30, so pass seconds × 2.
const TRAIN = film("dti-railroad-trip-1923.mp4");

const MailStamp: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < at * FPS) return null;
  const k = spring({frame: f - at * FPS, fps, config: {damping: 12, stiffness: 160}});
  return (
    <div style={{
      position: "absolute", right: 64, bottom: 148, width: 230, height: 270, opacity: Math.min(1, k * 1.4),
      transform: `rotate(8deg) scale(${0.3 + 0.7 * k})`, background: "#f7f1e4", border: "10px dashed #7a2430",
      boxShadow: "0 16px 36px rgba(0,0,0,.45)", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", fontFamily: FONT.serif, color: "#7a2430", fontWeight: 700,
    }}>
      <div style={{fontSize: 46, letterSpacing: 2, lineHeight: 1.05, textAlign: "center"}}>BY<br/>MAIL</div>
      <div style={{fontSize: 18, fontStyle: "italic", marginTop: 10, fontWeight: 400}}>Illustration</div>
    </div>
  );
};

const scenes = (): Scene[] => {
  const s: Scene[] = [];
  const add = (x: Scene) => s.push(x);
  const s02 = t("S02") - 0.04;
  const cutAt = cue("S02", "cut");
  const s03 = t("S03") - 0.04;
  const stopAt = cue("S03", "Stop");
  const s04 = t("S04") - 0.04;
  const bizAt = cue("S04", "business");
  const s05 = t("S05") - 0.04;
  const s06 = t("S06") - 0.04;
  const takeAt = cue("S06", "take");
  const s07 = t("S07") - 0.04;
  const chap = tEnd("S07") + 0.05;
  const farmAt = cue("S08", "farmhouse");
  const bookAt = cue("S08", "book");
  const s09 = t("S09") - 0.04;
  const stovesAt = cue("S09", "Stoves");
  const violinsAt = cue("S09", "Violins");
  const seedsAt = cue("S09", "Seeds");
  const tombAt = cue("S09", "tombstone");
  const s10 = t("S10") - 0.04;
  const s11 = t("S11") - 0.04;
  const s12 = t("S12") - 0.04;
  const twoAt = cue("S12", "two");
  const floorsAt = cue("S12", "two", 1);
  const s13 = t("S13") - 0.04;

  // 1. S01 — 1930 cover pushes into the house; postage mark on "mail"
  add({
    from: 0,
    to: s02,
    sfx: [{at: cue("S01", "mail"), name: "thud", vol: 0.55}],
    el: (
      <>
        <ImageCamera src={COVER30.src} w={COVER30.w} h={COVER30.h} keys={[
          {at: 0, rect: focus(780, 980, 1480)},
          {at: cue("S01", "house"), rect: focus(860, 1120, 1080)},
          {at: s02, rect: focus(900, 1180, 940)},
        ]}/>
        <MailStamp at={cue("S01", "mail")}/>
        <SourceTag text={COVER30.tag}/>
      </>
    ),
  });

  // 2. S02a — freight cars (illustrative). Film is 60 fps; see TRAIN note.
  add({
    from: s02,
    to: cutAt,
    el: (
      <>
        <FilmClip src={TRAIN} from={90} rate={0.85} crop={{scale: 1.15, pos: "50% 55%"}}/>
        <SourceTag text="Detroit, Toledo & Ironton Railroad, 1923 · NARA (illustrative)"/>
      </>
    ),
  });

  // 2b. S02b — stamped lumber
  add({
    from: cutAt,
    to: s03,
    el: (
      <>
        <ImageCamera src={LUMBER.src} w={LUMBER.w} h={LUMBER.h} filter="contrast(1.08)" keys={[
          {at: 0, rect: focus(1000, 720, 1760)},
          {at: cue("S02", "marked") - cutAt, rect: focus(760, 560, 1100)},
          {at: s03 - cutAt, rect: focus(720, 540, 980)},
        ]}/>
        <LowerThird title="Lumber from a Sears house" at={Math.max(0.08, cue("S02", "marked") - cutAt)}/>
        <SourceTag text={LUMBER.tag}/>
      </>
    ),
  });

  // 3. S03a — Easy Payments badge
  add({
    from: s03,
    to: stopAt,
    sfx: [{at: Math.max(0.05, cue("S03", "lend") - s03), name: "pen", vol: 0.5}],
    el: (
      <>
        <ImageCamera src={COVER30.src} w={COVER30.w} h={COVER30.h} keys={[
          {at: 0, rect: focus(300, 390, 640)},
          {at: stopAt - s03, rect: focus(290, 380, 540)},
        ]}>
          <Circle rect={[78, 188, 420, 390]} at={Math.max(0.05, cue("S03", "lend") - s03)}/>
        </ImageCamera>
        <SourceTag text={COVER30.tag}/>
      </>
    ),
  });

  // 3b. S03b — "Stop Paying Rent" lifts on the word
  add({
    from: stopAt,
    to: s04,
    transition: "slide",
    el: (
      <>
        <ExcerptPopout
          src={STOP.src} imgW={STOP.w} imgH={STOP.h}
          box={[1660, 1168, 960, 74]}
          viewRect={[1280, 760, 1500, 844]}
          at={0.06}
          dur={s04 - stopAt}
        />
        <SourceTag text={STOP.tag}/>
      </>
    ),
  });

  // 4. S04 — HouseKey. Tighter on "business", FOR RENT on "Renting".
  add({
    from: s04,
    to: bizAt,
    el: <HouseKey src={HOUSE} dur={bizAt - s04}/>,
  });
  add({
    from: bizAt,
    to: s05,
    sfx: [{at: cue("S04", "Renting") - bizAt, name: "thud", vol: 0.55}],
    el: <HouseKey src={HOUSE} dur={s05 - bizAt} rentAt={cue("S04", "Renting") - bizAt}/>,
  });

  // 5. S05 — SOLD, then TAKEN BACK and the house goes gray
  add({
    from: s05,
    to: s06,
    transition: "flash",
    sfx: [{at: cue("S05", "taken") - s05, name: "thud", vol: 0.5}],
    el: (
      <HouseKey
        src={HOUSE}
        dur={s06 - s05}
        soldAt={cue("S05", "sold") - s05}
        takenAt={cue("S05", "taken") - s05}
      />
    ),
  });

  // 6a. S06a — Sears merchandise building, Chicago 1914
  add({
    from: s06,
    to: takeAt,
    el: (
      <>
        <ImageCamera src={MERCH.src} w={MERCH.w} h={MERCH.h} keys={[
          {at: 0, rect: focus(900, 560, 1860)},
          {at: cue("S06", "World's") - s06, rect: focus(620, 420, 1200)},
          {at: takeAt - s06, rect: focus(540, 380, 980)},
        ]}/>
        <LowerThird title="Sears, Chicago, 1914" at={Math.max(0.08, cue("S06", "World's") - s06)}/>
        <SourceTag text={MERCH.tag}/>
      </>
    ),
  });

  // 6b. S06b — a row of the same house
  add({
    from: takeAt,
    to: s07,
    transition: "whip",
    el: <HouseKey src={HOUSE} dur={s07 - takeAt} row/>,
  });

  // 7. S07 — cover is on the table from the first frames; a small push on "kitchen"
  add({
    from: s07,
    to: chap,
    el: (
      <>
        <LightTable/>
        <Nudge at={cue("S07", "kitchen") - s07} dur={chap - s07}>
          <Print src={COVER25.src} h={720} x={980} y={490} tilt={-2.2} at={0.05} dur={chap - s07} from="right"/>
        </Nudge>
        <SourceTag text={COVER25.tag}/>
      </>
    ),
  });

  // 8a. Chapter — The Order (≤ 2 s)
  add({
    from: chap,
    to: farmAt,
    transition: "dip",
    el: <ChapterCard n="1" title="The Order" bgSrc={COVER30.src} bgTag={COVER30.tag} dur={farmAt - chap}/>,
  });

  // 8b. Farmhouse, far from a city
  add({
    from: farmAt,
    to: bookAt,
    el: (
      <>
        <ImageCamera src={FARM.src} w={FARM.w} h={FARM.h} filter="sepia(.25) contrast(1.05)" keys={[
          {at: 0, rect: focus(1700, 1100, 3000)},
          {at: bookAt - farmAt, rect: focus(1500, 1000, 2500)},
        ]}/>
        <SourceTag text={FARM.tag}/>
      </>
    ),
  });

  // 8c. Whole seed-catalog cover on the table. Push lands on "Sears".
  add({
    from: bookAt,
    to: s09,
    transition: "slide",
    el: (
      <>
        <LightTable/>
        <Nudge at={cue("S08", "Sears") - bookAt} dur={s09 - bookAt}>
          <Print src={SEEDS.src} h={800} x={960} y={470} tilt={-1} at={0.04} dur={s09 - bookAt} from="bottom"/>
        </Nudge>
        <SourceTag text={SEEDS.tag}/>
      </>
    ),
  });

  const page = (src: string, w: number, h: number, tag: string, cx: number, cy: number, width: number, from: number, to: number, transition?: Scene["transition"]) => {
    add({
      from, to, transition,
      el: (
        <>
          <ImageCamera src={src} w={w} h={h} keys={[
            {at: 0, rect: focus(cx, cy, width)},
            {at: Math.max(0.2, to - from), rect: focus(cx, cy + 30, width * 0.92)},
          ]}/>
          <SourceTag text={tag}/>
        </>
      ),
    });
  };

  // 9. Five catalog pages, one per word
  page(SHIRTS.src, SHIRTS.w, SHIRTS.h, SHIRTS.tag, 1100, 820, 1700, s09, stovesAt);
  page(STOVES.src, STOVES.w, STOVES.h, STOVES.tag, 1120, 900, 1650, stovesAt, violinsAt);
  page(VIOLINS.src, VIOLINS.w, VIOLINS.h, VIOLINS.tag, 1120, 1200, 1500, violinsAt, seedsAt);
  page(SEEDS.src, SEEDS.w, SEEDS.h, SEEDS.tag, 1374, 1100, 2200, seedsAt, tombAt);
  add({
    from: tombAt,
    to: s10,
    el: (
      <>
        <ImageCamera src={TOMB.src} w={TOMB.w} h={TOMB.h} fit="contain" background={C.paper} keys={[
          {at: 0, rect: [1120, 360, 1300, 2700]},
          {at: Math.max(0.3, s10 - tombAt), rect: [1130, 370, 1300, 2700]},
        ]}/>
        <SourceTag text={TOMB.tag}/>
      </>
    ),
  });

  // 10. 1908 is the year houses were added. The cover on screen is the 1911 catalog.
  add({
    from: s10,
    to: s11,
    el: (
      <>
        <ImageCamera src={COVER11.src} w={COVER11.w} h={COVER11.h} keys={[
          {at: 0, rect: focus(860, 560, 1680)},
          {at: cue("S10", "house") - s10, rect: focus(900, 520, 1280)},
          {at: s11 - s10, rect: focus(940, 500, 1140)},
        ]}/>
        <Date1908 at={cue("S10", "eight") - s10}/>
        <div style={{
          position: "absolute", right: 48, top: 36, fontFamily: FONT.serif, fontSize: 32, color: C.ink,
          background: C.paper, padding: "8px 16px", borderRadius: 4,
        }}>1911 catalog</div>
        <SourceTag text={COVER11.tag}/>
      </>
    ),
  });

  // 11. Chicora, circle on $543 at "five"
  add({
    from: s11,
    to: s12,
    sfx: [{at: cue("S11", "five") - s11, name: "pen", vol: 0.5}],
    el: (
      <>
        <ImageCamera src={CHICORA.src} w={CHICORA.w} h={CHICORA.h} keys={[
          {at: 0, rect: focus(720, 420, 1280)},
          {at: cue("S11", "Chicora") - s11, rect: focus(760, 620, 1100)},
          {at: cue("S11", "five") - s11, rect: focus(1150, 840, 1100)},
          {at: s12 - s11, rect: focus(1155, 850, 1020)},
        ]}>
          <Circle rect={[996, 858, 166, 84]} at={cue("S11", "five") - s11}/>
        </ImageCamera>
        <SourceTag text={CHICORA.tag}/>
      </>
    ),
  });

  // 12a. Vallonia — push toward the porch, then the price
  add({
    from: s12,
    to: twoAt,
    transition: "slide",
    el: (
      <>
        <ImageCamera src={VALLONIA.src} w={VALLONIA.w} h={VALLONIA.h} keys={[
          {at: 0, rect: focus(700, 420, 1300)},
          {at: twoAt - s12, rect: focus(740, 560, 980)},
        ]}/>
        <SourceTag text={VALLONIA.tag}/>
      </>
    ),
  });

  // 12b. $1,979 on the word "two" (catalog price, not a CPI estimate)
  add({
    from: twoAt,
    to: floorsAt,
    el: (
      <>
        <BigNumber value={1979} prefix="$" at={0.02} dur={0.28} label="The Vallonia · Sears catalog, 1925"/>
      </>
    ),
  });

  // 12c. The wide front porch
  add({
    from: floorsAt,
    to: s13,
    el: (
      <>
        <ImageCamera src={VALLONIA.src} w={VALLONIA.w} h={VALLONIA.h} keys={[
          {at: 0, rect: focus(720, 520, 1000)},
          {at: s13 - floorsAt, rect: focus(700, 640, 820)},
        ]}/>
        <SourceTag text={VALLONIA.tag}/>
      </>
    ),
  });

  // 13. Floor plan. Land, foundation, labor — you.
  add({
    from: s13,
    to: LAST,
    el: (
      <>
        <ImageCamera src={VALLONIA.src} w={VALLONIA.w} h={VALLONIA.h} keys={[
          {at: 0, rect: focus(1170, 1360, 1320)},
          {at: LAST - s13, rect: focus(1175, 1372, 1300)},
        ]}>
          <Stamp x={1120} y={1140} at={cue("S13", "land") - s13} text="LAND" size={40} angle={-7}/>
          <Stamp x={1240} y={1280} at={cue("S13", "foundation") - s13} text="FOUNDATION" size={34} angle={5}/>
          <Stamp x={1100} y={1420} at={cue("S13", "labor") - s13} text="LABOR" size={40} angle={-5}/>
          <Stamp x={1260} y={1540} at={cue("S13", "you") - s13} text="YOU" size={48} angle={-4} bg={C.paperCard}/>
        </ImageCamera>
        <SourceTag text={VALLONIA.tag}/>
      </>
    ),
  });

  return s;
};

const LightTable: React.FC = () => (
  <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 42%, #f0d7ae 0%, #c4965c 74%)"}}/>
);

/** Slow push, with an extra step on one spoken word. */
const Nudge: React.FC<{at: number; dur: number; children: React.ReactNode}> = ({at, dur, children}) => {
  const f = useCurrentFrame();
  const base = interpolate(f, [0, Math.max(0.2, dur) * FPS], [1, 1.04], {extrapolateRight: "clamp"});
  const beat = interpolate(f, [at * FPS, at * FPS + 12], [1, 1.035], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return <AbsoluteFill style={{transform: `scale(${base * beat})`, transformOrigin: "50% 46%"}}>{children}</AbsoluteFill>;
};

/** Year the narration is talking about. Kept off the "1911 catalog" chip so the cover is not dated 1908. */
const Date1908: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [at * FPS, at * FPS + 8], [0, 4], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  if (n <= 0) return null;
  return (
    <div style={{
      position: "absolute", top: 108, left: 48, fontFamily: FONT.sans, fontWeight: 700, fontSize: 42,
      letterSpacing: 4, color: "#fff", background: "rgba(12,10,7,.78)", padding: "8px 16px", borderRadius: 4,
    }}>
      <span style={{color: C.red}}>■ </span>{"1908".slice(0, n)}
    </div>
  );
};

export const EnEp04Sears: React.FC = () => (
  <EpisodeTrack
    scenes={scenes()}
    narration={staticFile("en-ep04-sears/vo/narration.wav")}
    lines={LINES}
    film
    keepQuotes
  />
);
