# Brotinho de Mãe, Reel 1: "Frases que toda mãe de recém-nascido já ouviu"

**Prompt:** "Refaça o primeiro post do Brotinho de Mãe", tomando como roteiro o Reel 1 do plano de posts (ter 01/12, 19h).

- 17 s, 1080×1920, 30 fps, para Instagram Reels e TikTok.
- Pilar: Conexão. Orgânico, sem chamada de venda. Ação pedida: comentar e marcar uma mãe.
- Visual: animação 2D com a mãe de pele morena e cabelo cacheado, o bebê no colo (o topete dele é um broto), numa cadeira de balanço num quarto ao entardecer: janela com lua e estrelas, cortinas sálvia, luminária, quadrinho e um vaso que floresce na frase final. Fundo pêssego, verde-sálvia, texto marrom, fontes Fredoka.
- Som: só samples CC0 do Meta Open Sound (`sfx/samples/meta-open-sound`): "Brilha, brilha, estrelinha" ao piano como trilha, estalos suaves nos balões, relógio acelerado, digitação real, sininhos na frase final.
- Telas: título → "Dorme quando o bebê dormir!" (bebê acordado) → "Aproveita, que passa rápido!" (relógio correndo) → "Nossa, mas você está tão calma!" (sorriso forçado, olho tremendo) → "Mas o que a gente mais precisa ouvir é: você está indo bem, mamãe." (abraço, brotos, corações) → "Marque uma mãe que precisa ouvir isso hoje." (campo @amiga).
- Entrega só a versão com som.
- Texto fora das zonas da interface do Reels (topo ~250 px, rodapé ~330 px).

```bash
npx remotion render BrotinhoR01 out/brotinho-r01-silent.mp4
python3 -m sfx sfx/cues/brotinho-r01.py
ffmpeg -y -i out/brotinho-r01-silent.mp4 -i public/brotinho-r01.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest out/brotinho-r01.mp4
```

Files: `timelines/brotinho-r01.json`, `src/brotinho/`, `sfx/cues/brotinho-r01.py`.
