"""Renderiza o BrotinhoReel quadro a quadro e refaz os quadros corrompidos.

    python3 scripts/reel_frames.py out/props-<nome>.json out/<nome>-silent.mp4

No GitHub Actions o Chrome às vezes entrega um quadro solto com a tela "em ladrilhos" (cena sumida, só pedaços do texto).
O quadro corrompido difere muito dos dois vizinhos, que são quase iguais entre si: é refeito com `remotion still`
(até 5 tentativas) antes de montar o mp4. Um quadro bom nunca é alterado.
"""
import glob
import os
import shutil
import subprocess
import sys

from PIL import Image, ImageChops, ImageStat

props, out = sys.argv[1], sys.argv[2]
work = out.replace('.mp4', '-frames')
shutil.rmtree(work, ignore_errors=True)
os.makedirs(work)
IMG = ['--image-format=jpeg', '--jpeg-quality=95', '--log=error']


def run(cmd, tentativas=3):
    # no GitHub Actions o Chrome às vezes não abre a tempo: tenta de novo antes de desistir
    for n in range(1, tentativas + 1):
        if subprocess.run(cmd).returncode == 0:
            return
        print(f'falhou ({n}/{tentativas})', flush=True)
    sys.exit(1)


run(['npx', 'remotion', 'render', 'BrotinhoReel', work, '--sequence', f'--props={props}', '--concurrency=2'] + IMG)
files = sorted(glob.glob(os.path.join(work, 'element-*.jpe*g')))


def small(f):
    return Image.open(f).convert('L').resize((108, 192))


def dist(a, b):
    return ImageStat.Stat(ImageChops.difference(a, b)).mean[0]


def bad_frames():
    ims = [small(f) for f in files]
    bad = []
    for i in range(len(ims)):
        p = ims[i - 1] if i > 0 else None
        n = ims[i + 1] if i + 1 < len(ims) else None
        if p is not None and n is not None:
            dp, dn, dpn = dist(ims[i], p), dist(ims[i], n), dist(p, n)
            if dp > 4 and dn > 4 and dpn < 0.4 * min(dp, dn):
                bad.append(i)
        elif p is not None and dist(ims[i], p) > 12:
            bad.append(i)
        elif n is not None and dist(ims[i], n) > 12:
            bad.append(i)
    return bad


for attempt in range(5):
    bad = bad_frames()
    print(f'tentativa {attempt}: quadros corrompidos {bad}', flush=True)
    if not bad:
        break
    for i in bad:
        run(['npx', 'remotion', 'still', 'BrotinhoReel', files[i], f'--frame={i}', f'--props={props}'] + IMG)

ext = os.path.splitext(files[0])[1]
pattern = os.path.join(work, 'element-%0' + str(len(os.path.basename(files[0])) - len('element-') - len(ext)) + 'd' + ext)
run(['ffmpeg', '-loglevel', 'error', '-y', '-framerate', '30', '-i', pattern, '-c:v', 'libx264', '-crf', '8', '-pix_fmt', 'yuvj420p', out])
