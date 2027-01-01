#!/usr/bin/env bash
# script.json -> public/voice.wav (the voice) -> src/cues.json (the frame of every word) -> public/sound.wav.
# Run it again after ANY change to script.json. The first run also downloads the speech recogniser.
set -euo pipefail
cd "$(dirname "$0")/.."
run() { uv run -q --no-project -p 3.12 "$@"; }
run --with kokoro-onnx==0.7.0 --with soundfile --with numpy python scripts/voice.py
run --with faster-whisper --with soundfile --with numpy python scripts/align.py
bash scripts/sound.sh
