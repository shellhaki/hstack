#!/usr/bin/env bash
# Offline checks. Set UI_CHECK_DIR to a fresh output path for browser controls.
set -euo pipefail
cd "$(dirname "$0")/.."
python3 -B evals/test_routes.py
python3 -B evals/test_compare.py
python3 -B tests/test_pqc_scan.py
python3 -B tests/test_skill_catalog.py
node --test tests/*.test.mjs
bash -n evals/run-round.sh
bash -n install.sh
go test . ./cmd/...
go vet . ./cmd/...
node --test tests/*.test.mjs
if [[ -n "${UI_CHECK_DIR:-}" ]]; then
  mkdir "$UI_CHECK_DIR"
  node tests/gate.check.cjs
  node tests/loop.check.cjs
  node tests/probe.check.cjs
  node evals/ui/grade.cjs evals/ui/solution/index.html "$UI_CHECK_DIR/reference"
  status=0
  node evals/ui/grade.cjs evals/ui/task/index.html "$UI_CHECK_DIR/starter" || status=$?
  if [[ "$status" != 1 || ! -s "$UI_CHECK_DIR/starter/checks.json" ]]; then
    echo "Expected the starter to fail behavioral checks" >&2
    exit 1
  fi
  python3 - "$UI_CHECK_DIR/starter/checks.json" <<'PY'
import json, sys
with open(sys.argv[1]) as stream:
    result = json.load(stream)
if result.get('320/reflow') is not False or result.get('1440/modal') is not False:
    sys.exit('Negative control did not expose the expected defects')
PY
fi
if [[ "$#" -gt 0 ]]; then
  python3 -B evals/compare.py --fail-on-regression "$@"
fi
