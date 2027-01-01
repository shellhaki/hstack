# Looking at the sheet

Open `sheet.png`. Go through it picture by picture. Write one line for each: **frame, what you see, pass or fix**.
"Looks good" for the whole sheet is not a review. A frame taken in the middle of a move may look half done: check the
frame after it before you call it a mistake.

## Each picture
1. **Sound off.** Cover the script. Can you say what is happening? If not, the move is wrong, not the label.
2. **The word.** Is the thing that the voice names the biggest or the newest thing in the frame?
3. **Full.** The subject takes most of the frame. Large empty areas are fine only for the blink before something lands.
4. **Cut off.** No text or hero is cut by an edge, unless the whole row runs out of the frame on purpose.
5. **On top of each other.** No label under a shape, no two texts touching. Later children are drawn on top.
6. **Contrast.** Dark on light colours, white or yellow on ink. Nothing ink on ink. In the first version of the
   Classfork film the bug was drawn on a black screen and nobody could see it. A white lens fixed it.
7. **Few words.** Six or fewer, and none of them is the sentence being spoken.
8. **True.** Every number is in FACTS.md, rounded the honest way. The label says what was measured.

## The whole sheet
1. The ground colour changes from scene to scene.
2. You can follow the hero from picture to picture, and its live sign never jumps back without a reason.
3. No two scenes have the same layout.
4. No run of three pictures looks the same. If it does, add a move there or cut the line.

## The time
`node scripts/still.mjs s2:database-4 s2:database+4` shows the frames around a word. Before it, the thing is absent or
just starting. After it, the thing is there. Check this for each trigger word in the storyboard.
