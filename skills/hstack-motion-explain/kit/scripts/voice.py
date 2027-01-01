# Speaks each line of src/script.json with Kokoro, an open speech model (Apache 2.0), in one voice track.
import json, os, re
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

folder = os.environ.get("EXPLAIN_VOICE_DIR", os.path.expanduser("~/.cache/hstack-motion-explain"))
script = json.load(open("src/script.json"))
k = Kokoro(f"{folder}/kokoro-v1.0.onnx", f"{folder}/voices-v1.0.bin")
RATE = 24000
parts, at, lines = [np.zeros(int(.35 * RATE), np.float32)], int(.35 * RATE), []
names = [name for name, *_ in script["lines"]]
if len(set(names)) != len(names): raise SystemExit("Two lines have the same name in script.json")
for name, text, after in script["lines"]:
    spoken = text
    # "speak" holds names the voice says badly: {"Virtax": "Vir-tax"}. The screen and the cues keep the real name.
    for word, sounds_like in script.get("speak", {}).items():
        spoken = re.sub(rf"\b{re.escape(word)}\b", lambda _: sounds_like, spoken)
    a, rate = k.create(spoken, voice=script["voice"], speed=script["speed"], lang="en-us")
    assert rate == RATE
    loud = np.where(np.abs(a) > .01)[0]           # cut the silence Kokoro adds, so the pauses are ours
    a = a[max(0, loud[0] - 480): loud[-1] + 1400]
    lines.append({"name": name, "text": text, "at": at / RATE, "end": (at + len(a)) / RATE})
    rest = np.zeros(int(after * RATE), np.float32)
    parts += [a, rest]; at += len(a) + len(rest)
os.makedirs("public", exist_ok=True)
sf.write("public/voice.wav", np.concatenate(parts), RATE)
json.dump(lines, open("src/lines.json", "w"), indent=1)
words = sum(len(l["text"].split()) for l in lines)
print(f"voice: {at / RATE:.1f} s, {words} words, {words / (at / RATE):.1f} words a second")
