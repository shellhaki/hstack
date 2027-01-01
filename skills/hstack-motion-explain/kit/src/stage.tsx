// The tools every scene is made from. All motion is worked out from the frame number, so a frame always
// looks the same. Do not use CSS transitions, timers, Date.now() or Math.random().
import type { ReactNode } from "react";
import { loadFont } from "@remotion/google-fonts/Onest";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame } from "remotion";
import cues from "./cues.json"; // written by scripts/align.py

// THE LOOK. Change these first: one ink, one paper, 4 to 6 flat colours from the subject or its brand.
export const FONT = loadFont("normal", { weights: ["600", "700", "800"], subsets: ["latin"] }).fontFamily;
export const C = {
  ink: "#17120f", sand: "#f4f1ed", line: "#ddd6ce", muted: "#635a53", white: "#ffffff", red: "#b3261e",
  sun: "#ffd43a", orange: "#ff6a33", blue: "#9dd0ff", mint: "#96e0c4", lime: "#c3e87a", violet: "#b79cf5", pink: "#f5a3c7",
};
export const TINTS = [C.blue, C.pink, C.lime, C.violet, C.mint, "#ffa27e"];
export const tint = (i: number) => TINTS[(i * 7 + Math.floor(i / 6) * 2) % 6]; // neighbours in a 6-wide grid differ

// TIME. Every move in the film hangs on a spoken word, never on a number you typed.
type Line = { at: number; end: number; words: [string, number][] };
const lines = cues.lines as unknown as Record<string, Line>;
export const TOTAL = cues.total;
// The frame in which a word starts. Words are lower case with no punctuation: say("s2", "database").
// A word said twice in the line: say("s2", "a", 1) is the second one.
export function say(line: string, word: string, nth = 0) {
  if (!lines[line]) throw new Error(`There is no line "${line}" in script.json`);
  const found = lines[line].words.filter(([w]) => w === word)[nth];
  if (!found) throw new Error(`"${word}" (${nth}) is not in ${line}. It has: ${lines[line].words.map(([w]) => w).join(" ")}`);
  return found[1];
}
export const at = (line: string) => lines[line].at;   // the line starts
export const end = (line: string) => lines[line].end; // the line ends

// MOTION. f is the current frame, from is where the move starts.
export const ease = Easing.bezier(0.6, 0, 0.1, 1);
export const ramp = (f: number, from: number, to: number, a = 0, b = 1, easing: (n: number) => number = ease) =>
  interpolate(f, [from, to], [a, b], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
// 0 to 1 with a small overshoot: things that ARRIVE. Lower damping (9) bounces more, higher (16) less.
export const pop = (f: number, from: number, damping = 13, stiffness = 210) => f < from ? 0 : spring({ frame: f - from, fps: 30, config: { damping, stiffness, mass: 0.7 } });
// 0 to 1, smooth, no overshoot: things that TRAVEL or LEAVE.
export const glide = (f: number, from: number, long = 14) => ramp(f, from, from + long);
// From a to b.
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
// 1 falling to 0: a kick in size when a word lands. Use as k={1 + 0.1 * hit(f, word)}.
export const hit = (f: number, from: number, long = 9) => f < from || f > from + long ? 0 : 1 - (f - from) / long;

// A scene opens as a circle from a point, over the scene before it.
export function Scene({ from, to, bg, x = 960, y = 540, children }: { from: number; to: number; bg: string; x?: number; y?: number; children: ReactNode }) {
  const f = useCurrentFrame();
  if (f < from || f >= to + 13) return null;
  const open = from === 0 ? 1 : ramp(f, from, from + 13);
  return <AbsoluteFill style={{ background: bg, clipPath: open < 1 ? `circle(${open * 2250}px at ${x}px ${y}px)` : undefined }}>
    {/* The camera never stops: a slow push through every scene. */}
    <AbsoluteFill style={{ transform: `scale(${1 + 0.045 * between(f, from, to)})` }}>{children}</AbsoluteFill>
  </AbsoluteFill>;
}
export const Svg = ({ children }: { children: ReactNode }) => <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, overflow: "visible", fontFamily: FONT }}>{children}</svg>;
export const T = ({ x, y, size, children, fill = C.ink, anchor = "middle", weight = 800, k = 1, o = 1 }: { x: number; y: number; size: number; children: ReactNode; fill?: string; anchor?: "start" | "middle" | "end"; weight?: number; k?: number; o?: number }) =>
  k <= 0.01 || o <= 0 ? null : <text transform={`translate(${x} ${y}) scale(${k})`} textAnchor={anchor} fontSize={size} fontWeight={weight} letterSpacing="-.045em" fill={fill} opacity={o} style={{ fontVariantNumeric: "tabular-nums" }}>{children}</text>;
export const At = ({ x, y, k = 1, r = 0, o = 1, children }: { x: number; y: number; k?: number; r?: number; o?: number; children: ReactNode }) =>
  k <= 0.004 || o <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`} opacity={o}>{children}</g>;

// Small endless drift, so a thing that has arrived is never frozen.
export const wob = (f: number, i: number, size = 5) => Math.sin(f / 11 + i * 1.7) * size;
// 0 to 1 at an even speed.
export const between = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// ONE BECOMES 24. Six sizes, for 1, 2, 4, 8, 16 and 24 things.
const SIZES = [760, 640, 440, 400, 300, 225], COUNTS = [1, 2, 4, 8, 16, 24], COLS = [1, 2, 2, 4, 6, 6];
const place = (step: number, i: number) => {
  const cols = COLS[step], n = COUNTS[step], s = SIZES[step], gap = step === 5 ? 30 : 40, rows = Math.ceil(n / cols), row = Math.floor(i / cols);
  const inRow = Math.min(cols, n - row * cols);
  return { x: 960 + ((i % cols) - (inRow - 1) / 2) * (s + gap), y: 540 + (row - (rows - 1) / 2) * (s + gap), s };
};
// One becomes two, four, eight... and 24. Each copy comes out of the one it copies.
// Returns where copy i is, or null while it does not exist. start is the first thing's place, steps are the
// five frames in which the number doubles: [0, 7, 14, 21, 28].map((d) => say("s3", "every") - 8 + d).
export function split(f: number, i: number, start: { x: number; y: number; s: number }, steps: number[]) {
  const born = COUNTS.findIndex((n) => i < n);
  if (born > 0 && f < steps[born - 1]) return null;
  const line = [i]; // the machines it comes from
  while (line[0] > 0) { const b = COUNTS.findIndex((n) => line[0] < n); line.unshift(line[0] - COUNTS[b - 1]); }
  let now = { ...start };
  for (let step = 1; step <= 5; step++) {
    if (f < steps[step - 1]) break;
    const who = line.filter((m) => m < COUNTS[step]).at(-1)!, to = place(step, who), t = pop(f, steps[step - 1], 15, 230);
    now = { x: mix(now.x, to.x, t), y: mix(now.y, to.y, t), s: mix(now.s, to.s, t) };
  }
  return now;
}
