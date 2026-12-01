#!/usr/bin/env bash
# Generér varianter via Pollinations (gratis, ingen nøgle). Brug: ./generate.sh <slug> "<motivbeskrivelse>" [antal]
slug=$1; motif=$2; n=${3:-4}; mkdir -p "$slug"
base="scientific natural history plate, $motif, exposed brass clockwork and gears, fine ink linework with subtle watercolor wash, aged cream paper background, muted sepia brass copper palette, symmetrical centered composition, single specimen, small numbered annotation labels, wide empty margins, museum engraving, highly detailed, no text title"
enc=$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$base")
echo "- $(date -u +%FT%TZ) Pollinations Classic API, prompt: \"$base\"" >> "$slug/log.md"
for s in $(seq 1 $n); do
  for try in 1 2 3 4 5 6 7 8; do
    c=$(curl -s -o "$slug/v$s.jpg" -w "%{http_code}" --max-time 180 "https://image.pollinations.ai/prompt/$enc?width=1000&height=1400&nologo=true&seed=$s$RANDOM")
    [ "$c" = 200 ] && { echo "$slug v$s ok"; echo "  - v$s.jpg (seed-kald $s)" >> "$slug/log.md"; break; }
    sleep 15
  done
  [ "$c" = 200 ] || { echo "$slug v$s FEJLEDE ($c)"; rm -f "$slug/v$s.jpg"; }
done
