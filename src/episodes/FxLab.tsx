// FX-Lab v3: 60-second showcase of Wave 1 archival FX components (T-EN25, T-EN28, T-EN29).
// Uses real verbatim quotes from Ep2 OCR + existing Ep1/Ep2 archival assets + 1 Prelinger clip + SFX.
import React from "react";
import {AbsoluteFill, Audio, Sequence, staticFile} from "remotion";
import {
  BarCompare, BigNumber, ChapterCard, DateTag, DossierCard, DualQuote,
  EpEndCard, ExcerptPopout, FilmLook, FramedFilm, ImageCamera, PaperLineChart,
  QuestionCard, SourceTag, C, FONT, FPS, focus, sfxSrc, type SfxName,
} from "../en-fx";

export const FX_LAB_DURATION = 60 * FPS; // 1800 frames (60s)

const SFX_VOL: Record<SfxName, number> = {whoosh: 0.58, paper: 0.65, thud: 0.65, pen: 0.72, tick: 0.72, pop: 0.58};

const CueSfx: React.FC<{cues: {at: number; name: SfxName; vol?: number}[]}> = ({cues}) => (
  <>
    {cues.map((c, i) => (
      <Sequence key={i} from={Math.round(c.at * FPS)} durationInFrames={30}>
        <Audio src={sfxSrc(c.name)} volume={(c.vol ?? 1) * SFX_VOL[c.name]}/>
      </Sequence>
    ))}
  </>
);

const LabBadge: React.FC<{name: string}> = ({name}) => (
  <div
    style={{
      position: "absolute",
      top: 32,
      right: 40,
      fontFamily: FONT.sans,
      fontWeight: 700,
      fontSize: 24,
      letterSpacing: 2,
      color: "#fff",
      backgroundColor: C.red,
      padding: "6px 16px",
      borderRadius: 4,
      boxShadow: "0 4px 14px rgba(0,0,0,0.45)",
      zIndex: 50,
    }}
  >
    FX-LAB · {name}
  </div>
);

export const FxLab: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: C.ink}}>
    <FilmLook grain={0.06} vignette={0.45} flicker={0.015}>
      {/* 1. 0-6s: ExcerptPopout */}
      <Sequence from={0 * FPS} durationInFrames={6 * FPS}>
        <ExcerptPopout
          src={staticFile("en-ep02/raw/notice/fda-nj-4944-p592.jpg")}
          imgW={2592}
          imgH={4282}
          box={[175, 1210, 2245, 275]}
          at={1.1}
          dur={6}
        />
        <SourceTag text="USDA Bureau of Chemistry, N.J. 4944 (1917)"/>
        <LabBadge name="ExcerptPopout"/>
        <CueSfx cues={[{at: 1.1, name: "paper"}]}/>
      </Sequence>

      {/* 2. 6-12s: DossierCard (built-in per-row typing tick SFX) */}
      <Sequence from={6 * FPS} durationInFrames={6 * FPS}>
        <DossierCard
          src={staticFile("en-ep01/raw/loc-bain-1915-ponzi.jpg")}
          bgSrc={staticFile("en-ep01/raw/news/pa-sn83032011-1899-11-30-p2.jpg")}
          title="Charles Ponzi"
          dur={6}
          sfxVol={0.62}
          sourceTag="Library of Congress · Bain News Service (1915)"
          rows={[
            {label: "Born", value: "March 3, 1882 — Lugo, Italy", at: 0.6},
            {label: "Arrived", value: "Boston, 1903 ($2.50 in pocket)", at: 2.0},
            {label: "Scheme", value: "50% return in 45 days (1920)", at: 3.4},
          ]}
        />
        <LabBadge name="DossierCard"/>
      </Sequence>

      {/* 3. 12-18s: DualQuote (verbatim 1897 booklet vs 1917 N.J. 4944) */}
      <Sequence from={12 * FPS} durationInFrames={6 * FPS}>
        <DualQuote
          dur={6}
          bgSrc={staticFile("en-ep02/raw/objects/stanley-snake-oil-bottle-1905-cc0.jpg")}
          bgTag="Clark Stanley Snake Oil bottle (c. 1905) · Smithsonian CC0"
          top={{
            text: "It promises only what it can do under proof and does all it promises to do in the cure of pain.",
            source: "Clark Stanley booklet (1897)",
            at: 0,
            clash: [
              {w: "proof", at: 0.8},
              {w: "cure", at: 1.5},
            ],
          }}
          bottom={{
            text: "...consist principally of a light mineral oil (petroleum product) mixed with about 1 per cent of fatty oil (probably beef fat) capsicum...",
            source: "USDA Bureau of Chemistry, N.J. 4944 (1917)",
            at: 2.2,
            clash: [
              {w: "mineral", at: 3.0},
              {w: "oil", at: 3.0, nth: 0},
              {w: "petroleum", at: 3.8},
              {w: "beef", at: 4.7},
              {w: "fat", at: 4.7},
            ],
          }}
        />
        <LabBadge name="DualQuote"/>
        <CueSfx cues={[
          {at: 0.8, name: "tick", vol: 0.8},
          {at: 1.5, name: "tick", vol: 0.8},
          {at: 2.2, name: "thud", vol: 0.9},
          {at: 3.0, name: "pen", vol: 0.8},
          {at: 3.8, name: "pen", vol: 0.8},
          {at: 4.7, name: "pen", vol: 0.8},
        ]}/>
      </Sequence>

      {/* 4. 18-24s: BarCompare (% defaults to max=100, single source line, no over-counting) */}
      <Sequence from={18 * FPS} durationInFrames={6 * FPS}>
        <BarCompare
          title="Inside Peruna (1906)"
          sourceTag="S. H. Adams, The Great American Fraud (1906), p. 12"
          dur={6}
          unit="%"
          bars={[
            {label: "Water", value: 75, at: 0.5, display: "≈ 75%"},
            {label: "Alcohol (90-proof)", value: 25, at: 1.8, display: "≈ 25%"},
            {label: "7 Medicinal Drugs", value: 0.5, at: 3.1, accent: true, display: "< 0.5%"},
          ]}
        />
        <LabBadge name="BarCompare"/>
        <CueSfx cues={[
          {at: 0.5, name: "tick"},
          {at: 1.8, name: "tick"},
          {at: 3.1, name: "thud", vol: 0.85},
        ]}/>
      </Sequence>

      {/* 5. 24-30s: PaperLineChart (Y axis ticks + unit, real calendar dates on X, per-point `at`) */}
      <Sequence from={24 * FPS} durationInFrames={6 * FPS}>
        <PaperLineChart
          title="Boom & Collapse Pattern (Demo)"
          sourceTag="Sample calendar scale"
          yUnit="Index (0–100)"
          yTicks={[0, 25, 50, 75, 100]}
          dur={6}
          points={[
            {x: "1920-01-01", y: 10, label: "Jan 1", at: 0.2},
            {x: "1920-03-01", y: 24, label: "Mar 1", at: 1.0},
            {x: "1920-05-01", y: 58, label: "May 1", at: 1.8},
            {x: "1920-07-26", y: 100, label: "Jul 26", at: 2.8},
            {x: "1920-08-16", y: 28, label: "Aug 16", at: 3.8},
            {x: "1920-09-15", y: 4, label: "Sep 15", at: 4.5},
          ]}
          marks={[
            {i: 3, label: "Peak: 100", at: 2.8, red: true, pos: "above"},
            {i: 5, label: "Collapse", at: 4.5, red: true, pos: "right"},
          ]}
        />
        <LabBadge name="PaperLineChart"/>
        <CueSfx cues={[
          {at: 0.3, name: "pen"},
          {at: 2.8, name: "pop"},
          {at: 4.5, name: "thud"},
        ]}/>
      </Sequence>

      {/* 6. 30-36s: FramedFilm */}
      <Sequence from={30 * FPS} durationInFrames={6 * FPS}>
        <FramedFilm
          src={staticFile("stock-pd/streets/TripDown1905.mp4")}
          from={140}
          rate={0.9}
          tilt={-1.8}
          dur={6}
          caption="Market Street, San Francisco, 1906 · Prelinger Archives"
        />
        <SourceTag text="A Trip Down Market Street (1906) · Prelinger Archives (PD)"/>
        <LabBadge name="FramedFilm"/>
        <CueSfx cues={[{at: 0.1, name: "paper"}]}/>
      </Sequence>

      {/* 7. 36-41s: BigNumber + equiv (explicit placeholder value for demo) */}
      <Sequence from={36 * FPS} durationInFrames={5 * FPS}>
        <BigNumber
          value={20}
          prefix="$"
          kicker="FEDERAL FINE · JUNE 15, 1916"
          label="U.S. v. Clark Stanley (N.J. 4944, issued 1917)"
          at={0.4}
          dur={1.0}
          equiv={{text: "≈ $X today", at: 2.0}}
        />
        <LabBadge name="BigNumber + equiv"/>
        <CueSfx cues={[
          {at: 0.4, name: "tick"},
          {at: 2.0, name: "pop"},
        ]}/>
      </Sequence>

      {/* 8. 41-46s: DateTag size="lg" */}
      <Sequence from={41 * FPS} durationInFrames={5 * FPS}>
        <ImageCamera
          src={staticFile("en-ep02/raw/fair/chicago-1893-midway-plaisance.jpg")}
          w={1940}
          h={1392}
          keys={[
            {at: 0, rect: focus(970, 740, 1820)},
            {at: 5, rect: focus(970, 700, 1340)},
          ]}
        />
        <DateTag text="CHICAGO · 1893" at={0.4} size="lg"/>
        <SourceTag text="Midway Plaisance, Chicago, 1893 · Wikimedia Commons"/>
        <LabBadge name="DateTag size=lg"/>
        <CueSfx cues={[
          {at: 0.4, name: "tick", vol: 0.8},
          {at: 0.55, name: "tick", vol: 0.65},
          {at: 0.7, name: "tick", vol: 0.65},
        ]}/>
      </Sequence>

      {/* 9. 46-50s: ChapterCard + bgSrc + bgTag */}
      <Sequence from={46 * FPS} durationInFrames={4 * FPS}>
        <ChapterCard
          n="THREE"
          title="The Pitch"
          bgSrc={staticFile("en-ep02/raw/book/stanley-ad-good-for-man-and-beast.jpg")}
          bgTag="Clark Stanley booklet (1897) · Internet Archive"
          dur={4}
        />
        <LabBadge name="ChapterCard + bgSrc"/>
        <CueSfx cues={[{at: 0.1, name: "thud"}]}/>
      </Sequence>

      {/* 10. 50-55s: QuestionCard + bgSrc + bgTag */}
      <Sequence from={50 * FPS} durationInFrames={5 * FPS}>
        <QuestionCard
          dur={5}
          bgSrc={staticFile("en-ep02/raw/objects/stanley-snake-oil-bottle-1905-cc0.jpg")}
          bgTag="Clark Stanley Snake Oil bottle (c. 1905) · Smithsonian CC0"
          question="Would you have bought a bottle?"
          at={1.4}
          iconAt={0.2}
          ruleAt={2.2}
          pre={[{text: "50 cents.", at: 0.4}, {text: "A live show.", at: 0.9}]}
          post={{text: "Tell me in the comments.", at: 3.1}}
        />
        <LabBadge name="QuestionCard + bgSrc"/>
        <CueSfx cues={[{at: 1.4, name: "pop"}]}/>
      </Sequence>

      {/* 11. 55-60s: EpEndCard + bgSrc + bgTag (opens immediately on frame 0) */}
      <Sequence from={55 * FPS} durationInFrames={5 * FPS}>
        <EpEndCard
          dur={5}
          bgSrc={staticFile("en-ep02/raw/fair/chicago-1893-midway-views.jpg")}
          bgTag="Midway Plaisance, Chicago (1893) · Wikimedia Commons"
          tNext={0}
          tTitle={0.1}
          tSnake={2.8}
          nextTitle="Boston, 1920"
          nextSub="Charles Ponzi"
          midThumb={{
            src: staticFile("en-ep01/raw/news/pa-sn83032011-1899-11-30-p2.jpg"),
            caption: "The Columbian, 1899",
            at: 1.8,
            imgW: 4608,
            imgH: 6732,
            crop: [880, 460, 940, 680],
          }}
          thumbSrc={staticFile("en-ep01/raw/loc-bain-1915-ponzi.jpg")}
          thumbCaption="Charles Ponzi, 1915"
          thumbAt={2.8}
        />
        <LabBadge name="EpEndCard + bgSrc"/>
        <CueSfx cues={[
          {at: 1.8, name: "paper"},
          {at: 2.8, name: "paper"},
        ]}/>
      </Sequence>
    </FilmLook>
  </AbsoluteFill>
);
