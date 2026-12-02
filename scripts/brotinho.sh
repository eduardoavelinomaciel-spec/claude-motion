#!/bin/sh
# Renders one Brotinho piece with sound and copies it to entregas/.
#   sh scripts/brotinho.sh <CompositionId> <nome>    video: render + sfx/cues/brotinho-<nome>.py + mux
#   sh scripts/brotinho.sh --still <StillId> <nome>  image
#   sh scripts/brotinho.sh --draft <CompositionId>   half-size draft + 8-frame contact sheet (cheap review)
set -e
cd "$(dirname "$0")/.."
[ -e /opt/pw-browsers/chromium ] && export REMOTION_BROWSER=${REMOTION_BROWSER:-/opt/pw-browsers/chromium}
mkdir -p out entregas
case "$1" in
  --still)
    npx remotion still "$2" "entregas/$3.png" --log=error
    echo "entregas/$3.png" ;;
  --draft)
    npx remotion render "$2" "out/$2-draft.mp4" --scale=0.5 --crf=28 --log=error
    D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "out/$2-draft.mp4")
    T=$(python3 -c "d=$D; print(' '.join(f'{d*k/8+0.15:.2f}' for k in range(8)))")
    node scripts/sheet.mjs --video "out/$2-draft.mp4" --size 300 --name "$2" $T | tail -1 ;;
  *)
    npx remotion render "$1" "out/$2-silent.mp4" --log=error
    python3 -m sfx "sfx/cues/brotinho-$2.py"
    ffmpeg -loglevel error -y -i "out/$2-silent.mp4" -i "public/brotinho-$2.wav" -map 0:v -map 1:a \
      -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest "entregas/brotinho-$2.mp4"
    rm -f "out/$2-silent.mp4"
    echo "entregas/brotinho-$2.mp4" ;;
esac
