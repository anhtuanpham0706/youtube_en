import React from "react";
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from "remotion";
import timing from "../../public/en02/vo/timing.json";
import {makeWordClock, type Line as WLine} from "../en-fx/episode";

// EN02 pilot (Kokoro) — "The Florida Land Boom Ran on Paper". 1920x1080 @30fps.
const FPS = 30;
const INK = "#16120d";
const PAPER = "#efe6d2";
const RED = "#c23b2e";
const SERIF = "Georgia, 'Times New Roman', serif";
const END_CARD = 5;

type Line = {id: string; text: string; start: number; dur: number};
const LINES = (timing as {lines: Line[]}).lines;
const L = (id: string) => LINES.find((l) => l.id === id)!;
const at = (id: string) => L(id).start;
const wordAt = makeWordClock(LINES as WLine[]);
/** seconds from the start of line `scene` until `word` (in line `id`) is spoken */
const rel = (scene: string, id: string, word: string, nth = 0) => wordAt(id, word, nth) - at(scene);
const endOf = (id: string) => L(id).start + L(id).dur;
const TOTAL = (timing as {total: number}).total;
export const EN02_DURATION = Math.ceil((TOTAL + 0.8 + END_CARD) * FPS);
const raw = (f: string) => staticFile(`en02/raw/${f}`);
const ease = Easing.bezier(0.33, 0, 0.2, 1);

// ---------- building blocks ----------
type KBProps = {src: string; from: [number, number, number]; to: [number, number, number]; dur: number; filter?: string};
// Ken Burns: [focusX, focusY, scale] -> [focusX, focusY, scale]
const KB: React.FC<KBProps> = ({src, from, to, dur, filter}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur * FPS], [0, 1], {extrapolateRight: "clamp", easing: ease});
  const x = from[0] + (to[0] - from[0]) * t, y = from[1] + (to[1] - from[1]) * t, s = from[2] + (to[2] - from[2]) * t;
  return (
    <AbsoluteFill style={{overflow: "hidden", backgroundColor: INK}}>
      <Img src={src} style={{width: "100%", height: "100%", objectFit: "cover", transform: `scale(${s})`,
        transformOrigin: `${x * 100}% ${y * 100}%`, filter}}/>
    </AbsoluteFill>
  );
};

// A print laid on the desk (for portrait or small originals): no upscaling past ~2x.
const Print: React.FC<{src: string; h: number; dur: number; tilt?: number; drift?: number}> = ({src, h, dur, tilt = -1.2, drift = 0.06}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur * FPS], [0, 1], {extrapolateRight: "clamp", easing: ease});
  return (
    <AbsoluteFill style={{backgroundColor: "#2a231a", alignItems: "center", justifyContent: "center"}}>
      <Desk/>
      <div style={{transform: `scale(${1 + drift * t}) rotate(${tilt + 1.2 * t}deg)`, padding: 18, backgroundColor: "#f4ecd9",
        boxShadow: "0 30px 60px rgba(0,0,0,.55)"}}>
        <Img src={src} style={{height: h, display: "block"}}/>
      </div>
    </AbsoluteFill>
  );
};

const Desk: React.FC = () => (
  <AbsoluteFill style={{background: "radial-gradient(ellipse at 50% 40%, #3b3125 0%, #1d1812 75%)"}}/>
);

const Vignette: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: "none", background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,.55) 100%)"}}/>
);

const SourceTag: React.FC<{text: string}> = ({text}) => (
  <div style={{position: "absolute", top: 32, left: 40, fontFamily: SERIF, fontSize: 24, color: PAPER,
    letterSpacing: 0.5, backgroundColor: "rgba(12,10,7,.7)", padding: "6px 14px", borderRadius: 4}}>{text}</div>
);

const FadeIn: React.FC<{children: React.ReactNode; frames?: number}> = ({children, frames = 8}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{opacity: interpolate(f, [0, frames], [0, 1], {extrapolateRight: "clamp"})}}>{children}</AbsoluteFill>;
};

export const Push: React.FC<{children: React.ReactNode; dur: number; to?: number; origin?: string}> = ({children, dur, to = 1.08, origin = "50% 50%"}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, dur * FPS], [1, to], {extrapolateRight: "clamp"});
  return <AbsoluteFill style={{transform: `scale(${k})`, transformOrigin: origin}}>{children}</AbsoluteFill>;
};
const appear = (f: number, t: number) => interpolate(f, [t * FPS, t * FPS + 10], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});

// ---------- self-made graphics ----------
export const TitleCard: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 18], [0, 1], {extrapolateRight: "clamp"});
  const line = interpolate(f, [14, 44], [0, 1], {extrapolateRight: "clamp", easing: ease});
  return (
    <AbsoluteFill style={{backgroundColor: PAPER, alignItems: "center", justifyContent: "center", fontFamily: SERIF, color: INK}}>
      <div style={{fontSize: 30, letterSpacing: 10, opacity: a * 0.7}}>SOLD TO THE CROWD</div>
      <div style={{fontSize: 104, fontWeight: 700, marginTop: 26, opacity: a, textAlign: "center", lineHeight: 1.05}}>
        The Florida Land Boom<br/>Ran on <span style={{color: RED}}>Paper</span>
      </div>
      <div style={{width: 760 * line, height: 5, backgroundColor: RED, marginTop: 34}}/>
      <div style={{fontSize: 30, marginTop: 24, opacity: a * 0.75}}>Miami, 1925–1926</div>
    </AbsoluteFill>
  );
};

const Doc: React.FC<{label: string; x: number; y: number; appear: number; stamp?: string; scale?: number}> = ({label, x, y, appear, stamp, scale = 1}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - appear, fps, config: {damping: 14}});
  return (
    <div style={{position: "absolute", left: x, top: y, width: 300 * scale, height: 380 * scale, backgroundColor: "#f6efdc",
      border: "2px solid #8a7a5c", boxShadow: "0 18px 40px rgba(0,0,0,.45)", transform: `scale(${s}) rotate(${(1 - s) * -8}deg)`,
      fontFamily: SERIF, color: INK, padding: 26 * scale, boxSizing: "border-box"}}>
      <div style={{fontSize: 40 * scale, fontWeight: 700, letterSpacing: 4}}>BINDER</div>
      <div style={{height: 3, backgroundColor: INK, margin: `${10 * scale}px 0 ${18 * scale}px`}}/>
      {[0.9, 0.7, 0.8, 0.55, 0.75].map((w, i) => (
        <div key={i} style={{height: 8 * scale, width: `${w * 100}%`, backgroundColor: "#b9ab8d", marginBottom: 18 * scale}}/>
      ))}
      <div style={{fontSize: 24 * scale, marginTop: 6, fontStyle: "italic"}}>{label}</div>
      {stamp ? (
        <div style={{position: "absolute", right: 18 * scale, bottom: 60 * scale, border: `4px solid ${RED}`, color: RED, fontSize: 30 * scale,
          fontWeight: 700, padding: "4px 12px", transform: "rotate(-12deg)",
          opacity: interpolate(f, [appear + 14, appear + 20], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}}>{stamp}</div>
      ) : null}
    </div>
  );
};

// S04–S06: what a binder was, then the chain of resales.
export const BinderDiagram: React.FC = () => {
  const f = useCurrentFrame();
  const s05 = (at("S05") - at("S04")) * FPS;
  const s06 = (at("S06") - at("S04")) * FPS;
  const chain = f >= s06 - 6;
  const facts = ["small deposit", "holds one lot ~30 days", "first real payment due later"];
  const factAt = [rel("S04", "S05", "small"), rel("S04", "S05", "month"), rel("S04", "S05", "payment")].map((x) => x * FPS - 4);
  const holderAt = [s06 - 6, rel("S04", "S06", "sold") * FPS, rel("S04", "S06", "sold", 1) * FPS, rel("S04", "S06", "again", 0) * FPS + 8];
  return (
    <AbsoluteFill style={{backgroundColor: "#2a231a", fontFamily: SERIF, color: PAPER}}>
      <Desk/>
      {!chain ? (
        <>
          <Doc label="" x={300} y={300} appear={0} scale={1.35}/>
          {facts.map((t, i) => {
            const st = factAt[i] ?? s05;
            const o = interpolate(f, [st, st + 10], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
            return (
              <div key={t} style={{position: "absolute", left: 860, top: 360 + i * 130, fontSize: 56, opacity: o,
                transform: `translateX(${(1 - o) * 30}px)`}}>
                <span style={{color: RED}}>— </span>{t}
              </div>
            );
          })}
        </>
      ) : (
        <>
          {[0, 1, 2, 3].map((i) => {
            const ap = holderAt[i];
            const ao = interpolate(f, [ap + 6, ap + 18], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
            return (
              <React.Fragment key={i}>
                <Doc label={`holder no. ${i + 1}`} x={110 + i * 450} y={330} appear={ap} stamp={i > 0 ? "RESOLD" : undefined} scale={0.85}/>
                {i < 3 ? <div style={{position: "absolute", left: 385 + i * 450, top: 470, fontSize: 90, color: RED, opacity: ao}}>→</div> : null}
              </React.Fragment>
            );
          })}
          <div style={{position: "absolute", top: 150, width: "100%", textAlign: "center", fontSize: 54}}>One lot. Many owners. Nobody moves in.</div>
        </>
      )}
      <div style={{position: "absolute", bottom: 175, right: 60, fontSize: 22, opacity: 0.6, fontStyle: "italic"}}>Illustration</div>
    </AbsoluteFill>
  );
};

// S09–S10: the 1925 map. Pre-cropped table: public/en02/derived/map_table.jpg (3264x890, from the LoC scan).
const MAP_W = 3264, MAP_H = 890;
const boxes = {
  y1920: [1075, 493, 1478, 575],
  today: [998, 616, 1478, 698],
  y1935: [614, 750, 3034, 846],
} as const;

const MapScene: React.FC = () => {
  const f = useCurrentFrame();
  const tTable = 6.1 * FPS, tRed = 6.5 * FPS, tBlue = 9.0 * FPS, tGreen = (at("S10") - at("S09")) * FPS;
  if (f < tTable) {
    // pan down the full map toward the table at the bottom
    const p = interpolate(f, [0, tTable], [0, 1], {easing: ease});
    const mapH = 1920 * (6843 / 3840);
    const y = interpolate(p, [0, 1], [-mapH * 0.08, -(mapH * 0.86 - 1080)]);
    return (
      <AbsoluteFill style={{backgroundColor: INK, overflow: "hidden"}}>
        <Img src={staticFile("en02/derived/map_full.jpg")} style={{position: "absolute", width: 1920, top: y, left: 0}}/>
        <SourceTag text="Map of the City of Miami and environs, 1925 · Library of Congress"/>
      </AbsoluteFill>
    );
  }
  // table view: fit width, then push toward the row being read
  const baseScale = 1920 / MAP_W;
  const focusZoom = f >= tGreen ? 1.0 : interpolate(f, [tTable, tBlue + 60], [1.0, 1.35], {extrapolateRight: "clamp", easing: ease});
  const fy = f >= tGreen ? 0.85 : 0.68;
  const s = baseScale * focusZoom;
  const imgH = MAP_H * s;
  const top = 540 - fy * imgH + (f >= tGreen ? 40 : 0);
  const left = 960 - (f >= tGreen ? 0.5 : 0.38) * MAP_W * s;
  const box = (b: readonly number[], start: number, color: string) => {
    const k = interpolate(f, [start, start + 10], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
    return (
      <div style={{position: "absolute", left: left + b[0] * s - 10, top: top + b[1] * s - 8, width: (b[2] - b[0]) * s * k + 20,
        height: (b[3] - b[1]) * s + 16, border: `6px solid ${color}`, borderRadius: 6, opacity: k > 0 ? 1 : 0}}/>
    );
  };
  return (
    <AbsoluteFill style={{backgroundColor: "#e9dfc7", overflow: "hidden"}}>
      <Img src={staticFile("en02/derived/map_table.jpg")} style={{position: "absolute", left, top, width: MAP_W * s, height: imgH}}/>
      {f < tGreen ? box(boxes.y1920, tRed, RED) : null}
      {f < tGreen ? box(boxes.today, tBlue, RED) : null}
      {f >= tGreen ? box(boxes.y1935, tGreen + 4, RED) : null}
      <div style={{position: "absolute", top: 36, left: 44, fontFamily: SERIF, fontSize: 24, color: INK, opacity: 0.8}}>
        "How Miami Has Grown" · map printed 1925 · Library of Congress
      </div>
    </AbsoluteFill>
  );
};

// S11: the map's numbers against the census.
export const CensusChart: React.FC = () => {
  const f = useCurrentFrame();
  const max = 1000000;
  const rows: {label: string; v: number; color: string; start: number; note: string}[] = [
    {label: "Map, \"today\" (1925)", v: 225000, color: "#8c7b5c", start: 0, note: "claim"},
    {label: "Map, forecast for 1935", v: 1000000, color: "#8c7b5c", start: 8, note: "claim"},
    {label: "U.S. Census, 1930", v: 110637, color: RED, start: Math.round((rel("S11", "S11", "hundred") - 0.9) * FPS), note: "count"},
  ];
  const zt = rel("S11", "S11", "hundred") * FPS;
  const z = interpolate(f, [zt, zt + 40], [1, 1.1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease});
  return (
    <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: "50% 62%"}}>
    <AbsoluteFill style={{backgroundColor: PAPER, fontFamily: SERIF, color: INK, padding: "150px 140px"}}>
      <div style={{fontSize: 50, fontWeight: 700, marginBottom: 70}}>Miami's population: the map vs. the count</div>
      {rows.map((r) => {
        const p = interpolate(f, [r.start, r.start + 30], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease});
        return (
          <div key={r.label} style={{display: "flex", alignItems: "center", marginBottom: 54, opacity: p > 0 ? 1 : 0}}>
            <div style={{width: 520, fontSize: 36}}>{r.label}</div>
            <div style={{height: 70, width: 1000 * (r.v / max) * p, backgroundColor: r.color,
              backgroundImage: r.note === "claim" ? "repeating-linear-gradient(45deg, rgba(255,255,255,.18) 0 10px, transparent 10px 20px)" : undefined}}/>
            <div style={{marginLeft: 22, fontSize: 40, fontWeight: 700, color: r.color === RED ? RED : INK}}>
              {Math.round(r.v * p).toLocaleString("en-US")}
            </div>
          </div>
        );
      })}
      <div style={{position: "absolute", left: 660, top: 640, fontSize: 40, fontStyle: "italic", color: RED, opacity: appear(f, rel("S11", "S11", "people") - 0.2)}}>
        Less than half of the map's "today."
      </div>
      <div style={{position: "absolute", bottom: 260, left: 140, fontSize: 24, opacity: 0.65}}>
        Sources: map by A. C. Douglas Printing Co., 1925 (Library of Congress); Fifteenth U.S. Census, 1930.
      </div>
    </AbsoluteFill>
    </AbsoluteFill>
  );
};

// S13–S14 (and S16 marker): timeline of what stopped the boom.
const EVENTS = [
  {date: "Fall 1925", title: "Railroad embargo", body: "Freight refused into South Florida — almost everything but food and fuel."},
  {date: "Jan. 1926", title: "Ship capsizes in harbor channel", body: "An old sailing ship blocks the way into Miami's port for weeks."},
  {date: "Sept. 18, 1926", title: "Hurricane hits Miami", body: ""},
];
export const Timeline: React.FC<{active: number}> = ({active}) => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [0, 24], [0, 1], {extrapolateRight: "clamp", easing: ease});
  const x0 = 220, x1 = 1700, y = 330;
  return (
    <AbsoluteFill style={{backgroundColor: "#211b14", fontFamily: SERIF, color: PAPER}}>
      <div style={{position: "absolute", left: x0, top: y - 2, height: 4, width: (x1 - x0) * (active === 0 ? draw : 1), backgroundColor: "#8c7b5c"}}/>
      {EVENTS.map((e, i) => {
        const x = x0 + ((x1 - x0) * i) / 2;
        const on = i <= active;
        const isNow = i === active;
        const pop = isNow ? interpolate(f, [10, 22], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}) : 1;
        return (
          <React.Fragment key={e.date}>
            <div style={{position: "absolute", left: x - 18, top: y - 18, width: 36, height: 36, borderRadius: 18,
              backgroundColor: on ? RED : "#4a3f31", transform: `scale(${isNow ? 0.6 + 0.6 * pop : 1})`}}/>
            <div style={{position: "absolute", left: x - 200, width: 400, top: y - 120, textAlign: "center", fontSize: 36,
              opacity: on ? 1 : 0.35}}>{e.date}</div>
            {isNow ? (
              <div style={{position: "absolute", left: i === 1 ? 140 : Math.min(Math.max(x - 420, 80), 1920 - 920), width: i === 1 ? 860 : 840, top: y + 70, opacity: pop}}>
                <div style={{fontSize: 58, fontWeight: 700}}>{e.title}</div>
                <div style={{fontSize: 38, marginTop: 18, lineHeight: 1.35, opacity: 0.9}}>{e.body}</div>
                {i === 0 ? (
                  <div style={{marginTop: 34, fontSize: 40, lineHeight: 1.5}}>
                    <div style={{opacity: appear(f, rel("S13", "S13", "refused") - 0.1)}}><span style={{color: RED}}>✗ Refused:</span> almost everything</div>
                    <div style={{opacity: appear(f, rel("S13", "S13", "food") - 0.1)}}><span style={{color: "#9fb58a"}}>✓ Except:</span> food and fuel</div>
                    <div style={{opacity: appear(f, rel("S13", "S13", "building") - 0.1)}}><span style={{color: RED}}>✗ Including:</span> building materials</div>
                  </div>
                ) : null}
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      {active === 1 ? <Channel/> : null}
    </AbsoluteFill>
  );
};

// S14: schematic of the harbor channel blocked by a capsized ship (illustration, not to scale).
const Channel: React.FC = () => {
  const f = useCurrentFrame();
  const tc = rel("S14", "S14", "capsized");
  const tip = interpolate(f, [tc * FPS, (tc + 1.0) * FPS], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease});
  const tw = rel("S14", "S14", "weeks");
  const tp = rel("S14", "S14", "port");
  const x = appear(f, tp);
  const boats = [0, 1, 2].map((i) => interpolate(f, [tw * FPS + i * 10, (tp + 0.5) * FPS], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  return (
    <div style={{position: "absolute", left: 1080, top: 440, width: 760, height: 360}}>
      <div style={{position: "absolute", left: 0, top: 130, width: 760, height: 100, backgroundColor: "#2f4a5a", borderTop: "4px solid #8c7b5c", borderBottom: "4px solid #8c7b5c"}}/>
      <div style={{position: "absolute", left: 10, top: 92, fontSize: 26, color: PAPER, opacity: 0.7}}>harbor channel</div>
      <div style={{position: "absolute", left: 330, top: 150, width: 150, height: 44, backgroundColor: "#6b4f32",
        borderRadius: "0 0 30px 30px", transform: `rotate(${tip * 80}deg)`, transformOrigin: "50% 100%"}}/>
      {boats.map((b, i) => (
        <div key={i} style={{position: "absolute", left: 20 + b * (200 - i * 70), top: 160 + (i % 2) * 30, width: 60, height: 22,
          backgroundColor: "#c9bfa8", borderRadius: 6, opacity: b > 0 ? 1 : 0}}/>
      ))}
      <div style={{position: "absolute", left: 300, top: 250, fontSize: 44, fontWeight: 700, color: RED, opacity: x}}>PORT BLOCKED</div>
      <div style={{position: "absolute", left: 560, top: 320, fontSize: 20, color: PAPER, opacity: 0.55, fontStyle: "italic"}}>Illustration</div>
    </div>
  );
};

export const QuestionCard: React.FC<{text: string; bg?: string}> = ({text, bg = INK}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [4, 18], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{backgroundColor: bg, alignItems: "center", justifyContent: "center", fontFamily: SERIF}}>
      <div style={{fontSize: 92, color: PAPER, fontStyle: "italic", opacity: o, textAlign: "center", width: 1500}}>{text}</div>
    </AbsoluteFill>
  );
};

export const EndCard: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: INK, fontFamily: SERIF, color: PAPER, padding: "110px 150px"}}>
    <div style={{fontSize: 44, fontWeight: 700, marginBottom: 34}}>Sources and images</div>
    <div style={{fontSize: 25, lineHeight: 1.6, opacity: 0.9}}>
      Library of Congress: Altos del Mar billboard (1922); Map of the City of Miami and environs (1925); Miami drydock after the hurricane, R. S. Clements (1926).<br/>
      NOAA: U.S. weather map, Sept. 18, 1926. · Period postcards (Curt Teich, Tichnor, and others) and the 1925 Coral Gables booklet, public domain, via Wikimedia Commons.<br/>
      Homesite after the 1926 hurricane: photo by “Richard” (flickr.com/photos/rich701/10280380246), CC BY 2.0 (creativecommons.org/licenses/by/2.0), cropped and zoomed.<br/>
      Population: U.S. Census 1920 and 1930.<br/>
      Further reading: G. B. Tindall, “The Bubble in the Sun,” American Heritage (1965); F. L. Allen, Only Yesterday (1931).
    </div>
    <div style={{position: "absolute", bottom: 90, left: 150, fontSize: 24, opacity: 0.6}}>Narration: AI voice (Kokoro). Script and graphics: original. Test cut — not for publication.</div>
  </AbsoluteFill>
);

// ---------- captions ----------
type Cue = {t0: number; t1: number; text: string};
const CUES: Cue[] = LINES.flatMap((l) => {
  const parts = l.text.match(/[^.?!]+[.?!]+/g)?.map((s) => s.trim()) ?? [l.text];
  const merged: string[] = [];
  for (const p of parts) {
    if (merged.length && (merged[merged.length - 1].length + p.length < 60)) merged[merged.length - 1] += " " + p;
    else merged.push(p);
  }
  const total = merged.reduce((a, s) => a + s.length, 0);
  let t = l.start;
  return merged.map((s) => {
    const d = (l.dur * s.length) / total;
    const c = {t0: t, t1: t + d, text: s};
    t += d;
    return c;
  });
});
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / FPS;
  const c = CUES.find((q) => sec >= q.t0 - 0.05 && sec < q.t1 + 0.35);
  if (!c) return null;
  return (
    <div style={{position: "absolute", bottom: 70, width: "100%", display: "flex", justifyContent: "center"}}>
      <div style={{maxWidth: 1500, backgroundColor: "rgba(10,8,5,.72)", color: "#fff", fontFamily: "Helvetica, Arial, sans-serif",
        fontSize: 40, lineHeight: 1.3, padding: "10px 26px", borderRadius: 6, textAlign: "center"}}>{c.text}</div>
    </div>
  );
};

const PanWide: React.FC<{src: string; dur: number; ratio: number}> = ({src, dur, ratio}) => {
  const f = useCurrentFrame();
  const h = 1080, w = h * ratio;
  const x = interpolate(f, [0, dur * FPS], [0, -(w - 1920)], {extrapolateRight: "clamp", easing: ease});
  return (
    <AbsoluteFill style={{backgroundColor: INK, overflow: "hidden"}}>
      <Img src={src} style={{position: "absolute", height: h, width: w, left: x, top: 0}}/>
    </AbsoluteFill>
  );
};

// ---------- scene list ----------
type Scene = {from: number; to: number; el: React.ReactNode};
const sc = (from: number, to: number, el: React.ReactNode): Scene => ({from, to, el});
const D = (a: number, b: number) => b - a;

const SCENES: Scene[] = (() => {
  const s: Scene[] = [];
  const t02 = at("S02"), t03 = at("S03"), t04 = at("S04"), t07 = at("S07"), t08 = at("S08"), t09 = at("S09"), t11 = at("S11"),
    t12 = at("S12"), t13 = at("S13"), t14 = at("S14"), t15 = at("S15"), t16 = at("S16"), t17 = at("S17"), t18 = at("S18"), t19 = at("S19");
  s.push(sc(0, t02 - 0.2, <><KB src={raw("billboard_lots_1922.png")} from={[0.5, 0.45, 1.0]} to={[0.42, 0.26, 1.5]} dur={t02}/>
    <SourceTag text="Billboard, Altos del Mar, near Miami, 1922 · Library of Congress"/></>));
  s.push(sc(t02 - 0.2, t03 - 0.1, <><Print src={raw("miami_flagler_ave_c1925.jpg")} h={600} dur={D(t02, t03)}/>
    <SourceTag text="Flagler Street, Miami · postcard, c. 1925"/></>));
  s.push(sc(t03 - 0.1, t04 - 0.15, <TitleCard/>));
  s.push(sc(t04 - 0.15, t07 - 0.1, <BinderDiagram/>));
  s.push(sc(t07 - 0.1, t08 - 0.1, <><Print src={raw("miami_burdines_c1920.jpg")} h={860} dur={D(t07, t08)} tilt={1}/>
    <SourceTag text="Downtown Miami street · postcard, c. 1920"/></>));
  s.push(sc(t08 - 0.1, t09 - 0.1, <><KB src={raw("venetian_islands_c1922.jpg")} from={[0.5, 0.5, 1.02]} to={[0.62, 0.62, 1.4]} dur={D(t08, t09)}/>
    <SourceTag text="New islands being built in Biscayne Bay · postcard, c. 1922"/></>));
  s.push(sc(t09 - 0.1, t11 - 0.1, <MapScene/>));
  s.push(sc(t11 - 0.1, t12 - 0.1, <Push dur={D(t11, t12)} to={1.06}><CensusChart/></Push>));
  s.push(sc(t12 - 0.1, t13 - 0.1, <><KB src={raw("miami_alcazar_newstower_1926.jpg")} from={[0.5, 0.5, 1.0]} to={[0.82, 0.32, 1.45]} dur={D(t12, t13)}/>
    <SourceTag text="Miami News Tower and Alcazar Hotel · postcard, 1926"/></>));
  s.push(sc(t13 - 0.1, t14 - 0.1, <Push dur={D(t13, t14)} to={1.1}><Timeline active={0}/></Push>));
  s.push(sc(t14 - 0.1, t15 - 0.1, <Push dur={D(t14, t15)} to={1.06}><Timeline active={1}/></Push>));
  s.push(sc(t15 - 0.1, t15 + 3.9, <><Print src={raw("coral_gables_tower_1925.jpg")} h={860} dur={4.0} tilt={-0.8}/>
    <SourceTag text="Coral Gables · company booklet, 1925"/></>));
  s.push(sc(t15 + 3.9, t16 - 0.1, <QuestionCard text="“Who is going to buy this from me?”"/>));
  const h1 = t16 + 3.6;
  s.push(sc(t16 - 0.1, h1, <><KB src={raw("weather_map_1926-09-18.jpg")} from={[0.5, 0.5, 1.0]} to={[0.78, 0.72, 1.6]} dur={3.7}/>
    <SourceTag text="U.S. weather map, Sept. 18, 1926 · NOAA"/></>));
  s.push(sc(h1, t17 - 0.1, <><PanWide src={raw("hurricane_drydock_pano.jpg")} dur={D(h1, t17)} ratio={2630 / 610}/>
    <SourceTag text="Miami drydock after the hurricane, 1926 · R. S. Clements, Library of Congress"/></>));
  s.push(sc(t17 - 0.1, t18 - 0.1, <><KB src={raw("hurricane_homesite_1.jpg")} from={[0.5, 0.5, 1.0]} to={[0.45, 0.6, 1.18]} dur={D(t17, t18)}/>
    <SourceTag text="Homesites after the 1926 hurricane · photo: Richard (rich701), CC BY 2.0"/></>));
  s.push(sc(t18 - 0.1, t19 - 0.1, <><KB src={raw("billboard_lots_1922.png")} from={[0.84, 0.43, 2.3]} to={[0.84, 0.47, 2.7]} dur={D(t18, t19)} filter="grayscale(1) contrast(1.1)"/>
    <SourceTag text="Altos del Mar billboard, 1922 (detail)"/></>));
  s.push(sc(t19 - 0.1, TOTAL + 0.8, <QuestionCard text="Who is going to buy this from me?"/>));
  s.push(sc(TOTAL + 0.8, TOTAL + 0.8 + END_CARD, <EndCard/>));
  return s;
})();

export const EN02Pilot: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: INK}}>
    {SCENES.map((s, i) => (
      <Sequence key={i} from={Math.round(s.from * FPS)} durationInFrames={Math.max(1, Math.round((s.to - s.from) * FPS))}>
        <AbsoluteFill>{s.el}</AbsoluteFill>
      </Sequence>
    ))}
    <Vignette/>
    <Sequence from={0} durationInFrames={Math.round((TOTAL + 0.8) * FPS)}><Captions/></Sequence>
    <Audio src={staticFile("en02/vo/narration.wav")}/>
  </AbsoluteFill>
);
