#!/usr/bin/env bash
# Slidesmith Phase-5 QA: render each slide of a deck to a PNG so you can eyeball
# it for overflow, collisions, and legibility. Rendering + looking is mandatory —
# layout bugs are invisible in source and obvious in a screenshot.
#
# Usage:   shoot.sh <deck.html> <num_slides> [out_dir] [scale]
# Example: shoot.sh brood.html 21 qa 1.5
#
# Finds a Chromium/Chrome binary (works in the Claude Code remote sandbox, where
# a headless build ships under /opt/pw-browsers). Falls back to common names.
set -euo pipefail

DECK="${1:?path to deck .html}"
N="${2:?number of slides}"
OUT="${3:-qa}"
SCALE="${4:-1.5}"
DECK_ABS="$(cd "$(dirname "$DECK")" && pwd)/$(basename "$DECK")"
mkdir -p "$OUT"

CHROME=""
for c in \
  /opt/pw-browsers/chromium-*/chrome-linux/chrome \
  /opt/pw-browsers/chromium_headless_shell-*/chrome-linux/headless_shell \
  "$(command -v chromium 2>/dev/null || true)" \
  "$(command -v chromium-browser 2>/dev/null || true)" \
  "$(command -v google-chrome 2>/dev/null || true)"; do
  if [ -n "${c:-}" ] && [ -x "$c" ]; then CHROME="$c"; break; fi
done
[ -n "$CHROME" ] || { echo "No Chromium found. Install one or point CHROME at a binary." >&2; exit 1; }
echo "Using: $CHROME"

for i in $(seq 1 "$N"); do
  f="$OUT/slide_$(printf '%02d' "$i").png"
  "$CHROME" --headless=new --no-sandbox --hide-scrollbars \
    --force-device-scale-factor="$SCALE" --window-size=960,540 \
    --screenshot="$f" "file://$DECK_ABS#$i" >/dev/null 2>&1 || true
  echo "  → $f"
done
echo "Done. Read the PNGs in $OUT/ and fix every overflow/collision before publishing."
