// FX-Lab: 60-second showcase of Wave 1 archival FX components (T-EN25).
// Uses existing Ep1/Ep2 archival assets + 1 Prelinger clip from public/stock-pd/.
import React from "react";
import {AbsoluteFill, Sequence, staticFile} from "remotion";
import {
  BarCompare, BigNumber, ChapterCard, DateTag, DossierCard, DualQuote,
  EpEndCard, ExcerptPopout, FilmLook, FramedFilm, ImageCamera, PaperLineChart,
  QuestionCard, SourceTag, C, FONT, FPS, focus,
} from "../en-fx";

export const FX_LAB_DURATION = 60 * FPS; // 1800 frames (60s)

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
      </Sequence>

      {/* 2. 6-12s: DossierCard */}
      <Sequence from={6 * FPS} durationInFrames={6 * FPS}>
        <DossierCard
          src={staticFile("en-ep01/raw/loc-bain-1915-ponzi.jpg")}
          bgSrc={staticFile("en-ep01/raw/news/pa-sn83032011-1899-11-30-p2.jpg")}
          title="Charles Ponzi"
          dur={6}
          sourceTag="Library of Congress · Bain News Service (1915)"
          rows={[
            {label: "Born", value: "March 3, 1882 — Lugo, Italy", at: 0.6},
            {label: "Arrived", value: "Boston, 1903 ($2.50 in pocket)", at: 2.0},
            {label: "Scheme", value: "50% return in 45 days (1920)", at: 3.4},
          ]}
        />
        <LabBadge name="DossierCard"/>
      </Sequence>

      {/* 3. 12-18s: DualQuote */}
      <Sequence from={12 * FPS} durationInFrames={6 * FPS}>
        <DualQuote
          dur={6}
          bgSrc={staticFile("en-ep02/raw/objects/stanley-snake-oil-bottle-1905-cc0.jpg")}
          top={{
            text: "The strongest and best liniment known for pain — cures rheumatism and lumbago.",
            source: "Clark Stanley booklet, 1897",
            at: 0.4,
            clash: ["strongest", "cures"],
          }}
          bottom={{
            text: "Consists principally of light mineral oil and red pepper — no snake oil.",
            source: "USDA Bureau of Chemistry, 1917",
            at: 2.4,
            clash: ["mineral", "oil", "no", "snake"],
          }}
        />
        <LabBadge name="DualQuote"/>
      </Sequence>

      {/* 4. 18-24s: BarCompare */}
      <Sequence from={18 * FPS} durationInFrames={6 * FPS}>
        <BarCompare
          title="Inside Peruna (1906)"
          sourceTag="S. H. Adams, The Great American Fraud (1906), p. 12"
          dur={6}
          unit="%"
          bars={[
            {label: "Water", value: 75, at: 0.5, display: "≈ 75%"},
            {label: "Alcohol (90-proof)", value: 25, at: 1.8, display: "≈ 25%"},
            {label: "7 Medicinal Drugs", value: 1, at: 3.1, accent: true, display: "< 0.5%"},
          ]}
        />
        <LabBadge name="BarCompare"/>
      </Sequence>

      {/* 5. 24-30s: PaperLineChart */}
      <Sequence from={24 * FPS} durationInFrames={6 * FPS}>
        <PaperLineChart
          title="Boom & Collapse Pattern (Sample Curve)"
          sourceTag="Illustrative curve"
          dur={6}
          at={0.4}
          drawDur={2.8}
          points={[
            {x: 0, y: 10, label: "Jan"},
            {x: 1, y: 22, label: "Mar"},
            {x: 2, y: 58, label: "May"},
            {x: 3, y: 100, label: "Jul"},
            {x: 4, y: 34, label: "Aug"},
            {x: 5, y: 4, label: "Sep"},
          ]}
          marks={[
            {i: 3, label: "Peak: July", at: 2.2, red: true},
            {i: 5, label: "Collapse", at: 3.6, red: true},
          ]}
        />
        <LabBadge name="PaperLineChart"/>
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
      </Sequence>

      {/* 7. 36-41s: BigNumber + equiv */}
      <Sequence from={36 * FPS} durationInFrames={5 * FPS}>
        <BigNumber
          value={20}
          prefix="$"
          kicker="FEDERAL FINE · JUNE 15, 1916"
          label="U.S. v. Clark Stanley (N.J. 4944)"
          at={0.4}
          dur={1.0}
          equiv={{text: "≈ $570 in today's dollars", at: 2.0}}
        />
        <LabBadge name="BigNumber + equiv"/>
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
      </Sequence>

      {/* 9. 46-50s: ChapterCard + bgSrc */}
      <Sequence from={46 * FPS} durationInFrames={4 * FPS}>
        <ChapterCard
          n="THREE"
          title="The Pitch"
          bgSrc={staticFile("en-ep02/raw/book/stanley-ad-good-for-man-and-beast.jpg")}
          dur={4}
        />
        <LabBadge name="ChapterCard + bgSrc"/>
      </Sequence>

      {/* 10. 50-55s: QuestionCard + bgSrc */}
      <Sequence from={50 * FPS} durationInFrames={5 * FPS}>
        <QuestionCard
          dur={5}
          bgSrc={staticFile("en-ep02/raw/objects/stanley-snake-oil-bottle-1905-cc0.jpg")}
          question="Would you have bought a bottle?"
          at={1.4}
          iconAt={0.2}
          ruleAt={2.2}
          pre={[{text: "50 cents.", at: 0.4}, {text: "A live show.", at: 0.9}]}
          post={{text: "Tell me in the comments.", at: 3.1}}
        />
        <LabBadge name="QuestionCard + bgSrc"/>
      </Sequence>

      {/* 11. 55-60s: EpEndCard + bgSrc */}
      <Sequence from={55 * FPS} durationInFrames={5 * FPS}>
        <EpEndCard
          dur={5}
          bgSrc={staticFile("en-ep02/raw/fair/chicago-1893-midway-views.jpg")}
          tNext={0.1}
          tTitle={0.8}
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
      </Sequence>
    </FilmLook>
  </AbsoluteFill>
);
