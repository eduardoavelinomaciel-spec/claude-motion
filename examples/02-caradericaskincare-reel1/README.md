# 02 · Cara de Rica Skincare, Reel 1: "Você lava o rosto errado?"

19 s · 1080×1920 · 60 fps · stereo, −14 LUFS · source: [`src/caradericaskincare/Reel1.tsx`](../../src/caradericaskincare/Reel1.tsx) · timeline: [`timelines/caradericaskincare-reel1.json`](../../timelines/caradericaskincare-reel1.json) · sound: [`sfx/cues/caradericaskincare_reel1.py`](../../sfx/cues/caradericaskincare_reel1.py)

First Reel of week 1 in the "Cara de Rica Skincare — Plano de Posts Atômicos (4 semanas)" plan (Mon 07/12, 19:00). Pillar: Autoridade, V.E.N.D.A formula: 3 common face-washing mistakes, each followed by the right way, then "Salve para lembrar" and the brand end card.

## Prompt

> Faça o primeiro vídeo do plano caradericaskincare

The agent read the plan doc, saw the launch Reel (04/12) was already finished, and built Reel 1 from its screen texts.

## Render

```bash
npx remotion render CaraDeRicaReel1 out/caradericaskincare-reel1-silent.mp4
python3 -m sfx sfx/cues/caradericaskincare_reel1.py
ffmpeg -y -i out/caradericaskincare-reel1-silent.mp4 -i public/caradericaskincare-reel1.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest out/caradericaskincare-reel1.mp4
```

The end card uses a typographic wordmark. Swap in `logo_nova_fundo_claro.png` once it is in `public/`.
