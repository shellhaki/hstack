# The music and every sound, made here and placed on the spoken words.
import json, sys, numpy as np, soundfile as sf
R = 44100; cues = json.load(open("src/cues.json")); L = cues["lines"]; credits = cues["total"] - 16; end = credits + 114; N = int(end / 30 * R) + R
rng = np.random.default_rng(3); music = np.zeros((N, 2)); fx = np.zeros((N, 2))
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
BEAT, OFF = 15, 7
ROOTS = [45, 41, 48, 43]; CH = [[57, 60, 64, 67], [57, 60, 65, 69], [55, 60, 64, 67], [55, 59, 62, 67]]  # Am F C G
drop, freeze, wake, win = w("s1", "one"), w("h2", "freezes"), w("h3", "wakes"), w("g3", "won")
build, far = L["b1"]["at"], L["g1"]["at"]
K, HAT, CLAP = kick(), noise(.05, .014), noise(.16, .05) + .5 * noise(.16, .04, False)
beat = 0
# No music under the voice. It starts when the last word has ended.
talked = max(l["end"] for l in L.values())
for f in np.arange(talked + 2, end - 24, BEAT):
    bar = beat // 4; root, chord = ROOTS[(bar // 2) % 4], CH[(bar // 2) % 4]
    intro, cold, quiet = f < drop, freeze <= f < wake, far <= f < w("g1", "forked")
    if intro:
        put(music, f, note(H(69 if beat % 2 else 76), .08, .02, .001), .16); put(music, f, bass(H(33), .2), .10)
    elif cold:
        if beat % 2 == 0: put(music, f, note(H(chord[beat // 2 % 4] + 24), 1.4, .5), .07, .5 * (-1) ** beat)
    else:
        if not quiet: put(music, f, K, .62)
        if beat % 2 and not quiet: put(music, f, CLAP, .10)
        for q in (0, .5) if not quiet else (0,): put(music, f + q * BEAT, HAT, .05 if q else .025, .3)
        for q, up in ((0, 0), (.5, 12), (.75, 0)): put(music, f + q * BEAT, bass(H(root - 12 + up), .11), .13)
        fast = f > build
        for q in ((0, .25, .5, .75) if fast else (0, .5)):
            j = int((beat + q) * 4) ; put(music, f + q * BEAT, note(H(chord[j * 3 % 4] + 12 + 12 * (j % 5 == 0)), .3, .09), .05, .45 * np.sin(j))
    if beat % 8 == 0 and not intro:
        for m in chord: t = t_(4.2); put(music, f, np.sin(2 * np.pi * H(m) * t) * np.sin(np.pi * t / 4.2) ** .7, .022, (m % 3 - 1) * .4)
    beat += 1
click = lambda m, l=.1, p=0.0: lambda f: put(fx, f, note(H(m), .22, .05, .001), l, p)
pent = [60, 62, 64, 67, 69]
for i in range(30):
    for at, l in ((8 + (i * 11 % 30) * .55, .05), (w("p1", "thirty", 1) + (i * 11 % 30) * .55, .05)): put(fx, at, note(H(pent[i % 5] + 12), .12, .03, .001), l, np.sin(i))
    put(fx, w("p1", "thirty", 2) + (i * 11 % 30) * .45, bass(H(40 + i % 7), .07), .05, np.sin(i))
thud = lambda f, l=.7: (put(fx, f, K, l), put(fx, f, noise(.3, .07, False), l * .25))
for f in (drop + 2, w("b3", "virtax") - 2, w("b4", "one"), win, freeze): thud(f)
for a, b in (("files", 72), ("database", 76), ("server", 79)): click(b, .16)(w("s2", a))
for k, d in enumerate((0, 7, 14, 21, 28)): click(64 + k * 4, .15)(w("s3", "every") - 8 + d); click(52 + k * 4, .10)(w("s3", "every") - 8 + d)
for k, d in enumerate((0, 6, 12, 18, 24)): click(64 + k * 4, .13)(w("g1", "forked") + d)
put(fx, w("s3", "click"), noise(.03, .008), .35)
for m in (72, 76, 79, 84): put(fx, w("s4", "instant"), note(H(m), .9, .25), .07)
for m in (84, 88, 91, 96, 100): put(fx, freeze + (m - 84) * .5, note(H(m), 2.2, .8, .002, .3), .05, .6 * np.sin(m))
for i in range(3): click(72 + i * 4, .14)(wake + i * 3); click(67 + i * 5, .12)(w("h2", ("processor", "disk", "memory")[i])); click(76 + i * 3, .12)(w("m1", "changes") + i * 7)
put(fx, w("h1", "zero"), bass(H(38), .35), .2)
put(fx, w("m2", "two") - 2, note(H(84), .7, .2), .12); put(fx, w("u1", "copy") + 6, note(H(88), .6, .18), .14); put(fx, w("u1", "copy") + 6, K, .4)
put(fx, w("u2", "broken"), noise(.7, .14), .22); thud(w("u2", "broken"), .6)
for m in (67, 72, 76): put(fx, w("u2", "fresh"), note(H(m), .7, .2), .09)
for i, x in enumerate(("machines", "forks", "networks", "terminals")): click(67 + [0, 5, 9, 12][i], .16)(w("b4", x))
for i in range(24): put(fx, w("b3", "needs") + i * 11, bass(H(52 - i % 6), .05), .03) if w("b3", "needs") + i * 11 < w("b4", "one") else None
for d in (9, 15, 20, 26, 31, 39): click(57 + d % 7, .1)(w("b5", "nobody") + d)
last = w("g3", "computers"); a3 = w("g2", "again", 2)
for i in range(49): put(fx, a3 + (last - a3) * i / 49, note(H(48 + i * .8), .09, .03, .001), .06, .5 * np.sin(i))
put(fx, win - 48, rise(1.6), .10)
for m in (57, 64, 69, 72, 76, 81): put(fx, win, note(H(m), 2.6, .8), .08)
for name in ("s1", "h1", "m1", "m2", "u1", "b1", "b3", "b5", "g1", "e1"): put(fx, L[name]["at"] - 11, swish(), .22)
for m in (53, 60, 64, 69, 72, 76): put(fx, talked + 2, note(H(m), 4.5, 1.4), .07)
put(fx, credits - 6, swish(), .22)
for i in range(3): thud(credits + 15 + i * 8, .45); click(67 + i * 5, .14)(credits + 15 + i * 8)
for m in (53, 60, 64, 69, 72, 76): put(fx, credits + 31, note(H(m), 3, 1), .07)
voice, r = sf.read("public/voice.wav"); x = np.interp(np.arange(N) / R, np.arange(len(voice)) / r, np.abs(voice), right=0)
hold = np.convolve(x, np.ones(int(.18 * R)) / (.18 * R), "same") if N < 4e5 else np.add.reduceat(x, np.arange(0, N, 441)) / 441
if len(hold) < N: k = np.ones(22) / 22; hold = np.interp(np.arange(N), np.arange(len(hold)) * 441, np.convolve(hold, k, "same"))
duck = 1 - .55 * np.clip(hold / .03, 0, 1)
mix = music * duck[:, None] + fx * (1 - .3 * np.clip(hold / .03, 0, 1))[:, None]
fade = np.clip((end / 30 - np.arange(N) / R) / 1.1, 0, 1)[:, None]; mix = np.tanh(mix * 1.1 * fade) * .62
sf.write("public/music.wav", mix[: int(end / 30 * R)], R); print("peak", abs(mix).max().round(2))
