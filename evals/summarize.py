#!/usr/bin/env python3
"""Summarizes an eval round written by run-round.sh: hidden tests, own tests, tokens, cost, time."""
import json, re, sys
from pathlib import Path

out = Path(sys.argv[1])


def usage(log: Path):
    """Returns (output tokens, total tokens, cost USD or None) from a claude or muse log."""
    text = log.read_text(errors="replace") if log.exists() else ""
    try:
        d = json.loads(text)
        u = d.get("usage", {})
        tot = sum(u.get(k, 0) for k in ("input_tokens", "output_tokens",
                                         "cache_read_input_tokens", "cache_creation_input_tokens"))
        return u.get("output_tokens", 0), tot, d.get("total_cost_usd")
    except (json.JSONDecodeError, AttributeError):
        pass
    o = t = 0
    for line in text.splitlines():
        try:
            ev = json.loads(line)
        except json.JSONDecodeError:
            continue
        if ev.get("payload_type") == "run.usage":
            for m in ev["payload"].get("models", []):
                o = m.get("output_tokens", 0)
                t = m.get("input_tokens", 0) + o
    return o, t, None


rows, tot = [], {}
for g in sorted(out.glob("*.grade")):
    task, mode = g.stem.rsplit(".", 1)
    line = g.read_text().splitlines()[0] if g.read_text().strip() else ""
    m = re.search(r"hidden (\d+)/(\d+) · own tests (\d+)", line)
    p, n, own = (int(x) for x in m.groups()) if m else (0, 0, 0)
    o, t, c = usage(out / f"{task}.{mode}.log")
    secs = int((out / f"{task}.{mode}.time").read_text().split()[1]) if (out / f"{task}.{mode}.time").exists() else 0
    proof = (out / f"{task}.{mode}" / ".hstack" / "work").exists()
    rows.append((task, mode, p, n, own, o, t, c, secs, proof))
    a = tot.setdefault(mode, [0, 0, 0, 0, 0, 0.0, 0, 0])
    for i, v in enumerate((p, n, own, o, t, c or 0, secs, 1)):
        a[i] += v

print(f"{'task':18} {'mode':7} {'hidden':>7} {'own':>4} {'out tok':>8} {'all tok':>9} {'cost':>7} {'secs':>5}")
for task, mode, p, n, own, o, t, c, s, _ in rows:
    cost = f"{c:.3f}" if c is not None else "-"
    print(f"{task:18} {mode:7} {p:>3}/{n:<3} {own:>4} {o:>8} {t:>9} {cost:>7} {s:>5}")
for mode, (p, n, own, o, t, c, s, k) in tot.items():
    print(f"TOTAL {mode:7} hidden {p}/{n} · own tests {own} · avg tokens {t // max(k, 1)} · "
          f"cost ${c:.2f} · avg {s // max(k, 1)} s · runs {k}")
json.dump({"rows": rows, "totals": tot}, open(out / "summary.json", "w"), indent=1)
