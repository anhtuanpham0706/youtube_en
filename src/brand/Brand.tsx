import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";
import {loadFont as loadPlayfair} from "@remotion/google-fonts/PlayfairDisplay";
import {loadFont as loadOswald} from "@remotion/google-fonts/Oswald";
import {loadFont as loadOldStandard} from "@remotion/google-fonts/OldStandardTT";
import {C} from "../en-fx/theme";

const playfair = loadPlayfair("normal", {weights: ["700", "900"], subsets: ["latin"]});
const oswald = loadOswald("normal", {weights: ["700"], subsets: ["latin"]});
const oldStandardItalic = loadOldStandard("italic", {weights: ["400"], subsets: ["latin"]});
const oldStandard = loadOldStandard("normal", {weights: ["400", "700"], subsets: ["latin"]});

const FONT_DISPLAY = playfair.fontFamily;
const FONT_THUMB = oswald.fontFamily;
const FONT_SUB_ITALIC = oldStandardItalic.fontFamily;
const FONT_SUB = oldStandard.fontFamily;

/** Reusable 19th-century ruled ledger paper background. */
const LedgerPaper: React.FC<{
  lineGap?: number;
  marginLeft?: number;
  marginRight?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({lineGap = 44, marginLeft = 72, marginRight = 72, children, style}) => (
  <div
    style={{
      position: "relative",
      width: "100%",
      height: "100%",
      backgroundColor: C.paper,
      backgroundImage: `
        radial-gradient(ellipse at 50% 45%, rgba(255,250,238,0.45) 0%, rgba(168,144,104,0.22) 100%),
        repeating-linear-gradient(
          to bottom,
          transparent 0px,
          transparent ${lineGap - 1.5}px,
          rgba(78, 118, 146, 0.24) ${lineGap - 1.5}px,
          rgba(78, 118, 146, 0.24) ${lineGap}px
        )
      `,
      overflow: "hidden",
      ...style,
    }}
  >
    {/* Subtle paper grain */}
    <svg
      style={{position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.14, pointerEvents: "none"}}
      xmlns="http://www.w3.org/2000/svg"
    >
      <filter id="paperGrain">
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#paperGrain)" />
    </svg>
    {/* Left double red ledger column lines */}
    <div style={{position: "absolute", top: 0, bottom: 0, left: marginLeft, width: 2, backgroundColor: "rgba(194,59,46,0.38)"}} />
    <div style={{position: "absolute", top: 0, bottom: 0, left: marginLeft + 8, width: 2, backgroundColor: "rgba(194,59,46,0.38)"}} />
    {/* Right double red ledger column lines */}
    <div style={{position: "absolute", top: 0, bottom: 0, right: marginRight, width: 2, backgroundColor: "rgba(194,59,46,0.38)"}} />
    <div style={{position: "absolute", top: 0, bottom: 0, right: marginRight + 8, width: 2, backgroundColor: "rgba(194,59,46,0.38)"}} />
    {children}
  </div>
);

/** Circular rubber stamp "CL" (used in Avatar A, Avatar C, and Watermark). */
const CircularStampCL: React.FC<{
  size: number;
  withRingText?: boolean;
  angle?: number;
  idSuffix?: string;
}> = ({size, withRingText = true, angle = -6, idSuffix = "a"}) => {
  const cx = 400;
  const cy = 400;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 800 800"
      style={{transform: `rotate(${angle}deg)`, overflow: "visible"}}
    >
      <defs>
        <filter id={`inkRough-${idSuffix}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <path id={`ringTop-${idSuffix}`} d="M 140,400 A 260,260 0 1,1 660,400" />
        <path id={`ringBot-${idSuffix}`} d="M 660,400 A 260,260 0 1,1 140,400" />
      </defs>
      <g filter={`url(#inkRough-${idSuffix})`}>
        {/* Outer double border */}
        <circle cx={cx} cy={cy} r={345} fill="none" stroke={C.red} strokeWidth={24} />
        <circle cx={cx} cy={cy} r={312} fill="none" stroke={C.red} strokeWidth={8} />
        {withRingText && (
          <>
            <circle cx={cx} cy={cy} r={224} fill="none" stroke={C.red} strokeWidth={6} />
            <text
              fill={C.red}
              fontFamily={FONT_SUB}
              fontWeight={700}
              fontSize={44}
              letterSpacing={10}
            >
              <textPath href={`#ringTop-${idSuffix}`} startOffset="50%" textAnchor="middle">
                THE CROWD LEDGER
              </textPath>
            </text>
            <text
              fill={C.red}
              fontFamily={FONT_SUB}
              fontWeight={700}
              fontSize={40}
              letterSpacing={12}
            >
              <textPath href={`#ringBot-${idSuffix}`} startOffset="50%" textAnchor="middle">
                • ARCHIVAL RECORD •
              </textPath>
            </text>
          </>
        )}
        {/* Big bold CL monogram */}
        <text
          x={cx}
          y={withRingText ? cy + 92 : cy + 128}
          textAnchor="middle"
          fill={C.red}
          fontFamily={FONT_DISPLAY}
          fontWeight={900}
          fontSize={withRingText ? 268 : 375}
          letterSpacing={-8}
        >
          CL
        </text>
      </g>
    </svg>
  );
};

/** Avatar A (800x800): Red circular stamp "CL" + ring text on ledger paper. */
export const BrandAvatarA: React.FC = () => (
  <AbsoluteFill>
    <LedgerPaper lineGap={52} marginLeft={88} marginRight={88}>
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
        <div style={{mixBlendMode: "multiply", opacity: 0.94}}>
          <CircularStampCL size={690} withRingText={true} angle={-5} idSuffix="avA" />
        </div>
      </AbsoluteFill>
    </LedgerPaper>
  </AbsoluteFill>
);

/** Avatar B (800x800): Ink "CL" Playfair Display + double red ledger total rule. */
export const BrandAvatarB: React.FC = () => (
  <AbsoluteFill>
    <LedgerPaper lineGap={52} marginLeft={88} marginRight={88}>
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center", flexDirection: "column"}}>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            fontSize: 380,
            lineHeight: 0.9,
            color: C.ink,
            letterSpacing: -14,
            marginTop: -24,
          }}
        >
          CL
        </div>
        {/* Double red ledger total lines */}
        <div style={{width: 520, marginTop: 28, display: "flex", flexDirection: "column", gap: 14}}>
          <div style={{height: 16, backgroundColor: C.red, borderRadius: 2}} />
          <div style={{height: 16, backgroundColor: C.red, borderRadius: 2}} />
        </div>
      </AbsoluteFill>
    </LedgerPaper>
  </AbsoluteFill>
);

/** Avatar C (800x800): Real 19th-c open ledger photo + small red CL stamp in corner. */
export const BrandAvatarC: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: C.deskDark}}>
    <Img
      src={staticFile("brand/raw/avatar-ledger-page.jpg")}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "52% 18%",
        filter: "contrast(1.12) sepia(0.18) brightness(0.95)",
      }}
    />
    {/* Subtle dark vignette for circular framing */}
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 50%, transparent 45%, rgba(22,18,13,0.45) 100%)",
      }}
    />
    {/* Red CL stamp tucked in bottom-right */}
    <div
      style={{
        position: "absolute",
        right: 52,
        bottom: 52,
        width: 360,
        height: 360,
        borderRadius: "50%",
        backgroundColor: "rgba(239, 230, 210, 0.88)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
      }}
    >
      <CircularStampCL size={330} withRingText={false} angle={-10} idSuffix="avC" />
    </div>
  </AbsoluteFill>
);

/** Watermark (150x150): Transparent background, red circular CL stamp without ring text. */
export const BrandWatermark: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "transparent", alignItems: "center", justifyContent: "center"}}>
    <CircularStampCL size={138} withRingText={false} angle={-4} idSuffix="wm" />
  </AbsoluteFill>
);

/** Banner (2560x1440): 1884 Wall Street panic engraving duotone + centered ledger strip inside 1546x423 safe area. */
export const BrandBanner: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: C.ink}}>
    {/* Duotone engraving background */}
    <Img
      src={staticFile("brand/raw/banner-1884-nyse-panic.jpg")}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "50% 62%",
        filter: "grayscale(1) contrast(1.22) brightness(0.88)",
        opacity: 0.52,
      }}
    />
    {/* Paper-ink duotone tint */}
    <AbsoluteFill
      style={{
        backgroundColor: C.paper,
        mixBlendMode: "multiply",
        opacity: 0.72,
      }}
    />
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 50%, rgba(22,18,13,0.18) 0%, rgba(22,18,13,0.72) 100%)",
      }}
    />

    {/* Safe area (1546x423 centered): horizontal ledger paper strip */}
    <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
      <div
        style={{
          width: 1420,
          height: 344,
          boxShadow: "0 24px 64px rgba(0,0,0,0.65), 0 0 0 3px rgba(22,18,13,0.85)",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <LedgerPaper lineGap={38} marginLeft={68} marginRight={68}>
          <AbsoluteFill
            style={{
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              padding: "0 90px",
            }}
          >
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: 112,
                lineHeight: 1.02,
                color: C.ink,
                letterSpacing: -1.5,
                textAlign: "center",
              }}
            >
              The Crowd Ledger
            </div>
            {/* Double red total rule */}
            <div style={{width: 780, marginTop: 18, marginBottom: 18, display: "flex", flexDirection: "column", gap: 6}}>
              <div style={{height: 5, backgroundColor: C.red}} />
              <div style={{height: 5, backgroundColor: C.red}} />
            </div>
            <div
              style={{
                fontFamily: FONT_SUB_ITALIC,
                fontStyle: "italic",
                fontSize: 40,
                color: C.ink,
                opacity: 0.9,
                letterSpacing: 0.4,
                textAlign: "center",
              }}
            >
              Manias, swindles and the ads that sold them.
            </div>
          </AbsoluteFill>
        </LedgerPaper>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

/** Reusable Thumbnail template (1280x720) for all episodes. */
export interface ThumbProps {
  imageSrc: string;
  imageObjectPosition?: string;
  imageScale?: number;
  imageTranslateX?: number;
  imageTranslateY?: number;
  headline: string;
  headlinePosition?: "top-left" | "bottom-left";
  headlineAccent?: "ink" | "highlighter";
  circle?: {x: number; y: number; rx: number; ry: number; rotate?: number};
  highlightBox?: {x: number; y: number; w: number; h: number; rotate?: number};
  stamp?: {text: string; x: number; y: number; rotate?: number; size?: number};
}

export const ThumbTemplate: React.FC<ThumbProps> = ({
  imageSrc,
  imageObjectPosition = "50% 50%",
  imageScale = 1,
  imageTranslateX = 0,
  imageTranslateY = 0,
  headline,
  headlinePosition = "bottom-left",
  headlineAccent = "ink",
  circle,
  highlightBox,
  stamp,
}) => (
  <AbsoluteFill style={{backgroundColor: C.ink, overflow: "hidden"}}>
    {/* Archival document full-bleed, high-contrast ink-sepia */}
    <Img
      src={staticFile(imageSrc)}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: imageObjectPosition,
        transform: `translate(${imageTranslateX}px, ${imageTranslateY}px) scale(${imageScale})`,
        filter: "contrast(1.25) sepia(0.28) brightness(0.92)",
      }}
    />

    {/* Optional yellow highlighter swipe on document */}
    {highlightBox && (
      <div
        style={{
          position: "absolute",
          left: highlightBox.x,
          top: highlightBox.y,
          width: highlightBox.w,
          height: highlightBox.h,
          backgroundColor: "rgba(255, 214, 10, 0.68)",
          mixBlendMode: "multiply",
          borderRadius: 6,
          transform: `rotate(${highlightBox.rotate ?? -0.8}deg)`,
        }}
      />
    )}

    {/* Subtle dark gradient to lift headline without covering bottom-right timestamp */}
    <AbsoluteFill
      style={{
        background:
          headlinePosition === "bottom-left"
            ? "linear-gradient(15deg, rgba(22,18,13,0.78) 0%, rgba(22,18,13,0.28) 42%, rgba(22,18,13,0.08) 75%)"
            : "linear-gradient(165deg, rgba(22,18,13,0.76) 0%, rgba(22,18,13,0.22) 45%, rgba(22,18,13,0.12) 100%)",
      }}
    />

    {/* Optional hand-drawn red circle */}
    {circle && (
      <svg
        style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}}
        viewBox="0 0 1280 720"
      >
        <g transform={`translate(${circle.x}, ${circle.y}) rotate(${circle.rotate ?? -4})`}>
          <ellipse
            cx={0}
            cy={0}
            rx={circle.rx}
            ry={circle.ry}
            fill="none"
            stroke={C.red}
            strokeWidth={14}
            strokeLinecap="round"
          />
          <ellipse
            cx={4}
            cy={-3}
            rx={circle.rx + 4}
            ry={circle.ry - 2}
            fill="none"
            stroke={C.red}
            strokeWidth={7}
            strokeDasharray={`${Math.round(circle.rx * 3.5)} 999`}
            strokeLinecap="round"
            opacity={0.85}
          />
        </g>
      </svg>
    )}

    {/* Optional red rubber stamp */}
    {stamp && (
      <div
        style={{
          position: "absolute",
          left: stamp.x,
          top: stamp.y,
          transform: `translate(-50%, -50%) rotate(${stamp.rotate ?? -11}deg)`,
          border: `10px solid ${C.red}`,
          color: C.red,
          backgroundColor: "rgba(239, 230, 210, 0.86)",
          fontFamily: FONT_THUMB,
          fontWeight: 700,
          fontSize: stamp.size ?? 92,
          letterSpacing: 6,
          padding: "4px 28px",
          lineHeight: 1.05,
          boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
          whiteSpace: "nowrap",
        }}
      >
        {stamp.text}
      </div>
    )}

    {/* Big Oswald Bold headline (≤ 4 words), bottom-right always left clear */}
    <div
      style={{
        position: "absolute",
        left: 56,
        ...(headlinePosition === "bottom-left" ? {bottom: 54} : {top: 52}),
        backgroundColor: headlineAccent === "highlighter" ? "rgba(255, 214, 10, 0.92)" : C.ink,
        padding: "14px 34px 18px 34px",
        borderLeft: `14px solid ${C.red}`,
        boxShadow: "0 14px 36px rgba(0,0,0,0.55)",
      }}
    >
      <div
        style={{
          fontFamily: FONT_THUMB,
          fontWeight: 700,
          fontSize: 138,
          lineHeight: 0.95,
          letterSpacing: 2,
          textTransform: "uppercase",
          color: headlineAccent === "highlighter" ? C.ink : C.paper,
          whiteSpace: "nowrap",
        }}
      >
        {headline}
      </div>
    </div>
  </AbsoluteFill>
);

/** Thumbnail EP01 T1: Train book p127 ("520 per cent. Miller"), red circle on "520", "10% A WEEK". */
export const ThumbEp01T1: React.FC = () => (
  <ThumbTemplate
    imageSrc="en-ep01/raw/train/p127.jpg"
    imageObjectPosition="50% 37%"
    imageScale={1.2}
    imageTranslateX={80}
    imageTranslateY={20}
    headline="10% A WEEK"
    headlinePosition="bottom-left"
    headlineAccent="ink"
    circle={{x: 152, y: 312, rx: 82, ry: 50, rotate: -5}}
  />
);

/** Thumbnail EP01 T2: 1899-11-28 Scranton Tribune front page, yellow highlight on Franklin Syndicate headline, "BEFORE PONZI", red stamp "SWINDLE". */
export const ThumbEp01T2: React.FC = () => (
  <ThumbTemplate
    imageSrc="en-ep01/raw/news/pa-sn84026355-1899-11-28-p1.jpg"
    imageObjectPosition="50% 79.5%"
    imageScale={2.9}
    imageTranslateX={38}
    imageTranslateY={0}
    headline="BEFORE PONZI"
    headlinePosition="bottom-left"
    headlineAccent="ink"
    highlightBox={{x: 385, y: 155, w: 470, h: 112, rotate: -0.4}}
    stamp={{text: "SWINDLE", x: 980, y: 210, rotate: -10, size: 86}}
  />
);

/** Thumbnail EP02 T1: Clark Stanley Snake Oil bottle label full-bleed, "NO SNAKE", red rubber stamp "TESTED". */
export const ThumbEp02T1: React.FC = () => (
  <ThumbTemplate
    imageSrc="en-ep02/raw/objects/stanley-snake-oil-bottle-1905-cc0.jpg"
    imageObjectPosition="50% 42%"
    imageScale={1.06}
    imageTranslateX={0}
    imageTranslateY={0}
    headline="NO SNAKE"
    headlinePosition="bottom-left"
    headlineAccent="ink"
    stamp={{text: "TESTED", x: 1015, y: 175, rotate: -11, size: 90}}
  />
);

/** Thumbnail EP02 T2: USDA Notice of Judgment No. 4944, yellow highlight on "light mineral oil", red circle on "$20", "$20 FINE". */
export const ThumbEp02T2: React.FC = () => (
  <ThumbTemplate
    imageSrc="en-ep02/raw/notice/fda-nj-4944-p592.jpg"
    imageObjectPosition="50% 10.5%"
    imageScale={1.0}
    imageTranslateX={0}
    imageTranslateY={0}
    headline="$20 FINE"
    headlinePosition="bottom-left"
    headlineAccent="ink"
    highlightBox={{x: 774, y: 479, w: 274, h: 40, rotate: -0.3}}
    circle={{x: 722, y: 81, rx: 62, ry: 36, rotate: -5}}
  />
);

// ================= T-EN26: High-contrast redesigned thumbnails (N1–N3 for EP01 & EP02) =================
const THUMB_SHADOW = "0 10px 28px rgba(0,0,0,0.92), 0 2px 6px rgba(0,0,0,0.95)";
const YELLOW = "#ffd60a";
const RED_POP = "#e5392b";

/** EP01-N1: Close-up portrait right + huge "520%" yellow & "BEFORE PONZI" on deep dark bg. */
export const ThumbEp01N1: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0e0b08", overflow: "hidden"}}>
    {/* Subtle dark archival banknote texture behind left */}
    <Img
      src={staticFile("en-ep01/raw/extra/p1-10dollar-1880-note.jpg")}
      style={{position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 15%",
        filter: "grayscale(1) contrast(1.3) brightness(0.22)", opacity: 0.55}}
    />
    {/* Close-up historical portrait on right half */}
    <div style={{position: "absolute", right: 0, top: 0, width: 690, height: 720, overflow: "hidden"}}>
      <Img
        src={staticFile("en-ep01/raw/loc-bain-1915-ponzi.jpg")}
        style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%",
          filter: "grayscale(1) contrast(1.28) brightness(0.95)"}}
      />
      <div style={{position: "absolute", inset: 0,
        background: "linear-gradient(90deg, #0e0b08 0%, rgba(14,11,8,0.65) 22%, rgba(14,11,8,0.05) 55%, rgba(14,11,8,0.25) 100%)"}}/>
    </div>
    {/* Left dark vignette + huge text (3 words, bottom-right clear) */}
    <div style={{position: "absolute", left: 60, top: 108, display: "flex", flexDirection: "column", alignItems: "flex-start"}}>
      <div style={{fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 255, lineHeight: 0.88, color: YELLOW,
        letterSpacing: -4, textShadow: THUMB_SHADOW}}>
        520%
      </div>
      <div style={{marginTop: 22, paddingLeft: 18, borderLeft: `12px solid ${RED_POP}`, fontFamily: FONT_THUMB,
        fontWeight: 700, fontSize: 82, lineHeight: 1.0, color: C.paper, letterSpacing: 2, textShadow: THUMB_SHADOW}}>
        BEFORE PONZI
      </div>
    </div>
  </AbsoluteFill>
);

/** EP01-N2: 1880 $10 banknote floating on dark grid + bold red crash arrow + "10% A WEEK". */
export const ThumbEp01N2: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0e0b08", overflow: "hidden"}}>
    {/* Subtle dark grid */}
    <AbsoluteFill style={{
      backgroundImage: "linear-gradient(rgba(239,230,210,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(239,230,210,0.06) 1px, transparent 1px)",
      backgroundSize: "48px 48px",
    }}/>
    {/* Real 1880 $10 United States Note tilted top-left */}
    <div style={{
      position: "absolute", left: 56, top: 44, width: 730, height: 345, overflow: "hidden",
      transform: "rotate(-3.5deg)", border: `4px solid ${C.paper}`, boxShadow: "0 26px 60px rgba(0,0,0,0.85)",
    }}>
      <Img
        src={staticFile("en-ep01/raw/extra/p1-10dollar-1880-note.jpg")}
        style={{width: "100%", height: "205%", objectFit: "cover", objectPosition: "50% 0%", filter: "contrast(1.18) saturate(1.15)"}}
      />
    </div>
    {/* Dramatic red crash chart line & arrowhead (leaves bottom-right clear) */}
    <svg style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}} viewBox="0 0 1280 720">
      <defs>
        <filter id="glowRed" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000" floodOpacity="0.85"/>
        </filter>
      </defs>
      <path d="M 600 410 L 790 290 L 940 120 L 1145 505" fill="none" stroke={RED_POP} strokeWidth={24}
        strokeLinecap="round" strokeLinejoin="round" filter="url(#glowRed)"/>
      <polygon points="1165,542 1176,455 1094,492" fill={RED_POP} filter="url(#glowRed)"/>
    </svg>
    {/* Huge text bottom-left (3 words) */}
    <div style={{position: "absolute", left: 58, bottom: 48, display: "flex", alignItems: "baseline", gap: 22}}>
      <span style={{fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 185, lineHeight: 0.9, color: YELLOW, textShadow: THUMB_SHADOW}}>
        10%
      </span>
      <span style={{fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 132, lineHeight: 0.9, color: C.paper, textShadow: THUMB_SHADOW}}>
        A WEEK
      </span>
    </div>
  </AbsoluteFill>
);

/** EP01-N3: Split contrast — 1890s Bank Run crowd left vs deep crimson-black "520%" + "SWINDLE" right. */
export const ThumbEp01N3: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#110a08", overflow: "hidden"}}>
    {/* Left half: archival bank run poster crowd (cropped to scene, no poster border text) */}
    <div style={{position: "absolute", left: 0, top: 0, width: 650, height: 720, overflow: "hidden"}}>
      <Img
        src={staticFile("en-ep01/raw/extra/p0-bank-run-poster.jpg")}
        style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "42% 62%",
          transform: "scale(1.38)", filter: "contrast(1.22) saturate(1.1) brightness(0.92)"}}
      />
      <div style={{position: "absolute", inset: 0,
        background: "linear-gradient(90deg, rgba(17,10,8,0.12) 0%, rgba(17,10,8,0.08) 70%, #110a08 100%)"}}/>
    </div>
    {/* Right half: deep crimson gradient */}
    <div style={{position: "absolute", right: 0, top: 0, width: 640, height: 720,
      background: "radial-gradient(ellipse at 50% 35%, #42110e 0%, #110a08 82%)"}}/>
    {/* Crisp vertical red divider */}
    <div style={{position: "absolute", left: 636, top: 0, width: 8, height: 720, backgroundColor: RED_POP}}/>
    {/* Right-side bold shock number + red stamp (bottom-right kept clean) */}
    <div style={{position: "absolute", left: 676, top: 96, display: "flex", flexDirection: "column", alignItems: "flex-start"}}>
      <div style={{fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 225, lineHeight: 0.88, color: YELLOW,
        letterSpacing: -4, textShadow: THUMB_SHADOW}}>
        520%
      </div>
      <div style={{
        marginTop: 28, border: `9px solid ${RED_POP}`, color: C.paper, backgroundColor: "rgba(229,57,43,0.9)",
        fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 78, letterSpacing: 6, padding: "4px 28px",
        transform: "rotate(-4deg)", boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
      }}>
        SWINDLE
      </div>
    </div>
  </AbsoluteFill>
);

/** EP02-N1: Close-up Clark Stanley cowboy portrait right + huge "0% SNAKE" left on deep dark bg. */
export const ThumbEp02N1: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0e0b08", overflow: "hidden"}}>
    {/* Close-up Clark Stanley portrait on right */}
    <div style={{position: "absolute", right: 0, top: 0, width: 720, height: 720, overflow: "hidden"}}>
      <Img
        src={staticFile("en-ep02/raw/book/stanley-portrait.jpg")}
        style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "48% 36%",
          transform: "scale(1.85)", filter: "grayscale(1) contrast(1.38) brightness(0.95)"}}
      />
      <div style={{position: "absolute", inset: 0,
        background: "linear-gradient(90deg, #0e0b08 0%, rgba(14,11,8,0.72) 22%, rgba(14,11,8,0.08) 58%, rgba(14,11,8,0.35) 100%)"}}/>
    </div>
    {/* Left huge shock headline (3 words, bottom-right clear) */}
    <div style={{position: "absolute", left: 58, top: 68, display: "flex", flexDirection: "column", alignItems: "flex-start"}}>
      <div style={{fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 255, lineHeight: 0.86, color: RED_POP,
        letterSpacing: -4, textShadow: THUMB_SHADOW}}>
        0%
      </div>
      <div style={{fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 160, lineHeight: 0.92, color: C.paper,
        letterSpacing: 2, textShadow: THUMB_SHADOW, marginTop: 8}}>
        SNAKE
      </div>
      <div style={{marginTop: 22, backgroundColor: YELLOW, color: C.ink, fontFamily: FONT_THUMB,
        fontWeight: 700, fontSize: 44, letterSpacing: 4, padding: "4px 20px", boxShadow: "0 8px 20px rgba(0,0,0,0.65)"}}>
        LAB TESTED
      </div>
    </div>
  </AbsoluteFill>
);

/** EP02-N2: Framed Snake Oil label floating on deep dark bg with bold red X over "SNAKE OIL" + huge "NO SNAKE" left. */
export const ThumbEp02N2: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#100c09", overflow: "hidden"}}>
    {/* Warm spotlight behind product */}
    <AbsoluteFill style={{background: "radial-gradient(circle at 72% 48%, rgba(194,59,46,0.28) 0%, rgba(16,12,9,0.96) 62%)"}}/>
    {/* Floating tilted archival bottle label on right */}
    <div style={{
      position: "absolute", right: 76, top: 44, width: 470, height: 615, padding: 12,
      backgroundColor: "#f3ead6", transform: "rotate(2.8deg)", boxShadow: "0 28px 70px rgba(0,0,0,0.88)",
    }}>
      <Img
        src={staticFile("en-ep02/raw/objects/stanley-snake-oil-bottle-1905-cc0.jpg")}
        style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%", filter: "contrast(1.18)"}}
      />
      {/* Bold red X slash across "SNAKE OIL" */}
      <svg style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}} viewBox="0 0 470 615">
        <line x1={95} y1={390} x2={375} y2={520} stroke={RED_POP} strokeWidth={24} strokeLinecap="round"/>
        <line x1={375} y1={390} x2={95} y2={520} stroke={RED_POP} strokeWidth={24} strokeLinecap="round"/>
      </svg>
    </div>
    {/* Left huge 2-word headline */}
    <div style={{position: "absolute", left: 60, top: 105, display: "flex", flexDirection: "column", alignItems: "flex-start"}}>
      <div style={{fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 235, lineHeight: 0.88, color: RED_POP,
        textShadow: THUMB_SHADOW}}>
        NO
      </div>
      <div style={{fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 175, lineHeight: 0.92, color: C.paper,
        textShadow: THUMB_SHADOW, marginTop: 10}}>
        SNAKE
      </div>
    </div>
  </AbsoluteFill>
);

/** EP02-N3: Split contrast — Snake Oil bottle label left vs dark verdict "$20 FINE" + "0% SNAKE" right. */
export const ThumbEp02N3: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0f0b08", overflow: "hidden"}}>
    {/* Left half: bottle label close-up */}
    <div style={{position: "absolute", left: 0, top: 0, width: 610, height: 720, overflow: "hidden"}}>
      <Img
        src={staticFile("en-ep02/raw/objects/stanley-snake-oil-bottle-1905-cc0.jpg")}
        style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 44%",
          transform: "scale(1.15)", filter: "contrast(1.22) sepia(0.15)"}}
      />
      <div style={{position: "absolute", inset: 0,
        background: "linear-gradient(90deg, rgba(15,11,8,0.12) 0%, rgba(15,11,8,0.05) 75%, #0f0b08 100%)"}}/>
    </div>
    {/* Vertical red split bar */}
    <div style={{position: "absolute", left: 606, top: 0, width: 10, height: 720, backgroundColor: RED_POP}}/>
    {/* Right half: dark contrast with "$20 FINE" + "0% SNAKE" badge (bottom-right clear) */}
    <div style={{position: "absolute", left: 656, top: 76, display: "flex", flexDirection: "column", alignItems: "flex-start"}}>
      <div style={{backgroundColor: RED_POP, color: "#fff", fontFamily: FONT_THUMB, fontWeight: 700,
        fontSize: 52, letterSpacing: 4, padding: "4px 22px", marginBottom: 18, boxShadow: "0 8px 20px rgba(0,0,0,0.6)"}}>
        0% SNAKE
      </div>
      <div style={{fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 245, lineHeight: 0.88, color: YELLOW,
        letterSpacing: -4, textShadow: THUMB_SHADOW}}>
        $20
      </div>
      <div style={{fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 150, lineHeight: 0.92, color: C.paper,
        letterSpacing: 4, textShadow: THUMB_SHADOW, marginTop: 8}}>
        FINE
      </div>
    </div>
  </AbsoluteFill>
);

// ================= T-EN30: EP01 CTR-focused thumbnails (V1–V3, keeping N1–N3 untouched) =================

/** EP01-V1 "BEFORE PONZI": High-contrast B&W Ponzi portrait right with bold red X (face clear) + huge yellow "BEFORE / PONZI" & red "1899" badge left. */
export const ThumbEp01V1: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0d0a07", overflow: "hidden"}}>
    {/* Subtle dark archival banknote texture on left */}
    <Img
      src={staticFile("en-ep01/raw/extra/p1-10dollar-1880-note.jpg")}
      style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        objectFit: "cover", objectPosition: "50% 15%",
        filter: "grayscale(1) contrast(1.3) brightness(0.18)", opacity: 0.45,
      }}
    />
    {/* Right half: high-contrast B&W Charles Ponzi portrait, cropped clean of film borders */}
    <div style={{position: "absolute", right: 0, top: 0, width: 700, height: 720, overflow: "hidden"}}>
      <Img
        src={staticFile("en-ep01/raw/loc-bain-1915-ponzi.jpg")}
        style={{
          width: "100%", height: "100%", objectFit: "cover", objectPosition: "46% 21%",
          transform: "scale(1.15)",
          filter: "grayscale(1) contrast(1.42) brightness(0.95)",
        }}
      />
      {/* Seamless dark blend on left edge of portrait */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(90deg, #0d0a07 0%, rgba(13,10,7,0.75) 18%, rgba(13,10,7,0.06) 46%, rgba(13,10,7,0.22) 100%)",
      }}/>
      {/* Keep bottom-right corner dark & clear for YouTube timestamp */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at 92% 96%, rgba(13,10,7,0.88) 0%, rgba(13,10,7,0.42) 34%, transparent 62%)",
      }}/>
    </div>
    {/* Bold red X over Ponzi's face, centered on nose bridge so both eyes stay clearly visible */}
    <svg style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}} viewBox="0 0 1280 720">
      <defs>
        <filter id="v1RedXShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000" floodOpacity="0.88"/>
        </filter>
      </defs>
      <g filter="url(#v1RedXShadow)" opacity={0.9}>
        <line x1={718} y1={134} x2={1064} y2={480} stroke={RED_POP} strokeWidth={26} strokeLinecap="round"/>
        <line x1={1064} y1={134} x2={718} y2={480} stroke={RED_POP} strokeWidth={26} strokeLinecap="round"/>
      </g>
    </svg>
    {/* Left side: red 1899 badge + huge yellow BEFORE / PONZI */}
    <div style={{position: "absolute", left: 56, top: 82, display: "flex", flexDirection: "column", alignItems: "flex-start"}}>
      <div style={{
        backgroundColor: RED_POP, color: "#fff", fontFamily: FONT_THUMB, fontWeight: 700,
        fontSize: 56, letterSpacing: 6, padding: "4px 26px", marginBottom: 18,
        boxShadow: "0 10px 26px rgba(0,0,0,0.75)",
      }}>
        1899
      </div>
      <div style={{
        fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 186, lineHeight: 0.9,
        color: YELLOW, letterSpacing: -1, textShadow: THUMB_SHADOW,
      }}>
        BEFORE
      </div>
      <div style={{
        fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 224, lineHeight: 0.9,
        color: YELLOW, letterSpacing: -2, textShadow: THUMB_SHADOW, marginTop: 10,
      }}>
        PONZI
      </div>
    </div>
  </AbsoluteFill>
);

/** EP01-V2 "10% A WEEK!": Darkened 1890s bank-run crowd full-bleed + huge "10% / A WEEK!" & red "1899" badge left. */
export const ThumbEp01V2: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0e0a07", overflow: "hidden"}}>
    {/* Full-bleed crowd scene zoomed tightly onto the people rushing the bank (no poster text) */}
    <Img
      src={staticFile("en-ep01/raw/extra/p0-bank-run-poster.jpg")}
      style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        objectFit: "cover", objectPosition: "32% 84%",
        transform: "scale(1.56)",
        filter: "contrast(1.26) saturate(1.08) brightness(0.92)",
      }}
    />
    {/* Directional dark gradient: deep dark behind left text, crowd bright & clear on right */}
    <AbsoluteFill style={{
      background: "linear-gradient(96deg, rgba(12,8,6,0.93) 0%, rgba(12,8,6,0.82) 38%, rgba(12,8,6,0.16) 66%, rgba(12,8,6,0.28) 100%)",
    }}/>
    {/* Darken bottom-right corner for YouTube duration badge */}
    <AbsoluteFill style={{
      background: "radial-gradient(ellipse at 94% 96%, rgba(12,8,6,0.90) 0%, rgba(12,8,6,0.42) 30%, transparent 56%)",
    }}/>
    {/* Left bold stack: red 1899 badge + giant 10% + A WEEK! */}
    <div style={{position: "absolute", left: 58, top: 72, display: "flex", flexDirection: "column", alignItems: "flex-start"}}>
      <div style={{
        backgroundColor: RED_POP, color: "#fff", fontFamily: FONT_THUMB, fontWeight: 700,
        fontSize: 56, letterSpacing: 6, padding: "4px 26px", marginBottom: 14,
        boxShadow: "0 10px 26px rgba(0,0,0,0.8)",
      }}>
        1899
      </div>
      <div style={{
        fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 278, lineHeight: 0.85,
        color: YELLOW, letterSpacing: -5, textShadow: THUMB_SHADOW,
      }}>
        10%
      </div>
      <div style={{display: "flex", alignItems: "baseline", marginTop: 12}}>
        <span style={{
          fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 162, lineHeight: 0.92,
          color: C.paper, letterSpacing: 1, textShadow: THUMB_SHADOW,
        }}>
          A WEEK
        </span>
        <span style={{
          fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 186, lineHeight: 0.9,
          color: RED_POP, textShadow: THUMB_SHADOW, display: "inline-block",
          transform: "rotate(5deg)", marginLeft: 8,
        }}>
          !
        </span>
      </div>
    </div>
  </AbsoluteFill>
);

/** EP01-V3 Combined: Small faded Ponzi top-left ("PONZI 1920") + red reverse-time arrow -> huge "1899" / "10% A WEEK". */
export const ThumbEp01V3: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0d0a07", overflow: "hidden"}}>
    {/* Subtle dark archival banknote texture & timeline grid */}
    <Img
      src={staticFile("en-ep01/raw/extra/p1-10dollar-1880-note.jpg")}
      style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        objectFit: "cover", objectPosition: "50% 18%",
        filter: "grayscale(1) contrast(1.25) brightness(0.18)", opacity: 0.32,
      }}
    />
    <AbsoluteFill style={{
      backgroundImage: "linear-gradient(rgba(239,230,210,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(239,230,210,0.05) 1px, transparent 1px)",
      backgroundSize: "48px 48px",
    }}/>
    <AbsoluteFill style={{
      background: "radial-gradient(ellipse at 74% 38%, rgba(229,57,43,0.18) 0%, rgba(13,10,7,0.45) 55%, rgba(13,10,7,0.92) 100%)",
    }}/>

    {/* Top-left: small faded Ponzi portrait + PONZI 1920 label */}
    <div style={{
      position: "absolute", left: 48, top: 44, width: 290,
      boxShadow: "0 18px 42px rgba(0,0,0,0.85)",
      border: "3px solid rgba(239,230,210,0.28)",
      backgroundColor: "#14100c",
    }}>
      <div style={{position: "relative", width: "100%", height: 256, overflow: "hidden"}}>
        <Img
          src={staticFile("en-ep01/raw/loc-bain-1915-ponzi.jpg")}
          style={{
            width: "100%", height: "100%", objectFit: "cover", objectPosition: "48% 19%",
            transform: "scale(1.22)",
            filter: "grayscale(1) contrast(1.24) brightness(0.76)", opacity: 0.82,
          }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(circle at 50% 45%, transparent 40%, rgba(13,10,7,0.58) 100%)",
        }}/>
      </div>
      <div style={{
        backgroundColor: "rgba(26,20,16,0.96)",
        borderTop: `4px solid ${RED_POP}`,
        padding: "7px 12px 9px 12px",
        textAlign: "center",
        fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 44, lineHeight: 1,
        letterSpacing: 3, color: "rgba(239,230,210,0.9)",
      }}>
        PONZI 1920
      </div>
    </div>

    {/* Bold red arrow sweeping back in time from PONZI 1920 to 1899 */}
    <svg style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}} viewBox="0 0 1280 720">
      <defs>
        <filter id="v3ArrowGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000" floodOpacity="0.9"/>
        </filter>
      </defs>
      <g filter="url(#v3ArrowGlow)">
        {/* Arched time-jump arrow pointing from 1920 portrait straight into 1899 */}
        <path
          d="M 358 228 Q 454 114 554 176"
          fill="none" stroke={RED_POP} strokeWidth={26} strokeLinecap="round"
        />
        <polygon points="592,198 520,216 556,138" fill={RED_POP}/>
      </g>
    </svg>

    {/* Top-right: huge 1899 */}
    <div style={{position: "absolute", left: 606, top: 42, display: "flex", flexDirection: "column", alignItems: "flex-start"}}>
      <div style={{
        fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 274, lineHeight: 0.86,
        color: C.paper, letterSpacing: -3, textShadow: THUMB_SHADOW,
      }}>
        1899
      </div>
      <div style={{
        width: 560, height: 12, backgroundColor: RED_POP, marginTop: 14,
        boxShadow: "0 6px 18px rgba(0,0,0,0.75)",
      }}/>
    </div>

    {/* Bottom-left/center: huge "10% A WEEK" (bottom-right kept completely clear for timestamp) */}
    <div style={{position: "absolute", left: 52, bottom: 58, display: "flex", alignItems: "baseline", gap: 26}}>
      <span style={{
        fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 224, lineHeight: 0.88,
        color: YELLOW, letterSpacing: -4, textShadow: THUMB_SHADOW,
      }}>
        10%
      </span>
      <span style={{
        fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 168, lineHeight: 0.9,
        color: C.paper, letterSpacing: 2, textShadow: THUMB_SHADOW,
      }}>
        A WEEK
      </span>
    </div>
  </AbsoluteFill>
);

// ================= T-EN31: EP02 CTR-focused thumbnails (V1–V2, keeping N1–N3 untouched) =================

/** EP02-V1 "0 SNAKES INSIDE!": Close-up B&W Clark Stanley portrait right + clean cropped Snake Oil label inset + giant yellow "0 SNAKES / INSIDE!" left. */
export const ThumbEp02V1: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0c0907", overflow: "hidden"}}>
    {/* Subtle dark archival USDA Notice of Judgment texture on left */}
    <Img
      src={staticFile("en-ep02/raw/notice/fda-nj-4944-p592.jpg")}
      style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        objectFit: "cover", objectPosition: "50% 25%",
        filter: "grayscale(1) contrast(1.3) brightness(0.16)", opacity: 0.36,
      }}
    />

    {/* Right half: high-contrast close-up Clark Stanley face + cowboy hat + lasso (cropped clean inside photo border, no white book margin) */}
    <div style={{position: "absolute", right: 0, top: 0, width: 790, height: 720, overflow: "hidden"}}>
      <svg width={0} height={0} style={{position: "absolute"}}>
        <defs>
          <filter id="stanleyCrisp">
            <feColorMatrix type="saturate" values="0"/>
            {/* Gently soften 1897 halftone dots while preserving eye & mustache detail */}
            <feGaussianBlur stdDeviation="0.55"/>
            <feComponentTransfer>
              <feFuncR type="gamma" amplitude="1.24" exponent="0.96" offset="-0.07"/>
              <feFuncG type="gamma" amplitude="1.24" exponent="0.96" offset="-0.07"/>
              <feFuncB type="gamma" amplitude="1.24" exponent="0.96" offset="-0.07"/>
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>
      <Img
        src={staticFile("en-ep02/raw/book/stanley-portrait.jpg")}
        style={{
          width: "100%", height: "100%", objectFit: "cover", objectPosition: "46% 24%",
          transform: "translate(52px, 118px) scale(2.60)",
          filter: "url(#stanleyCrisp) contrast(1.34) brightness(1.16)",
        }}
      />
      {/* Targeted face key-light boost so eyes, mustache & hat pop cleanly at 320x180 */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 36% 34% at 57% 32%, rgba(255,250,238,0.34) 0%, rgba(255,250,238,0.10) 54%, rgba(0,0,0,0.40) 100%)",
        mixBlendMode: "soft-light",
      }}/>
      {/* Seamless dark gradient blend into left text zone + crisp rim darkening */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(90deg, #0c0907 0%, rgba(12,9,7,0.92) 12%, rgba(12,9,7,0.34) 26%, rgba(12,9,7,0.02) 48%, rgba(12,9,7,0.28) 100%)",
      }}/>
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, rgba(12,9,7,0.52) 0%, transparent 12%)",
      }}/>
      {/* Keep bottom-right corner dark & completely clear for YouTube timestamp */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at 92% 96%, rgba(12,9,7,0.94) 0%, rgba(12,9,7,0.55) 34%, transparent 62%)",
      }}/>
    </div>

    {/* Clean cropped Snake Oil center label card tucked at bottom-left as product anchor */}
    <div style={{
      position: "absolute", left: 62, bottom: 42, width: 340, height: 196,
      padding: 8, backgroundColor: "#f3ead6",
      transform: "rotate(-3deg)",
      boxShadow: "0 20px 50px rgba(0,0,0,0.92), 0 0 0 2px rgba(22,18,13,0.85)",
    }}>
      <div style={{width: "100%", height: "100%", overflow: "hidden", position: "relative"}}>
        <Img
          src={staticFile("en-ep02/raw/objects/stanley-snake-oil-bottle-1905-cc0.jpg")}
          style={{
            width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 54%",
            transform: "translateY(14px) scale(1.96)",
            filter: "contrast(1.24) saturate(1.14)",
          }}
        />
      </div>
    </div>

    {/* Top-left giant 3-word headline: 0 SNAKES / INSIDE! (bottom-right 100% clear) */}
    <div style={{position: "absolute", left: 56, top: 52, display: "flex", flexDirection: "column", alignItems: "flex-start"}}>
      <div style={{display: "flex", alignItems: "baseline", gap: 16}}>
        <span style={{
          fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 220, lineHeight: 0.86,
          color: RED_POP, letterSpacing: -4, textShadow: THUMB_SHADOW,
        }}>
          0
        </span>
        <span style={{
          fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 160, lineHeight: 0.88,
          color: YELLOW, letterSpacing: -1, textShadow: THUMB_SHADOW,
        }}>
          SNAKES
        </span>
      </div>
      <div style={{display: "flex", alignItems: "baseline", marginTop: 10}}>
        <span style={{
          fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 156, lineHeight: 0.9,
          color: C.paper, letterSpacing: 2, textShadow: THUMB_SHADOW,
        }}>
          INSIDE
        </span>
        <span style={{
          fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 178, lineHeight: 0.88,
          color: RED_POP, textShadow: THUMB_SHADOW, display: "inline-block",
          transform: "rotate(5deg)", marginLeft: 8,
        }}>
          !
        </span>
      </div>
    </div>
  </AbsoluteFill>
);

/** EP02-V2 "FAKE / $20 FINE": Clean cropped Snake Oil label left (CLARK STANLEY'S + snakes + SNAKE OIL visible) + bold red FAKE stamp below + red 1916 badge & huge yellow $20 FINE right. */
export const ThumbEp02V2: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0e0a07", overflow: "hidden"}}>
    {/* Dark archival USDA Notice of Judgment No. 4944 background texture */}
    <Img
      src={staticFile("en-ep02/raw/notice/fda-nj-4944-p592.jpg")}
      style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        objectFit: "cover", objectPosition: "50% 18%",
        filter: "grayscale(1) contrast(1.32) brightness(0.2)", opacity: 0.52,
      }}
    />
    {/* Warm crimson glow on left, deep dark bottom-right for YouTube duration badge */}
    <AbsoluteFill style={{
      background: "radial-gradient(ellipse at 28% 50%, rgba(229,57,43,0.24) 0%, rgba(14,10,7,0.58) 54%, rgba(14,10,7,0.94) 100%)",
    }}/>
    <AbsoluteFill style={{
      background: "radial-gradient(ellipse at 92% 95%, rgba(14,10,7,0.96) 0%, rgba(14,10,7,0.65) 36%, transparent 62%)",
    }}/>

    {/* Left: floating archival Snake Oil label cropped cleanly to full center panel (CLARK STANLEY'S + portrait in snakes + SNAKE OIL) */}
    <div style={{
      position: "absolute", left: 58, top: 44, width: 472, height: 626,
      padding: 12, backgroundColor: "#f3ead6",
      transform: "rotate(-2.8deg)",
      boxShadow: "0 30px 72px rgba(0,0,0,0.92), 0 0 0 2px rgba(22,18,13,0.85)",
    }}>
      <div style={{width: "100%", height: "100%", overflow: "hidden", position: "relative"}}>
        <Img
          src={staticFile("en-ep02/raw/objects/stanley-snake-oil-bottle-1905-cc0.jpg")}
          style={{
            width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 0%",
            transform: "translateY(196px) scale(1.68)",
            filter: "contrast(1.24) saturate(1.12)",
          }}
        />
      </div>
      {/* Bold red rubber stamp "FAKE" slammed across the bottom LINIMENT zone so CLARK STANLEY'S + SNAKE OIL stay legible */}
      <div style={{
        position: "absolute", left: "50%", top: "86%",
        transform: "translate(-50%, -50%) rotate(-9deg)",
        border: `10px solid #fff`,
        outline: `6px solid ${RED_POP}`,
        backgroundColor: "rgba(229,57,43,0.96)",
        color: "#fff",
        fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 102, lineHeight: 0.94,
        letterSpacing: 10, padding: "8px 34px 12px 42px",
        boxShadow: "0 14px 36px rgba(0,0,0,0.78)",
        whiteSpace: "nowrap",
      }}>
        FAKE
      </div>
    </div>

    {/* Right (upper 68%): red 1916 badge + giant $20 + FINE with clean breathing room — bottom-right kept completely clear */}
    <div style={{position: "absolute", left: 616, top: 54, display: "flex", flexDirection: "column", alignItems: "flex-start"}}>
      <div style={{
        backgroundColor: RED_POP, color: "#fff", fontFamily: FONT_THUMB, fontWeight: 700,
        fontSize: 54, letterSpacing: 6, padding: "4px 26px", marginBottom: 30,
        boxShadow: "0 10px 26px rgba(0,0,0,0.8)",
      }}>
        1916
      </div>
      <div style={{
        fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 248, lineHeight: 0.86,
        color: YELLOW, letterSpacing: -6, textShadow: THUMB_SHADOW,
      }}>
        $20
      </div>
      <div style={{
        fontFamily: FONT_THUMB, fontWeight: 700, fontSize: 154, lineHeight: 0.92,
        color: C.paper, letterSpacing: 4, textShadow: THUMB_SHADOW, marginTop: 26,
      }}>
        FINE
      </div>
    </div>
  </AbsoluteFill>
);

// ================= T-EN35: New-style documentary thumbnails (cutout portrait + layered dark archival bg + stroked headline) =================

const NEW_THUMB_STROKE: React.CSSProperties = {
  fontFamily: FONT_THUMB,
  fontWeight: 700,
  textTransform: "uppercase",
  WebkitTextStroke: "16px #0b0806",
  paintOrder: "stroke fill",
  textShadow: "0 10px 24px rgba(0,0,0,0.96), 0 4px 10px rgba(0,0,0,0.98)",
};

const NEW_CUTOUT_RIM =
  "drop-shadow(-3px -1px 0px rgba(255,244,218,0.92)) " +
  "drop-shadow(-1px -3px 0px rgba(255,244,218,0.78)) " +
  "drop-shadow(-8px 0px 18px rgba(255,212,130,0.34)) " +
  "drop-shadow(-12px 10px 26px rgba(0,0,0,0.95))";

/** Shared layered dark-archival backdrop for T-EN35 thumbnails. */
const LayeredArchivalBg: React.FC<{
  imageSrc: string;
  objectPosition?: string;
  transform?: string;
  blurPx?: number;
  brightness?: number;
  opacity?: number;
  warmSpotX?: string;
  warmSpotY?: string;
}> = ({
  imageSrc,
  objectPosition = "50% 50%",
  transform = "scale(1.06)",
  blurPx = 2.2,
  brightness = 0.34,
  opacity = 0.72,
  warmSpotX = "55%",
  warmSpotY = "36%",
}) => (
  <>
    <Img
      src={staticFile(imageSrc)}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition,
        transform,
        filter: `sepia(0.55) contrast(1.28) brightness(${brightness}) blur(${blurPx}px)`,
        opacity,
      }}
    />
    {/* Warm archival sepia-amber depth glow behind mid-frame */}
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 56% 62% at ${warmSpotX} ${warmSpotY}, rgba(138, 62, 24, 0.32) 0%, rgba(16, 11, 8, 0.62) 58%, rgba(10, 8, 6, 0.94) 100%)`,
      }}
    />
    {/* Left dark text readability ramp */}
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(96deg, rgba(10,8,6,0.88) 0%, rgba(10,8,6,0.52) 44%, rgba(10,8,6,0.12) 74%, rgba(10,8,6,0.32) 100%)",
      }}
    />
  </>
);

/** Bottom-right dark protection for YouTube duration pill. */
const TimestampSafeCorner: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "radial-gradient(ellipse at 94% 96%, rgba(10,8,6,0.88) 0%, rgba(10,8,6,0.42) 26%, transparent 50%)",
      pointerEvents: "none",
    }}
  />
);

/** EP03-A1: Cutout Ponzi right + dark blurred 1920 Evening Public Ledger front page + red circle on real Ponzi arrest headline + "WHY PONZI / FELL" + red "19 DAYS" box. */
export const ThumbEp03A1: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0c0907", overflow: "hidden"}}>
    {/* Layer 1: Dark, subtly blurred real 1920 newspaper (Evening Public Ledger, Aug 12 1920, p.1) */}
    <LayeredArchivalBg
      imageSrc="en-ep01/raw/news/pa-evening-public-ledger-1920-08-12-p1-ponzi.jpg"
      objectPosition="18% 24%"
      transform="scale(1.18) rotate(-3deg)"
      blurPx={2.2}
      brightness={0.44}
      opacity={0.76}
      warmSpotX="46%"
      warmSpotY="28%"
    />

    {/* Layer 2: Focused archival clipping of Column 3 ("PONZI IS ARRESTED ON FRAUD CHARGE; GIVES HIMSELF UP") positioned cleanly above the headline, strictly cropped to column 3 */}
    <div
      style={{
        position: "absolute",
        left: 274,
        top: 34,
        width: 344,
        height: 252,
        overflow: "hidden",
        transform: "rotate(-3deg)",
        opacity: 0.66,
        maskImage: "radial-gradient(ellipse 68% 66% at 50% 48%, black 46%, transparent 95%)",
        WebkitMaskImage: "radial-gradient(ellipse 68% 66% at 50% 48%, black 46%, transparent 95%)",
      }}
    >
      <Img
        src={staticFile("en-ep01/raw/news/pa-evening-public-ledger-1920-08-12-p1-ponzi.jpg")}
        style={{
          width: "675%",
          height: "auto",
          transform: "translate(-22.2%, -9.0%)",
          filter: "sepia(0.50) contrast(1.42) brightness(0.92) blur(0.6px)",
        }}
      />
    </div>

    {/* Thick hand-drawn red circle cleanly framing all 3 lines of "PONZI IS ARRESTED / ON FRAUD CHARGE; / GIVES HIMSELF UP" */}
    <svg
      style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}}
      viewBox="0 0 1280 720"
    >
      <defs>
        <filter id="ep03A1RedGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000" floodOpacity="0.92" />
        </filter>
      </defs>
      <g transform="translate(446, 152) rotate(-3)" filter="url(#ep03A1RedGlow)">
        <ellipse
          cx={0}
          cy={0}
          rx={196}
          ry={124}
          fill="rgba(229,57,43,0.11)"
          stroke={RED_POP}
          strokeWidth={16}
          strokeLinecap="round"
        />
        <ellipse
          cx={6}
          cy={-4}
          rx={202}
          ry={118}
          fill="none"
          stroke={RED_POP}
          strokeWidth={8}
          strokeDasharray="680 999"
          strokeLinecap="round"
          opacity={0.86}
        />
      </g>
    </svg>

    {/* Layer 3: Cutout Charles Ponzi portrait flush right (~44% frame width) with crisp thin light rim */}
    <div
      style={{
        position: "absolute",
        right: -18,
        bottom: -14,
        width: 585,
        height: 705,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "flex-end",
      }}
    >
      <Img
        src={staticFile("brand/cutouts/ponzi-1915-cutout.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          objectPosition: "right bottom",
          filter: `${NEW_CUTOUT_RIM} contrast(1.16) brightness(1.03)`,
        }}
      />
    </div>

    <TimestampSafeCorner />

    {/* Layer 4: Left bold 2-line stroked headline: WHY PONZI (white) / FELL (yellow) + red 19 DAYS box beside text */}
    <div
      style={{
        position: "absolute",
        left: 52,
        bottom: 54,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          ...NEW_THUMB_STROKE,
          fontSize: 158,
          lineHeight: 0.92,
          color: "#ffffff",
          letterSpacing: -1,
        }}
      >
        WHY PONZI
      </div>
      <div style={{display: "flex", alignItems: "center", gap: 26, marginTop: 10}}>
        <div
          style={{
            ...NEW_THUMB_STROKE,
            fontSize: 214,
            lineHeight: 0.88,
            color: YELLOW,
            letterSpacing: -2,
          }}
        >
          FELL
        </div>
        <div
          style={{
            backgroundColor: RED_POP,
            color: "#ffffff",
            fontFamily: FONT_THUMB,
            fontWeight: 700,
            fontSize: 54,
            lineHeight: 1.0,
            letterSpacing: 3,
            padding: "14px 24px 16px 24px",
            border: "4px solid #0b0806",
            boxShadow: "0 12px 28px rgba(0,0,0,0.88)",
            transform: "rotate(-2deg)",
            whiteSpace: "nowrap",
          }}
        >
          19 DAYS
        </div>
      </div>
    </div>
  </AbsoluteFill>
);

/** EP03-A2: Cutout Ponzi right + dark blurred 1920 newspaper bg + "PAID / EVERYONE?" + bold curved red arrow pointing to Ponzi's face. */
export const ThumbEp03A2: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0c0907", overflow: "hidden"}}>
    {/* Layer 1: Dark blurred 1920 Evening Public Ledger front page (focused on Ponzi arrest columns, no unrelated portrait) */}
    <LayeredArchivalBg
      imageSrc="en-ep01/raw/news/pa-evening-public-ledger-1920-08-12-p1-ponzi.jpg"
      objectPosition="14% 26%"
      transform="scale(1.22) rotate(-2.5deg)"
      blurPx={2.0}
      brightness={0.52}
      opacity={0.82}
      warmSpotX="52%"
      warmSpotY="34%"
    />

    {/* Layer 2: Cutout Charles Ponzi portrait flush right (~44% frame width) with crisp thin light rim */}
    <div
      style={{
        position: "absolute",
        right: -18,
        bottom: -14,
        width: 585,
        height: 705,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "flex-end",
      }}
    >
      <Img
        src={staticFile("brand/cutouts/ponzi-1915-cutout.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          objectPosition: "right bottom",
          filter: `${NEW_CUTOUT_RIM} contrast(1.18) brightness(1.03)`,
        }}
      />
    </div>

    <TimestampSafeCorner />

    {/* Layer 3: Bold curved red arrow pointing from headline straight to Ponzi's face */}
    <svg
      style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}}
      viewBox="0 0 1280 720"
    >
      <defs>
        <filter id="ep03A2ArrowShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000" floodOpacity="0.95" />
        </filter>
      </defs>
      <g filter="url(#ep03A2ArrowShadow)">
        {/* Black outer stroke for arrow shaft */}
        <path
          d="M 488 262 Q 618 138 776 218"
          fill="none"
          stroke="#0b0806"
          strokeWidth={38}
          strokeLinecap="round"
        />
        <path
          d="M 488 262 Q 618 138 776 218"
          fill="none"
          stroke={RED_POP}
          strokeWidth={24}
          strokeLinecap="round"
        />
        {/* Bold arrowhead aimed at Ponzi's face */}
        <polygon
          points="830,242 742,258 780,168"
          fill={RED_POP}
          stroke="#0b0806"
          strokeWidth={7}
          strokeLinejoin="round"
        />
      </g>
    </svg>

    {/* Layer 4: Left bold 2-line stroked headline: PAID (white) / EVERYONE? (yellow — single colored word) */}
    <div
      style={{
        position: "absolute",
        left: 52,
        top: 192,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          ...NEW_THUMB_STROKE,
          fontSize: 215,
          lineHeight: 0.88,
          color: "#ffffff",
          letterSpacing: -2,
        }}
      >
        PAID
      </div>
      <div
        style={{
          ...NEW_THUMB_STROKE,
          fontSize: 162,
          lineHeight: 0.92,
          color: YELLOW,
          letterSpacing: -2,
          marginTop: 12,
        }}
      >
        EVERYONE?
      </div>
    </div>
  </AbsoluteFill>
);

/** EP02-W1: New-style remake for EP02 — Cutout Clark Stanley flush right + dark blurred USDA Notice bg + small "SNAKE OIL" label + "WHY / NO SNAKES?" (1 yellow word) + red arrow. */
export const ThumbEp02W1: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0c0907", overflow: "hidden"}}>
    {/* Layer 1: Dark blurred USDA Notice of Judgment No. 4944 background */}
    <LayeredArchivalBg
      imageSrc="en-ep02/raw/notice/fda-nj-4944-p592.jpg"
      objectPosition="48% 24%"
      transform="scale(1.16) rotate(-2deg)"
      blurPx={1.9}
      brightness={0.52}
      opacity={0.82}
      warmSpotX="52%"
      warmSpotY="44%"
    />

    {/* Layer 2: Cutout Clark Stanley (hat + face + chest + lasso) flush right (~42% frame width) with crisp thin light rim */}
    <div
      style={{
        position: "absolute",
        right: -24,
        bottom: -24,
        width: 550,
        height: 735,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "flex-end",
      }}
    >
      <Img
        src={staticFile("brand/cutouts/stanley-1897-cutout.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          objectPosition: "right bottom",
          filter: `${NEW_CUTOUT_RIM} contrast(1.18) brightness(1.06)`,
        }}
      />
    </div>

    <TimestampSafeCorner />

    {/* Layer 3: Small tilted "SNAKE OIL" bottle label anchor at bottom-left */}
    <div
      style={{
        position: "absolute",
        left: 60,
        bottom: 44,
        width: 320,
        height: 176,
        padding: 7,
        backgroundColor: "#f3ead6",
        transform: "rotate(-3.5deg)",
        border: "3px solid #0b0806",
        boxShadow: "0 20px 48px rgba(0,0,0,0.94)",
      }}
    >
      <div style={{width: "100%", height: "100%", overflow: "hidden", position: "relative"}}>
        <Img
          src={staticFile("en-ep02/raw/objects/stanley-snake-oil-bottle-1905-cc0.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 54%",
            transform: "translateY(14px) scale(1.98)",
            filter: "contrast(1.24) saturate(1.12)",
          }}
        />
      </div>
    </div>

    {/* Bold curved red arrow from the SNAKE OIL label pointing toward Clark Stanley */}
    <svg
      style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}}
      viewBox="0 0 1280 720"
    >
      <defs>
        <filter id="ep02W1ArrowShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000" floodOpacity="0.95" />
        </filter>
      </defs>
      <g filter="url(#ep02W1ArrowShadow)">
        <path
          d="M 412 586 Q 586 588 696 474"
          fill="none"
          stroke="#0b0806"
          strokeWidth={36}
          strokeLinecap="round"
        />
        <path
          d="M 412 586 Q 586 588 696 474"
          fill="none"
          stroke={RED_POP}
          strokeWidth={22}
          strokeLinecap="round"
        />
        <polygon
          points="734,432 646,456 710,516"
          fill={RED_POP}
          stroke="#0b0806"
          strokeWidth={7}
          strokeLinejoin="round"
        />
      </g>
    </svg>

    {/* Layer 4: Left bold 2-line stroked headline: WHY (white) / NO (white) SNAKES? (yellow — single colored word) */}
    <div
      style={{
        position: "absolute",
        left: 52,
        top: 66,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          ...NEW_THUMB_STROKE,
          fontSize: 184,
          lineHeight: 0.88,
          color: "#ffffff",
          letterSpacing: -1,
        }}
      >
        WHY
      </div>
      <div style={{display: "flex", alignItems: "baseline", gap: 20, marginTop: 12}}>
        <span
          style={{
            ...NEW_THUMB_STROKE,
            fontSize: 146,
            lineHeight: 0.9,
            color: "#ffffff",
            letterSpacing: -1,
          }}
        >
          NO
        </span>
        <span
          style={{
            ...NEW_THUMB_STROKE,
            fontSize: 146,
            lineHeight: 0.9,
            color: YELLOW,
            letterSpacing: -1,
          }}
        >
          SNAKES?
        </span>
      </div>
    </div>
  </AbsoluteFill>
);

/** EP01-W1: New-style remake for EP01 — Cutout Ponzi 1915 flush right + dark blurred 1896 crowd poster + red "1899" badge + "10% / A WEEK" (1 yellow word) + red arrow into 10%. */
export const ThumbEp01W1: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0c0907", overflow: "hidden"}}>
    {/* Layer 1: Dark, subtly blurred 1896 bank-run crowd poster */}
    <LayeredArchivalBg
      imageSrc="en-ep01/raw/extra/p0-bank-run-poster.jpg"
      objectPosition="36% 74%"
      transform="scale(1.44)"
      blurPx={1.8}
      brightness={0.76}
      opacity={0.86}
      warmSpotX="52%"
      warmSpotY="56%"
    />

    {/* Layer 2: Cutout Charles Ponzi 1915 portrait flush right (~44% frame width) with crisp thin light rim */}
    <div
      style={{
        position: "absolute",
        right: -18,
        bottom: -14,
        width: 585,
        height: 705,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "flex-end",
      }}
    >
      <Img
        src={staticFile("brand/cutouts/ponzi-1915-cutout.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          objectPosition: "right bottom",
          filter: `${NEW_CUTOUT_RIM} contrast(1.16) brightness(1.03)`,
        }}
      />
    </div>

    <TimestampSafeCorner />

    {/* Layer 3: Left red 1899 badge + giant stroked 10% (yellow) / A WEEK (white) */}
    <div
      style={{
        position: "absolute",
        left: 52,
        top: 66,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      }}
    >
      <div
        style={{
          backgroundColor: RED_POP,
          color: "#ffffff",
          fontFamily: FONT_THUMB,
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.0,
          letterSpacing: 5,
          padding: "10px 26px 12px 26px",
          border: "4px solid #0b0806",
          boxShadow: "0 12px 28px rgba(0,0,0,0.88)",
          marginBottom: 14,
        }}
      >
        1899
      </div>
      <div
        style={{
          ...NEW_THUMB_STROKE,
          fontSize: 256,
          lineHeight: 0.85,
          color: YELLOW,
          letterSpacing: -4,
        }}
      >
        10%
      </div>
      <div
        style={{
          ...NEW_THUMB_STROKE,
          fontSize: 168,
          lineHeight: 0.9,
          color: "#ffffff",
          letterSpacing: 0,
          marginTop: 14,
        }}
      >
        A WEEK
      </div>
    </div>

    {/* Layer 4: Bold curved red arrow sweeping cleanly toward "10%" */}
    <svg
      style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}}
      viewBox="0 0 1280 720"
    >
      <defs>
        <filter id="ep01W1ArrowShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000" floodOpacity="0.95" />
        </filter>
      </defs>
      <g filter="url(#ep01W1ArrowShadow)">
        <path
          d="M 734 176 Q 638 96 522 184"
          fill="none"
          stroke="#0b0806"
          strokeWidth={36}
          strokeLinecap="round"
        />
        <path
          d="M 734 176 Q 638 96 522 184"
          fill="none"
          stroke={RED_POP}
          strokeWidth={22}
          strokeLinecap="round"
        />
        <polygon
          points="476,214 562,212 516,134"
          fill={RED_POP}
          stroke="#0b0806"
          strokeWidth={7}
          strokeLinejoin="round"
        />
      </g>
    </svg>
  </AbsoluteFill>
);

// ================= T-EN43: EP03 Brinkley thumbnails (B1–B3, keeping all existing thumbnails untouched) =================

/** Shared cutout Brinkley portrait flush right (~43% frame width), bright clear face & glasses, thin warm light rim. */
const BrinkleyCutoutRight: React.FC<{right?: number; bottom?: number; width?: number; height?: number}> = ({
  right = -24,
  bottom = -18,
  width = 576,
  height = 736,
}) => (
  <div
    style={{
      position: "absolute",
      right,
      bottom,
      width,
      height,
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "flex-end",
    }}
  >
    <Img
      src={staticFile("brand/cutouts/brinkley-loc-bain-cutout.png")}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "contain",
        objectPosition: "right bottom",
        filter: `${NEW_CUTOUT_RIM} contrast(1.16) brightness(1.08)`,
      }}
    />
  </div>
);

/** Static archival write-in ballot strip ("J. R. Brinkley" + [X]) matching WriteIn.tsx pen-stroke handwriting. */
const BrinkleyWriteInStrip: React.FC = () => {
  type Pt = [number, number];
  const glyphs: Record<string, {w: number; strokes: Pt[][]}> = {
    J: {w: 50, strokes: [[[18, -64], [32, -66], [44, -65]], [[35, -65], [31, -40], [27, -14], [22, 6], [13, 14], [4, 10], [2, 1]]]},
    R: {w: 56, strokes: [[[12, -64], [9, -34], [6, -1]], [[12, -63], [28, -65], [40, -59], [42, -48], [34, -38], [16, -34], [10, -34]], [[22, -34], [32, -20], [42, -5], [49, 0]]]},
    B: {w: 56, strokes: [[[13, -64], [10, -32], [7, -1]], [[13, -63], [30, -65], [41, -58], [41, -47], [30, -37], [13, -34], [33, -33], [45, -24], [45, -10], [34, -1], [15, 0], [7, -1]]]},
    r: {w: 32, strokes: [[[8, -32], [6, -16], [5, -1], [8, -19], [14, -30], [23, -33], [29, -29]]]},
    i: {w: 22, strokes: [[[12, -32], [10, -14], [10, -2], [15, -1]], [[14, -46], [15, -44]]]},
    n: {w: 44, strokes: [[[8, -32], [6, -15], [5, -1], [9, -21], [17, -31], [27, -32], [33, -24], [33, -8], [36, -1], [41, -2]]]},
    k: {w: 42, strokes: [[[13, -66], [9, -34], [6, -1]], [[34, -34], [21, -23], [11, -16], [22, -11], [32, -2], [38, -1]]]},
    l: {w: 24, strokes: [[[6, -18], [13, -44], [17, -64], [13, -66], [10, -48], [8, -18], [9, -2], [16, 0], [21, -3]]]},
    e: {w: 38, strokes: [[[8, -16], [22, -18], [32, -23], [30, -31], [21, -34], [11, -29], [6, -17], [9, -5], [19, 0], [32, -3]]]},
    y: {w: 44, strokes: [[[8, -32], [7, -14], [12, -2], [21, -2], [29, -14], [34, -31], [30, -4], [24, 15], [14, 24], [4, 21], [5, 11], [17, 4], [36, -3]]]},
    ".": {w: 18, strokes: [[[7, -5], [9, -2], [7, -1], [6, -4]]]},
    " ": {w: 20, strokes: []},
    X: {w: 48, strokes: [[[6, -44], [22, -23], [40, -2]], [[41, -45], [23, -23], [5, -1]]]},
  };
  const toPath = (pts: Pt[]) => {
    if (pts.length === 2) return `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)} L ${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)}`;
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      d += ` Q ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}, ${mx.toFixed(1)} ${my.toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    return `${d} L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
  };
  const buildStrokes = (text: string, ox: number, oy: number, sc: number) => {
    const out: string[] = [];
    let cx = ox;
    for (let ci = 0; ci < text.length; ci++) {
      const g = glyphs[text[ci]] ?? glyphs[" "];
      for (const raw of g.strokes) {
        out.push(toPath(raw.map(([px, py]) => [cx + px * sc, oy + py * sc])));
      }
      cx += g.w * sc;
    }
    return out;
  };
  const nameStrokes = buildStrokes("J. R. Brinkley", 30, 142, 0.88);
  const xStrokes = buildStrokes("X", 472, 136, 0.92);

  return (
    <div
      style={{
        position: "absolute",
        left: 48,
        bottom: 48,
        width: 562,
        height: 192,
        transform: "rotate(-2.4deg)",
        boxShadow: "0 22px 52px rgba(0,0,0,0.95)",
      }}
    >
      <svg width={562} height={192} viewBox="0 0 562 192">
        <rect x={0} y={0} width={562} height={192} rx={4} fill="#efe5ce" stroke="#0b0806" strokeWidth={5} />
        <rect x={10} y={10} width={542} height={172} fill="none" stroke={C.ink} strokeWidth={2.5} />
        <text x={28} y={44} fontFamily={FONT_SUB} fontWeight={700} fontSize={22} letterSpacing={3} fill={C.ink}>
          FOR GOVERNOR — WRITE-IN
        </text>
        <line x1={24} y1={56} x2={538} y2={56} stroke={C.ink} strokeWidth={2} />
        {/* Write-in rule & square ballot box */}
        <line x1={26} y1={148} x2={446} y2={148} stroke={C.ink} strokeWidth={3} />
        <rect x={462} y={76} width={66} height={66} fill="none" stroke={C.ink} strokeWidth={3.5} />
        {/* Handwritten graphite strokes ("J. R. Brinkley" + X) */}
        {nameStrokes.map((d, i) => (
          <path key={`n${i}`} d={d} fill="none" stroke="#1b1713" strokeWidth={5.8} strokeLinecap="round" strokeLinejoin="round" />
        ))}
        {xStrokes.map((d, i) => (
          <path key={`x${i}`} d={d} fill="none" stroke={RED_POP} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </svg>
    </div>
  );
};

/** EP03-B1: Cutout Brinkley right + dark blurred 1920 ballot bg + "NOT ON / THE BALLOT" (yellow: NOT) + handwritten write-in strip "J. R. Brinkley" + bold curved red arrow. */
export const ThumbEp03B1: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0c0907", overflow: "hidden"}}>
    {/* Layer 1: Dark blurred real 1920 election ballot background */}
    <LayeredArchivalBg
      imageSrc="en-ep03-brinkley/raw/context/ballot-1920-dpla.jpg"
      objectPosition="50% 24%"
      transform="scale(1.16) rotate(-2.5deg)"
      blurPx={2.0}
      brightness={0.44}
      opacity={0.78}
      warmSpotX="58%"
      warmSpotY="42%"
    />

    {/* Layer 2: Cutout Dr. John R. Brinkley portrait flush right (~43% frame width) */}
    <BrinkleyCutoutRight />

    <TimestampSafeCorner />

    {/* Layer 3: Bottom-left archival write-in ballot strip "J. R. Brinkley" [X] */}
    <BrinkleyWriteInStrip />

    {/* Layer 4: Bold curved red arrow from write-in ballot strip pointing straight up-right to Brinkley */}
    <svg
      style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}}
      viewBox="0 0 1280 720"
    >
      <defs>
        <filter id="ep03B1ArrowShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000" floodOpacity="0.95" />
        </filter>
      </defs>
      <g filter="url(#ep03B1ArrowShadow)">
        <path
          d="M 612 548 Q 694 528 738 434"
          fill="none"
          stroke="#0b0806"
          strokeWidth={36}
          strokeLinecap="round"
        />
        <path
          d="M 612 548 Q 694 528 738 434"
          fill="none"
          stroke={RED_POP}
          strokeWidth={22}
          strokeLinecap="round"
        />
        <polygon
          points="758,386 686,436 768,470"
          fill={RED_POP}
          stroke="#0b0806"
          strokeWidth={7}
          strokeLinejoin="round"
        />
      </g>
    </svg>

    {/* Layer 5: Top-left bold 2-line stroked headline: NOT (yellow) ON (white) / THE BALLOT (white) */}
    <div
      style={{
        position: "absolute",
        left: 48,
        top: 44,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      }}
    >
      <div style={{display: "flex", alignItems: "baseline", gap: 22}}>
        <span
          style={{
            ...NEW_THUMB_STROKE,
            fontSize: 186,
            lineHeight: 0.88,
            color: YELLOW,
            letterSpacing: -2,
          }}
        >
          NOT
        </span>
        <span
          style={{
            ...NEW_THUMB_STROKE,
            fontSize: 186,
            lineHeight: 0.88,
            color: "#ffffff",
            letterSpacing: -2,
          }}
        >
          ON
        </span>
      </div>
      <div
        style={{
          ...NEW_THUMB_STROKE,
          fontSize: 148,
          lineHeight: 0.92,
          color: "#ffffff",
          letterSpacing: -1,
          marginTop: 12,
        }}
      >
        THE BALLOT
      </div>
    </div>
  </AbsoluteFill>
);

/** EP03-B2: Cutout Brinkley right + real 1922 cutout horned goat left + dark blurred 1925 Kansas map bg + "WHY / HIM?" (yellow: HIM?) + bold curved red arrow from goat to Brinkley. */
export const ThumbEp03B2: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0c0907", overflow: "hidden"}}>
    {/* Layer 1: Dark blurred 1925 State of Kansas GLO map background */}
    <LayeredArchivalBg
      imageSrc="en-ep03-brinkley/raw/maps/kansas-state-glo-1925-nara.jpg"
      objectPosition="52% 46%"
      transform="scale(1.14) rotate(-1.5deg)"
      blurPx={1.6}
      brightness={0.60}
      opacity={0.86}
      warmSpotX="52%"
      warmSpotY="54%"
    />

    {/* Layer 2: Cutout Dr. John R. Brinkley portrait flush right (~43% frame width) */}
    <BrinkleyCutoutRight right={-26} bottom={-18} width={572} height={734} />

    {/* Layer 3: Cutout real 1922 Harris & Ewing white horned goat bottom-left, facing right toward Brinkley */}
    <div
      style={{
        position: "absolute",
        left: 14,
        bottom: -34,
        width: 552,
        height: 472,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "flex-start",
      }}
    >
      <Img
        src={staticFile("brand/cutouts/goat-1922-cutout.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          objectPosition: "left bottom",
          transform: "scaleX(-1)",
          filter:
            "drop-shadow(2px -2px 0px rgba(255,244,218,0.88)) " +
            "drop-shadow(0px 10px 26px rgba(0,0,0,0.96)) " +
            "contrast(1.22) brightness(1.06)",
        }}
      />
    </div>

    <TimestampSafeCorner />

    {/* Layer 4: Bold curved red arrow sweeping cleanly from in front of the horned goat toward Brinkley */}
    <svg
      style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}}
      viewBox="0 0 1280 720"
    >
      <defs>
        <filter id="ep03B2ArrowShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000" floodOpacity="0.96" />
        </filter>
      </defs>
      <g filter="url(#ep03B2ArrowShadow)">
        <path
          d="M 578 446 Q 654 484 726 382"
          fill="none"
          stroke="#0b0806"
          strokeWidth={36}
          strokeLinecap="round"
        />
        <path
          d="M 578 446 Q 654 484 726 382"
          fill="none"
          stroke={RED_POP}
          strokeWidth={22}
          strokeLinecap="round"
        />
        <polygon
          points="758,334 676,370 748,424"
          fill={RED_POP}
          stroke="#0b0806"
          strokeWidth={7}
          strokeLinejoin="round"
        />
      </g>
    </svg>

    {/* Layer 5: Top-left bold headline: WHY (white) HIM? (yellow) */}
    <div
      style={{
        position: "absolute",
        left: 48,
        top: 38,
        display: "flex",
        alignItems: "baseline",
        gap: 24,
      }}
    >
      <span
        style={{
          ...NEW_THUMB_STROKE,
          fontSize: 196,
          lineHeight: 0.88,
          color: "#ffffff",
          letterSpacing: -2,
        }}
      >
        WHY
      </span>
      <span
        style={{
          ...NEW_THUMB_STROKE,
          fontSize: 196,
          lineHeight: 0.88,
          color: YELLOW,
          letterSpacing: -2,
        }}
      >
        HIM?
      </span>
    </div>
  </AbsoluteFill>
);

/** EP03-B4/B5: B2 layout, headline readable without the title (anh Tuấn: WHY HIM? khó hiểu). */
export const ThumbEp03B4: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0c0907", overflow: "hidden"}}>
    {/* Layer 1: Dark blurred 1925 State of Kansas GLO map background */}
    <LayeredArchivalBg
      imageSrc="en-ep03-brinkley/raw/maps/kansas-state-glo-1925-nara.jpg"
      objectPosition="52% 46%"
      transform="scale(1.14) rotate(-1.5deg)"
      blurPx={1.6}
      brightness={0.60}
      opacity={0.86}
      warmSpotX="52%"
      warmSpotY="54%"
    />

    {/* Layer 2: Cutout Dr. John R. Brinkley portrait flush right (~43% frame width) */}
    <BrinkleyCutoutRight right={-26} bottom={-18} width={572} height={734} />

    {/* Layer 3: Cutout real 1922 Harris & Ewing white horned goat bottom-left, facing right toward Brinkley */}
    <div
      style={{
        position: "absolute",
        left: 60,
        bottom: -34,
        width: 470,
        height: 400,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "flex-start",
      }}
    >
      <Img
        src={staticFile("brand/cutouts/goat-1922-cutout.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          objectPosition: "left bottom",
          transform: "scaleX(-1)",
          filter:
            "drop-shadow(2px -2px 0px rgba(255,244,218,0.88)) " +
            "drop-shadow(0px 10px 26px rgba(0,0,0,0.96)) " +
            "contrast(1.22) brightness(1.06)",
        }}
      />
    </div>

    <TimestampSafeCorner />

    {/* Layer 4: Bold curved red arrow sweeping cleanly from in front of the horned goat toward Brinkley */}
    <svg
      style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}}
      viewBox="0 0 1280 720"
    >
      <defs>
        <filter id="ThumbEp03B4Arrow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000" floodOpacity="0.96" />
        </filter>
      </defs>
      <g filter="url(#ThumbEp03B4Arrow)">
        <path
          d="M 552 520 Q 640 556 716 462"
          fill="none"
          stroke="#0b0806"
          strokeWidth={36}
          strokeLinecap="round"
        />
        <path
          d="M 552 520 Q 640 556 716 462"
          fill="none"
          stroke={RED_POP}
          strokeWidth={22}
          strokeLinecap="round"
        />
        <polygon
          points="750,412 668,448 740,502"
          fill={RED_POP}
          stroke="#0b0806"
          strokeWidth={7}
          strokeLinejoin="round"
        />
      </g>
    </svg>

    {/* Layer 5: two-line headline that tells the story on its own */}
    <div style={{position: "absolute", left: 40, top: 22}}>
      <div style={{...NEW_THUMB_STROKE, fontSize: 142, lineHeight: 1.06, color: "#ffffff", letterSpacing: -2, whiteSpace: "nowrap"}}>GOAT DOCTOR</div>
      <div style={{...NEW_THUMB_STROKE, fontSize: 142, lineHeight: 1.06, color: YELLOW, letterSpacing: -2, whiteSpace: "nowrap"}}>GOVERNOR?</div>
    </div>
  </AbsoluteFill>
);

export const ThumbEp03B5: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0c0907", overflow: "hidden"}}>
    {/* Layer 1: Dark blurred 1925 State of Kansas GLO map background */}
    <LayeredArchivalBg
      imageSrc="en-ep03-brinkley/raw/maps/kansas-state-glo-1925-nara.jpg"
      objectPosition="52% 46%"
      transform="scale(1.14) rotate(-1.5deg)"
      blurPx={1.6}
      brightness={0.60}
      opacity={0.86}
      warmSpotX="52%"
      warmSpotY="54%"
    />

    {/* Layer 2: Cutout Dr. John R. Brinkley portrait flush right (~43% frame width) */}
    <BrinkleyCutoutRight right={-26} bottom={-18} width={572} height={734} />

    {/* Layer 3: Cutout real 1922 Harris & Ewing white horned goat bottom-left, facing right toward Brinkley */}
    <div
      style={{
        position: "absolute",
        left: 60,
        bottom: -34,
        width: 470,
        height: 400,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "flex-start",
      }}
    >
      <Img
        src={staticFile("brand/cutouts/goat-1922-cutout.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          objectPosition: "left bottom",
          transform: "scaleX(-1)",
          filter:
            "drop-shadow(2px -2px 0px rgba(255,244,218,0.88)) " +
            "drop-shadow(0px 10px 26px rgba(0,0,0,0.96)) " +
            "contrast(1.22) brightness(1.06)",
        }}
      />
    </div>

    <TimestampSafeCorner />

    {/* Layer 4: Bold curved red arrow sweeping cleanly from in front of the horned goat toward Brinkley */}
    <svg
      style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}}
      viewBox="0 0 1280 720"
    >
      <defs>
        <filter id="ThumbEp03B5Arrow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000" floodOpacity="0.96" />
        </filter>
      </defs>
      <g filter="url(#ThumbEp03B5Arrow)">
        <path
          d="M 552 520 Q 640 556 716 462"
          fill="none"
          stroke="#0b0806"
          strokeWidth={36}
          strokeLinecap="round"
        />
        <path
          d="M 552 520 Q 640 556 716 462"
          fill="none"
          stroke={RED_POP}
          strokeWidth={22}
          strokeLinecap="round"
        />
        <polygon
          points="750,412 668,448 740,502"
          fill={RED_POP}
          stroke="#0b0806"
          strokeWidth={7}
          strokeLinejoin="round"
        />
      </g>
    </svg>

    {/* Layer 5: two-line headline that tells the story on its own */}
    <div style={{position: "absolute", left: 40, top: 22}}>
      <div style={{...NEW_THUMB_STROKE, fontSize: 142, lineHeight: 1.06, color: "#ffffff", letterSpacing: -2, whiteSpace: "nowrap"}}>GOAT DOCTOR</div>
      <div style={{...NEW_THUMB_STROKE, fontSize: 142, lineHeight: 1.06, color: YELLOW, letterSpacing: -2, whiteSpace: "nowrap"}}>ALMOST WON!</div>
    </div>
  </AbsoluteFill>
);

/** EP03-B3: Cutout Brinkley right + cutout 1925 vintage carbon radio microphone left + dark blurred 1911 US map bg + glowing red radio wave rings + "THEY TRUSTED / HIM" (yellow: TRUSTED). */
export const ThumbEp03B3: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#0c0907", overflow: "hidden"}}>
    {/* Layer 1: Dark blurred 1911 US map centered on Midwest/Kansas */}
    <LayeredArchivalBg
      imageSrc="en-ep03-brinkley/raw/maps/us-map-eb1911.jpg"
      objectPosition="48% 48%"
      transform="scale(1.22) rotate(-1.5deg)"
      blurPx={1.6}
      brightness={0.56}
      opacity={0.84}
      warmSpotX="44%"
      warmSpotY="60%"
    />

    {/* Layer 2: Bold concentric red radio wave rings radiating from the 1925 carbon microphone head (center ~ 478, 456) */}
    <svg
      style={{position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none"}}
      viewBox="0 0 1280 720"
    >
      <defs>
        <radialGradient id="ep03B3WaveGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={RED_POP} stopOpacity="0.48" />
          <stop offset="55%" stopColor={RED_POP} stopOpacity="0.18" />
          <stop offset="100%" stopColor={RED_POP} stopOpacity="0" />
        </radialGradient>
        <filter id="ep03B3RingShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.92" />
        </filter>
      </defs>
      {/* Warm red broadcast glow centered on mic head */}
      <circle cx={496} cy={452} r={355} fill="url(#ep03B3WaveGlow)" />
      <g filter="url(#ep03B3RingShadow)">
        {[128, 208, 290, 376].map((r, idx) => (
          <React.Fragment key={r}>
            {/* Dark outer contour so rings punch crisply at 120px */}
            <circle
              cx={496}
              cy={452}
              r={r}
              fill="none"
              stroke="#0b0806"
              strokeWidth={idx < 2 ? 22 : 18}
              opacity={0.78 - idx * 0.14}
            />
            <circle
              cx={496}
              cy={452}
              r={r}
              fill="none"
              stroke={RED_POP}
              strokeWidth={idx < 2 ? 12 : 9}
              opacity={0.96 - idx * 0.14}
            />
          </React.Fragment>
        ))}
      </g>
    </svg>

    {/* Layer 3: Cutout 1925 Bain carbon radio microphone tucked cleanly in open center-left cavity next to "HIM" */}
    <div
      style={{
        position: "absolute",
        left: 368,
        top: 324,
        width: 256,
        height: 465,
        overflow: "hidden",
      }}
    >
      <Img
        src={staticFile("brand/cutouts/radio-mic-1925-cutout.png")}
        style={{
          width: "100%",
          height: "auto",
          objectFit: "contain",
          objectPosition: "top center",
          filter:
            "drop-shadow(2px -2px 0px rgba(255,244,218,0.86)) " +
            "drop-shadow(-2px 0px 0px rgba(255,244,218,0.68)) " +
            "drop-shadow(0px 12px 26px rgba(0,0,0,0.96)) " +
            "contrast(1.26) brightness(1.14)",
        }}
      />
    </div>

    {/* Layer 4: Cutout Dr. John R. Brinkley portrait flush right (~43% frame width) */}
    <BrinkleyCutoutRight />

    <TimestampSafeCorner />

    {/* Layer 5: Top-left bold 2-line stroked headline: THEY (white) TRUSTED (yellow) / HIM (white) */}
    <div
      style={{
        position: "absolute",
        left: 48,
        top: 40,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      }}
    >
      <div style={{display: "flex", alignItems: "baseline", gap: 18}}>
        <span
          style={{
            ...NEW_THUMB_STROKE,
            fontSize: 126,
            lineHeight: 0.9,
            color: "#ffffff",
            letterSpacing: -1,
          }}
        >
          THEY
        </span>
        <span
          style={{
            ...NEW_THUMB_STROKE,
            fontSize: 136,
            lineHeight: 0.9,
            color: YELLOW,
            letterSpacing: -2,
          }}
        >
          TRUSTED
        </span>
      </div>
      <div
        style={{
          ...NEW_THUMB_STROKE,
          fontSize: 192,
          lineHeight: 0.88,
          color: "#ffffff",
          letterSpacing: -2,
          marginTop: 8,
        }}
      >
        HIM
      </div>
    </div>
  </AbsoluteFill>
);
