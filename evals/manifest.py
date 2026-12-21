"""Record comparison inputs before the first agent starts."""
import hashlib
import json
from pathlib import Path
import sys


def fingerprint(root, paths):
    digest = hashlib.sha256()
    for file in sorted(paths):
        if file.is_file():
            digest.update(str(file.relative_to(root)).encode() + b"\0")
            digest.update(hashlib.sha256(file.read_bytes()).digest())
    return digest.hexdigest()


def main():
    out, agent, model, *tasks = sys.argv[1:]
    directory = Path(out)
    if any(directory.iterdir()) or len(set(tasks)) != len(tasks):
        sys.exit("Use an empty round directory and distinct tasks")
    here = Path(__file__).resolve().parent
    skills = Path.home() / ".config/hstack/skills"
    if not (skills / "hstack/SKILL.md").is_file():
        sys.exit("Install the hstack skills before running a comparison")
    inputs = [here / "grade.sh", here / "run-round.sh"]
    for task in tasks:
        for part in ("task", "hidden"):
            inputs.extend((here / "tasks" / task / part).rglob("*"))
    data = dict(agent=agent, model=model, tasks=sorted(tasks),
                suite=fingerprint(here, inputs), skills=fingerprint(skills, skills.rglob("*")))
    with (directory / "round.json").open("x") as output:
        json.dump(data, output, indent=2)


if __name__ == "__main__":
    main()
