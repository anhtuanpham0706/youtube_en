// EN-EP04: "Why Sears Took Back Houses It Sold by Mail" — S01–S70.
// Narration: George via ElevenLabs (`public/en-ep04-sears/vo/narration.wav` + `timing.json`).
import React from "react";
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {
  BarCompare, BigNumber, CardDrift, ChapterCard, Circle, DateTag, Desk, EpisodeTrack, ExcerptPopout, FilmClip,
  Flashlight, Highlight, HouseGrid, HouseKey,
  ImageCamera, KitBuild, LoanClock, LowerThird, PaperTrail, Print, PrintStack, PullQuote, QuestionCard,
  RentReceipts, SourceTag, Stamp, ThesisCard, Underline, focus,
  type Line, type Scene,
} from "../en-fx";
import {C, FONT, FPS} from "../en-fx/theme";
import TIMING from "../../public/en-ep04-sears/vo/timing.json";

const raw = (p: string) => staticFile(`en-ep04-sears/raw/${p}`);
const film = (p: string) => staticFile(`en-ep04-sears/film/${p}`);

const LINES = TIMING.lines as Line[];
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

const HOOK_END = tEnd("S13") + 0.45;
const LAST = tEnd("S70") + 3;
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
const TRAIN = film("dti-railroad-trip-1923.mp4");
const MILL = film("humboldt-lumber-mill-1926.mp4");
const LETTERS = {src: raw("catalogs/1925-catalog-testimonials.jpg"), w: 1426, h: 2000, tag: "Sears Honor Bilt catalog, 1925 · letters"};
const CARLOAD = {src: raw("catalogs/1911-catalog-testimonial-carload-saved-700.jpg"), w: 1684, h: 1222, tag: "Sears Modern Homes catalog, 1911 · a customer's letter"};
const AD = {src: raw("catalogs/1925-newspaper-ad-honor-bilt.jpg"), w: 987, h: 2000, tag: "Sears newspaper ad, 15 Nov 1925"};
const COMMONS = {src: raw("catalogs/1922-catalog-cover-commons.jpg"), w: 717, h: 960, tag: "Sears Modern Homes catalog, 1922"};
const SHED = {src: raw("photos/1914-visit-freight-shed-forty-cars.jpg"), w: 2000, h: 1217, tag: "A Visit to Sears, Roebuck and Co., 1914 · freight shed"};
const SALES = {src: raw("photos/1914-visit-house-sales-department.jpg"), w: 2000, h: 1206, tag: "A Visit to Sears, Roebuck and Co., 1914 · House Sales Department"};
const FISCHER = {src: raw("catalogs/1925-catalog-testimonial-mortgage-larger-than-cost.jpg"), w: 1426, h: 2000, tag: "Sears Honor Bilt catalog, 1925 · a customer's letter"};
const VALLB = {src: raw("catalogs/1928-catalog-vallonia-b.jpg"), w: 1421, h: 2000, tag: "Sears Honor Bilt catalog, 1928 · The Vallonia"};
const WILL = {src: raw("catalogs/1918-catalog-good-will.jpg"), w: 2308, h: 3178, tag: "Sears catalog · “We Need Your Good Will”"};
const ORDER = {src: raw("catalogs/1918-catalog-order-blank.jpg"), w: 1436, h: 2000, tag: "Sears Honor Bilt catalog, 1918 · order blank"};
const COVER18 = {src: raw("catalogs/1918-catalog-cover.jpg"), w: 1432, h: 2000, tag: "Sears Honor Bilt Modern Homes catalog, 1918"};
const FORM = {src: raw("catalogs/1918-catalog-easy-payment-plan-6-percent.jpg"), w: 1442, h: 2000, tag: "Sears Honor Bilt catalog, 1918 · easy payment form"};
const PAY25 = {src: raw("catalogs/1925-catalog-easy-payment-plan.jpg"), w: 1426, h: 2000, tag: "Sears Honor Bilt catalog, 1925 · easy payment plan"};
const FINANCE = {src: raw("catalogs/1930-catalog-how-do-you-wish-to-finance.jpg"), w: 1463, h: 2000, tag: "Sears Honor Bilt catalog, 1930 · how to finance"};
const ORG = {src: raw("catalogs/1930-catalog-75-percent-first-mortgage.jpg"), w: 1455, h: 2000, tag: "Sears Honor Bilt catalog, 1930"};
const FINLET = {src: raw("catalogs/1930-catalog-testimonial-financing.jpg"), w: 1449, h: 2000, tag: "Sears Honor Bilt catalog, 1930 · a customer's letter"};
const NYSE = {src: raw("people/1929-crowd-nyse.jpg"), w: 3000, h: 2362, tag: "(illustrative)"};
const BREAD = {src: raw("people/1931-chicago-soup-kitchen-line.jpg"), w: 2939, h: 2392, tag: "(illustrative)"};
const SOUP = {src: raw("people/soup-kitchen-depression-1936.jpg"), w: 1920, h: 1510, tag: "1936 (illustrative)"};
const IOWA = {src: raw("people/farm-foreclosure-sale-iowa-1933.jpg"), w: 1920, h: 1562, tag: "Iowa, 1933 (illustrative)"};
const MET = {src: raw("photos/1915-metlife-tower-madison-square.jpg"), w: 3840, h: 6319, tag: "Metropolitan Life tower (illustrative)"};
const MAG = {src: raw("photos/sears-magnolia-benson-nc.jpg"), w: 2000, h: 1338, tag: "Sears Magnolia, Benson, North Carolina · Rosemary Thornton"};
const LABEL = {src: raw("photos/shipping-label-sears-house.jpg"), w: 799, h: 386, tag: "Shipping label · Rosethornil, CC BY-SA"};
const COLUMN = {src: raw("photos/sears-vallonia-column-detail.jpg"), w: 1445, h: 1985, tag: "Sears Vallonia column · Rosemary Thornton"};
const BETTER = film("better-housing-news-flashes-7-1935.mp4");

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
  const chap = tEnd("S07") + 0.25;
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
  const s14 = t("S14");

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

  // 2. S02a — freight cars (illustrative).
  add({
    from: s02,
    to: cutAt,
    el: (
      <>
        <FilmClip src={TRAIN} from={7.3} rate={1} crop={{scale: 1.08, pos: "50% 50%"}} filter="grayscale(1) contrast(1.05) brightness(1.3)"/>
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
          {at: 0, rect: focus(300, 390, 900)},
          {at: stopAt - s03, rect: focus(295, 385, 800)},
        ]}>
          <Circle rect={[105, 362, 330, 136]} at={Math.max(0.05, cue("S03", "lend") - s03)}/>
        </ImageCamera>
        <SourceTag text={COVER30.tag}/>
      </>
    ),
  });

  // 3b. S03b — "Stop Paying Rent" lifts on the word
  add({
    from: stopAt,
    to: s04,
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
    el: <HouseKey src={HOUSE} dur={s05 - bizAt} zoomFrom={1.27} rentAt={cue("S04", "Renting") - bizAt}/>,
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
          <Print src={COVER25.src} h={720} x={980} y={490} tilt={-2.2} at={-0.3} dur={chap - s07} from="right"/>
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
    el: (
      <>
        <LightTable/>
        <Nudge at={cue("S08", "Sears") - bookAt} dur={s09 - bookAt}>
          <Print src={SEEDS.src} h={800} x={960} y={470} tilt={-1} at={-0.35} dur={s09 - bookAt} from="bottom"/>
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
        <YearChip at={cue("S11", "eighteen") - s11} text="1918"/>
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
    to: Math.max(HOOK_END, s14),
    el: (
      <>
        <ImageCamera src={VALLONIA.src} w={VALLONIA.w} h={VALLONIA.h} keys={[
          {at: 0, rect: focus(1170, 1360, 1320)},
          {at: HOOK_END - s13, rect: focus(1175, 1372, 1300)},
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

  const s15 = t("S15");
  const s16 = t("S16");
  const s17 = t("S17");
  const kitCard = tEnd("S17");
  const trainAt = t("S18") + 0.32;
  const s19 = t("S19");
  const cutKit = cue("S19", "cut") - 0.25;
  const s20 = t("S20");
  const s21 = t("S21");
  const rugsAt = cue("S21", "rugs");
  const furnAt = cue("S21", "furniture");
  const curtAt = cue("S21", "curtains");
  const wallAt = cue("S21", "wallpaper");
  const fixAt = cue("S21", "fixtures");
  const s22 = t("S22");
  const s23 = t("S23");
  const s24 = t("S24");
  const s25 = t("S25");
  const s26 = t("S26");
  const loanCard = tEnd("S26");
  const loanPage = t("S27") + 0.7;
  const s28 = t("S28");
  const s29 = t("S29");
  const s30 = t("S30");
  const s31 = t("S31");
  const s32 = t("S32");
  const s33 = t("S33");
  const s35 = t("S35");
  const s36 = t("S36");
  const throwAt = cue("S37", "throwing");
  const s38 = t("S38");
  const s39 = t("S39");
  const s40 = t("S40");
  const s41 = t("S41");
  const s42 = t("S42");

  // 14. Three houses on the letters page. The script title lights at "Letters".
  add({
    from: s14,
    to: s15,
    el: (
      <>
        <ImageCamera src={LETTERS.src} w={LETTERS.w} h={LETTERS.h} keys={[
          {at: 0, rect: focus(700, 520, 1280)},
          {at: cue("S14", "Letters") - s14, rect: focus(400, 230, 820)},
          {at: cue("S14", "Letters") - s14 + 0.7, rect: focus(400, 230, 820)},
          {at: 4.55, rect: focus(1050, 280, 680)},
          {at: 5.55, rect: focus(380, 680, 680)},
          {at: cue("S14", "already") - s14, rect: focus(1080, 720, 640)},
          {at: s15 - s14, rect: focus(1100, 760, 600)},
        ]}>
        </ImageCamera>
        <SourceTag text={LETTERS.tag}/>
      </>
    ),
  });

  // 15. The Cheyenne letter, then freight cars, then the $700 line. Stay off the house photo at the left.
  add({
    from: s15,
    to: cue("S15", "lumber"),
    el: (
      <>
        <ImageCamera src={CARLOAD.src} w={CARLOAD.w} h={CARLOAD.h} keys={[
          {at: 0, rect: focus(680, 830, 640)},
          {at: cue("S15", "lumber") - s15, rect: focus(670, 820, 600)},
        ]}>
          <Underline rect={[746, 742, 112, 20]} at={cue("S15", "Cheyenne") - s15}/>
        </ImageCamera>
        <SourceTag text={CARLOAD.tag}/>
      </>
    ),
  });
  add({
    from: cue("S15", "lumber"),
    to: cue("S15", "seven") - 0.7,
    el: (
      <>
        <FilmClip src={TRAIN} from={10.5} filter="grayscale(1) contrast(1.05) brightness(1.4)" crop={{scale: 1.1, pos: "50% 50%"}}/>
        <SourceTag text="Detroit, Toledo and Ironton Railroad, 1923 (illustrative)"/>
      </>
    ),
  });
  add({
    from: cue("S15", "seven") - 0.7,
    to: s16,
    sfx: [{at: 0.7, name: "pen", vol: 0.45}],
    el: (
      <>
        <ImageCamera src={CARLOAD.src} w={CARLOAD.w} h={CARLOAD.h} keys={[
          {at: 0, rect: focus(680, 830, 640)},
          {at: s16 - (cue("S15", "seven") - 0.7), rect: focus(670, 820, 600)},
        ]}>
          <Highlight rect={[488, 710, 272, 25]} at={0.7}/>
        </ImageCamera>
        <SourceTag text={CARLOAD.tag}/>
      </>
    ),
  });

  // 16. Letters drop onto the advertisement and cover it.
  add({
    from: s16,
    to: s17,
    sfx: [{at: cue("S16", "advertisement") - s16, name: "paper", vol: 0.5}, {at: cue("S16", "neighbor") - s16, name: "paper", vol: 0.45}],
    el: (
      <>
        <PrintStack dur={s17 - s16} items={[
          {src: AD.src, h: 640, x: 960, y: 500, tilt: -1.5, at: 0.08, caption: "Sears ad, 1925"},
          {src: LETTERS.src, h: 460, x: 780, y: 470, tilt: -6, at: cue("S16", "advertisement") - s16},
          {src: CARLOAD.src, h: 280, x: 1140, y: 560, tilt: 5, at: cue("S16", "neighbor") - s16, caption: "Illustration"},
        ]}/>
        <SourceTag text="Sears newspaper ad, 1925 · catalog letters"/>
      </>
    ),
  });

  // 17. The question, on the 1922 cover.
  add({
    from: s17,
    to: kitCard,
    el: (
      <QuestionCard
        dur={kitCard - s17}
        question="from a catalog?"
        at={cue("S17", "catalog") - s17}
        pre={[{text: "Would you buy a house you'd never seen,", at: cue("S17", "house") - s17}]}
        bgSrc={COMMONS.src}
        bgTag={COMMONS.tag}
        bgBrightness={0.48}
      />
    ),
  });

  // 18. Chapter, then the locomotive on "train", then the shed and 40 cars.
  add({from: kitCard, to: trainAt, el: <ChapterCard n="2" title="The Kit" dur={trainAt - kitCard}/>});
  add({
    from: trainAt,
    to: cue("S18", "forty"),
    el: (
      <>
        <FilmClip src={TRAIN} from={24} filter="grayscale(1) contrast(1.05) brightness(1.5)" crop={{scale: 1.2, pos: "50% 55%"}}/>
        <SourceTag text="Detroit, Toledo and Ironton Railroad, 1923 (illustrative)"/>
      </>
    ),
  });
  add({
    from: cue("S18", "forty"),
    to: s19,
    el: (
      <>
        <ImageCamera src={SHED.src} w={SHED.w} h={SHED.h} keys={[
          {at: 0, rect: focus(1000, 600, 1700)},
          {at: s19 - cue("S18", "forty"), rect: focus(700, 760, 1000)},
        ]}/>
        <Forty at={0.02}/>
        <SourceTag text={SHED.tag}/>
      </>
    ),
  });

  // 19. The mill, then the Vallonia page cut apart and put back together.
  add({
    from: s19,
    to: cutKit,
    el: (
      <>
        <FilmClip src={MILL} from={15} crop={{scale: 1.08, pos: "50% 50%"}}/>
        <SourceTag text="Humboldt County lumber mill (illustrative)"/>
      </>
    ),
  });
  add({
    from: cutKit,
    to: s20,
    sfx: [{at: cue("S19", "cut") - cutKit, name: "paper", vol: 0.45}],
    el: (
      <KitBuild
        src={VALLONIA.src} imgW={VALLONIA.w} imgH={VALLONIA.h}
        region={[160, 80, 1100, 680]}
        cutAt={cue("S19", "cut") - cutKit}
        numberedAt={cue("S19", "numbered") - cutKit}
        togetherAt={cue("S19", "together") - cutKit}
      />
    ),
  });

  // 20. Fischer's name, then what he saved. The camera stays on the letter.
  add({
    from: s20,
    to: s21,
    sfx: [{at: cue("S20", "two") - s20, name: "pen", vol: 0.45}],
    el: (
      <>
        <ImageCamera src={FISCHER.src} w={FISCHER.w} h={FISCHER.h} keys={[
          {at: 0, rect: focus(720, 1600, 1100)},
          {at: cue("S20", "Fischer") - s20, rect: focus(1040, 1910, 820)},
          {at: 4.4, rect: focus(860, 1840, 900)},
          {at: cue("S20", "two") - s20, rect: focus(820, 1800, 720)},
          {at: s21 - s20, rect: focus(830, 1805, 680)},
        ]}>
          <Highlight rect={[902, 1912, 354, 27]} at={cue("S20", "Fischer") - s20}/>
          <Highlight rect={[545, 1791, 276, 26]} at={cue("S20", "two") - s20}/>
        </ImageCamera>
        <SourceTag text={FISCHER.tag}/>
      </>
    ),
  });

  // 21. One page: the letter, then one room chip at a time. Drawn tags, not his house.
  add({
    from: s21,
    to: s22,
    el: (
      <>
        <ImageCamera src={FISCHER.src} w={FISCHER.w} h={FISCHER.h} keys={[
          {at: 0, rect: focus(1085, 1864, 980)},
          {at: rugsAt - s21, rect: focus(880, 640, 640)},
          {at: furnAt - s21, rect: focus(760, 540, 600)},
          {at: curtAt - s21, rect: focus(300, 900, 600)},
          {at: wallAt - s21, rect: focus(1080, 330, 600)},
          {at: fixAt - s21, rect: focus(914, 330, 480)},
        ]}>
          <Highlight rect={[877, 1852, 416, 24]} at={0.1}/>
          <RoomChip at={rugsAt - s21} until={furnAt - s21} x={880} y={660} item="rugs"/>
          <RoomChip at={furnAt - s21} until={curtAt - s21} x={750} y={545} item="furniture"/>
          <RoomChip at={curtAt - s21} until={wallAt - s21} x={160} y={850} item="curtains"/>
          <RoomChip at={wallAt - s21} until={fixAt - s21} x={1125} y={320} item="wallpaper"/>
          <RoomChip at={fixAt - s21} until={s22 - s21} x={914} y={340} item="fixtures"/>
        </ImageCamera>
        <SourceTag text="1925 · The Puritan interiors"/>
      </>
    ),
  });

  // 22. One line, on the word "plan".
  add({
    from: s22,
    to: s23,
    el: <ThesisCard dur={s23 - s22} bgSrc={VALLONIA.src} lines={[{text: "That was the plan.", at: cue("S22", "plan") - s22}]}/>,
  });

  // 23. The sales floor, then the sentence Sears printed for its stockholders.
  add({
    from: s23,
    to: cue("S23", "to"),
    el: (
      <>
        <ImageCamera src={SALES.src} w={SALES.w} h={SALES.h} keys={[
          {at: 0, rect: focus(900, 560, 1700)},
          {at: 2.3, rect: focus(1000, 580, 1500)},
          {at: cue("S23", "primary") - s23, rect: focus(1100, 600, 1300)},
          {at: cue("S23", "to") - s23, rect: focus(1160, 620, 1180)},
        ]}/>
        <SourceTag text={SALES.tag}/>
      </>
    ),
  });
  add({
    from: cue("S23", "to"),
    to: s24,
    el: (
      <PullQuote
        text="to afford an outlet for the sale of general merchandise."
        who="Sears annual report, fiscal 1932"
        at={0.04}
        perWord={0.22}
      >
        <Img src={SALES.src} style={{width: "100%", height: "100%", objectFit: "cover"}}/>
      </PullQuote>
    ),
  });

  // 24. The house opens into shelves. Catalog goods land at "filling".
  add({
    from: s24,
    to: s25,
    sfx: [{at: cue("S24", "filling") - s24, name: "thud", vol: 0.45}],
    el: (
      <>
        <HouseKey
          src={HOUSE}
          dur={s25 - s24}
          shelf
          shelfAt={cue("S24", "shelf") - s24}
          fillAt={cue("S24", "filling") - s24}
          goods={[SHIRTS.src, STOVES.src, VIOLINS.src]}
          zoomFrom={1.02}
        />
        <ShelfWord at={cue("S24", "shelf", 1) - s24}/>
      </>
    ),
  });

  // 25. Good Will. No year on the tag: the page is not in sources.md.
  add({
    from: s25,
    to: s26,
    sfx: [{at: cue("S25", "clothing") - s25, name: "pen", vol: 0.4}, {at: cue("S25", "ever") - s25, name: "pen", vol: 0.4}],
    el: (
      <>
        <ImageCamera src={WILL.src} w={WILL.w} h={WILL.h} keys={[
          {at: 0, rect: focus(1400, 2100, 1600)},
          {at: cue("S25", "clothing") - s25, rect: focus(1600, 2480, 1400)},
          {at: 8.1, rect: focus(1500, 2440, 1200)},
          {at: cue("S25", "ever") - s25, rect: focus(1550, 2440, 1000)},
          {at: s26 - s25, rect: focus(1580, 2445, 920)},
        ]}>
          <Highlight rect={[1342, 2473, 700, 25]} at={cue("S25", "clothing") - s25}/>
          <Highlight rect={[1450, 2424, 234, 24]} at={cue("S25", "ever") - s25}/>
        </ImageCamera>
        <SourceTag text={WILL.tag}/>
      </>
    ),
  });

  // 26. Push into CASH WITH ORDER.
  add({
    from: s26,
    to: loanCard,
    sfx: [{at: cue("S26", "cash") - s26, name: "pen", vol: 0.45}],
    el: (
      <>
        <ImageCamera src={ORDER.src} w={ORDER.w} h={ORDER.h} keys={[
          {at: 0, rect: focus(720, 640, 1200)},
          {at: 1.7, rect: focus(730, 760, 1000)},
          {at: cue("S26", "cash") - s26, rect: focus(730, 855, 780)},
          {at: loanCard - s26, rect: focus(740, 858, 700)},
        ]}>
          <Highlight rect={[490, 830, 480, 42]} at={cue("S26", "cash") - s26}/>
        </ImageCamera>
        <SourceTag text={ORDER.tag}/>
      </>
    ),
  });

  // 27–28. 1911, a line through it, then 1918.
  add({from: loanCard, to: loanPage, el: <ChapterCard n="3" title="The Loan" dur={loanPage - loanCard}/>});
  add({
    from: loanPage,
    to: s28,
    el: (
      <>
        <ImageCamera src={COVER18.src} w={COVER18.w} h={COVER18.h} keys={[
          {at: 0, rect: focus(716, 900, 1200)},
          {at: (s28 - loanPage) * 0.45, rect: focus(860, 1100, 860)},
          {at: s28 - loanPage, rect: focus(740, 980, 1040)},
        ]}/>
        <YearStrike at1911={cue("S27", "eleven") - loanPage} strikeAt={cue("S27", "stopped") - loanPage}/>
        <SourceTag text={COVER18.tag}/>
      </>
    ),
  });
  add({
    from: s28,
    to: s29,
    el: (
      <>
        <ImageCamera src={COVER18.src} w={COVER18.w} h={COVER18.h} keys={[
          {at: 0, rect: focus(740, 980, 1040)},
          {at: (s29 - s28) * 0.5, rect: focus(900, 1120, 780)},
          {at: s29 - s28, rect: focus(760, 1040, 920)},
        ]}/>
        <YearStrike at1911={0} strikeAt={-1} at1918={cue("S28", "eighteen") - s28}/>
        <SourceTag text={COVER18.tag}/>
      </>
    ),
  });

  // 29. The promise, lifted off the page at "trust".
  add({
    from: s29,
    to: s30,
    el: (
      <>
        <ExcerptPopout
          src={WILL.src} imgW={WILL.w} imgH={WILL.h}
          box={[768, 2199, 990, 27]}
          pad={4}
          viewRect={[700, 1950, 1150, 647]}
          at={cue("S29", "trust") - s29}
          dur={s30 - s29}
        />
        <SourceTag text={WILL.tag}/>
      </>
    ),
  });

  // 30–31. Questions 1, 4 and 5. The page never asks what you earn. The pencil fills question 7.
  add({
    from: s30,
    to: s32,
    sfx: [{at: cue("S31", "fill") - s30, name: "pen", vol: 0.5}],
    el: (
      <>
        <ImageCamera src={FORM.src} w={FORM.w} h={FORM.h} keys={[
          {at: 0, rect: focus(720, 620, 1200)},
          {at: cue("S30", "own") - s30, rect: focus(520, 880, 980)},
          {at: cue("S30", "debt") - s30, rect: focus(480, 1000, 860)},
          {at: cue("S30", "Which") - s30, rect: focus(520, 1040, 900)},
          {at: cue("S30", "Which") - s30 + 2.2, rect: focus(700, 1180, 1100)},
          {at: cue("S31", "earn") - s30, rect: focus(720, 1100, 1280)},
          {at: cue("S31", "each") - s30, rect: focus(560, 1380, 900)},
          {at: s32 - s30, rect: focus(580, 1388, 820)},
        ]}>
          <Underline rect={[180, 868, 605, 26]} at={cue("S30", "own") - s30}/>
          <Underline rect={[180, 988, 310, 24]} at={cue("S30", "debt") - s30}/>
          <Underline rect={[180, 1028, 560, 24]} at={cue("S30", "Which") - s30}/>
          <Underline rect={[178, 1380, 375, 24]} at={cue("S31", "each") - s30}/>
          <PencilFill at={cue("S31", "fill") - s30}/>
        </ImageCamera>
        <SourceTag text={FORM.tag}/>
        <YearChip at={cue("S31", "each") - s30} text="Pencil · Illustration"/>
      </>
    ),
  });

  // 32. $4,500, then $30, then the rent line.
  add({
    from: s32,
    to: s33,
    sfx: [{at: cue("S32", "forty-five-hundred-dollar") - s32, name: "pen", vol: 0.4}],
    el: (
      <>
        <ImageCamera src={PAY25.src} w={PAY25.w} h={PAY25.h} keys={[
          {at: 0, rect: focus(700, 560, 1200)},
          {at: 2, rect: focus(760, 480, 1000)},
          {at: cue("S32", "forty-five-hundred-dollar") - s32, rect: focus(700, 430, 980)},
          {at: cue("S32", "Thirty") - s32, rect: focus(520, 830, 860)},
          {at: cue("S32", "rent") - s32, rect: focus(710, 695, 700)},
          {at: s33 - s32, rect: focus(710, 695, 700)},
        ]}>
          <Highlight rect={[518, 421, 92, 25]} at={cue("S32", "forty-five-hundred-dollar") - s32}/>
          <Highlight rect={[418, 831, 150, 25]} at={cue("S32", "Thirty") - s32}/>
          <Highlight rect={[626, 668, 238, 25]} at={cue("S32", "rent") - s32}/>
        </ImageCamera>
        <SourceTag text={PAY25.tag}/>
      </>
    ),
  });

  // 33–34. The loan runs for 60 months and stops at $1,953 on "two".
  add({
    from: s33,
    to: s35,
    el: (
      <LoanClock
        loanAt={cue("S33", "three") - s33}
        rateAt={cue("S33", "six") - s33}
        yearsAt={cue("S34", "five") - s33}
        owedAt={cue("S34", "two") - s33}
        beatAt={cue("S34", "two", 1) - s33}
        moreAt={cue("S34", "more") - s33}
      />
    ),
  });

  // 35. The 1930 plan, marked on the printed lines.
  add({
    from: s35,
    to: s36,
    sfx: [{at: cue("S35", "seventy-five") - s35, name: "pen", vol: 0.4}],
    el: (
      <>
        <ImageCamera src={FINANCE.src} w={FINANCE.w} h={FINANCE.h} keys={[
          {at: 0, rect: focus(500, 700, 1200)},
          {at: 2, rect: focus(420, 900, 980)},
          {at: cue("S35", "seventy-five") - s35, rect: focus(400, 980, 900)},
          {at: cue("S35", "Fifteen") - s35, rect: focus(400, 940, 860)},
          {at: cue("S35", "four") - s35, rect: focus(400, 960, 860)},
          {at: s36 - s35, rect: focus(410, 980, 820)},
        ]}>
          <Highlight rect={[300, 942, 210, 26]} at={cue("S35", "seventy-five") - s35}/>
          <Highlight rect={[70, 876, 640, 34]} at={cue("S35", "Fifteen") - s35}/>
          <Highlight rect={[70, 912, 560, 24]} at={cue("S35", "four") - s35}/>
        </ImageCamera>
        <SourceTag text={FINANCE.tag}/>
      </>
    ),
  });

  // 36–37. Push into the question, then lift the line at "throwing".
  add({
    from: s36,
    to: throwAt,
    el: (
      <>
        <ImageCamera src={STOP.src} w={STOP.w} h={STOP.h} keys={[
          {at: 0, rect: focus(1800, 1500, 2000)},
          {at: cue("S36", "question") - s36, rect: focus(2050, 1700, 1400)},
          {at: throwAt - s36, rect: focus(2060, 1710, 1200)},
        ]}/>
        <SourceTag text={STOP.tag}/>
      </>
    ),
  });
  add({
    from: throwAt,
    to: s38,
    el: (
      <>
        <ExcerptPopout
          src={STOP.src} imgW={STOP.w} imgH={STOP.h}
          box={[1560, 1654, 1000, 112]}
          at={0.04}
          dur={s38 - throwAt}
        />
        <SourceTag text={STOP.tag}/>
      </>
    ),
  });

  // 38. Fifteen receipts.
  add({
    from: s38,
    to: s39,
    sfx: [{at: cue("S38", "fifteen") - s38, name: "paper", vol: 0.4}],
    el: <RentReceipts firstAt={cue("S38", "renting") - s38} fromAt={cue("S38", "fifteen") - s38} toAt={cue("S38", "receipts") - s38}/>,
  });

  // 39. The $105,000,000 line, on the word.
  add({
    from: s39,
    to: s40,
    sfx: [{at: cue("S39", "hundred-and-five-million-dollar") - s39, name: "pen", vol: 0.4}],
    el: (
      <>
        <ImageCamera src={ORG.src} w={ORG.w} h={ORG.h} keys={[
          {at: 0, rect: focus(720, 700, 1300)},
          {at: cue("S39", "hundred-and-five-million-dollar") - s39, rect: focus(960, 1300, 820)},
          {at: s40 - s39, rect: focus(960, 1300, 820)},
        ]}>
          <Highlight rect={[734, 1308, 304, 32]} at={cue("S39", "hundred-and-five-million-dollar") - s39}/>
        </ImageCamera>
        <SourceTag text={ORG.tag}/>
      </>
    ),
  });

  // 40. The financing letter. The signature stays as printed.
  add({
    from: s40,
    to: s41,
    el: (
      <>
        <ImageCamera src={FINLET.src} w={FINLET.w} h={FINLET.h} keys={[
          {at: 0, rect: focus(720, 1380, 1300)},
          {at: cue("S40", "financing") - s40, rect: focus(872, 1672, 700)},
          {at: cue("S40", "all") - s40, rect: focus(680, 1740, 720)},
          {at: s41 - s40, rect: focus(680, 1740, 720)},
        ]}>
          <Highlight rect={[750, 1661, 244, 22]} at={cue("S40", "financing") - s40}/>
          <Highlight rect={[842, 1724, 162, 21]} at={cue("S40", "all") - s40}/>
          <Highlight rect={[380, 1741, 162, 20]} at={cue("S40", "all") - s40}/>
        </ImageCamera>
        <SourceTag text={FINLET.tag}/>
      </>
    ),
  });

  // 41. The general catalog beside the 1930 cover. Two order slips.
  add({
    from: s41,
    to: s42,
    sfx: [{at: cue("S41", "mortgage") - s41, name: "paper", vol: 0.45}, {at: cue("S41", "order") - s41, name: "paper", vol: 0.45}],
    el: (
      <>
        <Desk kind="paper"/>
        <Print src={COVER30.src} h={520} x={620} y={500} tilt={-3} at={0.06} dur={s42 - s41} from="left" caption="Sears catalog, 1930"/>
        <Print src={SHIRTS.src} h={460} x={1280} y={520} tilt={3} at={0.06} dur={s42 - s41} from="right" caption="Sears catalog, shirts"/>
        <OrderSlip at={cue("S41", "mortgage") - s41} x={620} y={560} text="HOUSE ORDER"/>
        <OrderSlip at={cue("S41", "order") - s41} x={1280} y={560} text="SHIRT ORDER"/>
      </>
    ),
  });

  // 42. The shirt goes back. The house is pulled out of the frame. Hold 1.2s.
  add({
    from: s42,
    to: t("S43"),
    el: (
      <Nudge at={cue("S42", "loan") - s42} dur={t("S43") - s42}>
        <ShirtHouse shirtAt={cue("S42", "shirt") - s42} houseAt={cue("S42", "house") - s42} shirt={SHIRTS.src} house={COVER30.src}/>
      </Nudge>
    ),
  });

  const s43 = t("S43");
  const crashAt = cue("S43", "crashed");
  const jobsAt = cue("S43", "jobs");
  const s44 = t("S44");
  const s45 = t("S45");
  const s46 = t("S46");
  const s47 = t("S47");
  const s48 = t("S48");
  const s49 = t("S49");
  const s50 = t("S50");
  const twoHundred = cue("S50", "two");
  const s51 = t("S51");
  const s52 = t("S52");
  const s53 = t("S53");
  const s54 = t("S54");
  const twentyOne = cue("S54", "twenty-one");
  const s55 = t("S55");
  const s56 = t("S56");
  const paperAt = s56 + 1.25;
  const s57 = t("S57");
  const s58 = t("S58");
  const s59 = t("S59");
  const s60 = t("S60");
  const homeAt = cue("S60", "Home");
  const discountAt = cue("S60", "discount");
  const s61 = t("S61");
  const lendAt = cue("S61", "lend");
  const s62 = t("S62");
  const s63 = t("S63");
  const seventyAt = cue("S63", "seventy");
  const s64 = t("S64");
  const s65 = t("S65");
  const s66 = t("S66");
  const belongedAt = cue("S66", "belonged");
  const s67 = t("S67");
  const loanFell = cue("S67", "loan");
  const s68 = t("S68");
  const s69 = t("S69");
  const s70 = t("S70");

  // 39. The crash, then the line. Years are not on the label: these files are not in sources.md.
  add({from: s43, to: s43 + 1.25, el: <Drain k={0.3}><ChapterCard n="4" title="Reacquired" dur={1.25}/></Drain>});
  add({
    from: s43 + 1.25,
    to: jobsAt - 0.35,
    el: (
      <Drain k={0.4}>
        <ImageCamera src={NYSE.src} w={NYSE.w} h={NYSE.h} keys={[
          {at: 0, rect: focus(1700, 1400, 1600)},
          {at: crashAt - (s43 + 1.25), rect: focus(1650, 1600, 1200)},
          {at: jobsAt - 0.35 - (s43 + 1.25), rect: focus(1550, 1750, 1000)},
        ]}/>
        <SourceTag text={NYSE.tag}/>
      </Drain>
    ),
  });
  add({
    from: jobsAt - 0.35,
    to: s44,
    el: (
      <Drain k={0.5}>
        <ImageCamera src={BREAD.src} w={BREAD.w} h={BREAD.h} keys={[
          {at: 0, rect: focus(1500, 1100, 1800)},
          {at: s44 - (jobsAt - 0.35), rect: focus(1900, 1200, 1400)},
        ]}/>
        <SourceTag text={BREAD.tag}/>
      </Drain>
    ),
  });

  // 40. Four years. Axis from 0. 1930 and 1932 are not spoken; they rise with the nearest spoken figure.
  add({
    from: s44,
    to: s45,
    el: (
      <Drain k={0.55}>
        <Nudge at={cue("S44", "thirteen") - s44} dur={s45 - s44}>
        <AbsoluteFill style={{transform: "translateY(-70px)"}}>
        <BarCompare
          dark
          tracksFromStart
          title="Modern Homes sales"
          max={16}
          dur={s45 - s44}
          sourceTag="Sears annual reports"
          bars={[
            {label: "1930", value: 12, display: "$12.0M", at: cue("S44", "tell") - s44},
            {label: "1931", value: 12.7, display: "$12.7M", at: cue("S44", "thirteen") - s44, lightAt: cue("S44", "thirty-one") - s44, accent: true},
            {label: "1932", value: 7.5, display: "$7.5M", at: cue("S44", "Three") - s44},
            {label: "1933", value: 3.6, display: "$3.6M", at: cue("S44", "Three") - s44, accent: true},
          ]}
        />
        </AbsoluteFill>
        </Nudge>
        <DateTag text="1931" at={cue("S44", "thirty-one") - s44} hideBeforeAt/>
      </Drain>
    ),
  });

  // 41. Faces. Not a Sears kitchen.
  add({
    from: s45,
    to: s46,
    el: (
      <Drain k={0.6}>
        <ImageCamera src={SOUP.src} w={SOUP.w} h={SOUP.h} keys={[
          {at: 0, rect: focus(960, 700, 1600)},
          {at: cue("S45", "houses") - s45, rect: focus(700, 650, 900)},
          {at: cue("S45", "money") - s45, rect: focus(1100, 560, 720)},
        ]}/>
        <SourceTag text={SOUP.tag}/>
      </Drain>
    ),
  });

  // 42. The tidy word, typed on a card.
  add({
    from: s46,
    to: s47,
    sfx: [{at: cue("S46", "watch") - s46, name: "paper", vol: 0.4}],
    el: (
      <Drain k={0.65}>
        <CardDrift dur={s47 - s46} to={1.05}>
          <Desk kind="paper"/>
          <div style={{
            position: "absolute", left: 460, top: 250, width: 1000, height: 420, background: "#f7f1e4",
            border: `2px solid ${C.ink}`, boxShadow: "0 16px 36px rgba(0,0,0,.2)",
          }}/>
          <TypeLine at={cue("S46", "watch") - s46} text="to the stockholders" y={310}/>
          <TypeLine at={cue("S46", "tidy") - s46} text="a tidy word" y={390}/>
          <TypeLine at={cue("S46", "Reacquired") - s46} text="REACQUIRED" y={480} big/>
        </CardDrift>
      </Drain>
    ),
  });

  // 43. Fifteen months against the years before. No numeral 10.
  add({
    from: s47,
    to: s48,
    el: (
      <Drain k={0.7}>
        <HouseGrid mode="span" fifteenAt={cue("S47", "fifteen") - s47} moreAt={cue("S47", "ten") - s47}/>
      </Drain>
    ),
  });

  // 44. 1,081 lights go out.
  add({
    from: s48,
    to: s49,
    sfx: [{at: cue("S48", "eighty-one") - s48, name: "tick", vol: 0.45}],
    el: (
      <Drain k={0.72}>
        <HouseGrid mode="grid" zoomFrom={3.15} zoomTo={3.05} zoomEnd={s49 - s48} darkAt={cue("S48", "eighty-one") - s48}/>
        <CountLabel at={cue("S48", "eighty-one") - s48} text="1,081 reacquired or in process" y={820}/>
      </Drain>
    ),
  });

  // 45. Pull back. The rest stay lit. The dark patch is 1,081/12,000 of the field.
  add({
    from: s49,
    to: s50,
    el: (
      <Drain k={0.75}>
        <HouseGrid mode="grid" zoomFrom={3.05} zoomTo={1} zoomEnd={cue("S49", "twelve") - s49} darkAt={0}/>
        <CountLabel at={cue("S49", "twelve") - s49} text="about 12,000 home loans" y={740}/>
        <CountLabel at={cue("S49", "kept") - s49} text="most kept their houses" y={820}/>
      </Drain>
    ),
  });

  // 46. Not a Sears sale. Then 219 of the dark houses change, and the price.
  add({
    from: s50,
    to: twoHundred,
    el: (
      <Drain k={0.78}>
        <ImageCamera src={IOWA.src} w={IOWA.w} h={IOWA.h} keys={[
          {at: 0, rect: focus(960, 780, 1600)},
          {at: 2.1, rect: focus(1000, 860, 1200)},
          {at: twoHundred - s50, rect: focus(1040, 900, 1000)},
        ]}/>
        <SourceTag text={IOWA.tag}/>
      </Drain>
    ),
  });
  add({
    from: twoHundred,
    to: s51,
    el: (
      <Drain k={0.8}>
        <HouseGrid mode="grid" zoomFrom={2.2} zoomTo={1.7} zoomEnd={s51 - twoHundred} darkAt={0} soldAt={cue("S50", "eighty-four") - twoHundred}/>
        <CountLabel at={cue("S50", "eighty-four") - twoHundred} text="219 sold · 84¢ on the dollar" y={820}/>
      </Drain>
    ),
  });

  // 47. The same "Stop paying rent" line, now gray.
  add({
    from: s51,
    to: cue("S52", "Stop"),
    el: (
      <Drain k={0.88}>
        <ImageCamera src={STOP.src} w={STOP.w} h={STOP.h} keys={[
          {at: 0, rect: [1280, 760, 1500, 844]},
          {at: cue("S52", "Stop") - s51, rect: [1400, 1000, 1300, 731]},
        ]}/>
        <SourceTag text={STOP.tag}/>
      </Drain>
    ),
  });
  add({
    from: cue("S52", "Stop"),
    to: s53,
    el: (
      <Drain k={0.9}>
        <ExcerptPopout
          src={STOP.src} imgW={STOP.w} imgH={STOP.h}
          box={[1660, 1168, 960, 74]}
          viewRect={[1280, 760, 1500, 844]}
          at={0.05}
          dur={s53 - cue("S52", "Stop")}
          filter="grayscale(1) contrast(1.05)"
        />
        <SourceTag text={STOP.tag}/>
      </Drain>
    ),
  });

  // 48. November 1931. FOR RENT again. Hold through the pause.
  add({
    from: s53,
    to: s54,
    sfx: [{at: cue("S53", "renting") - s53, name: "thud", vol: 0.4}],
    el: (
      <Drain k={0.85}>
        <HouseKey src={HOUSE} dur={s54 - s53} zoomFrom={1.15} rentAt={cue("S53", "renting") - s53}/>
        <DateTag text="NOVEMBER 1931" at={cue("S53", "November") - s53} hideBeforeAt size="lg"/>
      </Drain>
    ),
  });

  // 49. 503 rent signs, then the monthly figure.
  add({
    from: s54,
    to: twentyOne,
    el: (
      <Drain k={0.85}>
        <HouseGrid mode="grid" zoomFrom={1.8} zoomTo={1.45} zoomEnd={twentyOne - s54} darkAt={0} soldAt={-1} rentAt={0.08}/>
        <CountLabel at={0.05} text="503" y={820}/>
      </Drain>
    ),
  });
  add({
    from: twentyOne,
    to: s55,
    el: (
      <Drain k={0.85}>
        <BigNumber value={21} prefix="≈ $" at={0.04} dur={0.4} label="a month · our calculation"/>
      </Drain>
    ),
  });

  // 50. The line the episode turns on. Hold 1.3s, which is the pause before the next part.
  add({
    from: s55,
    to: s56,
    el: (
      <Drain k={0.9}>
        <CardDrift dur={s56 - s55} to={1.05}>
          <LandlordSplit
            cover={COVER30.src}
            leftAt={cue("S55", "owners") - s55}
            rightAt={cue("S55", "landlord") - s55}
          />
        </CardDrift>
      </Drain>
    ),
  });

  // 51. The note slides to the tower. The dollars wait for "forty-one".
  add({from: s56, to: paperAt, el: <Drain k={0.9}><ChapterCard n="5" title="The Paper" dur={paperAt - s56}/></Drain>});
  add({
    from: paperAt,
    to: s58,
    el: (
      <>
        <Nudge at={cue("S57", "mortgages") - paperAt} dur={s58 - paperAt}>
          <PaperTrail
            tower={MET.src}
            slideAt={Math.max(0, cue("S56", "keep") - paperAt)}
            figureAt={cue("S57", "forty-one") - paperAt}
            ofAt={cue("S57", "twenty-nine") - paperAt}
          />
        </Nudge>
        <div style={{position: "absolute", left: 40, bottom: 156, fontFamily: FONT.serif, fontSize: 26, color: C.ink, background: "rgba(239,230,210,.92)", padding: "6px 14px"}}>Illustration</div>
        <LowerThird title="Metropolitan Life" at={Math.max(0.1, cue("S57", "Metropolitan") - paperAt)}/>
        <SourceTag text="New York (illustrative)"/>
      </>
    ),
  });

  // 52. The string stays tied. It does not break on "let".
  add({
    from: s58,
    to: s59,
    el: (
      <>
        <PaperTrail
          tower={MET.src}
          placed
          slideAt={0}
          figureAt={0}
          tieAt={cue("S58", "problem") - s58}
          contractAt={cue("S58", "repurchase") - s58}
          tugAt={cue("S58", "quite") - s58}
        />
        <div style={{position: "absolute", left: 40, bottom: 156, fontFamily: FONT.serif, fontSize: 26, color: C.ink, background: "rgba(239,230,210,.92)", padding: "6px 14px"}}>Illustration</div>
        <SourceTag text={MET.tag}/>
      </>
    ),
  });

  // 53. Liquidated. Not foreclosed.
  add({
    from: s59,
    to: s60,
    el: (
      <Drain k={0.95}>
        <ImageCamera src={COVER30.src} w={COVER30.w} h={COVER30.h} keys={[
          {at: 0, rect: focus(760, 980, 1400)},
          {at: cue("S59", "liquidated") - s59, rect: focus(800, 1040, 1100)},
          {at: cue("S59", "discontinued") - s59, rect: focus(820, 1080, 980)},
        ]}/>
        <MoneyLine at={cue("S59", "Eleven") - s59} text="$11,000,000"/>
        <MoneyLine at={cue("S59", "liquidated") - s59} text="liquidated" y={340} small/>
        <Stamp x={1100} y={620} at={cue("S59", "discontinued") - s59} text="DISCONTINUED" size={54} angle={-8} bg={C.paper}/>
        <SourceTag text={COVER30.tag}/>
      </Drain>
    ),
  });

  // 54. No HOLC picture. The government film, then the name, then the company's words.
  add({
    from: s60,
    to: homeAt,
    el: (
      <Drain k={0.95}>
        <FilmClip src={BETTER} from={150} crop={{scale: 1.05, pos: "50% 40%"}}/>
        <SourceTag text="Better Housing News Flashes, 1935 (illustrative)"/>
      </Drain>
    ),
  });
  add({
    from: homeAt,
    to: discountAt,
    el: (
      <Drain k={0.95}>
        <TypeCard
          lines={[
            {text: "Home Owners' Loan Corporation", at: 0.05},
            {text: "Sears annual report, fiscal 1935", at: 2.4},
          ]}
        />
      </Drain>
    ),
  });
  add({
    from: discountAt,
    to: s61,
    el: (
      <Drain k={0.95}>
        <PullQuote text="a substantial discount" who="Sears annual report, fiscal 1935" at={0.04} perWord={0.16}>
          <Img src={COVER30.src} style={{width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1)"}}/>
        </PullQuote>
      </Drain>
    ),
  });

  // 55. Houses again, then the 1930 cover shuts. No catalog cover from after 1930.
  add({
    from: s61,
    to: lendAt,
    el: (
      <Drain k={0.9}>
        <FilmClip src={BETTER} from={75} crop={{scale: 1.08, pos: "50% 55%"}}/>
        <DateTag text="1935" at={cue("S61", "thirty-five") - s61} hideBeforeAt size="lg"/>
        <SourceTag text="Better Housing News Flashes, 1935 (illustrative)"/>
      </Drain>
    ),
  });
  add({
    from: lendAt,
    to: s62,
    el: (
      <Drain k={0.9}>
        <FilmClip src={BETTER} from={246} crop={{scale: 1.15, pos: "50% 45%"}}/>
        <SourceTag text="Better Housing News Flashes, 1935 (illustrative)"/>
      </Drain>
    ),
  });
  add({
    from: s62,
    to: s63,
    el: (
      <Drain k={0.85}>
        <Nudge at={cue("S62", "forty") - s62} dur={s63 - s62}>
          <CoverShut src={COVER30.src} at={cue("S62", "forty") - s62}/>
        </Nudge>
        <DateTag text="c. 1940" at={cue("S62", "forty") - s62} hideBeforeAt size="lg"/>
        <SourceTag text={COVER30.tag}/>
      </Drain>
    ),
  });

  // 56. Four covers, then the estimate. The range is not a counted-up single number.
  add({
    from: s63,
    to: seventyAt,
    el: (
      <Drain k={0.7}>
        <CoverFlip at={[0, 1.15, 2.3, 3.5]} srcs={[COVER11.src, COVER18.src, COVER25.src, COVER30.src]}/>
      </Drain>
    ),
  });
  add({
    from: seventyAt,
    to: s64,
    el: (
      <Drain k={0.55}>
        <Estimate at={0.05} recordsAt={cue("S63", "records") - seventyAt}/>
      </Drain>
    ),
  });

  // 57. Color comes back. Push into a window.
  add({
    from: s64,
    to: s65,
    el: (
      <>
        <ImageCamera src={MAG.src} w={MAG.w} h={MAG.h} keys={[
          {at: 0, rect: focus(1000, 640, 1700)},
          {at: cue("S64", "asleep") - s64, rect: focus(560, 540, 620)},
          {at: cue("S64", "train") - s64, rect: focus(540, 530, 480)},
          {at: s65 - s64, rect: focus(530, 525, 440)},
        ]}/>
        <SourceTag text={MAG.tag}/>
      </>
    ),
  });

  // 58. The beam finds the stamped number.
  add({
    from: s65,
    to: s66,
    el: (
      <>
        <Flashlight
          src={LUMBER.src} w={LUMBER.w} h={LUMBER.h}
          aimAt={cue("S65", "flashlight") - s65}
          hitAt={cue("S65", "number") - s65}
          tx={700} ty={560}
        />
        <SourceTag text={LUMBER.tag}/>
      </>
    ),
  });

  // 59. The label, then the pieces go back to their places.
  add({
    from: s66,
    to: belongedAt + 1.3,
    el: (
      <Drain k={0.75}>
        <ImageCamera src={LABEL.src} w={LABEL.w} h={LABEL.h} fit="contain" keys={[
          {at: 0, rect: [20, 0, 760, 386]},
          {at: belongedAt - s66, rect: [80, 180, 520, 200]},
        ]}>
          <Highlight rect={[160, 268, 180, 46]} at={belongedAt - s66}/>
        </ImageCamera>
        <SourceTag text={LABEL.tag}/>
      </Drain>
    ),
  });
  add({
    from: belongedAt + 1.3,
    to: s67,
    el: (
      <Drain k={0.75}>
        <Nudge at={cue("S66", "loan") - (belongedAt + 1.3)} dur={s67 - belongedAt - 1.3}>
          <KitBuild
            src={VALLONIA.src} imgW={VALLONIA.w} imgH={VALLONIA.h}
            region={[160, 80, 1100, 680]}
            cutAt={0}
            numberedAt={0.15}
            togetherAt={cue("S66", "yes") - (belongedAt + 1.3)}
            startOpen
          />
        </Nudge>
      </Drain>
    ),
  });

  // 60. The column, then the porch. Not the window from the scene before.
  add({
    from: s67,
    to: loanFell,
    el: (
      <Drain k={0.7}>
        <ImageCamera src={COLUMN.src} w={COLUMN.w} h={COLUMN.h} keys={[
          {at: 0, rect: focus(720, 900, 1200)},
          {at: cue("S67", "standing") - s67, rect: focus(740, 980, 900)},
          {at: loanFell - s67, rect: focus(750, 1020, 820)},
        ]}/>
        <SourceTag text={COLUMN.tag}/>
      </Drain>
    ),
  });
  add({
    from: loanFell,
    to: s68,
    el: (
      <Drain k={0.7}>
        <ImageCamera src={MAG.src} w={MAG.w} h={MAG.h} keys={[
          {at: 0, rect: focus(1050, 720, 1300)},
          {at: s68 - loanFell, rect: focus(1080, 760, 1100)},
        ]}/>
        <SourceTag text={MAG.tag}/>
      </Drain>
    ),
  });

  // 61. The promise again. It fades on "trusting".
  add({
    from: s68,
    to: s70,
    el: (
      <Drain k={0.65}>
        <FadeAt at={cue("S69", "trusting") - s68}>
          <ImageCamera src={WILL.src} w={WILL.w} h={WILL.h} keys={[
            {at: 0, rect: focus(1400, 2200, 1400)},
            {at: cue("S68", "trust") - s68, rect: focus(1400, 2210, 1100)},
            {at: s70 - s68, rect: focus(1400, 2212, 1000)},
          ]}>
            <Highlight rect={[1300, 2199, 456, 27]} at={cue("S68", "trust") - s68}/>
          </ImageCamera>
          <SourceTag text={WILL.tag}/>
        </FadeAt>
      </Drain>
    ),
  });

  // 62. Color again. Hold about 3 seconds.
  add({
    from: s70,
    to: LAST,
    el: (
      <>
        <HouseKey src={HOUSE} dur={LAST - s70} zoomFrom={0.82} dy={140}/>
        <AbsoluteFill style={{transform: "translateY(-300px)"}}>
          <QuestionCard
            transparentBg
            ink
            dur={LAST - s70}
            question="Is your house a Sears house?"
            at={cue("S70", "house", 1) - s70}
            post={{text: "Tell me where it is.", at: cue("S70", "where") - s70}}
          />
        </AbsoluteFill>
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

const YearChip: React.FC<{at: number; text: string}> = ({at, text}) => {
  const f = useCurrentFrame();
  if (f < at * FPS) return null;
  return (
    <div style={{
      position: "absolute", right: 48, top: 36, fontFamily: FONT.serif, fontWeight: 700, fontSize: 36,
      color: C.ink, background: C.paper, padding: "8px 16px", borderRadius: 4,
    }}>{text}</div>
  );
};

/** 1911 types on, a red line strikes it, then 1918. Pass strikeAt < 0 to show the line already drawn. */
const YearStrike: React.FC<{at1911: number; strikeAt: number; at1918?: number}> = ({at1911, strikeAt, at1918}) => {
  const f = useCurrentFrame();
  const show11 = f >= at1911 * FPS;
  const strike = interpolate(f, [strikeAt * FPS, strikeAt * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const show18 = at1918 !== undefined && f >= at1918 * FPS;
  if (!show11 && !show18) return null;
  return (
    <div style={{position: "absolute", top: 108, left: 48, fontFamily: FONT.sans, fontWeight: 700, fontSize: 56, color: "#fff"}}>
      {show11 ? (
        <span style={{position: "relative", display: "inline-block", background: "rgba(12,10,7,.78)", padding: "6px 16px"}}>
          1911
          <span style={{position: "absolute", left: 10, right: 10, top: "46%", height: 6, background: C.red, transform: `scaleX(${strike})`, transformOrigin: "left center"}}/>
        </span>
      ) : null}
      {show18 ? <span style={{marginLeft: 16, background: "rgba(12,10,7,.78)", padding: "6px 16px"}}>1918</span> : null}
    </div>
  );
};

/** One room tag at a time, in image pixels, about half the old screen chip. */
const RoomChip: React.FC<{at: number; until: number; x: number; y: number; item: string}> = ({at, until, x, y, item}) => {
  const f = useCurrentFrame();
  if (f < at * FPS || f >= until * FPS) return null;
  return (
    <div style={{
      position: "absolute", left: x, top: y, transform: "translate(-50%, -140%)",
      background: C.paper, color: C.ink, fontFamily: FONT.serif, fontSize: 8, lineHeight: 1.1,
      padding: "2px 4px", boxShadow: "0 2px 4px rgba(0,0,0,.35)",
    }}>{item}</div>
  );
};

const ShelfWord: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at * FPS, at * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  if (p <= 0) return null;
  return (
    <div style={{
      position: "absolute", top: 150, width: "100%", textAlign: "center", opacity: p,
      fontFamily: FONT.serif, fontWeight: 700, fontSize: 64, letterSpacing: 8, color: C.ink,
    }}>THE SHELF</div>
  );
};

const Forty: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at * FPS, at * FPS + 16], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  if (p <= 0) return null;
  return (
    <div style={{
      position: "absolute", right: 72, top: 140, textAlign: "right", opacity: p,
      fontFamily: FONT.serif, fontWeight: 700, fontSize: 150, color: "#fff",
      background: "rgba(12,10,7,.78)", padding: "8px 18px",
    }}>
      {Math.round(40 * p)}
      <div style={{fontSize: 40, letterSpacing: 4}}>cars</div>
    </div>
  );
};

/** Writes into the blank on “How much can you pay each month?” Image-pixel coordinates. */
const PencilFill: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  if (f < at * FPS) return null;
  return (
    <div style={{position: "absolute", left: 590, top: 1352, fontFamily: FONT.serif, fontWeight: 700, fontSize: 44, color: "#1a3a6b"}}>?</div>
  );
};

const OrderSlip: React.FC<{at: number; x: number; y: number; text: string}> = ({at, x, y, text}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = f - at * FPS;
  if (local < 0) return null;
  const s = spring({frame: local, fps, config: {damping: 14, stiffness: 140}});
  return (
    <div style={{
      position: "absolute", left: x, top: y + (1 - s) * -500, transform: "translate(-50%, -50%) rotate(-3deg)",
      width: 280, height: 120, background: "#f7f1e4", border: `3px solid ${C.ink}`,
      boxShadow: "0 14px 28px rgba(0,0,0,.28)", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", fontFamily: FONT.serif, color: C.ink,
    }}>
      <div style={{fontSize: 26, fontWeight: 700, letterSpacing: 1}}>{text}</div>
      <div style={{fontSize: 16, marginTop: 6}}>Illustration</div>
    </div>
  );
};

const ShirtHouse: React.FC<{shirtAt: number; houseAt: number; shirt: string; house: string}> = ({shirtAt, houseAt, shirt, house}) => {
  const f = useCurrentFrame();
  const slide = interpolate(f, [shirtAt * FPS, shirtAt * FPS + 22], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const flag = interpolate(f, [(shirtAt + 2.2) * FPS, (shirtAt + 2.2) * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const yank = interpolate(f, [houseAt * FPS, houseAt * FPS + 14], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: C.paper, overflow: "hidden"}}>
      <div style={{position: "absolute", left: 0, top: 0, width: 960, height: 1080, overflow: "hidden"}}>
        <Img src={shirt} style={{width: "100%", height: "100%", objectFit: "cover", transform: `translateX(${-240 * slide}px) scale(1.5)`, transformOrigin: "72% 50%"}}/>
      </div>
      <div style={{position: "absolute", left: 960, top: 0, width: 960, height: 1080, overflow: "hidden"}}>
        <Img src={house} style={{width: "100%", height: "100%", objectFit: "cover", transform: `translateX(${1200 * yank}px)`}}/>
      </div>
      <div style={{position: "absolute", left: 957, top: 0, width: 6, height: 1080, background: C.paper}}/>
      <div style={{position: "absolute", left: 64, top: 640, width: 160, height: 116, background: "#6b5340", borderRadius: 6, opacity: 0.25 + 0.75 * slide}}>
        <div style={{position: "absolute", left: 74, top: -34, width: 10, height: 40, background: C.red, transform: `rotate(${-42 + 42 * flag}deg)`, transformOrigin: "bottom center"}}/>
        <div style={{color: C.paper, textAlign: "center", marginTop: 40, fontFamily: FONT.sans, letterSpacing: 2, fontSize: 20}}>MAIL</div>
      </div>
      <div style={{position: "absolute", left: 0, bottom: 200, width: 960, textAlign: "center", fontFamily: FONT.serif, fontSize: 40, color: "#fff", letterSpacing: 3, textShadow: "0 3px 10px rgba(0,0,0,.9)"}}>THE SHIRT</div>
      <div style={{position: "absolute", left: 960, bottom: 200, width: 960, textAlign: "center", fontFamily: FONT.serif, fontSize: 40, color: "#fff", letterSpacing: 3, textShadow: "0 3px 10px rgba(0,0,0,.9)", opacity: 1 - yank}}>THE HOUSE</div>
      <div style={{position: "absolute", left: 40, top: 32, fontFamily: FONT.serif, fontSize: 24, color: C.paper, background: "rgba(12,10,7,.72)", padding: "6px 14px"}}>Illustration</div>
    </AbsoluteFill>
  );
};

const Drain: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => (
  <AbsoluteFill style={{filter: k > 0.01 ? `grayscale(${k})` : undefined}}>{children}</AbsoluteFill>
);

const TypeLine: React.FC<{at: number; text: string; y: number; big?: boolean}> = ({at, text, y, big}) => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [at * FPS, at * FPS + text.length * 1.6], [0, text.length], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  if (n <= 0) return null;
  return (
    <div style={{position: "absolute", left: 520, top: y, fontFamily: FONT.sans, fontWeight: 700, fontSize: big ? 64 : 36, letterSpacing: big ? 4 : 1, color: C.ink}}>
      {text.slice(0, n)}
    </div>
  );
};

const TypeCard: React.FC<{lines: {text: string; at: number}[]; dur?: number}> = ({lines, dur = 6}) => (
  <CardDrift dur={dur} to={1.05}>
    <AbsoluteFill style={{background: C.paper, fontFamily: FONT.serif, color: C.ink, alignItems: "center", justifyContent: "center"}}>
      {lines.map((ln) => <TypeLine key={ln.text} at={ln.at} text={ln.text} y={ln.at < 1 ? 460 : 560}/>)}
    </AbsoluteFill>
  </CardDrift>
);

const CountLabel: React.FC<{at: number; text: string; y?: number}> = ({at, text, y = 150}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at * FPS, at * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  if (o <= 0) return null;
  return (
    <div style={{position: "absolute", top: y, width: "100%", textAlign: "center", opacity: o}}>
      <span style={{fontFamily: FONT.serif, fontWeight: 700, fontSize: text.length < 8 ? 96 : 40, color: C.ink, background: "rgba(239,230,210,.94)", padding: "8px 18px"}}>{text}</span>
    </div>
  );
};

const MoneyLine: React.FC<{at: number; text: string; y?: number; small?: boolean}> = ({at, text, y = 200, small}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at * FPS, at * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  if (o <= 0) return null;
  return (
    <div style={{position: "absolute", top: y, width: "100%", textAlign: "center", opacity: o}}>
      <span style={{fontFamily: FONT.serif, fontWeight: 700, fontSize: small ? 44 : 76, color: C.ink, background: C.paper, padding: "8px 20px"}}>{text}</span>
    </div>
  );
};

const LandlordSplit: React.FC<{cover: string; leftAt: number; rightAt: number}> = ({cover, leftAt, rightAt}) => {
  const f = useCurrentFrame();
  const left = interpolate(f, [leftAt * FPS, leftAt * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const right = interpolate(f, [rightAt * FPS, rightAt * FPS + 10], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const plate = (text: string, opacity: number): React.ReactNode => (
    <div style={{fontFamily: FONT.serif, fontWeight: 700, fontSize: 54, color: "#fff", letterSpacing: 2, textAlign: "center", opacity, textShadow: "0 4px 16px rgba(0,0,0,.9)"}}>{text}</div>
  );
  return (
    <AbsoluteFill style={{background: C.ink, overflow: "hidden"}}>
      <Img src={cover} style={{width: "100%", height: "100%", objectFit: "cover"}}/>
      <div style={{position: "absolute", left: 0, top: 0, width: 960, height: 1080, display: "flex", alignItems: "center", justifyContent: "center", background: `rgba(14,11,8,${0.45 * left})`}}>
        {plate("RENTER → OWNER", left)}
      </div>
      <div style={{position: "absolute", left: 960, top: 0, width: 960, height: 1080, display: "flex", alignItems: "center", justifyContent: "center", background: `rgba(14,11,8,${0.72 * right})`, opacity: right > 0 ? 1 : 0}}>
        {plate("SEARS → LANDLORD", right)}
      </div>
      <div style={{position: "absolute", left: 40, top: 32, fontFamily: FONT.serif, fontSize: 24, color: C.paper, background: "rgba(12,10,7,.7)", padding: "6px 14px"}}>Sears catalog, 1930</div>
    </AbsoluteFill>
  );
};

const CoverShut: React.FC<{src: string; at: number}> = ({src, at}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at * FPS, at * FPS + 16], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{background: "#1a120c", overflow: "hidden"}}>
      <Img src={src} style={{width: "100%", height: "100%", objectFit: "contain", transform: `scale(${1 - 0.2 * p})`, opacity: 1 - 0.65 * p}}/>
    </AbsoluteFill>
  );
};

const CoverFlip: React.FC<{at: number[]; srcs: string[]}> = ({at, srcs}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  let i = 0;
  at.forEach((a, k) => { if (t >= a) i = k; });
  return (
    <AbsoluteFill style={{background: C.paper}}>
      <Img src={srcs[i]} style={{width: "100%", height: "100%", objectFit: "contain"}}/>
      <SourceTag text="Sears Modern Homes catalogs, 1911–1930"/>
    </AbsoluteFill>
  );
};

const Estimate: React.FC<{at: number; recordsAt: number}> = ({at, recordsAt}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at * FPS, at * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const r = interpolate(f, [recordsAt * FPS, recordsAt * FPS + 8], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <CardDrift dur={6} to={1.05}>
      <AbsoluteFill style={{background: C.paper, fontFamily: FONT.serif, color: C.ink, alignItems: "center", justifyContent: "center"}}>
        <div style={{fontSize: 92, fontWeight: 700, opacity: o}}>70,000–75,000</div>
        <div style={{fontSize: 36, marginTop: 12, opacity: o}}>(estimate)</div>
        <div style={{fontSize: 40, marginTop: 28, opacity: r}}>no sales records</div>
      </AbsoluteFill>
    </CardDrift>
  );
};

const FadeAt: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at * FPS, at * FPS + 24], [1, 0.4], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

export const EnEp04Sears: React.FC = () => (
  <EpisodeTrack
    scenes={scenes()}
    narration={staticFile("en-ep04-sears/vo/narration.wav")}
    lines={LINES}
    film
    keepQuotes
    hideCaptions={[
      [cue("S23", "to"), t("S24")],
      [cue("S29", "trust"), t("S30")],
      [cue("S37", "throwing"), t("S38")],
      [cue("S60", "discount"), t("S61")],
      [cue("S68", "trust"), cue("S68", "And")],
    ]}
  />
);
