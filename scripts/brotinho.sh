#!/bin/sh
# Renders one Brotinho piece with sound and copies it to entregas/.
#   sh scripts/brotinho.sh <CompositionId> <nome>    video: render + sfx/cues/brotinho-<nome>.py + mux
#   sh scripts/brotinho.sh --still <StillId> <nome>  image
#   sh scripts/brotinho.sh --draft <CompositionId>   half-size draft + 8-frame contact sheet (cheap review)
#   sh scripts/brotinho.sh reel <nome>                Reel from brotinho/reels/<nome>.json → entregas/brotinho-<nome>.mp4 + capa
#   sh scripts/brotinho.sh reel <nome> --draft        same, half size, plus an 8-frame sheet in out/sheets/
set -e
cd "$(dirname "$0")/.."
[ -e /opt/pw-browsers/chromium ] && export REMOTION_BROWSER=${REMOTION_BROWSER:-/opt/pw-browsers/chromium}
mkdir -p out entregas
case "$1" in
  reel)
    python3 brotinho/plan.py "$2"
    TL="timelines/auto/brotinho-$2.json"
    python3 -c "import json,sys; json.dump({'tl': json.load(open(sys.argv[1]))}, open(sys.argv[2],'w'))" "$TL" "out/props-$2.json"
    if [ "$3" = "--draft" ]; then
      npx remotion render BrotinhoReel "out/$2-draft.mp4" --props="out/props-$2.json" --scale=0.5 --crf=28 --log=error
      D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "out/$2-draft.mp4")
      T=$(python3 -c "d=$D; print(' '.join(f'{d*k/8+0.6:.2f}' for k in range(8)))")
      node scripts/sheet.mjs --video "out/$2-draft.mp4" --size 300 --name "$2" $T | tail -1
    else
      npx remotion render BrotinhoReel "out/$2-silent.mp4" --props="out/props-$2.json" --log=error
      python3 -m sfx sfx/cues/brotinho-reel.py --timeline "$TL" --out "public/brotinho-$2.wav"
      ffmpeg -loglevel error -y -i "out/$2-silent.mp4" -i "public/brotinho-$2.wav" -map 0:v -map 1:a \
        -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest "entregas/brotinho-$2.mp4"
      ffmpeg -loglevel error -y -i "out/$2-silent.mp4" -frames:v 1 "entregas/brotinho-$2-capa.png"
      echo "entregas/brotinho-$2.mp4"
    fi ;;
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
    echo "entregas/brotinho-$2.mp4" ;;
esac
