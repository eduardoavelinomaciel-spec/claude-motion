"""Falha se algum quadro do mp4 tiver borda preta (esquerda, direita, topo ou base).

    python3 scripts/brotinho_bordas.py <video.mp4>
"""
import subprocess
import sys

W, H = 1080, 1920
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-vf', 'fps=5', '-pix_fmt', 'gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
n = 0
while len(q := p.stdout.read(W * H)) == W * H:
    n += 1
    lados = {'esquerda': q[0::W], 'direita': q[W - 1::W], 'topo': q[:W], 'base': q[-W:]}
    for nome, px in lados.items():
        media = sum(px) / len(px)
        if media < 60:
            sys.exit(f'{sys.argv[1]}: borda preta ({nome}, brilho {media:.0f}) no quadro {n} da amostra')
assert n > 0, 'nenhum quadro lido'
print(f'{sys.argv[1]}: bordas ok em {n} quadros')
