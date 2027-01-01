#!/usr/bin/env bash
# sounds.json + cues.json -> public/sound.wav (music and effects). Run it again after any change to sounds.json.
set -euo pipefail
cd "$(dirname "$0")/.."
uv run -q --no-project -p 3.12 --with soundfile --with numpy python scripts/sound.py
