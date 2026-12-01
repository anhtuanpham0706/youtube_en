// Render small stills of a composition at given seconds (one bundle, many stills).
// node scripts/en_stills.mjs <compId> <outDir> <scale> <sec,sec,...|every:N>
import {bundle} from "@remotion/bundler";
import {renderStill, selectComposition} from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const [id, outDir, scaleS, spec] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve("src/index.ts")});
const comp = await selectComposition({serveUrl, id});
const total = comp.durationInFrames / comp.fps;
let secs = spec.startsWith("every:") ? Array.from({length: Math.floor(total / +spec.slice(6))}, (_, i) => (i + 0.5) * +spec.slice(6)) : spec.split(",").map(Number);
fs.mkdirSync(outDir, {recursive: true});
for (const s of secs) {
  const frame = Math.min(comp.durationInFrames - 1, Math.round(s * comp.fps));
  const out = path.join(outDir, `f${String(frame).padStart(6, "0")}.jpg`);
  await renderStill({composition: comp, serveUrl, output: out, frame, scale: +scaleS, imageFormat: "jpeg", jpegQuality: 70});
}
console.log("done", secs.length, "stills");
