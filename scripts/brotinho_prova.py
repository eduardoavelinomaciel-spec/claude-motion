"""Prepara os quadros reais (leite e app) de um Reel das 19h para o BrotinhoReel.

    python3 scripts/brotinho_prova.py out/props-<nome>.json

Lê tl.prova (campo "prova" do roteiro): lista de trechos {src, de, dur, corte: [x, y, largura, altura], app}. "de" só em
vídeo; "util" (opcional) é quanto do vídeo é aproveitado, e o último quadro segue parado até completar "dur".
Grava public/prova/<nome>/<trecho>-000.jpg..., 30 por segundo, sem áudio, já recortados e com leve ajuste de luz.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 30
W, H = 930, 1056  # painel do BrotinhoReel

prova = json.load(open(sys.argv[1], encoding='utf-8'))['tl'].get('prova')
if not prova:
    sys.exit(0)
out = os.path.join(ROOT, 'public', 'prova', prova['pasta'])
os.makedirs(out, exist_ok=True)
for i, c in enumerate(prova['trechos']):
    x, y, w, h = c['corte']
    n = 1 if 'de' not in c else round(c['dur'] * FPS)
    entrada = [] if n == 1 else ['-ss', str(c['de']), '-t', str(c.get('util', c['dur']))]
    vf = f'crop={w}:{h}:{x}:{y},scale={W}:{H}:flags=lanczos,eq=brightness={0 if c.get("app") else 0.02}:contrast=1.04'
    if n > 1:
        vf = f'fps={FPS},{vf},tpad=stop_mode=clone:stop_duration={c["dur"]}'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *entrada, '-i', os.path.join(ROOT, 'brotinho', 'midia', c['src']), '-an',
                    '-vf', vf, '-frames:v', str(n), '-q:v', '2', '-start_number', '0', os.path.join(out, f'{i}-%03d.jpg')], check=True)
    feitos = len([f for f in os.listdir(out) if f.startswith(f'{i}-')])
    assert feitos == n, (c, feitos, n)
print(out)
