"""Find candidate uses of cryptography in a source tree. Standard library only, reads files, changes nothing.

    python3 scan.py <repo>                 a table of candidates
    python3 scan.py <repo> --json          the same as JSON
    python3 scan.py <repo> --cbom out.json also writes a draft CycloneDX 1.6 bill of materials

It prints the algorithm and the location, never the matched line, because that line may hold a key.
It matches text: expect false positives, and read the code before you believe a row.
"""
import argparse
import json
import os
import re
import subprocess
import sys
import uuid
from datetime import datetime, timezone
from pathlib import Path

# name, verdict, CycloneDX primitive, pattern
RULES = [
    ("Hybrid ML-KEM", "safe", "combiner", r"x-?wing\b|x25519_?mlkem768|mlkem768_?x25519|ml_kem768_x25519|sntrup761x25519"),
    ("ML-KEM", "safe", "kem", r"ml[-_]?kem|kyber"),
    ("ML-DSA", "safe", "signature", r"ml[-_]?dsa|dilithium"),
    ("SLH-DSA", "safe", "signature", r"slh[-_]?dsa|sphincs"),
    ("X25519 / X448", "broken", "key-agree", r"x25519|curve25519|x448|crypto_box|sealedbox"),
    ("ECDH", "broken", "key-agree", r"ecdh(?:e|-es)?\b|createecdh|elliptic\.p(?:256|384|521)|secp256[kr]1|p-?(?:256|384|521)\b|prime256v1"),
    ("Diffie-Hellman", "broken", "key-agree", r"diffie-?_?hellman|dhparam|ffdhe\d+|\bdhe-"),
    ("ECDSA", "broken", "signature", r"ecdsa|\bes(?:256|384|512)k?\b"),
    ("Ed25519 / Ed448", "broken", "signature", r"ed25519|ed448|eddsa|minisign"),
    ("RSA", "broken", "pke", r"\brsa\b|rsa[-_](?:oaep|pss|pkcs|sha)|rsaes|rsassa|\b[rp]s(?:256|384|512)\b|generate_?rsa|rsa\.generatekey"),
    ("Passkeys / WebAuthn", "broken", "signature", r"webauthn|navigator\.credentials"),
    ("Certificates / PGP / update keys", "broken", "signature", r"[\"']pubkey[\"']|x509|x\.509|begin certificate|openpgp|\bgpg\b|cosign|sigstore"),
    ("TLS settings", "check", "protocol", r"ssl_(?:protocols|ciphers|ecdh_curve)|tls\.config\b|minversion|sslcontext|curvepreferences|ssl_ctx_set"),
    ("SSH", "check", "protocol", r"kexalgorithms|hostkeyalgorithms|ssh-(?:rsa|ed25519)|\bsshd?_config"),
    ("KMS / HSM", "check", "other", r"\bkms\b|key ?vault|pkcs#?11|cloudhsm"),
    ("AES-128", "weakened", "block-cipher", r"aes[-_]?128"),
    ("AES-256", "safe", "ae", r"aes[-_]?256|aes[-_]?gcm|aesgcm"),
    ("ChaCha20-Poly1305", "safe", "ae", r"x?chacha20|secretbox"),
    ("Argon2 / scrypt / bcrypt", "safe", "kdf", r"argon2(?:id|i|d)?\b|scrypt|bcrypt"),
    ("PBKDF2", "safe", "kdf", r"pbkdf2"),
    ("HKDF", "safe", "kdf", r"\bhkdf"),
    ("HMAC", "safe", "mac", r"\bhmac|\bhs(?:256|384|512)\b"),
    ("SHA-2 / SHA-3", "safe", "hash", r"sha-?_?(?:256|384|512)\b|sha3|shake(?:128|256)"),
    ("MD5 / SHA-1", "already wrong", "hash", r"\bmd5\b|\bsha-?1\b"),
    ("DES / RC4 / ECB", "already wrong", "block-cipher", r"\b(?:3des|des-ede3|des-cbc|tripledes|rc4|arcfour)\b|aes[-_]?(?:128|256)?[-_]?ecb|mode_ecb"),
]
RULES = [(n, v, p, re.compile(r, re.I)) for n, v, p, r in RULES]
ORDER = ["broken", "already wrong", "check", "weakened", "safe"]
SKIP_DIRS = {".git", "node_modules", "vendor", "dist", "build", "target", ".next", ".venv", "venv", "__pycache__", "coverage"}
SKIP_FILES = re.compile(r"(?:package-lock\.json|bun\.lock|yarn\.lock|pnpm-lock\.yaml|go\.sum|Cargo\.lock|poetry\.lock|uv\.lock)$|\.min\.js$|\.map$|\.svg$", re.I)
MAX_BYTES = 2_000_000


def files(root):
    """Tracked files when it is a Git repository, so ignored secrets files stay unread."""
    try:
        out = subprocess.run(["git", "-C", str(root), "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
                             capture_output=True, check=True).stdout
        names = [root / os.fsdecode(n) for n in out.split(b"\0") if n]
    except (OSError, subprocess.CalledProcessError):
        names = [Path(d) / f for d, dirs, fs in os.walk(root)
                 for f in fs if not dirs.__setitem__(slice(None), [x for x in dirs if x not in SKIP_DIRS])]
    for path in sorted(names):
        inside = path.relative_to(root)
        if SKIP_DIRS & set(inside.parts[:-1]) or SKIP_FILES.search(path.name) or path.name.startswith(".env"):
            continue
        if path.is_file() and not path.is_symlink() and path.stat().st_size <= MAX_BYTES:
            yield path, inside.as_posix()


def scan(root):
    found = {}
    for path, name in files(root):
        data = path.read_bytes()
        if b"\0" in data[:4096]:
            continue
        for number, line in enumerate(data.decode("utf-8", "replace").splitlines(), 1):
            if len(line) > 2000:
                continue
            for algorithm, verdict, primitive, pattern in RULES:
                if pattern.search(line):
                    row = found.setdefault(algorithm, {"algorithm": algorithm, "verdict": verdict, "primitive": primitive, "locations": []})
                    row["locations"].append("%s:%d" % (name, number))
    return sorted(found.values(), key=lambda r: (ORDER.index(r["verdict"]), r["algorithm"]))


def cbom(rows, name):
    components = []
    for row in rows:
        kind = "protocol" if row["primitive"] == "protocol" else "algorithm"
        properties = {"assetType": kind}
        if kind == "protocol":
            properties["protocolProperties"] = {"type": "ssh" if row["algorithm"] == "SSH" else "tls"}
        else:
            properties["algorithmProperties"] = {"primitive": row["primitive"]}
            if row["verdict"] == "broken":
                properties["algorithmProperties"]["nistQuantumSecurityLevel"] = 0
        components.append({
            "type": "cryptographic-asset",
            "bom-ref": "crypto/" + re.sub(r"[^a-z0-9]+", "-", row["algorithm"].lower()).strip("-"),
            "name": row["algorithm"],
            "cryptoProperties": properties,
            "evidence": {"occurrences": [{"location": place} for place in row["locations"]]},
            "properties": [{"name": "pqc:verdict", "value": row["verdict"]},
                           {"name": "pqc:reviewed", "value": "no, from a text scan"}],
        })
    return {
        "bomFormat": "CycloneDX", "specVersion": "1.6", "serialNumber": "urn:uuid:" + str(uuid.uuid4()), "version": 1,
        "metadata": {"timestamp": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
                     "component": {"type": "application", "bom-ref": "app", "name": name}},
        "components": components,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("root")
    parser.add_argument("--json", action="store_true")
    parser.add_argument("--cbom", metavar="FILE", help="write a draft CycloneDX 1.6 file")
    parser.add_argument("--limit", type=int, default=12, help="locations shown per algorithm in the table (default 12)")
    args = parser.parse_args()
    root = Path(args.root).resolve()
    if not root.is_dir():
        parser.error("%s is not a folder" % args.root)
    rows = scan(root)
    if args.cbom:
        Path(args.cbom).write_text(json.dumps(cbom(rows, root.name), indent=2) + "\n", encoding="utf-8")
        print("wrote %s, a draft: correct it to match what you read" % args.cbom, file=sys.stderr)
    if args.json:
        print(json.dumps(rows, indent=2))
        return
    if not rows:
        print("No matches. That is not proof: check the schema, connections and managed services by hand.")
    for row in rows:
        places = row["locations"]
        print("%-14s %s (%d)" % (row["verdict"], row["algorithm"], len(places)))
        for place in places[:args.limit]:
            print("    " + place)
        if len(places) > args.limit:
            print("    and %d more, see --json" % (len(places) - args.limit))


if __name__ == "__main__":
    main()
