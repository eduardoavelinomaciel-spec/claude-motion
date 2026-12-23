"""Gera entregas/AAAA-MM-DD/legendas.txt para cada dia de brotinho/CRONOGRAMA_7_DIAS.md.

    python3 scripts/brotinho_legendas.py
"""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ANO = 2026
txt = open(os.path.join(ROOT, 'brotinho', 'CRONOGRAMA_7_DIAS.md'), encoding='utf-8').read()

for bloco in re.split(r'^## ', txt, flags=re.M)[1:]:
    dia, mes = re.match(r'\S+, (\d\d)/(\d\d)', bloco).groups()
    horas = re.findall(r'^- \*\*(\d\dh) ', bloco, re.M)
    ig = re.findall(r'Legenda IG: `(.+)`', bloco)
    tk = re.findall(r'Legenda TikTok: `(.+)`', bloco)
    assert horas == ['12h', '19h'] and len(ig) == len(tk) == 2, bloco[:40]
    for l in ig + tk:
        assert 'link na bio' not in l.lower() and 'comente app' not in l.lower(), l
    assert all(l.count('#') <= 2 for l in tk), tk
    pasta = os.path.join(ROOT, 'entregas', f'{ANO}-{mes}-{dia}')
    os.makedirs(pasta, exist_ok=True)
    partes = [f'{h}\n\nInstagram:\n{i}\n\nTikTok:\n{t}\n' for h, i, t in zip(horas, ig, tk)]
    with open(os.path.join(pasta, 'legendas.txt'), 'w', encoding='utf-8') as f:
        f.write('\n--------------------\n\n'.join(partes))
    print(pasta)
