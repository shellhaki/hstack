# Makes the music and every effect in Python, so there is no licence to clear, and places them on the spoken
# words. What plays where is in src/sounds.json. The notes, tempo and mix are the ones of the sample film.
import json
import numpy as np, soundfile as sf

R = 44100
cues = json.load(open("src/cues.json")); plan = json.load(open("src/sounds.json"))
L = cues["lines"]; end = cues["total"]; N = int(end / 30 * R) + R
def w(line, word, nth=0):
    found = [t for x, t in L[line]["words"] if x == word]
    if len(found) <= nth: raise SystemExit(f'sounds.json: "{word}" ({nth}) is not in {line}')
    return found[nth]

# Instruments. put() adds a sound to a track at a frame: loudness, then left (-1) to right (1).
rng = np.random.default_rng(3) # the same noise every time
music = np.zeros((N, 2)); fx = np.zeros((N, 2))
def w(line, word, nth=0): return [t for x, t in L[line]["words"] if x == word][nth]
def put(bus, frame, a, loud=1.0, pan=0.0):
    i = int(frame / 30 * R)
    if i < 0 or i >= N: return
    a = a[: N - i] * loud; bus[i:i + len(a), 0] += a * min(1, 1 - pan); bus[i:i + len(a), 1] += a * min(1, 1 + pan)
def t_(s): return np.arange(int(s * R)) / R
def env(t, a, d): return np.minimum(1, t / a) * np.exp(-t / d)
def kick(): t = t_(.35); return np.sin(2 * np.pi * (46 * t + 9 * (1 - np.exp(-t * 32)) / 2.2)) * env(t, .001, .11)
def noise(s, d, hi=True):
    t = t_(s); n = rng.normal(size=len(t)); n = np.diff(n, prepend=0) if hi else np.convolve(n, np.ones(24) / 24, "same") * 3
    return n * env(t, .001, d)
def note(hz, s, d, soft=.004, bright=.5):
    t = t_(s); return sum(np.sin(2 * np.pi * hz * k * t) * bright ** (k - 1) * np.exp(-t * (k - 1) * 5) for k in range(1, 6)) * env(t, soft, d)
def bass(hz, s): t = t_(s); return np.tanh(2.2 * np.sin(2 * np.pi * hz * t) + .7 * np.sin(4 * np.pi * hz * t)) * np.minimum(1, t / .005) * np.minimum(1, (s - t) / .03)
def rise(s): t = t_(s); n = rng.normal(size=len(t)); return np.diff(n, prepend=0) * (t / s) ** 2.4
def swish(): t = t_(.42); return np.convolve(rng.normal(size=len(t)), np.ones(9) / 9, "same") * np.sin(np.pi * t / .42) ** 2
H = lambda m: 440 * 2 ** ((m - 69) / 12)

# Music: 120 beats a minute, four chords. With "under_voice" false it starts only when the last word has ended.
# With true it plays all the time: a ticking clock up to "starts", then drums.
# "quiet" is a list of [line, word, line, word] spans that lose their drums: a freeze, a question, a reveal.
BEAT, OFF = 15, 7
ROOTS = [45, 41, 48, 43]; CHORDS = [[57, 60, 64, 67], [57, 60, 65, 69], [55, 60, 64, 67], [55, 59, 62, 67]]  # Am F C G
under = plan["music"]["under_voice"]; talked = max(l["end"] for l in L.values())
starts = w(*plan["music"]["starts"]) if under else 0
quiet = [(w(a, b), w(c, d)) for a, b, c, d in plan["music"]["quiet"]] if under else []
K, HAT, CLAP = kick(), noise(.05, .014), noise(.16, .05) + .5 * noise(.16, .04, False)
for beat, f in enumerate(np.arange(OFF if under else talked + 2, end - 24, BEAT)):
    bar = beat // 4; root, chord = ROOTS[(bar // 2) % 4], CHORDS[(bar // 2) % 4]
    still = any(a <= f < b for a, b in quiet)
    if f < starts:
        put(music, f, note(H(69 if beat % 2 else 76), .08, .02, .001), .16); put(music, f, bass(H(33), .2), .10); continue
    if still:
        if beat % 2 == 0: put(music, f, note(H(chord[beat // 2 % 4] + 24), 1.4, .5), .07, .5 * (-1) ** (beat // 2))
    else:
        put(music, f, K, .62)
        if beat % 2: put(music, f, CLAP, .10)
        for q in (0, .5): put(music, f + q * BEAT, HAT, .05 if q else .025, .3)
        for q, up in ((0, 0), (.5, 12), (.75, 0)): put(music, f + q * BEAT, bass(H(root - 12 + up), .11), .13)
        for q in (0, .25, .5, .75) if f > end / 2 else (0, .5):  # twice as busy in the second half
            j = int((beat + q) * 4); put(music, f + q * BEAT, note(H(chord[j * 3 % 4] + 12 + 12 * (j % 5 == 0)), .3, .09), .05, .45 * np.sin(j))
    if beat % 8 == 0:
        for m in chord: t = t_(4.2); put(music, f, np.sin(2 * np.pi * H(m) * t) * np.sin(np.pi * t / 4.2) ** .7, .022, (m % 3 - 1) * .4)

# Effects, one kind for each kind of move.
def play(kind, f, m=72, count=1, every=1):
    if kind == "thud": put(fx, f, K, .7); put(fx, f, noise(.3, .07, False), .17)                     # something heavy lands
    elif kind == "click": put(fx, f, note(H(m), .22, .05, .001), .15)                                # a part arrives
    elif kind == "tick": put(fx, f, noise(.03, .008), .35)                                           # a mouse click
    elif kind == "chime": [put(fx, f, note(H(x), .9, .25), .07) for x in (72, 76, 79, 84)]           # it works, all at once
    elif kind == "ice": [put(fx, f + i * 2, note(H(x), 2.2, .8, .002, .3), .05) for i, x in enumerate((84, 88, 91, 96, 100))]
    elif kind == "buzz": put(fx, f, bass(H(38), .35), .2)                                            # it fails
    elif kind == "crash": put(fx, f, noise(.7, .14), .22); put(fx, f, K, .6)                         # it breaks
    elif kind == "chord": [put(fx, f, note(H(x), 2.8, .9), .075) for x in (53, 60, 64, 69, 72, 76)]  # the win, the end
    elif kind == "rise": put(fx, f - 48, rise(1.6), .10)                                             # 1.6 s before a reveal
    elif kind == "patter": [put(fx, f + i * every, note(H([60, 62, 64, 67, 69][i % 5] + 12), .12, .03, .001), .05, np.sin(i)) for i in range(count)]
    elif kind == "climb": [put(fx, f + i * every, note(H(64 + 24 * i / max(1, count - 1)), .2, .05, .001), .13) for i in range(count)]
    else: raise SystemExit(f'sounds.json: no sound called "{kind}"')
for h in plan["hits"]:
    play(h["sound"], w(h["line"], h["word"], h.get("nth", 0)) + h.get("plus", 0), h.get("note", 72), h.get("count", 1), h.get("every", 1))
for name in plan["swishes"]: put(fx, L[name]["at"] - 11, swish(), .22)  # a scene opens

# The mix: music drops by half under the voice, effects by a third, and the last second fades out.
voice, r = sf.read("public/voice.wav")
level = np.interp(np.arange(N) / R, np.arange(len(voice)) / r, np.abs(voice), right=0)
level = np.add.reduceat(level, np.arange(0, N, 441)) / 441
level = np.interp(np.arange(N), np.arange(len(level)) * 441, np.convolve(level, np.ones(22) / 22, "same"))
talk = np.clip(level / .03, 0, 1)[:, None]
fade = np.clip((end / 30 - np.arange(N) / R) / 1.1, 0, 1)[:, None]
mix = np.tanh((music * (1 - .55 * talk) + fx * (1 - .3 * talk)) * 1.1 * fade) * .62
sf.write("public/sound.wav", mix[: int(end / 30 * R)], R)
print(f"sound: {end / 30:.1f} s, {len(plan['hits'])} effects, peak {abs(mix).max():.2f}")
