#!/usr/bin/env bash
# Runs one eval round headless: every task, plain and with hstack, on one agent, then grades it.
#   bash evals/run-round.sh <agent> <model> <out-dir> [task ...]
#   agent: claude (claude -p) or muse (muse exec)
#   e.g. bash evals/run-round.sh claude haiku evals/.runs/haiku
#        bash evals/run-round.sh muse muse-spark-1.3-contributor evals/.runs/spark
# Env: JOBS (parallel runs, default 4), MODES (default "plain hstack").
# Writes <out-dir>/<task>.<mode>/ (the work), .log (the agent's JSON) and .grade (grade.sh output),
# then prints a summary table with python3 evals/summarize.py <out-dir>.
set -uo pipefail
here=$(cd "$(dirname "$0")" && pwd)
agent=${1:?agent: claude|muse} model=${2:?model} out=${3:?out dir}; shift 3
case "$agent" in claude|muse) ;; *) echo "unknown agent" >&2; exit 2 ;; esac
mkdir -p "$out" || exit 1
out=$(cd "$out" && pwd) || exit 1
tasks=("$@"); [ ${#tasks[@]} -eq 0 ] && tasks=($(ls "$here/tasks"))
MODES=${MODES:-plain hstack}

one() {
  local task=$1 mode=$2 dir="$out/$1.$2"
  if [ -e "$dir" ] || [ -e "$dir.grade" ]; then
    echo "Use a fresh output directory: $dir" >&2
    return 1
  fi
  cp -R "$here/tasks/$task/task" "$dir" || return 1
  local p="Read README.md and do the task it describes in this folder. Work only inside this folder. Run the tests before you finish, and finish with a short report."
  [ "$mode" = hstack ] && p="Use hstack: first read ~/.config/hstack/skills/hstack/SKILL.md and follow it. $p"
  local t0=$(date +%s)
  if [ "$agent" = claude ]; then
    (cd "$dir" && claude -p "$p" --model "$model" --output-format json --permission-mode acceptEdits \
      --allowedTools "Read Write Edit Glob Grep Bash" --max-budget-usd 3 > "$dir.log" 2> "$dir.err")
  else
    (cd "$dir" && muse exec --json --model "$model" --workspace . "$p" > "$dir.log" 2> "$dir.err")
  fi
  local status=$?
  echo "$status" > "$dir.exit"
  if [ "$status" != 0 ]; then
    echo "$agent/$model $task $mode failed ($status)" >&2
    return 1
  fi
  echo "secs $(( $(date +%s) - t0 ))" > "$dir.time"
  bash "$here/grade.sh" "$task" "$dir" > "$dir.grade" 2>&1 || return 1
  echo "$agent/$model $task $mode: $(head -1 "$dir.grade")"
}
for task in "${tasks[@]}"; do
  [[ "$task" =~ ^[a-zA-Z0-9_-]+$ && -d "$here/tasks/$task/task" ]] || exit 2
done
for mode in $MODES; do
  case "$mode" in plain|hstack) ;; *) echo "unknown mode" >&2; exit 2 ;; esac
done
python3 -B "$here/manifest.py" "$out" "$agent" "$model" "${tasks[@]}" || exit 1
export -f one; export here out agent model

for t in "${tasks[@]}"; do for m in $MODES; do echo "$t $m"; done; done |
  xargs -P "${JOBS:-4}" -L 1 bash -c 'one "$0" "$1"' || exit 1
python3 "$here/summarize.py" "$out"
