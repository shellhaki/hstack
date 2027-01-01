"""Run with python3 -B evals/test_routes.py. No network, packages or model needed."""
import subprocess
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'skills/hstack'))
import route


class Routes(unittest.TestCase):
    def test_requests(self):
        cases = [
            ("Review the visual identity and typography", "review ui art-direction typography visual"),
            ("The spacing rhythm feels crowded", "ui composition"),
            ("Match this screenshot from Figma", "ui fidelity ui-test"),
            ("Audit OKLCH gamut", "ui palette"),
            ("Improve gesture velocity", "ui motion-ui interaction"),
            ("Resolve merge conflict in a lockfile", "git dependencies"),
            ("Still failing after compaction", "context recovery debug"),
            ("Keep going with an incomplete feature", "autonomy completeness"),
            ("Compare tradeoffs for a domain model", "judgment domain"),
            ("ETL watermark and privacy", "pipelines privacy"),
            ("Verify claim about a data structure", "confidence algorithms"),
            ("Recheck a project memory", "memory"),
            ("Reason about multiple constraints and boundary conditions", "reasoning adversarial"),
            ("Test backward compatibility of a distributed system", "compat distributed"),
            ("Review a legacy compiler", "review legacy parsing"),
            ("Data pipeline for model training", "pipelines ml"),
            ("Edit a file named apiary", ""),
            ("Spring animation on macOS", "ui interaction motion-ui platform-ui"),
            ("Review a data table with long labels", "review ui dashboard"),
            ("My checkout dialog in Checkout.tsx disappears behind the keyboard "
             "and a slow save can charge twice.",
             "ui forms a11y react typescript responsive performance data async api security"),
            ("Review a Go queue worker change for reliable retries. No edits.", "review go async"),
            ("Fix keyboard focus in Checkout.tsx dialog", "ui react forms a11y typescript"),
            ("Review PR for Go queue worker retries", "review go async"),
            ("Go through README", "docs"),
            ("Update migration in db.py", "python data"),
            ("Adjust landing page typography and layout", "ui visual responsive typography"),
            ("Debug a webhook timeout in server.ts", "debug api security async typescript"),
            ("Plan a Docker deploy", "infra"),
            ("Fix checkout form", "ui forms a11y security"),
            ("Improve LCP and CLS", "webperf"),
            ("Add a dark mode dashboard", "ui design-system dashboard"),
            ("Make the Tauri sidebar panel feel smooth", "ui desktop"),
            ("Polish a desktop app with a command palette", "ui visual desktop"),
            ("Fix focus in iOS SwiftUI", "ui mobile swift a11y"),
            ("Change a SQL query in db.rs", "sql rust"),
            ("Add a CLI in run.js", "cli javascript"),
            ("Show a toast with undo", "ui interaction"),
            ("Add a property-based parser test", "properties parsing"),
            ("Refactor a C++ library", "refactor systems"),
            ("Fix .NET build pipeline", "dotnet delivery"),
            ("Audit GitHub Actions release", "delivery"),
            ("Implement an API endpoint with pagination", "api security"),
            ("Inspect a screenshot at zoom", "ui ui-test a11y"),
            ("Update the cache in App.java", "cache jvm"),
            ("Tune Next.js hydration", "react frameworks"),
            ("Explain a function", ""),
            ("Make our envelopes quantum-safe with ML-KEM", "pqc"),
            ("Build a CBOM and a post-quantum migration plan", "pqc data"),
            ("Rig a character animation in Blender", "blender"),
            ("Render a turntable of chair.blend", "blender"),
            ("Export the 3D model as a GLB", "blender"),
            ("Make an explainer video for our product", "motion motion-explain"),
            ("Fix the page transition animation", "ui interaction"),
            ("Deslop this dashboard, too much AI slop", "ui dashboard ui-deslop"),
            ("Replace the browser password popup with a calm sign-in page", "ui forms a11y security"),
            ("Add a login page", "ui forms a11y security"),
            ("Fix login API timeout", "security api async"),
            ("Redesign the admin console overview page", "ui visual dashboard ui-app-screens"),
            ("Fix the settings page", "ui ui-app-screens"),
            ("Build a live log viewer", "ui ui-app-screens"),
            ("Come up with a logo concept", "ui ui-logo"),
            ("Make this page look better", "ui visual"),
            ("Remove the color switcher", "ui design-system"),
            ("Our spacing is a mess, make it consistent", "ui ui-spec"),
        ]
        for task, expected in cases:
            with self.subTest(task=task):
                self.assertEqual(set(route.routes(task)), set(expected.split()))

    def test_compact_keeps_risk_and_defers_the_rest(self):
        result = subprocess.run([sys.executable, str(route.ROOT / "route.py"), "--compact"],
                                input="checkout form with double charge in index.html",
                                text=True, capture_output=True, check=True)
        self.assertEqual(result.stdout.splitlines(), [str(route.resolve(k)) for k in ("security","data","ui")])
        self.assertIn("forms", result.stderr)
        self.assertNotIn("sql", result.stderr)

    def test_ui_brief(self):
        brief = (Path(__file__).parent / "ui/task/README.md").read_text()
        hits = set(route.routes(brief))
        self.assertTrue({"ui", "forms", "interaction", "responsive", "a11y", "async"} <= hits)
        self.assertFalse(hits & {"sql", "art-direction", "observability"})

    def test_index(self):
        names = set()
        for row in (route.ROOT / "DOMAINS.md").read_text().splitlines():
            if row.startswith("| hstack-"):
                name = row.split("|")[1].strip()
                self.assertNotIn(name, names)
                names.add(name)
                key = name[7:]
                self.assertIn(key, route.routes("/" + name))
                guide = route.resolve(key).read_text()
                self.assertIn("\nname: " + name + "\n", guide)
                self.assertNotIn("user-invocable: false", guide)
        excluded = {"hstack", "hstack-update", "hstack-team", "hstack-swarm", "hstack-team-swarm"}
        installed = {p.parent.name for p in route.ROOT.parent.glob("*/SKILL.md")}
        self.assertFalse(installed - excluded - names)
        for section in ("think", "engineering", "languages"):
            for path in (route.ROOT / section).glob("*/SKILL.md"):
                self.assertIn("hstack-" + path.parent.name, names)


if __name__ == "__main__":
    unittest.main()
