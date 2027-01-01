---
name: hstack-pqc-algorithms
description: "Choose post-quantum replacements. Which algorithms are broken, what replaces each, sizes, standards status and library support."
user-invocable: true
disable-model-invocation: true
metadata:
  version: "1.0.0"
---

# Which algorithm, and why

Checked at the linked sources on 24 December 2026. Check again before you rely on it.

## What replaces what

| Today | Verdict | Replace with |
|---|---|---|
| X25519, ECDH, DH, RSA encryption | Broken | A hybrid KEM: X25519 with ML-KEM-768 |
| TLS key exchange | Broken unless hybrid | TLS 1.3 with `X25519MLKEM768` ([RFC 10024](https://datatracker.ietf.org/doc/rfc10024/)) |
| ECDSA, Ed25519, RSA signatures | Broken, not urgent | ML-DSA-65; SLH-DSA for roots that must last decades |
| AES-128 | Weakened | AES-256 when you change it anyway |
| AES-256, ChaCha20-Poly1305 | Safe | Keep |
| SHA-256, SHA-512, SHA-3, HMAC, HKDF | Safe | Keep |
| Argon2id, scrypt, bcrypt | Safe | Keep. The password is the weak part |

## Standards

| Standard | What | Status |
|---|---|---|
| [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final) | ML-KEM: key encapsulation | Final, August 2024 |
| [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) | ML-DSA: signatures | Final, August 2024 |
| [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final) | SLH-DSA: signatures from hashes only | Final, August 2024 |
| FIPS 206 | FN-DSA (Falcon): small signatures | In development |
| HQC | A second KEM on different mathematics | Selected March 2025, not a standard yet |
| [SP 800-227](https://csrc.nist.gov/pubs/sp/800/227/final) | How to use KEMs, including hybrids | Final |
| [X-Wing](https://datatracker.ietf.org/doc/draft-connolly-cfrg-xwing-kem/) | X25519 and ML-KEM-768 as one KEM | Internet-Draft |

[NIST IR 8547](https://csrc.nist.gov/pubs/ir/8547/final) (October 2026) deprecates RSA, Diffie-Hellman and elliptic curves
after 2030 and disallows them after 2035. Sensitive US federal systems move sooner: key establishment by the end of
2030, signatures by the end of 2031. Other countries set their own dates.

## Choosing a KEM

**Default: a hybrid of X25519 and ML-KEM-768.** An attacker has to break both, so a flaw in the newer one costs you nothing.
Use X-Wing or HPKE's `MLKEM768X25519` instead of joining two secrets yourself. Naive joins have real attacks.

- **ML-KEM-1024** when a rule asks for it, such as CNSA 2.0.
- **Pure ML-KEM** only when a rule forbids hybrids.
- A KEM gives you a shared secret, not encryption. Follow it with HKDF and an AEAD.
- **A KEM is not a drop-in for Diffie-Hellman.** There is no static-static agreement, and both sides can't contribute ahead
  of time. Protocols that rely on that need a new design, not a new library.
- **Plain ML-KEM ciphertexts don't fail loudly.** Decapsulating a damaged one returns a random secret. The AEAD after it is
  what catches the error, so never skip it.

## Choosing a signature

- **ML-DSA-65** for most uses, with Ed25519 beside it while both are trusted.
- **SLH-DSA** for firmware and root keys: large and slow, but it rests only on hash functions.
- Rotate short-lived keys normally until your libraries, browsers and identity providers support the change.

## Sizes, in bytes

| | Public key | Ciphertext or signature |
|---|---:|---:|
| X25519 | 32 | 32 |
| ML-KEM-768 | 1,184 | 1,088 |
| X-Wing | 1,216 | 1,120 |
| Ed25519 | 32 | 64 |
| ML-DSA-65 | 1,952 | 3,309 |
| SLH-DSA-128s | 32 | 7,856 |

Look for anything that assumed 32 or 64: columns, validators, headers, cookies, QR codes, packet sizes, rate limits.

## Libraries

| Platform | Where to look |
|---|---|
| Go | `crypto/mlkem` (1.24), `crypto/hpke` (1.26) in the standard library |
| Java | ML-KEM in the JDK since 24 ([JEP 496](https://openjdk.org/jeps/496)), ML-DSA in JEP 497 |
| Python | `cryptography`, when the OpenSSL or AWS-LC it was built with supports it |
| JavaScript | `@noble/post-quantum`: small and tested, without an independent audit |
| Rust | `ml-kem`, `x-wing` from RustCrypto; `aws-lc-rs` |
| C, C++ | OpenSSL 3.5 or newer, AWS-LC, BoringSSL |
| OpenSSH | `mlkem768x25519-sha256` key exchange |

Before choosing: is it maintained, audited, constant-time, and allowed by your compliance rules? Record the answers.
Prefer the platform's own library. Never write the lattice code yourself.
