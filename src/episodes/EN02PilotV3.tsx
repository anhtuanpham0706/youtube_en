// EN02 pilot v3 — same narration as v2, re-cut with the en-fx effect library
// (style skill: .agents/skills/style-archival-crowd-doc/SKILL.md).
import React from "react";
import {AbsoluteFill, staticFile} from "remotion";
import timing from "../../public/en02/vo/timing.json";
import {
  Box, Circle, DateTag, Desk, EpisodeTrack, FPS, ImageCamera, LowerThird, PanWide, Print, PrintStack,
  PullQuote, type Scene, SourceTag, Underline, focus, makeWordClock, type Line as WLine,
} from "../en-fx";
import {BinderDiagram, CensusChart, EndCard, Push, QuestionCard, Timeline, TitleCard} from "./EN02Pilot";

type Line = {id: string; text: string; start: number; dur: number};
const LINES = (timing as {lines: Line[]}).lines;
const TOTAL = (timing as {total: number}).total;
const at = (id: string) => LINES.find((l) => l.id === id)!.start;
const wordAt = makeWordClock(LINES as WLine[]);
/** seconds from the start of line `scene` until `word` (in line `id`, default same line) is spoken */
const w = (scene: string, word: string, nth = 0, id = scene) => wordAt(id, word, nth) - at(scene);
const raw = (f: string) => staticFile(`en02/raw/${f}`);
const END = 5;
export const EN02_V3_DURATION = Math.ceil((TOTAL + 0.8 + END) * FPS);

// image sizes (px)
const BILL = {w: 1331, h: 1024};
const MAP = {w: 3840, h: 6843};
const WX = {w: 2048, h: 1449};
const MO = [576, 5474]; // origin of the "How Miami Has Grown" table inside the map

const scenes = (): Scene[] => {
  const t = (id: string) => at(id);
  const s: Scene[] = [];
  // S01 — billboard: wide, then punch in on the headline, underline it
  s.push({from: 0, to: t("S02"), el: (
    <><ImageCamera src={raw("billboard_lots_1922.png")} {...BILL} keys={[
      {at: 0, rect: [0, 0, 1331, 749]}, {at: w("S01", "thousands") + at("S01") + 0.6, rect: [40, 60, 1250, 703]}, {at: w("S01", "pieces") + at("S01") + 0.9, rect: [230, 90, 760, 428]},
      {at: 7, rect: [260, 110, 700, 394]}]}>
      <Underline rect={[333, 200, 533, 100]} at={w("S01", "Florida") + at("S01")}/>
    </ImageCamera>
    <SourceTag text="Billboard near Miami, 1922 · Library of Congress"/></>), sfx: [{at: w("S01", "Florida") + at("S01"), name: "pen", vol: 0.6}]});
  // S02 — three postcards land on the desk
  s.push({from: t("S02"), to: t("S03"), transition: "slide", el: (
    <><PrintStack dur={t("S03") - t("S02")} items={[
      {src: raw("miami_burdines_c1920.jpg"), h: 620, x: 520, y: 500, tilt: -3, at: 0},
      {src: raw("coral_gables_granada_1925.jpg"), h: 400, x: 1180, y: 380, tilt: 2, at: w("S02", "live")},
      {src: raw("coral_gables_office_1925.jpg"), h: 560, x: 1380, y: 640, tilt: -2, at: w("S02", "sell"), caption: "Coral Gables sales office"},
    ]}/>
    <DateTag text="MIAMI · 1920s"/>
    <SourceTag text="Period postcards, c. 1920–1925"/></>), sfx: [{at: w("S02", "live"), name: "paper"}, {at: w("S02", "sell"), name: "paper"}]});
  // S03 — title
  s.push({from: t("S03"), to: t("S04"), el: <Push dur={t("S04") - t("S03")} to={1.1}><TitleCard/></Push>});
  // S04–S06 — what a binder was, then the resale chain
  s.push({from: t("S04"), to: t("S07"), el: <BinderDiagram/>, sfx: [
    {at: w("S04", "sold", 0, "S06") + 0.5, name: "thud", vol: 0.6}, {at: w("S04", "sold", 1, "S06") + 0.5, name: "thud", vol: 0.6},
    {at: w("S04", "again", 0, "S06") + 0.75, name: "thud", vol: 0.6}]});
  // S07 — the binder boys, on the streets of Miami
  s.push({from: t("S07"), to: t("S08"), transition: "whip", el: (
    <><Desk/><Print src={raw("miami_flagler_ave_c1925.jpg")} h={600} x={1180} tilt={2} dur={t("S08") - t("S07")} from="right"/>
    <LowerThird title="The “binder boys”" sub="traders on Miami's streets" at={w("S07", "binder")}/>
    <SourceTag text="Flagler Ave., Miami · postcard, c. 1925"/></>)});
  // S08 — land they never set foot on: new islands in the bay
  s.push({from: t("S08"), to: t("S09"), el: (
    <><ImageCamera src={raw("venetian_islands_c1922.jpg")} w={1280} h={816} keys={[
      {at: 0, rect: [0, 60, 1280, 720]}, {at: 5.6, rect: focus(780, 560, 640)}]}/>
    <DateTag text="BISCAYNE BAY"/>
    <SourceTag text="New islands being built in Biscayne Bay · postcard, c. 1922"/></>)});
  // S09–S10 — the 1925 map: travel down to the table, box the numbers
  s.push({from: t("S09"), to: t("S11"), transition: "slide", el: (
    <><ImageCamera src={raw("miami_map_1925.jpg")} {...MAP} keys={[
      {at: 0, rect: [0, 200, 3840, 2160]}, {at: w("S09", "This"), rect: [0, 300, 3840, 2160]},
      {at: w("S09", "population"), rect: [300, 2400, 3000, 1688]}, {at: w("S09", "Under"), rect: [MO[0] + 200, MO[1] + 230, 2600, 1462]},
      {at: w("S09", "thousand") + 0.3, rect: [MO[0] + 450, MO[1] + 300, 1900, 1069]},
      {at: w("S09", "Today"), rect: [MO[0] + 350, MO[1] + 380, 1900, 1069]}, {at: w("S09", "twenty-five", 1) + 0.5, rect: [MO[0] + 500, MO[1] + 400, 1600, 900]},
      {at: w("S09", "nineteen", 0, "S10"), rect: [MO[0] + 500, MO[1] + 400, 1600, 900]},
      {at: w("S09", "One", 0, "S10"), rect: [MO[0] + 250, MO[1] + 420, 2900, 1631]}]}>
      <Box rect={[MO[0] + 1075, MO[1] + 493, 403, 82]} at={w("S09", "thirty")}/>
      <Box rect={[MO[0] + 998, MO[1] + 616, 480, 82]} at={w("S09", "two")}/>
      <Box rect={[MO[0] + 614, MO[1] + 750, 2420, 96]} at={w("S09", "One", 0, "S10")}/>
    </ImageCamera>
    <SourceTag text="Map of the City of Miami and environs, 1925 · Library of Congress"/></>),
    sfx: [{at: w("S09", "thirty"), name: "pen"}, {at: w("S09", "two"), name: "pen"}, {at: w("S09", "One", 0, "S10"), name: "thud", vol: 0.6}]});
  // S11 — the count
  s.push({from: t("S11"), to: t("S12"), el: <CensusChart/>,
    sfx: [0, 0.2, 0.4, 0.6].map((d) => ({at: w("S11", "hundred") - 0.9 + d, name: "tick" as const}))});
  // S12 — promises need everything else to keep moving
  s.push({from: t("S12"), to: t("S13"), el: (
    <><ImageCamera src={raw("miami_alcazar_newstower_1926.jpg")} w={1518} h={986} keys={[
      {at: 0, rect: [0, 60, 1518, 854]}, {at: 4.8, rect: focus(1230, 320, 620)}]}/>
    <SourceTag text="Miami News Tower and Alcazar Hotel · postcard, 1926"/></>)});
  // S13–S14 — what stopped the boom
  s.push({from: t("S13"), to: t("S14"), transition: "dip", el: <Push dur={t("S14") - t("S13")} to={1.05} origin="15% 45%"><Timeline active={0}/></Push>});
  s.push({from: t("S14"), to: t("S15"), el: <Push dur={t("S15") - t("S14")} to={1.05} origin="15% 45%"><Timeline active={1}/></Push>, sfx: [{at: w("S14", "port"), name: "thud", vol: 0.6}]});
  // S15 — buyers up north start asking
  const q = t("S15") + w("S15", "Who");
  s.push({from: t("S15"), to: q, el: (
    <><Desk/><Print src={raw("coral_gables_tower_1925.jpg")} h={860} tilt={-1.5} dur={q - t("S15")} from="none" drift={0.1}/>
    <SourceTag text="Coral Gables · company booklet, 1925"/></>)});
  s.push({from: q, to: t("S16"), el: <PullQuote text="Who is going to buy this from me?" at={0} perWord={0.2}><Desk/></PullQuote>});
  // S16 — the hurricane
  const h1 = t("S16") + w("S16", "fading") + 0.6;
  s.push({from: t("S16"), to: h1, transition: "flash", el: (
    <><ImageCamera src={raw("weather_map_1926-09-18.jpg")} {...WX} keys={[{at: 0, rect: [0, 100, 2048, 1152]}, {at: w("S16", "hurricane") - 0.2, rect: focus(1090, 820, 1100)}, {at: h1 - t("S16"), rect: focus(1090, 820, 800)}]}>
      <Circle rect={[1000, 730, 180, 180]} at={w("S16", "hurricane")}/>
    </ImageCamera>
    <DateTag text="SEPT. 18, 1926"/>
    <SourceTag text="U.S. weather map, Sept. 18, 1926 · NOAA"/></>), sfx: [{at: w("S16", "hurricane"), name: "pen"}]});
  s.push({from: h1, to: t("S17"), el: (
    <><PanWide src={raw("hurricane_drydock_pano.jpg")} w={2630} h={610} dur={t("S17") - h1}/>
    <SourceTag text="Miami drydock after the hurricane, 1926 · R. S. Clements, Library of Congress"/></>)});
  // S17 — the land was still there
  s.push({from: t("S17"), to: t("S18"), transition: "dip", el: (
    <><ImageCamera src={raw("hurricane_homesite_1.jpg")} w={2623} h={1564} keys={[{at: 0, rect: [0, 0, 2623, 1475]}, {at: 4.5, rect: focus(1180, 900, 1900)}]}/>
    <SourceTag text="Homesites after the 1926 hurricane · photo: Richard (rich701), CC BY 2.0"/></>)});
  // S18 — callback: the price on the billboard
  s.push({from: t("S18"), to: t("S19"), el: (
    <><ImageCamera src={raw("billboard_lots_1922.png")} {...BILL} filter="grayscale(1) contrast(1.1)" keys={[
      {at: 0, rect: focus(1090, 540, 560)}, {at: 6, rect: focus(1090, 520, 470)}]}>
      <Circle rect={[975, 430, 240, 115]} at={w("S18", "price")} seed={4}/>
    </ImageCamera>
    <SourceTag text="Altos del Mar billboard, 1922 (detail)"/></>), sfx: [{at: w("S18", "price"), name: "pen"}]});
  // S19 + end
  s.push({from: t("S19"), to: TOTAL + 0.8, el: <QuestionCard text="Who is going to buy this from me?"/>});
  s.push({from: TOTAL + 0.8, to: TOTAL + 0.8 + END, transition: "dip", el: <EndCard/>});
  return s;
};

const SCENES = scenes();

export const EN02PilotV3: React.FC = () => (
  <AbsoluteFill>
    <EpisodeTrack scenes={SCENES} narration={staticFile("en02/vo/narration.wav")} lines={LINES}
      hideCaptions={[[at("S15") + w("S15", "Who") - 0.05, at("S16")], [at("S19") - 0.05, TOTAL + 1]]}/>
  </AbsoluteFill>
);

