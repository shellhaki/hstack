# Listens to the voice, line by line, and writes the frame of every word to src/cues.json.
import difflib, json, re
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel

model = WhisperModel("small.en", compute_type="int8")
voice, rate = sf.read("public/voice.wav", dtype="float32")
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
out, missed = {}, 0
for l in json.load(open("src/lines.json")):
    a = voice[int(l["at"] * rate): int(l["end"] * rate)]
    a = np.interp(np.arange(0, len(a), rate / 16000), np.arange(len(a)), a).astype(np.float32)
    # The prompt tells the recogniser the text, so it writes "twenty" and not "20".
    heard = [w for s in model.transcribe(a, word_timestamps=True, initial_prompt=l["text"])[0] for w in s.words]
    want = [w for w in map(norm, l["text"].replace("-", " ").split()) if w]
    got, times = [norm(w.word) for w in heard], [None] * len(want)
    for i, j, n in difflib.SequenceMatcher(None, want, got, autojunk=False).get_matching_blocks():
        for k in range(n): times[i + k] = heard[j + k].start
    miss = [want[i] for i, t in enumerate(times) if t is None]; missed += len(miss)
    # A word it did not hear gets a time between its neighbours.
    known = [(-1, 0.0)] + [(i, t) for i, t in enumerate(times) if t is not None] + [(len(want), l["end"] - l["at"])]
    for i, t in enumerate(times):
        if t is None:
            (a0, t0), (a1, t1) = max(k for k in known if k[0] < i), min(k for k in known if k[0] > i)
            times[i] = t0 + (t1 - t0) * (i - a0) / (a1 - a0)
    out[l["name"]] = {"at": round(l["at"] * 30), "end": round(l["end"] * 30), "words": [[w, round((l["at"] + t) * 30)] for w, t in zip(want, times)]}
    print(l["name"], out[l["name"]]["at"], out[l["name"]]["end"], f"GUESSED {miss}" if miss else "", " ".join(f"{w}@{t}" for w, t in out[l["name"]]["words"]))
json.dump({"lines": out, "total": round(len(voice) / rate * 30)}, open("src/cues.json", "w"))
print(f"cues: {missed} words guessed" + (". Do not hang a big move on a guessed word." if missed else ""))
