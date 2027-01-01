#!/usr/bin/env bash
# Renders out/film.mp4 (1080p, 30 frames a second, normal loudness for the web), then checks the file.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
npx remotion render Film out/raw.mp4 --crf=18 --log=error
ffmpeg -v error -y -i out/raw.mp4 -c:v copy -af loudnorm=I=-15:TP=-1.5:LRA=9 -ar 48000 -c:a aac -b:a 192k -movflags +faststart out/film.mp4
rm out/raw.mp4
uv run -q --no-project -p 3.12 --with faster-whisper --with numpy python scripts/check.py film
