---
name: hstack-pqc-migration
description: "Replace cryptography on live data. Order of deployment, new keys, re-encryption scripts, old clients, tests and rollback."
user-invocable: true
disable-model-invocation: true
metadata:
  version: "1.0.0"
---

# Changing the locks on live data

## Traps

Each of these passes a code review and leaves the data exposed, or loses it.

| Trap | Right answer |
|---|---|
| Wrap the same data key with the new algorithm | An old backup still holds that key under the old one. New data key, encrypt every value again |
| Derive the new private key from the old private key | The old one can be computed from its public half. Use fresh randomness |
| Derive from a random token the server never stores | Fine. Use a new purpose label, so the old and new keys differ |
| Keep a copy of the new key wrapped by the old key | Useful so nobody is locked out, but it is a bridge. Write down that it exists, and when it goes |
| Delete the old public key from the live database, and call it done | Backups and replicas still have it. Say so |
| Re-encrypt the current value only | Old versions, soft-deleted rows, drafts, caches and exports hold values too |
| Tell formats apart by trying both | Use a header or a length. A failed open must mean damage, not "try the next one" |
| Fall back to the old algorithm when the new one fails | An attacker can cause the failure. Fall back only for a known old client, and log it |
| Check `length == 32` in one implementation | Search every client for sizes, limits and column types |
| Give new keys to old clients | Let clients say what they can read. Send old ones down a path that still works, or tell them to update |
| One long transaction for everything | One per tenant or scope, so it can stop, resume and leave the rest untouched |
| Take away the last way in | Before removing an escrow or master key, prove that every record has another working one |

## Order of deployment

1. **Schema.** Add columns only. The running version must not notice.
2. **Read both.** Deploy code that opens old and new formats everywhere: servers, workers, CLI, apps.
3. **Switch.** Turn on writing the new format with a flag stored beside the data. From here, an older version can't read
   what is written. Say that before you do it.
4. **Convert people and devices** the next time they appear. A key locked by someone's password can't be changed by a script,
   so don't promise that it can.
5. **Convert stored data** with the script.
6. **Remove** the old path once the count of old records is zero, not once a date has passed.

## The data script

It should:

- have `--status` (counts), `--dry-run` (does and checks everything, then rolls back) and `--verify` (opens every value)
- **refuse to write until the target's name is typed out**, so a command meant for a copy can't reach production
- take the most sensitive data first, and one tenant with `--only`
- open each value, encrypt it, open the result and compare, before the transaction commits
- lock out writers that hold the old key, or make their write fail cleanly and retry
- skip what is finished, so running it twice is harmless
- leave a failed scope exactly as it was, carry on, and exit with an error
- print counts and ids, never a value or key

Follow every other copy of the key too: integrations, sync jobs, agents, service tokens. Changing the data key breaks each one
that was forgotten.

## Rehearse

1. Make a **copy** of the database: a branch, a snapshot or a restored backup. Treat it as production data. Delete it after.
2. Put data in with the **old** version, including an old client that is already signed in.
3. Run the migration, the deploy and the script, exactly as planned.
4. Check with real clients: a session from before, someone who was away, an API key, a service token, a recovery key, the
   old client, the new client, a write and then a read.
5. Run the script again. It should find nothing to do. Count old-format records: zero, or an explained number.
6. Time it, and note how much bigger the records are.

Then stop. Show the results and ask before touching the real database. Take a backup first, knowing that this backup
also keeps the old locks, and needs an end date.

## Tests worth having

- The published test vector, in every implementation.
- Each implementation opens a box made by the other. Commit the boxes, never real keys.
- Wrong key, wrong context, one flipped byte in each part, a truncated box: all refused.
- The new key opens old records. The old key can't open new ones.
- Two requests converting the same person at once end with one key.
- The old data key opens nothing after the script.
- A damaged record stops its own scope and no other.

## What to tell people

Copies taken before the change keep their old locks. The only fix for a secret in such a copy is to change the secret.
Say it in the report and in any announcement, along with what is still on the old algorithms.
