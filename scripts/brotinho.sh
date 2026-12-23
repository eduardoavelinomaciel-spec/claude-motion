#!/bin/sh
# Renders one Brotinho piece with sound and copies it to entregas/.
#   sh scripts/brotinho.sh <CompositionId> <nome>    video: render + sfx/cues/brotinho-<nome>.py + mux
#   sh scripts/brotinho.sh --still <StillId> <nome>  image
#   sh scripts/brotinho.sh --draft <CompositionId>   half-size draft + 8-frame contact sheet (cheap review)
#   sh scripts/brotinho.sh reel <nome>                Reel from brotinho/reels/<nome>.json → entregas/brotinho-<nome>.mp4 + capa
#   sh scripts/brotinho.sh reel <nome> --draft        same, half size, plus an 8-frame sheet in out/sheets/
#   sh scripts/brotinho.sh capa <nome> '<props>'      animated carousel cover (6 s loop, 1080x1350, no sound) → entregas/brotinho-<nome>.mp4
set -e
cd "$(dirname "$0")/.."
[ -e /opt/pw-browsers/chromium ] && export REMOTION_BROWSER=${REMOTION_BROWSER:-/opt/pw-browsers/chromium}
mkdir -p out entregas
# Upload master for Instagram/TikTok: standard-range BT.709 (Remotion writes untagged full-range yuvj420p, which apps
# misread and recompress harder), ~15-25 Mbps so the platforms' own re-encode starts from a clean source.
mux() {  # mux <silent.mp4> <sound.wav> <out.mp4>
  ffmpeg -loglevel error -y -i "$1" -i "$2" -map 0:v -map 1:a \
    -vf scale=in_range=full:in_color_matrix=bt601,format=gbrp,scale=out_range=tv:out_color_matrix=bt709,format=yuv420p \
    -c:v libx264 -preset slow -crf 15 -tune animation -profile:v high -level 4.2 -maxrate 25M -bufsize 50M \
    -force_key_frames 'expr:gte(t,n_forced*2)' -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
    -c:a aac -b:a 256k -ar 48000 -movflags +faststart -shortest "$3"
}
case "$1" in
  reel)
    python3 brotinho/plan.py "$2"
    TL="timelines/auto/brotinho-$2.json"
    python3 -c "import json,sys; json.dump({'tl': json.load(open(sys.argv[1]))}, open(sys.argv[2],'w'))" "$TL" "out/props-$2.json"
    python3 scripts/brotinho_prova.py "out/props-$2.json"
    if [ "$3" = "--draft" ]; then
      npx remotion render BrotinhoReel "out/$2-draft.mp4" --props="out/props-$2.json" --scale=0.5 --crf=28 --log=error
      D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "out/$2-draft.mp4")
      T=$(python3 -c "d=$D; print(' '.join(f'{d*k/8+0.6:.2f}' for k in range(8)))")
      node scripts/sheet.mjs --video "out/$2-draft.mp4" --size 300 --name "$2" $T | tail -1
    else
      if [ -n "$SAFE_FRAMES" ]; then
        # nuvem (GitHub Actions): renderiza quadro a quadro e refaz quadros corrompidos pelo Chrome
        python3 scripts/reel_frames.py "out/props-$2.json" "out/$2-silent.mp4"
      else
        npx remotion render BrotinhoReel "out/$2-silent.mp4" --props="out/props-$2.json" --crf=8 --log=error
      fi
      python3 -m sfx sfx/cues/brotinho-reel.py --timeline "$TL" --out "public/brotinho-$2.wav"
      mux "out/$2-silent.mp4" "public/brotinho-$2.wav" "entregas/brotinho-$2.mp4"
      ffmpeg -loglevel error -y -i "out/$2-silent.mp4" -frames:v 1 "entregas/brotinho-$2-capa.png"
      echo "entregas/brotinho-$2.mp4"
    fi ;;
  capa)
    npx remotion render BrotinhoSlideCapa "out/$2-silent.mp4" --props="$3" --crf=8 --log=error
    ffmpeg -loglevel error -y -i "out/$2-silent.mp4" \
      -vf scale=in_range=full:in_color_matrix=bt601,format=gbrp,scale=out_range=tv:out_color_matrix=bt709,format=yuv420p \
      -c:v libx264 -preset slow -crf 15 -tune animation -profile:v high -level 4.2 -maxrate 25M -bufsize 50M \
      -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -an -movflags +faststart "entregas/brotinho-$2.mp4"
    echo "entregas/brotinho-$2.mp4" ;;
  --still)
    npx remotion still "$2" "entregas/$3.png" --log=error
    echo "entregas/$3.png" ;;
  --draft)
    npx remotion render "$2" "out/$2-draft.mp4" --scale=0.5 --crf=28 --log=error
    D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "out/$2-draft.mp4")
    T=$(python3 -c "d=$D; print(' '.join(f'{d*k/8+0.15:.2f}' for k in range(8)))")
    node scripts/sheet.mjs --video "out/$2-draft.mp4" --size 300 --name "$2" $T | tail -1 ;;
  *)
    npx remotion render "$1" "out/$2-silent.mp4" --crf=8 --log=error
    python3 -m sfx "sfx/cues/brotinho-$2.py"
    mux "out/$2-silent.mp4" "public/brotinho-$2.wav" "entregas/brotinho-$2.mp4"
    echo "entregas/brotinho-$2.mp4" ;;
esac
