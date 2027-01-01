#!/usr/bin/env bash
# One-time setup. Checks the tools and downloads the voice (354 MB) to a folder that every film shares.
# Safe to run again: it continues a broken download.
set -euo pipefail
cd "$(dirname "$0")/.."
for tool in node npm uv ffmpeg ffprobe; do
  command -v "$tool" >/dev/null || { echo "MISSING: $tool. Install it, then run this again." >&2; exit 1; }
done
[ -f .gitignore ] || mv gitignore .gitignore
npm install --no-fund --no-audit
DIR="${EXPLAIN_VOICE_DIR:-$HOME/.cache/hstack-motion-explain}"; mkdir -p "$DIR"
URL=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
size() { if [ -f "$1" ]; then wc -c < "$1" | tr -d ' '; else echo 0; fi; }
get() { # name, bytes, sha256. A slow connection is dropped and continued, which is faster than waiting.
  for _ in $(seq 60); do
    [ "$(size "$DIR/$1")" -ge "$2" ] && break
    curl -sSL -C - --connect-timeout 15 --speed-limit 20000 --speed-time 12 -o "$DIR/$1" "$URL/$1" || true
  done
  python3 - "$DIR/$1" "$3" <<'PY'
import hashlib, sys
with open(sys.argv[1], "rb") as f: got = hashlib.sha256(f.read()).hexdigest()
sys.exit(None if got == sys.argv[2] else f"{sys.argv[1]} is broken. Delete it and run setup.sh again.")
PY
}
get voices-v1.0.bin 28214398 bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d
get kokoro-v1.0.onnx 325532387 7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5
echo "READY. Next: write src/script.json, then bash scripts/voice.sh"
