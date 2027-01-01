---
name: hstack-motion-explain
description: Make a 30 to 120 second animated explainer with voice, drawn graphics and music, every move timed to a spoken word. Use only for /hstack-motion-explain.
purpose: A clear, fast explainer from a small model, made the same way each time, with no screen recordings and no slideshow.
author: shellhaki
version: 0.1.0
disable-model-invocation: true
---

# hstack-motion-explain

You make a video that explains one thing. A voice tells it, and drawings act it out. The video is code: a
[Remotion](https://remotion.dev) project (React, one picture per frame) plus small Python scripts for voice and sound.
No account or API key is needed.

This is the exact method behind an 88 second film about Classfork, a tool that copies live computers for a class.
Its script, source and timing are in `example/`. Resolve every path here from this skill's real directory.

**Use this skill** to explain how something works. For a launch or brand video, use `../hstack-motion/SKILL.md`.

## The five ideas that make it work

1. **Voice first.** Write the words, make the voice, measure the frame of every word. Only then animate.
2. **One hero.** One drawn object stands for the subject and stays on screen for most of the film. Everything happens
   to it: it gets parts, splits, freezes, breaks. A new diagram for each sentence is a slideshow.
3. **The picture does what the word says, on that word.** Voice says "freezes": it freezes in that frame.
4. **Show it, don't write it.** At most six words on screen, used as labels or numbers. Never print the sentence
   the voice is saying.
5. **Something always moves.** Arrivals bounce, things drift, the camera pushes in slowly.

## Do these steps in order. Do not skip a gate.

Keep notes in `.hstack/motion-explain/` in the user's project, and the film in `explainer/`.

### 1. Facts
Write `.hstack/motion-explain/FACTS.md`. Read the README, the code and measured results. For each claim or number you
may use, write where it comes from (file and line, or URL and date). If something is missing, write `[NEED: ...]` and
leave it out of the film. Never invent a number. Never draw a fake screenshot, review or customer.

Write one sentence on top: **"After this film, the viewer can say: ..."** Anything that does not serve it is cut.

### 2. Script
Read `guides/script.md`. Fill in `templates/storyboard.md` as `.hstack/motion-explain/STORYBOARD.md`: the hero, then
one row for each spoken line with the word that triggers the move and a move name from `guides/moves.md`.

**GATE 1.** All of these are true:
- 30 to 120 seconds at 2.9 words a second, pauses included, and inside any limit the user gave.
- Problem first. The product is named only after the viewer knows the problem.
- Every row has a trigger word that is really in its line, and a move that shows what the line says.
- No move is used more than twice, and the hero is in at least two thirds of the rows.

Show the user the storyboard and wait for a yes. If they said to just make it, go on and say so.

### 3. Set up
```bash
cp -R <skill>/kit explainer
cd explainer && bash scripts/setup.sh
```
It needs Node, [uv](https://docs.astral.sh/uv/) and ffmpeg. It downloads the npm packages and a 354 MB voice model
once. Tell the user before you start it.

### 4. Voice and word times
Put the lines in `src/script.json`. Each line is `["name", "text", pause after it in seconds]`. Names are short: `p1`,
`s1`. For now give `sounds.json` an empty `hits` list and an empty `swishes` list. Then:
```bash
bash scripts/voice.sh
```
It prints the length, then the frame of every word. **Copy that list into STORYBOARD.md.** From now on a time in your
code is `say("s2", "server")`, never `289`. Change a line of the script and every move follows it.

**GATE 2.** Length is inside the limit, and no trigger word is in a `GUESSED` list. If one is, choose another word in
that line, or write the word in full ("twenty", not "20"). If the voice says a name badly, add it to `"speak"`, for
example `"Virtax": "Vir-tax"`, and run it again.

### 5. Look
In `src/stage.tsx` set `C` and `FONT` from the product: one ink, one paper, 4 to 6 flat strong colours. Give each
scene its own solid ground colour, and make neighbours differ. No gradients, glow, glass, dark neon look or stock icons.

Draw the hero in `src/shapes.tsx`. Copy the idea of `Machine`: flat shapes, 14 px ink outline, parts that can arrive
one by one, a `lite` version for small sizes, and a live sign (a counter, a light) that shows it is working.

### 6. Scenes
Read `src/scenes/Sample.tsx`, `guides/moves.md` and the matching part of `example/`. Then write **one scene at a
time**, in its own file in `src/scenes/`:

1. Write the scene. Open it 4 to 8 frames before its first word: `from={at("s1") - 6}`.
2. Add it to `src/Film.tsx` in story order.
3. Run `npm run typecheck`.
4. Draw its key frames: `node scripts/still.mjs s1 s2:server+6`.
5. **Open `sheet.png` and look at it** against `guides/review.md`. Fix it before you start the next scene.

Delete `scenes/Sample.tsx` when your first scene works.

**GATE 3.** `python3 scripts/check.py scenes` ends with `All good`.

### 7. Sound
Fill `src/sounds.json`, then run `bash scripts/sound.sh`. One effect for each big move, on the same word:

| The move | `sound` |
|---|---|
| Something heavy lands | `thud` |
| A part arrives (raise `note` for each: 72, 76, 79) | `click` |
| Mouse click | `tick` |
| One becomes many | `climb` with `count` and `every` |
| A crowd appears | `patter` with `count` and `every` |
| Freeze | `ice` |
| Fails, falls to zero | `buzz` |
| Breaks | `crash` |
| Works | `chime` |
| The result or the end | `chord`, with `rise` on the same word if there is time before it |

`swishes` lists the first line of each scene.

**No music under the voice.** Keep `under_voice` at `false`: only effects play while the voice talks, and the music
starts when the last word has ended. So leave at least 2.4 s after the last line. Set it to `true` only if the user asks
for music all the way. Then `starts` is the word where the drums begin, and `quiet` is a list of
`[line, word, line, word]` spans with no drums.

### 8. Render and check
```bash
node scripts/still.mjs     # three frames for every line
bash scripts/render.sh     # out/film.mp4, then the checks
```
Look at the whole sheet once more with `guides/review.md`. Read what the checker HEARD and compare it with the script.

**GATE 4.** `render.sh` ends with `All good`, or you can explain the line that failed.

### 9. Hand over
Give the user the file, its length, and the list of numbers on screen with their sources. Say what you could not check:
you can't hear if the voice sounds right, so ask them to listen to names. Publish nothing without a yes.

## When something goes wrong

| You see | Do |
|---|---|
| `"word" is not in s2. It has: ...` | Use a word from the list it prints. Hyphens split words, apostrophes vanish: `hasnt` |
| `Cannot find ./cues.json` | Run `bash scripts/voice.sh` first |
| A thing shows before its word | Its scale must start at 0: `k={pop(f, say(...))}` |
| A thing stays after its scene | Multiply its scale by `(1 - glide(f, leaveFrame, 8))` |
| The picture feels late | Start the move 3 to 5 frames before the word: `say("s1", "one") - 4` |
| Half the frame is empty | Make the hero bigger, or move it to the middle. Do not add decoration |
| The user says "boring" or "slow" | Cut words from the script first, then split the longest still part with a second move |
| The user says "confusing" | The film shows the clever part before the problem. Reorder the script |
| The same error twice | Stop guessing. Open the matching scene in `example/` and copy how it does it |

## Report
```
SAYS: <the one sentence a viewer can repeat>
LENGTH: <s> of <limit> s, <n> words, <n> lines
HERO: <object>, on screen in <n> of <n> lines
FACTS: <each number on screen → its source>
GATES: storyboard <approved by>, words guessed <n>, check.py scenes <result>, render.sh <result>
LOOKED AT: sheet.png, <n> frames → <what you fixed>
NOT CHECKED: <how names sound, anything else>
```
