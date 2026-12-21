import json
import tempfile
import unittest
from pathlib import Path
from compare import compare


class Compare(unittest.TestCase):
    def setUp(self):
        trial = tempfile.TemporaryDirectory()
        self.addCleanup(trial.cleanup)
        self.runs = [Path(trial.name) / name for name in ("r1", "r2")]
        for d in self.runs:
            d.mkdir()
            for task, plain, guided in [("first", 1, 3), ("second", 3, 2), ("third", 2, 2)]:
                for mode, n in (("plain", plain), ("hstack", guided)):
                    (d / f"{task}.{mode}.grade").write_text(f"{task} hidden {n}/3 · own tests 4")

    def test_net_gain_does_not_hide_losses(self):
        result = compare(self.runs)
        self.assertEqual(result["regressions"], ["second"])
        self.assertEqual(result["recurring_misses"], ["second", "third"])
        self.assertEqual(result["totals"], dict(plain=12, hstack=14, checks=18, wins=2, ties=2, losses=2))

    def test_incomplete(self):
        (self.runs[0] / "first.plain.grade").unlink()
        with self.assertRaises(ValueError):
            compare(self.runs)

    def test_denominators(self):
        (self.runs[0] / "first.plain.grade").write_text("first hidden 1/4 · own tests 4")
        with self.assertRaises(ValueError):
            compare(self.runs)

    def test_failed_agent(self):
        (self.runs[0] / "second.hstack.exit").write_text("1")
        with self.assertRaises(ValueError):
            compare(self.runs)

    def test_failed_pair_without_grades(self):
        for mode in ("plain", "hstack"):
            (self.runs[0] / f"fourth.{mode}.exit").write_text("13")
        with self.assertRaises(ValueError):
            compare(self.runs)

    def manifest(self, directory, model="alpha", tasks=None):
        data = dict(agent="muse", model=model, suite="sample", skills="sample",
                    tasks=tasks or ["first", "second", "third"])
        (directory / "round.json").write_text(json.dumps(data))
        for grade in directory.glob("*.grade"):
            grade.with_suffix(".exit").write_text("0")

    def test_missing_pair_in_every_round(self):
        for directory in self.runs:
            self.manifest(directory, tasks=["first", "second", "third", "fourth"])
        with self.assertRaises(ValueError):
            compare(self.runs)

    def test_mixed_models(self):
        self.manifest(self.runs[0])
        self.manifest(self.runs[1], model="beta")
        with self.assertRaises(ValueError):
            compare(self.runs)

    def test_current_rounds_need_success_records(self):
        for directory in self.runs:
            self.manifest(directory)
        self.assertEqual(compare(self.runs)["rounds"], 2)
        (self.runs[0] / "first.plain.exit").unlink()
        with self.assertRaises(ValueError):
            compare(self.runs)

    def test_duplicate_round(self):
        with self.assertRaises(ValueError):
            compare(self.runs * 2)


if __name__ == "__main__":
    unittest.main()
