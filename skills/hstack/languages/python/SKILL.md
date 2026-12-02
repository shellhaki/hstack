---
name: hstack-python
description: "Python production backends (Django, task workers, Redis, Postgres): the lessons in Sentry's production fix history. Part of the hstack skill: loaded through ROUTES.md whenever the task touches Python, not on its own."
user-invocable: false
disable-model-invocation: true
---

# Python (production backends)

Read this when the task touches `.py`, `pyproject.toml`, `setup.cfg`, `requirements*.txt` or
`uv.lock`. It adds Python specifics to the general guides (`think/`, `engineering/`), which still apply.
The project's own config and conventions win over this file.

**Where this comes from.** This guide is compiled from getsentry/sentry, a large Python/Django
production codebase. It draws on the fix commits and reverts from March to December 2026, read at
`a84a633`. Each rule names the commit that taught it (`sentry@<sha>`), so you can read the full story
with `git show <sha>` in a clone. No Sentry code is copied here; see `NOTICE.md`.

Most of these bugs passed review and CI and failed only under production load. They cluster in a few
places: transactions, retries, long-running workers, and deploy order. At size S, read sections 1
and 9 only. At M or L, read every section that the change touches.

## 1. Always, on any Python task
1. **Find the Python version** in `.python-version` or `pyproject.toml` (`requires-python`, ruff
   `target-version`, mypy `python_version`). Use only features that version has.
2. **Use the project's tools, from its virtualenv:** `.venv/bin/pytest`, `.venv/bin/mypy`, and
   `ruff`, or the project's single entry point (`pre-commit`, `prek`, `make lint`). Read
   `[tool.ruff]`, `[tool.mypy]` and `[tool.pytest.ini_options]` before writing code.
3. **Run the tests for the files you changed, not the whole suite.** On a large codebase the full
   suite takes hours. Run one file or one node id: `pytest -n3 tests/x/test_y.py::TestZ::test_case`.
4. **Types:** take abstract input types and return concrete types: `def f(items: Sequence[T]) ->
   list[U]`. Import `Sequence` and the like from `collections.abc`, not `typing`. Narrow unions with
   `isinstance`, never with `hasattr`. If mypy runs in strict mode, new code passes strict mode with
   no bare `# type: ignore`. Give each ignore its error code.
5. **Imports at module top.** Import inside a function only to break a real import cycle, and say so
   in a comment.
6. **No `print`.** Use the module logger with a stable event name and structured fields:
   `logger.info("feature.thing_failed", extra={"organization_id": org_id})`. The message is a fixed
   key, so you can search and count it. The data goes in `extra`, not in an f-string.
7. **Never put customer data** (org names, emails, real IDs) in code, tests, commit messages or logs
   you add. Use synthetic values such as `org-slug` and `user@example.com`.

## 2. Transactions: what must never be inside one
This is the largest group of production fixes.

- **No network call inside a DB transaction.** This includes Redis, HTTP, RPC, object storage and
  cache writes. If the outer transaction rolls back, the side effect still happened. A slow call also
  holds row locks for its whole duration. Move the call after the commit:
  `transaction.on_commit(callback, using=db)`. Give the callback its own `try/except` that logs. A
  failure there must not turn a committed write into a 500 or skip the other commit callbacks
  (sentry@5a262c52, @783e70a6). Sentry's test suite now fails any test that calls Redis inside a
  transaction (`pop_redis_transaction_violations` in its pytest plugin). Copy that idea if you can.
- **Know whose transaction you are in.** A `transaction.atomic()` inside another is only a
  savepoint. Nothing commits until the outermost block exits. `get_or_create` and many framework
  paths open a transaction for you. Code that assumes "my atomic block committed" is wrong whenever a
  caller wraps it (sentry@b7d90338, @4ad97458).
- **Don't hold a transaction across slow work.** First download, compute and upload outside the
  transaction. Then write all the rows in one short transaction at the end. This keeps the
  all-or-nothing result without holding the transaction open for 120 seconds
  (sentry@cfe0a563).
- **Bound every bulk write.** A single `UPDATE ... WHERE parent_id = X` over an unbounded row count
  hits the statement timeout. Every retry then fails the same way. Move the work to a task, process
  batches of about 1000, and commit each batch on its own. Change the parent's state only when all
  batches are done (sentry@0c16a7c5).
- **Use the database clock** (`Now()`) for timestamps that order writes from different workers.
  Worker clocks drift (sentry@a9c01813).

## 3. Locks and races
- **A lock released before the commit protects nothing.** Request A takes a Redis lock, inserts
  `acme`, and releases the lock before its transaction commits. Request B then takes the lock, does
  not see A's row, and also inserts `acme`. Use the database instead:
  - **Unique value:** let the unique constraint catch the race. Insert inside a savepoint, and on
    `IntegrityError` pick a new value and try again, at most 3 times (sentry@4ad97458).
  - **One child per parent:** lock the parent row inside the transaction
    (`Parent.objects.select_for_update(no_key=True).get(id=...)`), then `get_or_create`. The row lock
    lasts until the outermost commit, so a concurrent caller waits and then finds the row
    (sentry@b7d90338).
  - **Exactly one consumer** (a grant, a token, a coupon): delete the row and check the count of
    deleted rows. Only the request that deleted it may keep the result; any other request raises an
    error so its transaction rolls back (sentry@977c5d48).
- **If you take a lock, take it before the transaction, not inside it.** Postgres takes locks in the
  order your SQL names the tables. A job that locks tables in a different order from the app will
  deadlock. Lock them in the order the app's own statements use (sentry@66f314c0, @77bf4e2a).
- **Each acquire gets its own lock token.** A token shared by the whole process lets a late
  `release()` delete a newer holder's lock (sentry@45654105).
- **Concurrent inserts into one unique index:** use `bulk_create(..., ignore_conflicts=True)` (which
  emits `ON CONFLICT DO NOTHING`). Retry on `OperationalError` (deadlock) as well as
  `IntegrityError` (sentry@0932eb1f).
- **A row can disappear between your read and your write.** Another worker may delete the parent
  row. Catch the foreign key `IntegrityError`, count it in a metric, and return
  (sentry@3774355b). If a newer write already moved the state on, an old in-memory copy must not
  write its stale state back. Write only the fields you are changing (sentry@eb12ac84).
- **Read a mode-dependent value once.** If a property can change between two reads (silo mode, a
  setting, a feature flag), read it into a local variable. Use that variable for both the query and
  the `except` clause (sentry@4197575e).

## 4. Tasks are delivered more than once
Assume every task and webhook runs twice, sometimes at the same time. Brokers redeliver after a
timeout even while the first copy is still running. Users got the same email 5 times
(sentry@82366560).

- **Claim before the side effect, not "check, then record".** Use an atomic `cache.add(key,
  "sending")` (or a unique row) keyed by a stable id of the work:
  - Claim won: do the work, then mark the key `done` with a TTL.
  - Key is `done`: skip the work and count it as a duplicate.
  - Key is `sending`: raise an error your task retries.
  - Any failure: delete the key and re-raise, so the retry can run.
  - Cache unavailable: decide on purpose whether to fail open, and write the decision down.
- **Make idempotency keys required.** Make the column non-nullable, with a plain unique constraint,
  not a partial one (sentry@df2e1393).
- **Calls with an ambiguous result** (a timeout after a POST to a third party): before the call,
  persist an identity for the thing you are creating. On a retry, find and adopt the earlier attempt
  instead of creating it again (sentry@c9bc93d5).

## 5. Retries, timeouts and partial failure
- **Retry only what can succeed later.** A blocked IP, a deleted installation or a 404 on a resource
  that no longer exists will fail on every retry. Stop retrying those and don't report them as errors
  (sentry@476fcd1d, @7780c021). Network errors may retry, but stop reporting once the retries run out.
- **One bad item must not fail the batch.** Log that item and continue with the others. Otherwise
  every retry hits the same item and the rest of the batch never completes (sentry@2efc7acd,
  @60070e8b).
- **The retry budget must fit inside the caller's deadline.** A library default of a 600-second
  per-attempt timeout inside a 65-second task means a hung call always kills the task. Set explicit
  per-attempt timeouts and a total retry budget smaller than the deadline. A context manager lets the
  task set its own budget without changing every layer below it (sentry@83b30b39).
- **Never sleep on a third party's `Retry-After` in a web or RPC thread.** urllib3's default
  `Retry(3)` sleeps for the full header, which can be hours. Pass `respect_retry_after_header=False`,
  cap `backoff_max`, and return the 429 to the caller (sentry@4e939b18, INC-2627).
- **Connect timeouts are explicit and short** (sentry@8ba31729, @cbb2a524).
- **Best-effort tasks don't raise "no retries remaining".** Check for the final attempt with the same
  retry policy object that the decorator uses: put it in a module constant shared by both
  (sentry@1db2b524, @cb2f16f5).
- **Fail open on purpose, for every error class.** A rate limiter that fails open on `RedisError`
  still failed closed on `RedisClusterException`, because that class is not a subclass of
  `RedisError` (sentry@1b45ccca). Check the client's exception hierarchy.
- **A cache that only fills on first write goes cold forever after it expires.** Fill it whenever you
  compute the value (sentry@e3d6f4fc). Every Redis key gets a TTL.

## 6. Long-running worker processes
Web requests reset per-request state for free. Task workers live for hours, so you reset it.

- **Process-local caches leak between tasks.** A `threading.local` or module-level cache that the web
  path clears on `request_finished` is never cleared in a worker. Clear it after each task with a
  hook (sentry@47de8d02). When you move tasks to a new runner, list every signal the old one fired.
- **Deadlines interrupt code anywhere**, including inside `Atomic.__exit__`. That can leave a DB
  connection mid-transaction with autocommit off, and every later task on that process then fails.
  After a failed task, close the connections that are broken. Leave healthy ones open
  (sentry@b2a24d8a). The first version closed every connection after any failure. It was reverted
  during an incident (sentry@7d94848a) and re-landed in this narrower form.
- **`except Exception` hides deadlines.** A deadline error may be a `BaseException`, and it can come
  back wrapped in a `ProgrammingError` inside your own error type. A loop that logs and continues
  kept draining on a broken connection: about 2,900 savepoints in one open transaction, which slowed
  every query in the region (sentry@c7f41609, INC-2692). In a loop that swallows errors, walk
  `__cause__` and `__context__`, and re-raise if a deadline or cancellation is anywhere in the chain.
- **Thread pools must copy context.** `contextvars`, tracing scopes and request context don't follow
  work into a `ThreadPoolExecutor`. Copy or fork them for each submitted task (sentry@ecb9ca56).

## 7. API boundaries
- **Bad input is a 400, never a 500.** Validate cursors, offsets and limits: integers, not negative,
  in range. A negative slice reached the ORM and raised `ValueError` (sentry@c4446265, @87e0c0c9).
  Raise the framework's validation error, and don't build error bodies by unpacking dicts that may be
  missing keys (sentry@7d3329a2). Error bodies use one key (`{"detail": ...}`).
- **Scope every lookup to the tenant:** `Model.objects.get(id=x, organization_id=org.id)`. Never
  trust an ID from the request body. Another tenant's ID must get the same response as an ID that
  doesn't exist, so IDs can't be enumerated (sentry@886f2b5e).
- **No N+1 queries.** Do bulk queries once before the loop (in a serializer, `get_attrs`), and keep
  per-object code to reading the results. Load each unique key once, not once per row
  (sentry@f1dd3df8).
- **Lists never contain `null` for an item that failed to serialize.** Drop the item and log it
  (sentry@03181f11). Fields that can be null are typed nullable in the schema (sentry@126e70bc).
- **Validate URLs that you store from webhooks** before you render them: `https`, a host, a string
  (sentry@53e338db). Block private and reserved IP ranges for every outbound request to a
  user-supplied URL (sentry@02b0300d).
- **Respect third-party limits when you build payloads.** For example, Slack allows 50 blocks and
  limits header length. Truncate, and end with "…and N more" (sentry@cc091a20, @5f8066bf).

## 8. Migrations and deploy order
Production differs from the test database. Test databases are built from current (often squashed)
migrations, so CI can't see leftover constraints or table sizes (sentry@6e61ac6a).

- **Every migration is backwards compatible** with the code that is running now. Add columns first.
  Remove them in later deploys, after no code reads them.
- **Split dangerous steps into post-deploy migrations.** `AlterField(null=True)` on a foreign key
  drops and re-adds the constraint, which locks both tables and timed out a deploy. The fix was a
  post-deploy migration that runs only `DROP NOT NULL` (sentry@b817927a, @2e7b9ca0, @934b7105).
- **Making a column nullable** must also drop any leftover `NOT NULL` CHECK constraint, or inserts
  still fail in production (sentry@6e61ac6a).
- **Data migrations use historical models**, which have no custom `save()` and no signals. Run any
  side effects yourself, such as cache invalidation.
- **Separately deployed services: land the server before the caller.** Never add an RPC method and
  its first caller in the same change, because the caller can deploy first and get 404s. The same
  rule applies to the backend and the frontend.
- **Gate new behavior behind a flag or option** with a kill switch, so production can turn it off
  without a revert (sentry@83b30b39).
- **When a fix causes an incident, revert first, then re-land it narrower.** About 1 in 20 fix
  commits was reverted in this period (105 reverts against 2,159 fixes). The re-land names the
  revert and says what changed (sentry@b2a24d8a).

## 9. Tests
- **The test file mirrors the source path:** `src/pkg/foo/bar.py` is tested by
  `tests/pkg/foo/test_bar.py`. Add to the existing file; don't create a new one.
- **Use the project's factories and fixtures**, not `Model.objects.create`.
- **Use pytest style** (`with pytest.raises(...)`), not `unittest` assertions. Keep tests procedural,
  with no `if` in the test body.
- **Reproduce the production failure** in the regression test: the race, the expired cache entry,
  the duplicate delivery, the deadline. Prefer real state over mocks. A mocked `retries_remaining`
  hid the bug that sentry@1db2b524 fixed.
- **Count queries** when you fix an N+1, and assert the count (sentry@f1dd3df8).
- **Time:** use relative times (`now - 1h`) or an old fixed date. A hardcoded current year drifts
  past data retention windows, and the test starts to fail.
- **Fakes for queues and brokers:** use the library's in-memory producer or storage, not mocks.

## 10. Commit and PR shape
Production fixes in this history use a fixed shape. It makes review fast and incidents traceable:

```
fix(<area>): <what now happens, in plain words>

## Problem
<what broke, in production terms; the incident or issue id>
## Fix
<the change, and why this layer>
## Behavior change in production
<what callers will now see: new status codes, skipped work, new errors>
```

## Before you say done (Python)
- [ ] The tests for the changed files pass, and the project's lint and type checks pass for those files.
- [ ] No network, Redis or cache call inside a transaction; side effects use `on_commit`.
- [ ] Every lock, unique value and "create if missing" is safe when two workers run at once.
- [ ] Every task is safe to run twice; the retry budget fits inside the deadline.
- [ ] Every lookup is scoped to the tenant; bad input returns a 400.
- [ ] The migration is safe while the old code is running, and slow steps are post-deploy.
