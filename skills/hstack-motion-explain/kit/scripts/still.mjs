// Draws single frames and tiles them in sheet.png, without rendering the film.
//   node scripts/still.mjs                  three frames for every line of the script
//   node scripts/still.mjs s1 s2            the same, for these lines only
//   node scripts/still.mjs s3:every+6 120   6 frames after a word, or an exact frame
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const { lines, total } = JSON.parse(readFileSync("src/cues.json", "utf8"));
const three = (name) => {
  const l = lines[name];
  if (!l) throw new Error(`There is no line "${name}"`);
  return [l.at + 4, Math.round((l.at + l.end) / 2), l.end + 2];
};
const frame = (arg) => {
  if (/^\d+$/.test(arg)) return [Number(arg)];
  const m = /^([a-z0-9]+):([a-z0-9]+)([+-]\d+)?$/.exec(arg);
  if (!m) return three(arg);
  const word = lines[m[1]]?.words.find(([w]) => w === m[2]);
  if (!word) throw new Error(`"${m[2]}" is not in line "${m[1]}"`);
  return [word[1] + Number(m[3] ?? 0)];
};
const args = process.argv.slice(2);
const frames = [...new Set((args.length ? args : Object.keys(lines)).flatMap(frame))].map((f) => Math.min(total - 1, Math.max(0, f))).sort((a, b) => a - b);

rmSync("stills", { recursive: true, force: true });
mkdirSync("stills");
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: "Film" });
for (const [i, f] of frames.entries()) await renderStill({ serveUrl, composition, frame: f, output: `stills/${String(i).padStart(4, "0")}.png`, scale: 0.5 });
execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", "1", "-i", "stills/%04d.png", "-vf", `scale=640:-1,tile=3x${Math.ceil(frames.length / 3)}:padding=8:color=red`, "-frames:v", "1", "sheet.png"]);
console.log(`sheet.png, left to right, top to bottom: ${frames.join(" ")}`);
