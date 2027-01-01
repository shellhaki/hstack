---
name: hstack-pqc
description: "Move a codebase to post-quantum cryptography, with evidence. Use /hstack-pqc for post-quantum, PQC, quantum-safe, ML-KEM, ML-DSA, harvest now decrypt later, crypto inventory, cryptography bill of materials, CBOM."
metadata:
  version: "1.0.0"
---

# Post-quantum migration

Five steps, in order: discover, inventory, evaluate, plan, remediate. Then a report. Each step ends with a file and a
check. Resolve paths below from this skill's real directory.

A large quantum computer breaks today's public-key cryptography (RSA, Diffie-Hellman, elliptic curves). It only dents
symmetric encryption and hashes. So most of the work is finding public-key use, and most systems need few changes.

## Scope first

- **Asked to assess, audit or report:** do steps 1 to 4 and the report. Change no product code.
- **Asked to migrate:** do all five. Get a clear yes before anything touches real data.
- Say which repositories and running systems you covered, and which you couldn't see.

Write the files where the project keeps documents, or in `.hstack/docs/pqc/`. **An inventory of weak spots is sensitive.**
Ask before putting it in a public repository, and leave private systems out of a public copy.

## Rules that hold in every step

- Never print, log or commit a key, token, seed or decrypted value. Report paths, lengths, algorithms and counts.
- Never invent a cipher, a combiner or a KEM. Use a published construction from a maintained library.
- Every claim about code names a file and line you read. Mark anything you infer as inferred.
- Standards and library support move quickly. Check them at the source on the day, and write down the date.
- Say "designed to resist quantum attacks", never "unbreakable" or "quantum-proof".

## 1. Discover

Find every use of cryptography, not only the vulnerable ones.

```sh
python3 <this-directory>/tools/scan.py <repo>            # candidates, by file and line
python3 <this-directory>/tools/scan.py <repo> --json     # the same, for you to process
```

It prints locations and algorithm names, never the matched line, because that line may hold a key. It matches text, so it
gives leads, not facts. **Read each one.** Then look where a text search is blind:

| Place | What to look for |
|---|---|
| Stored data | Columns, files and backups that hold ciphertext, public keys or wrapped keys. The schema shows more than the code |
| Key lifecycle | Who makes each key, who holds the private half, where copies go, whether it is ever replaced |
| Connections | TLS to users, databases, queues and partners; SSH; VPN; mTLS. Test with `openssl s_client -groups X25519MLKEM768` |
| Signatures | Tokens, releases, updates, certificates, webhooks, passkeys, commits |
| Managed services | KMS, secret managers, identity providers, CDNs. The vendor sets the algorithm |
| Second implementations | A CLI, mobile app or SDK that must read the same bytes |
| Hard-coded sizes | `length != 32`, fixed-width columns, request limits, QR codes, headers. New keys are far bigger |

**Done when** each data store, each outside connection and each signature has a row, or a note that it wasn't visible.

## 2. Inventory: the cryptography bill of materials

One row per use, not per algorithm: the same algorithm protecting two things is two rows.

| Field | Example |
|---|---|
| Id, use | Q1, envelopes for people |
| Algorithm, parameters, mode | X25519, HKDF-SHA-256, AES-256-GCM |
| What it protects | Every environment's data key |
| Secret for how long | Years |
| Stored, or only in transit | Stored in `key_envelopes`, and in backups |
| Library and version | `@noble/curves` 2.5.0 |
| Where | `server/src/envelope.ts:68` |
| Who can change it | Us, a vendor, or a standard |

Also write it for tools, as CycloneDX 1.6:

```sh
python3 <this-directory>/tools/scan.py <repo> --cbom cbom.json
```

That is a draft from the text scan. Correct it to match what you read, then validate it against the CycloneDX schema.

## 3. Evaluate

Read [guides/algorithms/SKILL.md](guides/algorithms/SKILL.md). Give each row one verdict:

- **Broken:** RSA, DH, ECDH, X25519, ECDSA, Ed25519 at any key length. A longer key doesn't help. Replace the algorithm.
- **Weakened:** 128-bit symmetric keys, short hashes. Usually fine. Prefer 256 bits for data that must last decades.
- **Safe:** AES-256, ChaCha20, SHA-256 and up, HMAC, HKDF, Argon2id.
- **Already wrong:** MD5, SHA-1 signatures, ECB, home-made ciphers. Fix now. This has nothing to do with quantum computers.
  HMAC-SHA-1 inside authenticator codes (TOTP) is not in this group: it is the standard, and still sound.

Then ask two questions of each broken row:

1. **Can someone collect it today?** Encryption: yes, so the risk has started. Signatures: a forgery needs the machine
   first, so they can wait, except keys that must be trusted for many years and can't be replaced, such as firmware roots.
2. **What else does an attacker need?** A public key that was never sent out changes the answer. Prove it is private.

## 4. Prioritize and plan

Use Mosca's rule: if *years it must stay secret* + *years to migrate* is more than *years until the machine exists*, you
are already late. Nobody knows the last number, so sort by the first two.

| Priority | What |
|---|---|
| 1 | Stored ciphertext, long-lived and sensitive, that someone could copy today |
| 2 | Keys and data in transit that aren't already hybrid |
| 3 | Signatures on things trusted for many years |
| 4 | Short-lived signatures and tokens |
| Waiting | Rows a vendor or standard must move first. Name who, and what to watch for |

For each row in priorities 1 to 3, write the decision, the order of deployment, what breaks for old clients, how to check it
and how to undo it. **Mark the step after which there is no way back.** Show the plan and get approval before step 5.

## 5. Remediate

Read [guides/migration/SKILL.md](guides/migration/SKILL.md) before writing code. It lists the mistakes that leave a
migration looking finished while the data is still exposed. The three that matter most:

1. **Wrapping the same data key again fixes nothing.** Old copies still hold it under the old algorithm. Make a new data
   key and encrypt the data again.
2. **Never derive the new private key from the old one.** Whoever breaks the old one follows the derivation.
3. **Teach every reader the new format before any writer uses it.** Put the switch in data, not in a deploy.

Build in this order: read both formats, test against published vectors, add the switch, write the data script, rehearse
on a copy, then ask before running it for real.

## Report

Fill in [templates/report.md](templates/report.md). Lead with the answer: what is exposed, what changed, what is left.
State what you didn't check. A finished report lets someone who wasn't here decide what to do next.

**Done when**

- [ ] every row in the inventory has a verdict, a priority and an owner
- [ ] each claim of "replaced" is backed by a count of old-format records, not by the code change
- [ ] both implementations pass a published test vector, and open each other's output
- [ ] the data script was rehearsed on a copy, and every value was opened afterwards
- [ ] old clients were tried against the new system
- [ ] what remains exposed is written down in plain words
