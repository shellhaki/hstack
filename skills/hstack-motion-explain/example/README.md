# How the Classfork film was made

88 seconds, 1920 x 1080, 30 frames a second. 243 spoken words in 22 lines, 9 story scenes and a credits screen. It
explains [Classfork](https://github.com/shellhaki/classfork), which copies one running computer for a whole class.

These files are for reading. They need data and helpers that are not here, so do not copy them whole into a film.

| File | What it is |
|---|---|
| `script.json` | The whole script, in the format of the kit |
| `Idea.tsx` | Scenes Problem, Solution, How, Memory, Help |
| `Build.tsx` | Scenes Parts, Networks, Game, End, Credits |
| `sound.py` | The music and effects of this film. The kit's `scripts/sound.py` is the general version |

In the two scene files, `./kit` held the colours, `ramp` and a board drawing, and `./stage` held the rest. In the kit
these are `stage.tsx` (tools and colours) and `shapes.tsx` (drawings).

## What happened, in order
1. **The first cut failed.** It had screen recordings, ran for 2 minutes 50 seconds, opened with the 2048 demo and let
   its text roll in word by word. The verdict: confusing, slow, boring, and the voice did not match the picture.
2. **New script first.** Problem, idea, how, in use, how we built it, proof. The game moved to the last fifth.
3. **Voice, then word times.** Kokoro read 22 lines at speed 1.12. Faster-whisper found the frame of every word.
4. **One hero.** A computer with a file, a database and a counter. The counter carries the main claim: a copy goes on
   from 44, a container starts again from 0.
5. **Scenes as functions of words.** Every big move starts at `say(line, word)`.
6. **Stills before video.** About 50 single frames were drawn and looked at on sheets. They showed a "?" too small on a
   black machine, a bug nobody could see on a black screen, a scene that was off centre, and counters that jumped back.
7. **Sound from the same word list.** So a hit can't drift from its picture. Music first played under the whole voice.
   It was taken out: now only effects play while the voice talks, and the music starts after the last word, at 82 s.
8. **Render, then check the file:** length, loudness, still moments, and a recogniser that listens to the voice.
   Two faults came up. The name "virtax" sounded like "verdax", fixed by writing "Vir-tax" for the voice only. A few shots
   stood still for a second, fixed by the slow camera push that is now in `<Scene>`.

## Line by line
| Line | Starts (s) | Scene, ground | Voice | Picture |
|---|---|---|---|---|
| p1 | 0.3 | `Problem`, yellow | Thirty students. Thirty laptops. Thirty different problems. | 30 people pop in on the first "thirty", a laptop covers each on the second, an error fills each screen on the third |
| p2 | 3.8 |  | And the lesson hasn't even started. | A clock hand sweeps round and wipes the next colour in |
| s1 | 5.9 | `Solution`, orange | So the teacher sets up just one machine. | The teacher pops in on "teacher", one machine drops in on "one" |
| s2 | 8.0 |  | Files. A database. A server, already running. | File, database and server pop into the machine on their words. Its counter runs to 43 |
| s3 | 11.0 |  | Then, one click, and every student gets a live copy. | Cursor clicks on "click". On "every" it doubles five times to 24. On "live" each copy gets its own colour |
| s4 | 14.2 |  | Not a fresh install. The same running machine, at the same instant. | An "Installing 3%" card is struck out on "install". On "instant" all 24 counters go to 44 together |
| h1 | 18.4 | `How`, sand | How? A container only copies files. So every copy starts again, from zero. | 24 machines gather into one. Only its file flies to the copy on "files". The copy shows 0 on "zero" |
| h2 | 23.4 |  | Virtax freezes the whole machine. Processor, disk, and memory. | On "freezes" ice covers it and blue floods the frame. Processor, disk and memory drop out of it on their words |
| h3 | 27.3 |  | So every copy wakes up in the middle of what it was doing. | Three frozen copies drop in, thaw on "wakes" and go on counting from 50 |
| m1 | 30.2 | `Memory`, white | And the copies share their memory, until one of them changes something. | Lines draw to one shared grid on "share". On "changes" three orange pages leave it, one for each machine |
| m2 | 33.8 |  | Twenty-eight machines were promised twenty-eight gigabytes. Hard at work, they added just two. | 28 blocks fill up while the number counts to 28. They shake on "hard". All but two go pale, and 2.1 GiB stands there |
| u1 | 39.1 | `Help`, green | Stuck? The teacher forks the student's machine, and finds the bug in the copy, while the student keeps typing. | The machine goes black with a "?". A copy peels off on "forks", the lens finds the bug on "bug", it turns into a tick on "copy", keys keep moving on "keeps" |
| u2 | 44.9 |  | Broken? Reset. A fresh machine, in under a second. | It shatters on "broken". A new one snaps in on "fresh" and a ring closes around it by "second" |
| b1 | 48.2 | `Parts`, violet | Here's how we built it. | The browser pops in |
| b2 | 49.5 |  | The browser talks to our Go server, live. | A cable reaches the Go server, packets run both ways, the browser lights up on "live" |
| b3 | 51.8 |  | The server needs to talk to Virtax. But Virtax had no SDK for Go. | The camera moves right. Packets fall into the gap before virtax. A "?" on "no" |
| b4 | 56.5 |  | So we wrote one. Machines, forks, networks, live terminals. | "Our Go SDK" slams into the gap on "one" and the scene shakes. Four labels pop in on their words |
| b5 | 60.2 | `Networks`, sand | And every student gets a private network, so nobody can reach anybody else. | The camera dives into virtax. Rings close on "private", packets bounce off on "nobody" |
| g1 | 64.7 | `Game`, sand | So, how far can this go? We put a game inside one machine, and forked it twenty-four ways. | The hero shows a 2048 board on "game" and splits into 24 on "forked" |
| g2 | 69.8 |  | Keep the best one. Fork it again. And again. And again. | Lost boards go dark. The best grows on "best". It becomes a family tree that grows faster on each "again" |
| g3 | 73.3 |  | One thousand, one hundred and seventy-six computers later, it won. And the game never restarted. | The count reaches 1,176 by "computers". Yellow floods in with the winning board on "won", "0 restarts" on "never" |
| e1 | 79.4 | `End`, orange | Classfork. One live computer, for the whole class. | Logo, then the repository link on "live", between two moving rows of machines |
| - | 83.9 | `Credits`, yellow | (music only) | "Built by", then three bars with X handles slam in from alternating sides |
