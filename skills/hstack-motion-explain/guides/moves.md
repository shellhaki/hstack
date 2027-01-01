# Moves: what to draw for each sentence

Find the sentence in the table. Use that move. Code for each is below, or in the file named there.
`f` is always `const f = useCurrentFrame()`. The frame is 1920 x 1080 and its centre is 960, 540.

| The voice says | Move | Where |
|---|---|---|
| Many people, many problems | **Wall**: fill the frame with 30 small things that change together | `kit/src/scenes/Sample.tsx` `Problem` |
| "We start with one X" | **Drop**: the hero falls in, large | `Sample.tsx` `Idea` |
| "It has A, B and C" | **Parts**: each part pops in on its own word | `Sample.tsx` `Idea` |
| "One click" | **Click**: a cursor glides in, presses, the hero dips | `Sample.tsx` `Idea` |
| "Everyone gets one" | **Split**: 1, 2, 4, 8, 16, 24 | `Sample.tsx` `Idea`, `split()` |
| "Not X" | **Strike**: a card with X pops in and a thick line crosses it out | `example/Idea.tsx` `Solution` |
| "All at the same moment" | **Together**: all copies change in one frame | `Solution`, `tick` |
| "The usual way only does ..." | **Compare**: ours left, theirs right, only some parts go across | `How`, `fly` |
| "It freezes, stops, saves" | **Freeze**: colour floods from the centre, ice covers the hero | `How`, `cold` |
| "Inside it: A, B and C" | **Open up**: the hero shrinks to the top, cards drop from it on lines | `How`, `cards` |
| "They share" | **Shared floor**: lines draw from each hero to one grid | `Memory`, `share` |
| "Until one changes" | **Lift**: one tile leaves the grid and sticks to its owner | `Memory`, `change` |
| A big number beside a small one | **Swap**: a wall of blocks empties except what was really used | `Memory`, `two` |
| "Find the problem" | **Peel and search**: a copy slides out, a magnifier goes to the bug | `Help` |
| "Broken? Reset" | **Shatter and snap**: 16 pieces fly out, a new hero pops in | `Help`, `burst` |
| "A talks to B" | **Packets**: two blocks, a thick line, small messages both ways | `example/Build.tsx` `Parts` |
| "There was no ..." | **Gap**: messages fall into the space between two blocks | `Parts`, `need` |
| "So we built it" | **Bridge**: a big block slams into the gap, the whole scene shakes | `Parts`, `slam` |
| "Private, safe" | **Ring and bounce**: a ring closes around each, messages bounce off | `Networks` |
| "Again and again" | **Speed up**: first round slow, then 3, then 7, then 38 | `Game`, `now` |
| The result | **Flood**: a circle of the brand colour opens, the result stands big in it | `Game`, `wonIn` |
| The end | **Name and link**, hero rows still moving | `Sample.tsx` `End` |
| People who made it | **Credit bars**: one bar each, from alternating sides | `Build.tsx` `Credits` |

No row fits? Say the sentence again and ask what a child would do with two toys to show it. Build that from the code below.

## The five tools
```tsx
pop(f, say("s2", "files"))          // arrives: 0 to 1 with a small bounce. Use as scale k
glide(f, say("s3", "click") + 4, 12) // travels or leaves: 0 to 1 in 12 frames, no bounce
mix(430, 960, t)                     // turns 0..1 into a place, a size or an angle
hit(f, say("s4", "instant"), 10)     // a kick: 1 falling to 0. k={1 + 0.15 * hit(...)}
wob(f, i, 4)                         // tiny endless drift for things that wait
```
How long: 8 to 16 frames for a move. 1.5 to 7 frames between things that follow each other. Kicks 7 to 12 frames.
Kick sizes: 0.05 for the whole scene, 0.1 for a word, 0.16 for the main moment.

## Code you can copy

**Arrive, stay alive, leave.** Use this pattern for everything.
```tsx
const k = pop(f, say("s2", "database")) * (1 - glide(f, at("s3") - 6, 8));
<At x={960} y={540 + wob(f, 1, 4)} k={k}><Disk /></At>
```
**Move and grow at the same time.** One progress number drives all of it.
```tsx
const t = glide(f, say("h2", "virtax") - 2, 12);
<Machine x={mix(500, 960, t)} y={mix(520, 540, t)} s={mix(660, 720, t)} n={50} f={f} />
```
**Many, a little apart.** Mixed order looks alive, left to right looks like a table.
```tsx
{Array.from({ length: 30 }, (_, i) => <At key={i} x={160 + (i % 6) * 320} y={112 + Math.floor(i / 6) * 216}
  k={pop(f, say("p1", "thirty") + ((i * 11) % 30) * 0.5)}><Person /></At>)}
```
**A line that draws itself.** Make the dash longer than the path.
```tsx
<path d="M360 360C360 520 660 450 660 610" stroke={C.ink} strokeWidth={34} fill="none" strokeDasharray={500} strokeDashoffset={500 * (1 - glide(f, say("m1", "share")))} />
```
**Something thrown across.** An arc is a sine on top of a straight line.
```tsx
const t = between(f, say("h1", "files") - 6, say("h1", "files") + 9);
{t > 0 && t < 1 && <At x={mix(346, 1266, t)} y={377 - Math.sin(t * Math.PI) * 260} r={t * 360}><FileIcon /></At>}
```
**Messages that never stop.** `%` starts each one again. Hide them behind the blocks at both ends.
```tsx
{[0, 1, 2, 3].map((i) => { const t = (f * 1.7 + i * 45) % 180; return <Packet key={i} x={600 + t} y={520} />; })}
```
**Messages that fall.** Age squared is gravity.
```tsx
{Array.from({ length: 9 }, (_, i) => { const a = f - say("b3", "needs") - i * 11;
  return a < 0 || a > 46 ? null : <Packet key={i} x={1260 + a * 15} y={520 + Math.max(0, a - 6) ** 2 * 0.62} r={a * 11} />; })}
```
**Shatter.** Show the hero until the word, then its 16 pieces.
```tsx
const broke = say("u2", "broken"), b = ramp(f, broke, broke + 34, 0, 1, (t) => 1 - (1 - t) ** 3);
{f >= broke && Array.from({ length: 16 }, (_, i) => { const c = (i % 4) - 1.5, r = Math.floor(i / 4) - 1.5;
  return <At key={i} x={960 + c * 180 + c * b * 560} y={540 + r * 180 + r * b * 380 + b * b * 420} r={b * (((i * 67) % 240) - 120)}>
    <rect x={-88} y={-88} width={176} height={176} rx={22} fill={C.mint} /></At>; })}
```
**Colour floods the scene.**
```tsx
<circle cx={960} cy={540} r={ramp(f, say("h2", "freezes"), say("h2", "freezes") + 24, 0, 2400, (t) => t)} fill={C.blue} />
```
**The scene shakes when something slams.** Put everything in one group.
```tsx
<g transform={`translate(0 ${26 * hit(f, say("b4", "one") + 2, 12) * Math.sin(f * 2.4)})`}>...</g>
```
**A number that counts.** It must end on the exact real value.
```tsx
<T x={110} y={520} size={330} anchor="start">{Math.round(ramp(f, at("m2"), say("m2", "gigabytes"), 1, 28))}</T>
```

## Sizes
- Hero alone: 700 to 900 px. Two side by side: 640 to 700. Three: 450. 24 in a grid: 225.
- Main number 225 to 330 px, labels 70 to 92, source notes at least 34.
- Keep text and heroes 80 px away from the edge, more at the end of a scene, because the camera pushes in by 4.5%.
- A word at size `s` is about `0.56 * s * letters` wide. Work it out before you draw a box around it.

## Between scenes
`<Scene>` opens as a circle over the scene before it. Set `x` and `y` to the place where the last thing happened.
Better still, carry something across: 24 machines fly together into the one machine of the next scene (`How`, `gather`),
or a clock hand wipes the next colour in (`Problem`, `turn`).

## Never
Text that rolls, slides, types or fades in word by word. Screen recordings. Captions of the voice. Step numbers,
progress bars and corner labels. Cards of text. Particles, glow and gradients. A fade to black.
