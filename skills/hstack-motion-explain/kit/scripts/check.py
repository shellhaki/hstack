# check.py scenes   reads the code for the mistakes that make a film look cheap or drift from the voice
# check.py film     checks out/film.mp4: length, loudness, still moments and what the voice says
import difflib, json, pathlib, re, subprocess, sys

bad = []
def rule(ok, text):
    print("ok   " if ok else "FAIL ", text)
    if not ok: bad.append(text)
words = lambda t: re.sub(r"[^a-z0-9 ]", "", t.lower().replace("-", " ")).split()
script = json.load(open("src/script.json"))

def scenes():
    files = [p for p in pathlib.Path("src").rglob("*.tsx") if p.name not in ("stage.tsx", "shapes.tsx", "Root.tsx")]
    code = {p: re.sub(r"/\*.*?\*/|(?<!:)//[^\n]*", lambda m: "\n" * m[0].count("\n"), p.read_text(), flags=re.S) for p in files}
    whole = "\n".join(code.values())
    rule(not pathlib.Path("src/scenes/Sample.tsx").exists(), "the sample scene is deleted")
    for name, *_ in script["lines"]:
        rule(re.search(rf'(?:say|at|end)\("{name}"', whole), f"something happens on line {name}")
    for p, text in code.items():
        for n, row in enumerate(text.split("\n"), 1):
            where = f"{p}:{n}"
            if re.search(r"\b(?:pop|glide|hit|ramp|between)\(f, \d{2,}", row): rule(False, f"{where} a move starts at a typed frame number. Use say() or at()")
            if re.search(r"Math\.random|Date\.now|setTimeout|requestAnimationFrame|transition:|@keyframes", row): rule(False, f"{where} motion that does not come from the frame number")
            if re.search(r"overflow: ?[\"']hidden", row) and "translateY" in row: rule(False, f"{where} text that rolls up out of a line")
            if re.search(r"\.split\([\"'] ?[\"']\)", row): rule(False, f"{where} text animated word by word or letter by letter")
            for size in re.findall(r"<T [^>]*?size=\{(\d+)\}", row):
                if int(size) < 34: rule(False, f"{where} text of {size} px. Nobody can read it on a phone")

def film():
    import numpy as np
    from faster_whisper import WhisperModel
    f = "out/film.mp4"
    def tool(*a): return subprocess.run(a, capture_output=True, text=True, check=True)
    info = json.loads(tool("ffprobe", "-v", "error", "-show_entries", "stream=codec_name,width,height:format=duration", "-of", "json", f).stdout)
    seconds, limit = float(info["format"]["duration"]), float(script.get("max_seconds", 120))
    rule(seconds <= limit, f"length {seconds:.1f} s, limit {limit:.0f} s")
    rule(any(s.get("width") == 1920 and s.get("height") == 1080 for s in info["streams"]), "1920 x 1080")
    log = tool("ffmpeg", "-hide_banner", "-i", f, "-af", "loudnorm=print_format=summary", "-vf", "freezedetect=n=0.0005:d=1", "-f", "null", "-").stderr
    loud, peak = (float(re.search(rf"Input {x}:\s+(-?[\d.]+)", log)[1]) for x in ("Integrated", "True Peak"))
    rule(-17 <= loud <= -13, f"loudness {loud} LUFS, wanted -17 to -13"); rule(peak <= -1, f"true peak {peak} dBTP, wanted -1 or less")
    still = re.findall(r"freeze_start: ([\d.]+)", log)
    rule(not still, "no still picture of one second or more" + (f": stuck at {', '.join(still)} s" if still else ""))
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    said = " ".join(s.text for s in WhisperModel("small.en", compute_type="int8").transcribe(np.frombuffer(raw, np.float32), vad_filter=False)[0])
    same = difflib.SequenceMatcher(None, words(" ".join(l[1] for l in script["lines"])), words(said), autojunk=False).ratio()
    # Numbers come back as digits and names as other words, so this is a guide. Read the text yourself.
    rule(same > .75, f"the voice matches the script: {same:.0%}"); print("\nHEARD:", said.strip())

if sys.argv[1:] not in (["scenes"], ["film"]): sys.exit("usage: check.py scenes | film")
{"scenes": scenes, "film": film}[sys.argv[1]]()
print(f"\n{len(bad)} to fix" if bad else "\nAll good"); sys.exit(1 if bad else 0)
