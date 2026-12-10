// Episode assembly: scene list + transitions + automatic SFX + captions + film look.
import React from "react";
import {AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame} from "remotion";
import {FilmLook, TRANSITION_FRAMES, TransitionIn, type TransitionKind} from "./film";
import {CaptionBand} from "./type";
import {FPS} from "./theme";

export type SfxName = "whoosh" | "paper" | "thud" | "pen" | "tick" | "pop";
export type Scene = {
  from: number; // seconds, when the scene is fully on screen (= cut point)
  to: number; // seconds
  transition?: TransitionKind; // how this scene ENTERS
  dir?: 1 | -1;
  sfx?: {at: number; name: SfxName; vol?: number}[]; // at = seconds from scene start
  el: React.ReactNode;
};

const AUTO_SFX: Partial<Record<TransitionKind, SfxName>> = {whip: "whoosh", slide: "paper", flash: "pop"};
// relative loudness of each sound (pop and whoosh read louder than the others)
const SFX_GAIN: Record<SfxName, number> = {whoosh: 0.55, paper: 0.8, thud: 0.5, pen: 0.6, tick: 0.7, pop: 0.45};
export const sfxSrc = (n: SfxName) => staticFile(`en-fx/sfx/${n}.wav`);

export type Word = {w: string; t0: number; t1: number};
export type Line = {id: string; text: string; start: number; dur: number; words?: Word[]};
type Cue = {t0: number; t1: number; text: string};

/** Split each narration line into caption cues (sentence-ish chunks ≤ ~60 chars, time split by length). */
export const buildCues = (lines: Line[], keepQuotes = false): Cue[] =>
  lines.flatMap((l) => {
    const rx = keepQuotes ? /[^.?!]+[.?!]+["”']*/g : /[^.?!]+[.?!]+/g;
    const parts = l.text.match(rx)?.map((s) => s.trim()) ?? [l.text];
    const merged: string[] = [];
    for (const p of parts) {
      if (merged.length && merged[merged.length - 1].length + p.length < 60) merged[merged.length - 1] += " " + p;
      else merged.push(p);
    }
    const total = merged.reduce((a, s) => a + s.length, 0);
    // start of each chunk: time of its first spoken word when `words` exist, else split by character count
    const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9'-]/g, "");
    const starts: number[] = [];
    let acc = 0, wi = 0;
    merged.forEach((s, i) => {
      let st = l.start + (l.dur * acc) / total;
      const first = norm(s.split(" ")[0]);
      if (i > 0 && l.words && /^[a-z]/.test(first)) {
        const before = l.start + (l.dur * acc) / total - 1.5;
        for (let k = wi; k < l.words.length; k++) {
          if (norm(l.words[k].w) === first && l.start + l.words[k].t0 >= before) { st = l.start + l.words[k].t0; wi = k + 1; break; }
        }
      }
      starts.push(i === 0 ? l.start : st);
      acc += s.length;
    });
    return merged.map((s, i) => ({t0: starts[i], t1: i + 1 < merged.length ? starts[i + 1] - 0.36 : l.start + l.dur, text: s}));
  });

const Captions: React.FC<{cues: Cue[]; hide: [number, number][]}> = ({cues, hide}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (hide.some(([a, b]) => t >= a && t < b)) return null;
  const c = cues.find((q) => t >= q.t0 - 0.05 && t < q.t1 + 0.35);
  return c ? <CaptionBand text={c.text}/> : null;
};

export const EpisodeTrack: React.FC<{
  scenes: Scene[]; narration: string; lines?: Line[]; captions?: boolean; film?: boolean; sfxVolume?: number; music?: {src: string; vol: number};
  /** [from, to] seconds where burned-in captions are hidden (e.g. while a PullQuote shows the same words) */
  hideCaptions?: [number, number][];
  /** Keep closing quotation marks attached to the sentence they close (ep03+). */
  keepQuotes?: boolean;
}> = ({scenes, narration, lines = [], captions = true, film = true, sfxVolume = 0.35, music, hideCaptions = [], keepQuotes = false}) => {
  const body = (
    <AbsoluteFill style={{backgroundColor: "#000"}}>
      {scenes.map((s, i) => {
        const kind = s.transition ?? "cut";
        const ov = TRANSITION_FRAMES[kind];
        const start = Math.max(0, Math.round(s.from * FPS) - ov);
        const end = Math.round(s.to * FPS) + (scenes[i + 1] ? TRANSITION_FRAMES[scenes[i + 1].transition ?? "cut"] : 0);
        return (
          <Sequence key={i} from={start} durationInFrames={Math.max(1, end - start)}>
            {/* scene clock starts exactly at `from`; during the transition the scene's first frame is frozen */}
            <TransitionIn kind={kind} dir={s.dir}>
              {ov ? <Sequence durationInFrames={ov}><Freeze frame={start /* Freeze takes an absolute frame: this one = scene time 0 */}><AbsoluteFill>{s.el}</AbsoluteFill></Freeze></Sequence> : null}
              <Sequence from={ov}><AbsoluteFill>{s.el}</AbsoluteFill></Sequence>
            </TransitionIn>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      {film ? <FilmLook>{body}</FilmLook> : body}
      {captions && lines.length ? <Captions cues={buildCues(lines, keepQuotes)} hide={hideCaptions}/> : null}
      <Audio src={narration}/>
      {music ? <Audio src={music.src} volume={music.vol}/> : null}
      {scenes.flatMap((s, i) => {
        const out: React.ReactNode[] = [];
        const auto = AUTO_SFX[s.transition ?? "cut"];
        if (auto) out.push(<Sequence key={`a${i}`} from={Math.max(0, Math.round(s.from * FPS) - TRANSITION_FRAMES[s.transition!])}><Audio src={sfxSrc(auto)} volume={sfxVolume * SFX_GAIN[auto]}/></Sequence>);
        (s.sfx ?? []).forEach((e, j) =>
          out.push(<Sequence key={`s${i}-${j}`} from={Math.round((s.from + e.at) * FPS)}><Audio src={sfxSrc(e.name)} volume={sfxVolume * SFX_GAIN[e.name] * (e.vol ?? 1)}/></Sequence>));
        return out;
      })}
    </AbsoluteFill>
  );
};

/**
 * Word clock: find when a word is spoken. Needs `words` in timing.json (narrate.py writes them from Kokoro token timestamps).
 * wordAt("S13", "food")            -> absolute seconds when "food" starts in line S13
 * wordAt("S13", "the", 1)          -> second occurrence
 * Numbers are spoken as words ("nineteen", "twenty-five"), so search the spoken form.
 */
export const makeWordClock = (lines: Line[]) => (id: string, word: string, nth = 0, edge: "t0" | "t1" = "t0"): number => {
  const l = lines.find((x) => x.id === id);
  if (!l) throw new Error(`no line ${id}`);
  const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9'-]/g, "");
  const hits = (l.words ?? []).filter((w) => norm(w.w) === norm(word));
  if (!hits[nth]) throw new Error(`word "${word}"[${nth}] not found in ${id}`);
  return l.start + hits[nth][edge];
};
