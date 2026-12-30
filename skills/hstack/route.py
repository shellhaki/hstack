"""Offline candidate lookup. Reads local skill metadata only, never executes a task."""
from functools import lru_cache
import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
UI = set("visual a11y responsive forms dashboard ui-test interaction design-system mobile desktop art-direction typography composition palette critique fidelity product assets motion-ui platform-ui ui-deslop ui-app-screens ui-logo ui-spec".split())


@lru_cache(maxsize=1)
def index():
    rules = []
    for line in (ROOT / "DOMAINS.md").read_text().splitlines():
        if not line.startswith("| hstack-"):
            continue
        _, name, signals, _ = (part.strip() for part in line.split("|"))
        for signal in [name] + signals.casefold().split(", "):
            extension = signal.startswith(".") and signal != ".net"
            prefix = "" if extension else r"(?<![\w-])"
            rules.append((name[7:], signal, extension, re.compile(prefix + re.escape(signal) + r"(?![\w-])")))
    return rules


def candidates(text):
    # Keep ordinary phrases such as "go through" from selecting a language.
    text = re.sub(r"(?<![.\w])go(?= (?:through|ahead|over|back|to)\b)", "", text, flags=re.I).casefold()
    # Framework names are not file extensions.
    filenames = re.sub(r"\b(?:next|node|vue|nuxt|express|three)\.js\b", "", text)
    hits = {}
    for key, signal, extension, pattern in index():
        if pattern.search(filenames if extension else text):
            hits.setdefault(key, signal)
    # Scope exclusions to the named item. Keep access and data checks even on reviews.
    for excluded in re.findall(r"\b(?:no|without|skip|avoid) (?:any )?(?:new )?([a-z-]+)", text):
        for key in list(hits):
            if key not in ("security", "data") and hits[key] == excluded:
                del hits[key]
    if "preserve" in text and "visual identity" in text and not re.search(r"redesign|new identity|art direction", text):
        hits.pop("art-direction", None)
    # Animating a 3D scene is not interface motion.
    if "blender" in hits and hits.get("interaction") == "animation":
        del hits["interaction"]
    if "motion-ui" in hits:
        hits.setdefault("interaction", "motion-ui")
    if "recovery" in hits:
        hits.setdefault("debug", "recovery")
    if hits.keys() & UI:
        hits.setdefault("ui", "visible interface")
    if "forms" in hits:
        hits.setdefault("a11y", "form controls")
    priority = ("security", "data", "ui", "ui-app-screens", "ui-logo", "ui-spec", "recovery", "review")
    order = sorted(hits, key=lambda key: (priority.index(key) if key in priority else len(priority), key))
    return {key: hits[key] for key in order}


def routes(text):
    return list(candidates(text))


@lru_cache(maxsize=1)
def catalog():
    """Only packaged skill directories. Never search the caller's project or load plugins."""
    entries = {}
    for pattern in ("hstack*/SKILL.md", "hstack/*/*/SKILL.md",
                    "hstack/languages/go/*/SKILL.md", "hstack-*/guides/*/SKILL.md"):
        for path in sorted(ROOT.parent.glob(pattern)):
            with path.open(encoding="utf-8") as stream:
                if stream.readline().strip() != "---":
                    continue
                header = stream.readline().strip()
            if not re.fullmatch(r"name: hstack(?:-[a-z0-9-]+)?", header):
                continue
            name = header[6:]
            if name in entries:
                raise ValueError("duplicate skill " + name)
            entries[name] = path
    return entries


def resolve(key):
    name = key.lstrip("/$")
    if name != "hstack" and not name.startswith("hstack-"):
        name = "hstack-" + name
    if name not in catalog():
        raise ValueError("unknown guide " + name + " (see --list)")
    return catalog()[name]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    method = parser.add_mutually_exclusive_group()
    method.add_argument("--list", action="store_true", help="list all manual invocations")
    method.add_argument("--guide", action="append", help="open a named guide, repeat for more")
    parser.add_argument("--compact", action="store_true", help="defer secondary matches by name")
    parser.add_argument("--read", action="store_true", help="print the selected guide bodies")
    parser.add_argument("--why", action="store_true", help="show matched signals on stderr")
    args = parser.parse_args()
    if args.list:
        for name in sorted(catalog()):
            print("/" + name)
        return
    if args.guide:
        matches = dict.fromkeys(args.guide, "manual")
    else:
        matches = candidates(sys.stdin.read())
        if args.compact:
            first = [key for i, key in enumerate(matches) if i < 2 or key in ("security", "data", "ui")]
            later = [key for key in matches if key not in first]
            if later:
                print("Revisit by phase:", ", ".join(later), file=sys.stderr)
            matches = {key: matches[key] for key in first}
    try:
        selected = [(key, resolve(key)) for key in matches]
    except ValueError as error:
        parser.error(str(error))
    for key, path in selected:
        if args.why:
            print(key, "matched", matches[key], file=sys.stderr)
        print(path)
        if args.read or args.guide:
            print(path.read_text(encoding="utf-8").split("\n---\n", 1)[-1].strip())


if __name__ == "__main__":
    main()
