"""Local skill packaging and CLI checks. No model, benchmark or network required."""
import re
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'skills/hstack'))
import route


class Catalog(unittest.TestCase):
    def test_manual_paths(self):
        # Skills copied from other projects are opened through the hstack skill that holds them.
        all_files = {p for p in (ROOT / 'skills').rglob('SKILL.md') if 'third_party' not in p.parts}
        catalog = route.catalog()
        self.assertEqual(set(catalog.values()), all_files)
        for name, path in catalog.items():
            with self.subTest(name=name):
                self.assertEqual(route.resolve('/' + name), path)
                header = path.read_text().split('\n---\n', 1)[0]
                self.assertNotIn('user-invocable: false', header)
                self.assertRegex(header, r'\ndescription: .+')
                self.assertLessEqual(len(name), 64)

    def test_auto_index(self):
        for key, *_ in route.index():
            self.assertTrue(route.resolve(key).is_file())
        for name in ('hstack', 'hstack-ui'):
            root = route.catalog()[name]
            for relative in re.findall(r'(?:\.\./hstack-|guides/)[a-z-]+/SKILL.md', root.read_text()):
                self.assertTrue((root.parent / relative).is_file(), relative)

    def test_blender_specialists(self):
        root = route.resolve('blender').parent
        skills = root / 'third_party/blender-skills/skills'
        listed = set(re.findall(r'`(blender-[a-z-]+)` \|', (root / 'SKILL.md').read_text())) | {'blender-core'}
        self.assertEqual(listed, {p.parent.name for p in skills.glob('*/SKILL.md')})
        self.assertIn('EL4CTEO', (skills.parent / 'LICENSE').read_text())

    def test_ui_paths_exist(self):
        """A guide that names a missing file sends a model looking for something that is not there."""
        ui = ROOT / 'skills/hstack-ui'
        pattern = r'(?<![\w<~/:.-])((?:\.\./|guides/|tools/|templates/|library/|third_party/|references/)[\w./-]+\.(?:md|mjs|js|json|css)\b)'
        for path in [p for p in ui.rglob('*.md') if 'third_party' not in p.parts]:
            for name in re.findall(pattern, path.read_text()):
                if 'NAME' in name:
                    continue
                with self.subTest(file=str(path.relative_to(ROOT)), name=name):
                    self.assertTrue((path.parent / name).is_file() or (ui / name).is_file())

    def test_nested_manual(self):
        out = subprocess.run([sys.executable, '-B', str(route.ROOT / 'route.py'),
                              '--guide', 'ui-color', '--guide', '/hstack-go-safety'],
                             capture_output=True, text=True, check=True)
        for topic in ('ui-color', 'go-safety'):
            self.assertIn(str(route.resolve(topic)), out.stdout)
        self.assertNotIn('user-invocable:', out.stdout)

    def test_reject_external_paths(self):
        with self.assertRaises(ValueError):
            route.resolve('../../README.md')

    def test_compact_bodies(self):
        out = subprocess.run([sys.executable, '-B', str(route.ROOT / 'route.py'),
                              '--compact', '--why', '--read'],
                             input='Update pricing page without redesign in src/Page.tsx',
                             capture_output=True, text=True, check=True)
        self.assertIn('# hstack-ui', out.stdout)
        self.assertIn('ui matched pricing page', out.stderr)
        self.assertIn('typescript', out.stderr)
        self.assertNotIn('hstack-visual/SKILL.md matched', out.stderr)


if __name__ == '__main__':
    unittest.main()
