---
name: style-archival-crowd-doc
description: >-
  Edits English-language archival documentary episodes for the "Sold to the Crowd" channel
  (money manias, bubbles, frauds, old advertising) from REAL public-domain documents, photos and maps
  plus an AI narration track, using the Remotion effect library src/en-fx
  (multi-point image camera, highlighter/circle/underline/box marks, prints and torn clippings on a desk,
  date tags, lower thirds, pull quotes, big numbers, timelines, whip/slide/flash/dip transitions,
  film grain, self-made SFX). Use whenever you cut, re-cut or review an episode of this channel.
---

# Style: Archival Crowd Documentary ("Sold to the Crowd")

> Tóm tắt tiếng Việt: skill dựng video kênh tiếng Anh. Tư liệu thật + giọng AI. Mỗi 2–4 giây phải có một "sự kiện hình". Dùng thư viện `src/en-fx`. Tham khảo bản mẫu `EN02-Pilot-Kokoro-v3`. Bắt buộc qua `cut-reviewer` trước khi giao.

**Reference cut:** composition `EN02-Pilot-Kokoro-v3` → `src/episodes/EN02PilotV3.tsx`, rendered as `out/en02/en02-kokoro-v5.mp4` (2:11, Florida land boom 1925). Reviews of v1/v3/v4 in `docs/reviews/EN02-kokoro-pilot-*` list every mistake already made once.
Open it before you start. Every pattern below is used there.
**Why it looks like this:** `research/en-01/edit-reference.md` (frames from 8 channels in the niche, what we borrow, what we refuse).

## 0. Before you edit

Read these first:
- `AGENTS.md` and `docs/STATE.md`
- The task file you were given
- `research/en-01/R1_bao_cao.md` §8 (channel concept)

**Inputs you must have before writing a single scene:**

| Input | Path pattern | Notes |
|---|---|---|
| Script with line ids | `research/en-01/<ep>/script-en.md` | Lines `Sxx \| text` |
| Narration + timing | `public/<ep>/vo/narration.wav`, `timing.json` | `timing.json` = `{lines:[{id,text,start,dur,words:[{w,t0,t1}]}], total}`. **`words` is required**: every mark is timed to a word |
| Images | `public/<ep>/raw/` | Each listed in the source ledger with licence |
| Fact-check result | `research/en-01/<ep>/fact-check.md` | Never show an image the fact-check rejected |

**Voice:**
- Kokoro `af_heart` is approved for **tests only**.
- ElevenLabs is used once anh Tuấn approves a credit cap: `python3 -I scripts/elevenlabs_narrate.py <script-en.md> <new outdir> [--go]` (dry run without `--go`; key in `.env`, see README). Same output format as Kokoro.
- Kokoro: `~/.kokoro-venv/bin/python -I scripts/kokoro_narrate.py <script-en.md> public/<ep>/vo [af_heart]` writes per-line wavs, `narration.wav` and `timing.json` with per-word timestamps. For another TTS, produce the same `words` field (ElevenLabs `with-timestamps` gives character times; group them into words).

**No video-generation AI and no AI images in this channel.** This is a condition of the format. The YouTube "inauthentic/slideshow" risk is the main threat.

## 1. The one rule: a visual event every 2–4 seconds

A *visual event* is one of:
- a cut
- a new camera target on the same image
- a mark appearing (highlight, circle, underline, box, pin, stamp)
- text appearing (tag, lower third, keyword, quote word-by-word, counter)
- a print landing on the desk

**Limits:**

| What | Limit |
|---|---|
| Gap between events | Average ≤ 3 s, longest ≤ 5 s |
| Pure static frame (nothing moves) | ≤ 1 s (house rule) |
| One image on screen | ≤ 8 s, unless the camera visits ≥ 3 distinct targets |
| Same image twice in an episode | Only as a deliberate callback, with a different crop and treatment (see S18 in v3) |

**Every camera move must go TO something the narration names.** A move toward nothing is a slideshow move. Use
`python3 scripts/en_grid.py <image> [out] --crop x,y,w,h` to read exact source-pixel rects, then view the small output.

## 2. Beat → effect map (pick by what the sentence DOES)

| Sentence type | Effect (component) | Example in v3 |
|---|---|---|
| Opening claim / establishing place | `ImageCamera` wide → punch-in on the key words + `Underline` | S01 billboard "50 FOOT LOTS HERE" |
| "Lots of X", variety, crowd | `PrintStack` (2–4 prints land, 1.5 s apart) + `DateTag` | S02 postcards |
| Title / act break | `TitleCard` / `ChapterCard`, transition `flash` or `dip` | S03 |
| Explaining a mechanism | Self-made diagram (label it "Illustration"), elements appear on the words | S04–S06 binder |
| Naming people / groups / places | `Print` + `LowerThird` | S07 "binder boys" |
| A number in a primary document | `ImageCamera` travels to the table, `Box` / `Highlight` each number as it is read | S09–S10 map table |
| Comparing numbers (claim vs reality) | Bar chart / `BigNumber` counting, one annotation line | S11 census chart |
| Sequence of causes / events | Timeline, one node per sentence, details appear on the words | S13–S14 |
| A question / quote someone said | `PullQuote` word-by-word over a darkened, desaturated image | S15 |
| Shock date / disaster | `flash` in + `DateTag` + `Circle` on the evidence | S16 weather map |
| Aftermath, wide view | `PanWide` (panorama) or slow `ImageCamera` | S16 drydock, S17 |
| Callback / moral | Earlier image, new crop, grayscale, `Circle` the detail | S18 price |
| Then vs now / A vs B | `SplitCompare` | not in v3 |
| Article / clipping | `Clipping` (torn edge) on `Desk` + `Highlight` inside it | not in v3 |
| Map route / location | `ImageCamera` on map + `Pin` + `Route` | not in v3 |

### 2b. Scene type → effect (chosen 04/12/2026 from `research/fx-ref/fx-catalog.md`, T-EN20; wave 1 landed in T-EN25)

All wave 1 components below are installed in `src/en-fx/`. Max one "new" effect per 30 s, so the house look stays documents-first.

| Scene type | First choice | Also good | Avoid |
|---|---|---|---|
| Cold open | 3–4 PD film shots, 1–2 s each, cut on the hook line (`FilmClip`) → front page on `Desk`, punch into the headline + `Highlight` | Big place-year tag inside the picture (`DateTag size="lg"`, có) | Opening on a still title card |
| Introducing a person | `DossierCard` (có): portrait left, Name / Born / Role typed on the words [`Print` + `LowerThird`] | `SplitCompare` for two people | The same `LowerThird` look for every person |
| Long document read (`doc()`) | `ExcerptPopout` (có): page dims, the 2–3 lines being read lift out 1.15× [`Spotlight` + `Highlight`] | `Clipping` stack on `Desk`, a highlight as each one lands | Full flat page held > 4 s with no mark |
| Quote | `PullQuote` (drifts 1.00→1.04) over the source page | `DualQuote` (có): the promise on top, the verdict/fact below, clash words in red | Quote card on plain black |
| Promise vs reality (ad claim vs lab result / court record) | `DualQuote` (có) | `SplitCompare` | — |
| Money / number | Number in the primary document: `Box`/`Highlight` it on its word | `BigNumber` + `equiv` "≈ $X today" (có): **only with a CPI figure checked by `fact-checker`**, labelled "Illustration · CPI estimate" | Today's money without a source |
| Comparing numbers | `BarCompare` (có) [hand-built chart in `Parts.tsx`] | — | Bars with no source label |
| Growth then collapse over time (deposits, prices) | `PaperLineChart` (có): the line draws on its words, red dot + date at the peak and the crash | Timeline | — |
| Place / route | `ImageCamera` on a PD map + `Pin` + `Route` | 2.5D tilted dark map (wave 2) | Unlabelled self-made shapes (S44 lesson) |
| Crowd | PD film full-bleed, then `FramedFilm` (có: clip in a print frame on the desk) for the 2nd crowd shot | Darkened film + one big number on the left third | Same film segment twice; stock copies with watermarks |
| Court / verdict | Document page → `Stamp` / `Circle` on the sentence or fine | `DualQuote` (charge vs result) | — |
| Chapter break | `ChapterCard` with `bgSrc` (có): the chapter's key document, darkened, drifting | — | Plain paper card |
| Viewer question | `QuestionCard` with `bgSrc` (có): a blurred image from that scene, drifting | — | Plain black card (S75/S84 lessons) |
| End card | `EpEndCard` with `bgSrc` (có) + `midThumb`, an event every 2–3 s | — | > 2 s with nothing moving |

**Not adopted:** 2.5D portrait parallax (needs hand-cut layers), kinetic full-screen type, flip/odometer counters, particle snow/dust (they don't fit a documents-first look). **Wave 2, when an episode needs it:** `CalendarZoom` (many dates in one year), `Map25D`.

**PD film library:** `public/stock-pd/` (20 Prelinger clips, 1906–1928; ledger `research/fx-ref/stock-pd.md`). Prelinger clips are public domain but sometimes get **wrong Content ID claims**. Keep the archive.org item URL in `sources.md` so a claim can be disputed. Where LoC has the same kind of shot, prefer LoC.

## 3. Transitions (scene `transition` field)

| Kind | Use | Auto SFX |
|---|---|---|
| `cut` (default) | Most changes. At least 60% of all scene changes | none |
| `whip` | Jump to a new thread in the same story; `dir: -1` to go "back" | whoosh |
| `slide` | A new document or print arrives | paper |
| `flash` | Shock fact, a date that matters, a title | pop |
| `dip` | Time skip, act break, before the ending | none |

- Never two `flash` within 20 s. Not on titles.
- Non-cut transitions on at most ~40% of changes. v3 used 14/18 and the reviewer called it "templated".
- Put transitions in a pause between phrases, never in the middle of a phrase. Check with `words`.
- `dip` takes 16 frames: the outgoing scene fades to black, then the incoming scene fades up. Do not hard-cut to black.

## 4. Library API — `src/en-fx`

Import everything from `../en-fx`.
- **Coordinates:** rects are `[x, y, width, height]` in the **source image's own pixels**.
- **Times:** `at` / `dur` are **seconds from scene start**. The scene clock starts when its transition starts, up to 0.4 s before `from`.

**Camera**
- `ImageCamera {src,w,h,keys:[{at,rect}],fit?,filter?}`: multi-point camera. Children are marks drawn in image pixels and move with the image.
- `KenBurns {from,to,dur}`: two-point shorthand.
- `focus(cx,cy,width)`: builds a 16:9 rect around a point.
- `PanWide {src,w,h,dur,dir}`: panoramas.

**Marks** (put inside `ImageCamera`)
- `Highlight {rect,at,dur}`: yellow, multiplied onto the paper.
- `Underline`
- `Circle {seed}`: felt-pen ellipse.
- `Box`
- `Spotlight {imgW,imgH}`: darkens everything outside the rect.
- `Pin {x,y,label}`
- `Route {points}`
- `Stamp {text}`: slams in. Only for real stamps or clearly labelled illustrations.

**Desk**
- `Desk {kind: wood|mat|paper}`
- `Print {src,h,x,y,tilt,at,dur,from,caption}`
- `PrintStack {items,dur}`
- `Clipping {src,imgW,imgH,crop,width}`: torn edge. Children are marks in image pixels.
- `SplitCompare {left,right,dur}`

**Type**
- `SourceTag`: required on every third-party image.
- `DateTag {text, at?, size?: "sm" | "lg"}`: types on (`size="lg"` = large in-frame place/year tag).
- `LowerThird {title,sub}`
- `PullQuote {text,who?,sub?,subAt?,at?,perWord?,dur?}`
- `BigNumber {value,label?,prefix?,suffix?,at?,dur?,equiv?: {text,at}}`: optional `equiv` shows CPI equivalent + "Illustration · CPI estimate".
- `ChapterCard {n,title,bgSrc?,bgTag?,dur?}`: optional darkened (≤20% brightness, blurred) drifting `bgSrc` + `bgTag` renders `SourceTag`.
- `KeywordStack {words,at[]}`
- `CaptionBand`

**Wave 1 Archival FX (`wave1.tsx` + `cards.tsx` `bgSrc`)**
- `ExcerptPopout {src, imgW, imgH, box: Rect, at, dur?, viewRect?, filter?, pad?}`: dims page 52%, lifts `box` ~1.15× with shadow and inner padding (`pad` default 28); shrinks bg proportionally when a wide box is clamped so relative lift stays ~1.15× (`<ExcerptPopout src={...} imgW={2592} imgH={4282} box={[175,1210,2245,275]} at={1.1}/>`).
- `DossierCard {src, title?, rows: {label,value,at}[], dur?, sourceTag?, bgSrc?, sfx?, sfxVol?}`: portrait left + typed rows right + per-row typing `tick` SFX (`sfx` defaults `true`; pass `sfx={false}` to override at scene level).
- `DualQuote {top: {text,source,at,clash?}, bottom: {text,source,at,clash?}, dur?, bgSrc?, bgTag?}`: top dims 60% when bottom appears; `clash?: ({w,at,nth?}|string)[]` turns each clash word `C.redOnDark` on its timestamp; bg drifts 1.00→1.10 at 6 px blur; opens visible at frame 0 when `top.at <= 0.05`. Hide captions like `PullQuote`; only put verbatim primary-source text in quotation marks.
- `BarCompare {title?, bars: {label,value,at,accent?,display?}[], unit?, prefix?, max?, sourceTag, dur?, dark?}`: 0.8 s animated bars + "Illustration" top label + single "Source:" line; `max` defaults to `100` when `unit === "%"` (or `max(value)` if larger), else `max(value)`; when `display` is set, fades in without counting past final value.
- `PaperLineChart {title?, points: {x: string|number, y: number, label?, at?}[], marks?: {i,label,at,red?,pos?: "above"|"below"|"left"|"right"}[], yTicks?: number[], yFormat?: (v:number)=>string, yUnit?: string, sourceTag?, at?, drawDur?, dur?, desk?}`: progressive SVG line on paper over `Desk`; `x` accepts ISO dates (`"YYYY-MM-DD"`) for proportional real-time spacing; `points[i].at` draws the line to point `i` on its exact word timestamp; Y axis shows 3–5 ticks + `yUnit`.
- `FramedFilm {src, from?, to?, rate?, tilt?, dur?, caption?, desk?, width?, height?, crop?, filter?}`: `FilmClip` inside white print frame on `Desk`, drifting.
- `QuestionCard {..., bgSrc?, bgTag?}` & `EpEndCard {..., bgSrc?, bgTag?, midThumb?}`: optional darkened drifting `bgSrc` (≤20% brightness on `EpEndCard`; opens immediately on frame 0 when `tNext <= 0.1`); always pass `bgTag` (or a sibling `SourceTag`) when using `bgSrc`.

**Film**
- `FilmLook`: grain + vignette + soft flicker.
- **Text cards** (timeline, chart, title) need motion too, but `Push` scales around a point. Keep it ≤ 1.05 and set `origin` toward the text block (e.g. `"15% 45%"`), or text slides off the left edge (v3 P1). A chart may zoom ≤ 1.1 toward the row being read, timed to that word.
- `EpisodeTrack` takes `hideCaptions={[[t0, t1]]}`. Use it while a `PullQuote` shows the same words. `EpisodeTrack` already applies it, so do not stack it a second time.
- `LightLeak`: at most 1–2 per episode, emotional beats only.
- `TransitionIn`

**Assembly**
- `EpisodeTrack {scenes, narration, lines, captions, film, sfxVolume, music}`. It handles transitions, auto SFX, per-scene `sfx: [{at, name}]` and burned-in captions.

**SFX** (`whoosh`, `paper`, `thud`, `pen`, `tick`, `pop`)
- Self-synthesised by `python3 scripts/make_en_sfx.py`, so there is no licence issue.
- Default level 0.35 × a per-sound gain in `episode.tsx` (`SFX_GAIN`). Pop and whoosh carry low gains because they read loud.
- Under speech, an SFX must sit about 6 dB below the voice: use `vol: 0.5–0.6` on a thud or pen that lands on a word.
- Put `pen` on marks, `thud` on stamps and resale beats, `tick` on counters.
- Not every cut gets a sound.

**Tokens** (`theme.ts`)
- Colours: ink `#16120d`, paper `#efe6d2`, red `#c23b2e`, redOnDark `#ff6857` (for red emphasis on dark backgrounds), highlighter yellow.
- Font: Georgia serif for on-screen text, Helvetica for captions.
- Change tokens there, never inline.

## 5. Writing an episode file (pattern)

```tsx
const s: Scene[] = [];
s.push({from: t("S09"), to: t("S11"), transition: "slide", el: (
  <><ImageCamera src={raw("map.jpg")} w={3840} h={6843} keys={[
      {at: 0, rect: [0, 200, 3840, 2160]},           // whole map
      {at: 5.8, rect: [876, 5754, 2400, 1350]},      // the table, as the sentence reaches it
      {at: 8.6, rect: [1226, 5854, 1500, 844]}]}>    // the row being read
    <Box rect={[1651, 5967, 403, 82]} at={6.4}/>      // "29,571" — on the word "1920"
  </ImageCamera>
  <SourceTag text="Map of the City of Miami and environs, 1925 · Library of Congress"/></>),
  sfx: [{at: 6.4, name: "pen"}]});
...
<EpisodeTrack scenes={s} narration={staticFile("<ep>/vo/narration.wav")} lines={LINES}/>
```

- **Time every mark, text line, camera arrival and SFX to a spoken word** with the word clock:
  ```tsx
  const wordAt = makeWordClock(LINES);                    // from ../en-fx
  const w = (scene: string, word: string, nth = 0, id = scene) => wordAt(id, word, nth) - at(scene);
  <Box rect={...} at={w("S09", "thirty")}/>                 // seconds from the start of scene S09
  sfx: [{at: w("S09", "thirty"), name: "pen"}]
  ```
  Numbers and years are spoken as words: search `"nineteen"`, `"twenty-five"`, `"thousand"`. `makeWordClock` throws if a word is missing, which catches script edits.
- A list on screen appears **in the order the narration says it**, each item on its word. Never put words on screen that the narration and the fact-check do not contain (v3 showed "perishables": rejected).
- Scene `from` = the cut point = scene time 0. During a transition the incoming scene is frozen on its first frame, so `at` values and `sfx` share one clock.

## 6. Build, check, deliver

1. Register the composition in `src/Root.tsx` inside the channel's `Folder`.
2. Run `npx tsc --noEmit -p .` at the project root. It must print nothing for your files.
3. **Frame gate before any full render (mandatory, `docs/WORKFLOW.md` section 2e):**
   - Command: `node scripts/en_stills.mjs <id> out/<ep>/khung-r1 0.4 "lines:public/<ep>/vo/timing.json+<extra seconds>"` (3 stills per narration line, plus every mark, counter and transition midpoint), then `python3 scripts/en_sheet.py out/<ep>/khung-r1 out/<ep>/sheet-khung-r1 5 320`.
   - Check the sheets yourself, then stop. Do not render the full episode until the task file says "Được render: RỒI".
   - After fixes, export stills for the changed scenes only, in a new folder (`khung-r2`).
4. Full render, only after the gate: `npx remotion render <id> out/<ep>/<ep>-vN-raw.mp4`.
5. Loudness. The bundled ffmpeg needs its library path:
   ```bash
   FD=node_modules/@remotion/compositor-darwin-arm64; export DYLD_LIBRARY_PATH=$FD
   $FD/ffmpeg -i raw.mp4 -vn -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 norm.wav
   ```
   This build has no `aac` encoder: encode `norm.wav` with `afconvert` and mux it back with `-c copy`. Full commands in `README.md` (render section).
   Measure with `-af loudnorm=print_format=summary`. This build has no `ebur128`. Target −14 LUFS ±1, true peak ≤ −1 dBTP.
6. For phone review, make a copy under 30 MB: `-c:v libx264 -crf 26`.
7. **Review:** subagent `cut-reviewer` (Claude Code) or a separate reviewer.
   - Give the reviewer only paths and criteria, never your intentions.
   - Criteria: words↔picture sync, slideshow feel, event density, transitions, SFX level, repeats, clipped text, credits, loudness.
   - 0 P0 and 0 P1 before handing to anh Tuấn.
8. Do not commit media (mp4, wav, large png). Do not touch `.env`.

## 7. Never

- Images without a source-ledger row and an on-screen `SourceTag`.
- CC BY images without author, licence and link in the end card plus the description. Say when an image was cropped.
- AI-generated or AI-colourised images, modern stock footage as main picture, other channels' clips.
- Inventing documents. A self-made diagram that looks like a document must say "Illustration" on screen.
- Neon, glow, lens-flare, "glitch", emoji, meme stickers (MagnatesMedia style). This channel looks like an archive.
- Stacked effects on one beat: one mark per sentence; two only if the sentence names two things.
- A `flash` + `thud` on a tragic beat (hurricane deaths, victims). Use `dip` and silence.
- An on-screen quote card AND a caption with the same words for more than 1 s. Acceptable in v3; avoid in new work by hiding the caption band during `PullQuote`.
- The channel name anywhere in the video (narration, title card, end card). The name may change. (owner rule, 02/12/2026)
- "Next week" or any schedule promise. Say "next time".
- More than 50 % of the runtime on text pages (`doc()` scenes). Every part needs at least 2 non-text visuals: photo, engraving, map, ad, archival film, or a labelled "Illustration". Period images from another place/year carry a small "(illustrative)" label. Full rules: `docs/CHANNEL.md`, "Luật nội dung".

## 8. Lessons from the EN02 reviews (do not repeat)

| Mistake | Fix |
|---|---|
| Graphics appeared 1–4.5 s before the words | Word clock (§5) |
| Fade-in from black on every cut → 1-frame dark flash | Hard cuts by default; `dip` only through `TransitionIn` |
| Title, chart or table held still 4–6 s | Push, zoom to the row on its word, or a new mark every ≤ 3 s |
| Same building in two scenes (S02 and S12) | Track subjects, not just files. One subject per episode unless it is a deliberate callback |
| Lower third "binder boys" over an empty shop front | The picture must show what the label names, or the label must describe the picture |
| SFX as loud as the voice | `SFX_GAIN` + `vol` under speech |
| CC BY credit without the photo URL | Credit = author + photo URL + licence URL + "cropped" |
| `<Freeze frame={0}>` inside a Sequence gave children NEGATIVE frames (Freeze takes an absolute frame) → a card shrank to 2/3 during a dip | Already fixed in `EpisodeTrack`; if you freeze anything yourself, pass the absolute frame |
| `w("S09", "twenty-five")` matched "nineteen twenty-five" instead of "two hundred and twenty-five" → camera keys out of order | Pass `nth` when a word repeats in the line; check keyframe times are increasing |
| Scene 1 starts at 0 but line S01 starts at 0.6 s | `w()` is relative to the LINE start; add `at("S01")` when the scene starts at 0 |

## 9. Known gaps (next upgrades)

- **No music bed yet.** Needs a licensed library (e.g. tracks anh Tuấn downloads from the YouTube Audio Library). Pass it as `music={{src, vol: 0.12}}`; duck by hand around key lines.
- **Moving archival film:** used from ep 2 (`FilmClip`); library in `public/stock-pd/` (see §2b).
- **No 2.5D parallax.** It needs hand-cut foreground layers (no AI cut-outs without approval).
- `Clipping`, `SplitCompare`, `Pin`/`Route`, `Spotlight`, `KeywordStack`, `BigNumber`, `ChapterCard` and `LightLeak` are built but not yet used in a reviewed cut. Check stills carefully the first time you use one.
