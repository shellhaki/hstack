"""Run with python3 -B tests/test_pqc_scan.py. No network or packages needed."""
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCAN = Path(__file__).resolve().parents[1] / 'skills/hstack-pqc/tools/scan.py'
FAKE = 'c2VjcmV0LW1hcmtlci1ub3QtYS1rZXk'


class Scan(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.TemporaryDirectory()
        self.addCleanup(self.folder.cleanup)
        self.root = Path(self.folder.name) / 'app'
        self.write('src/box.ts', 'import { x25519 } from "@noble/curves/ed25519.js";\nconst alg = "aes-256-gcm";\n')
        self.write('src/token.go', 'ecdsa.Sign(rand, key, h)\nkey := "%s" // rsa.GenerateKey\n' % FAKE)
        self.write('src/new.ts', 'import { ml_kem768_x25519 } from "x";\n')
        self.write('src/old.py', 'hashlib.md5(b"x")\n')
        self.write('src/plain.txt', 'traditional universal tokens, a parse error\n')
        self.write('node_modules/lib/index.js', 'des-cbc\n')
        self.write('.env', 'KEY=rc4\n')
        self.write('logo.bin', b'\0\1x25519')

    def write(self, name, text):
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(text if isinstance(text, bytes) else text.encode())

    def run_scan(self, *args):
        return subprocess.run([sys.executable, '-B', str(SCAN), str(self.root), *args], capture_output=True, text=True, check=True)

    def rows(self):
        return {r['algorithm']: r for r in json.loads(self.run_scan('--json').stdout)}

    def test_finds_and_judges(self):
        rows = self.rows()
        self.assertIn('src/box.ts:1', rows['X25519 / X448']['locations'])
        self.assertEqual(rows['ECDSA']['verdict'], 'broken')
        self.assertEqual(rows['RSA']['locations'], ['src/token.go:2'])
        self.assertEqual(rows['AES-256']['verdict'], 'safe')
        self.assertEqual(rows['Hybrid ML-KEM']['locations'], ['src/new.ts:1'])
        self.assertEqual(rows['MD5 / SHA-1']['verdict'], 'already wrong')

    def test_skips_dependencies_secrets_binaries_and_plain_words(self):
        places = [p for r in self.rows().values() for p in r['locations']]
        for name in ('node_modules', '.env', 'logo.bin', 'plain.txt'):
            self.assertFalse([p for p in places if name in p], name)

    def test_works_the_same_in_git(self):
        plain = self.rows()
        subprocess.run(['git', 'init', '-q', str(self.root)], check=True)
        self.assertEqual(self.rows(), plain)
        self.write('.gitignore', 'src/token.go\n')
        self.assertNotIn('ECDSA', self.rows())

    def test_never_prints_the_line(self):
        out = Path(self.folder.name) / 'cbom.json'
        for args in ((), ('--json',), ('--cbom', str(out))):
            result = self.run_scan(*args)
            self.assertNotIn(FAKE, result.stdout + result.stderr)
        self.assertNotIn(FAKE, out.read_text())

    def test_cbom(self):
        out = Path(self.folder.name) / 'cbom.json'
        self.run_scan('--cbom', str(out))
        bom = json.loads(out.read_text())
        self.assertEqual((bom['bomFormat'], bom['specVersion']), ('CycloneDX', '1.6'))
        refs = [c['bom-ref'] for c in bom['components']]
        self.assertEqual(len(refs), len(set(refs)))
        x25519 = next(c for c in bom['components'] if c['name'] == 'X25519 / X448')
        self.assertEqual(x25519['cryptoProperties']['algorithmProperties']['nistQuantumSecurityLevel'], 0)


if __name__ == '__main__':
    unittest.main()
