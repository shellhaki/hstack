"""Compare matched model trials from run-round.sh without opening transcripts or modifying them."""
import argparse
from collections import Counter
import json
from pathlib import Path
import re
import sys


def metadata(directory):
    file = directory / "round.json"
    if not file.exists():
        return None
    data = json.loads(file.read_text())
    if not isinstance(data, dict) or any(not isinstance(data.get(key), str) or not data[key]
                                         for key in ("agent", "model", "suite", "skills")):
        raise ValueError(f"invalid round metadata: {file}")
    tasks = data.get("tasks")
    if not isinstance(tasks, list) or not tasks or not all(isinstance(t, str) for t in tasks):
        raise ValueError(f"invalid task list: {file}")
    return data


def read_round(directory, manifest):
    for status in directory.glob("*.exit"):
        if status.read_text().strip() != "0" or not status.with_suffix(".grade").is_file():
            raise ValueError(f"failed or ungraded trial: {status}")
    pairs = {}
    for file in sorted(directory.glob("*.grade")):
        task, _, mode = file.stem.rpartition(".")
        if mode not in ("plain", "hstack"):
            continue
        lines = file.read_text().splitlines()
        match = re.match(re.escape(task) + r" hidden (\d+)/(\d+) · own tests (\d+)", lines[0] if lines else "")
        if not task or not match:
            raise ValueError(f"invalid grade: {file}")
        passed, total, _ = map(int, match.groups())
        if total <= 0 or passed > total:
            raise ValueError(f"invalid test counts: {file}")
        status = file.with_suffix(".exit")
        if manifest and not status.is_file():
            raise ValueError(f"missing agent status: {status}")
        pairs.setdefault(task, {})[mode] = (passed, total)
    if manifest and sorted(pairs) != manifest["tasks"]:
        raise ValueError(f"grades differ from the planned tasks: {directory}")
    if not pairs:
        raise ValueError(f"no grades: {directory}")
    for task, row in pairs.items():
        if len(row) != 2 or row["plain"][1] != row["hstack"][1]:
            raise ValueError(f"unpaired or different denominators: {directory}/{task}")
    return pairs


def compare(directories):
    if not directories or len({d.resolve() for d in directories}) != len(directories):
        raise ValueError("provide distinct round directories")
    manifest = metadata(directories[0])
    if any(metadata(d) != manifest for d in directories[1:]):
        raise ValueError("different agent, model, tasks, suite or skills across rounds")
    rounds = [read_round(d, manifest) for d in directories]
    signature = {t: pair["plain"][1] for t, pair in rounds[0].items()}
    for pairs in rounds[1:]:
        if {t: pair["plain"][1] for t, pair in pairs.items()} != signature:
            raise ValueError("rounds have different tasks or denominators")
    totals = Counter(plain=0, hstack=0, checks=0, wins=0, ties=0, losses=0)
    details = {}
    for task, size in sorted(signature.items()):
        plain = [r[task]["plain"][0] for r in rounds]
        guided = [r[task]["hstack"][0] for r in rounds]
        delta = [g - p for p, g in zip(plain, guided)]
        totals.update(plain=sum(plain), hstack=sum(guided), checks=size * len(rounds))
        totals.update("wins" if n > 0 else "losses" if n < 0 else "ties" for n in delta)
        details[task] = {"delta_by_round": delta, "all_pass_plain": plain.count(size),
                         "all_pass_hstack": guided.count(size), "checks_per_trial": size}
    return {"manifest": manifest, "rounds": len(rounds), "totals": dict(totals), "tasks": details,
            "recurring_misses": [t for t, v in details.items() if len(rounds)-v["all_pass_hstack"] >= 2],
            "regressions": [t for t, v in details.items() if min(v["delta_by_round"]) < 0]}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("round", type=Path, nargs="+")
    parser.add_argument("--fail-on-regression", action="store_true")
    args = parser.parse_args()
    try:
        report = compare(args.round)
    except (ValueError, OSError) as err:
        parser.error(str(err))
    print(json.dumps(report, indent=2))
    if args.fail_on_regression and report["regressions"]:
        sys.exit(1)
