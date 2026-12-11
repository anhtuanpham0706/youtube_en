// Render small stills of a composition (one bundle, one browser, several pages at once).
// node scripts/en_stills.mjs <compId> <outDir> <scale> <spec> [workers=4]
// spec: "1.5,20,30.2"          chosen seconds
//       "every:1"              one still per N seconds
//       "lines:<timing.json>"  3 stills per narration line: just after it starts, middle, just before it ends
// Combine with "+": "lines:public/epNN/vo/timing.json+12.4,88.0". Use a fresh outDir for each round.
import {bundle} from "@remotion/bundler";
import {openBrowser, renderStill, selectComposition} from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const [id, outDir, scaleS, spec, workersS] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve("src/index.ts")});
const comp = await selectComposition({serveUrl, id});
const total = comp.durationInFrames / comp.fps;
const secsOf = (s) => {
  if (s.startsWith("every:")) return Array.from({length: Math.floor(total / +s.slice(6))}, (_, i) => (i + 0.5) * +s.slice(6));
  if (s.startsWith("lines:")) {
    const {lines} = JSON.parse(fs.readFileSync(s.slice(6), "utf8"));
    return lines.flatMap((l) => [l.start + Math.min(0.3, l.dur / 4), l.start + l.dur / 2, l.start + l.dur - 0.15]);
  }
  return s.split(",").map(Number);
};
const frames = [...new Set(spec.split("+").flatMap(secsOf).map((s) => Math.max(0, Math.min(comp.durationInFrames - 1, Math.round(s * comp.fps)))))].sort((a, b) => a - b);
fs.mkdirSync(outDir, {recursive: true});
const browser = await openBrowser("chrome");
const queue = [...frames];
try {
  await Promise.all(Array.from({length: +(workersS ?? 4)}, async () => {
    for (let frame = queue.shift(); frame !== undefined; frame = queue.shift()) {
      const output = path.join(outDir, `f${String(frame).padStart(6, "0")}.jpg`);
      await renderStill({composition: comp, serveUrl, output, frame, scale: +scaleS, imageFormat: "jpeg", jpegQuality: 70, puppeteerInstance: browser});
    }
  }));
} finally {
  await browser.close({silent: true});
  // The bundle copies all of public/ (about 3 GB); drop this run's copy.
  fs.rmSync(serveUrl, {recursive: true, force: true});
}
console.log("done", frames.length, "stills");
