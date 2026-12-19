"""Reels 'cozinha' do @brotinhodemae: mesma identidade do Reel mãe real.

Capa ilustrada (0,5 s), vídeo inteiro com texto discreto no topo, e card final
(1,5 s, transição de 0,3 s) com a personagem sorrindo. Fonte oficial: Fredoka 600.
Uso: python3 scripts/reel_cozinha.py <entrada.mp4> <saida.mp4> [mae_feliz.png]
"""
import os
import subprocess
import sys
import tempfile

from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from reel_mae import (  # noqa: E402  (mesma identidade do Reel mãe real)
    BROWN, COVER_BASE, COVER_X, COVER_Y, COVER_ZOOM_H, COVER_ZOOM_W, CREAM,
    GREEN, ROOT, draw_runs, font, runs_w, text_w,
)

CAPA_SEG = 0.5
CARD_SEG = 1.5
FADE = 0.3
TOP_TEXT = [('4 dias seguindo o protocolo certo ', 't'), ('✨', 'e')]
CAPA_TEXT = [['Quando você acha que', ''], ['o leite secou... ', '🥛']]


def duration(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                          '-of', 'csv=p=0', path], capture_output=True, text=True, check=True)
    return float(out.stdout.strip())


def zoom_crop(img):
    img = img.resize((COVER_ZOOM_W, COVER_ZOOM_H), Image.LANCZOS)
    return img.crop((COVER_X, COVER_Y, COVER_X + 1080, COVER_Y + 1920))


def make_images(workdir, mae_feliz):
    # capa: mesma ilustração e mesmo tratamento da capa do Reel mãe real
    base = Image.open(COVER_BASE).convert('RGBA')
    base.alpha_composite(Image.new('RGBA', (1080, 380), (252, 226, 210, 255)), (0, 340))
    f = font(66)
    d = ImageDraw.Draw(base)
    line1, line2 = CAPA_TEXT
    d.text((540 - text_w(line1[0], f) / 2, 470), line1[0], font=f, fill=GREEN)
    runs2 = [(line2[0], 't'), (line2[1], 'e')] if line2[1] else [(line2[0], 't')]
    draw_runs(base, runs2, f, 66, 540 - runs_w(runs2, f, 66) / 2, 570, GREEN)
    cover = os.path.join(workdir, 'cover.png')
    zoom_crop(base).convert('RGB').save(cover)

    # texto discreto do topo (pílula translúcida, menor)
    size = 40
    fs = font(size)
    total = runs_w(TOP_TEXT, fs, size)
    W, H = int(total) + 70, int(size * 2.1)
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(img).rounded_rectangle((0, 0, W - 1, H - 1), radius=H // 2, fill=(60, 40, 30, 150))
    draw_runs(img, TOP_TEXT, fs, size, 35, (H - size * 1.15) / 2, (255, 255, 255, 255))
    top = os.path.join(workdir, 'top.png')
    img.save(top)

    # card final: mesma personagem sorrindo, painel creme e texto
    card = Image.open(mae_feliz).convert('RGBA').resize((1080, 1920), Image.LANCZOS)
    ImageDraw.Draw(card).rounded_rectangle((70, 200, 1010, 640), radius=60, fill=CREAM)
    fc = 58
    ff = font(fc)
    lines = [
        ([('Quer aumentar sua produção', 't')], GREEN),
        ([('em 4 dias? ', 't'), ('🥛', 'e')], GREEN),
        ([('Acesse o app Mamãe Nutre', 't')], BROWN),
        ([('pelo link na Bio ', 't'), ('👆', 'e')], BROWN),
    ]
    y = 250
    for i, (runs, color) in enumerate(lines):
        draw_runs(card, runs, ff, fc, 540 - runs_w(runs, ff, fc) / 2, y, color)
        y += 84 + (22 if i == 1 else 0)
    card_png = os.path.join(workdir, 'card.png')
    card.convert('RGB').save(card_png)
    return cover, top, card_png


def run(cmd):
    subprocess.run(cmd, check=True)


def main():
    src, out = sys.argv[1], sys.argv[2]
    mae_feliz = sys.argv[3] if len(sys.argv) > 3 else os.path.join(ROOT, 'entregas', 'mae-real', 'mae-feliz.png')
    main_len = duration(src)
    with tempfile.TemporaryDirectory() as w:
        cover, top, card = make_images(w, mae_feliz)
        main_mp4 = os.path.join(w, 'main.mp4')
        card_seg = os.path.join(w, 'card_seg.mp4')
        body = os.path.join(w, 'body.mp4')
        cover_seg = os.path.join(w, 'cover_seg.mp4')
        enc = ['-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p',
               '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2']

        # 1) vídeo inteiro, 9:16 com fundo desfocado, texto discreto no topo
        fg = (
            "[0:v]split=2[bgs][fgs];"
            "[bgs]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=25:3,eq=brightness=-0.05[bg];"
            "[fgs]scale=1080:-2,setsar=1[fg];"
            "[bg][fg]overlay=(W-w)/2:(H-h)/2[v1];"
            "[v1][1:v]overlay=(W-w)/2:220[v2]"
        )
        run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-loop', '1', '-i', top,
             '-filter_complex', fg, '-map', '[v2]', '-map', '0:a', '-r', '30', '-shortest'] + enc +
            ['-movflags', '+faststart', main_mp4])

        # 2) card final de 1,5 s
        run(['ffmpeg', '-y', '-v', 'error', '-loop', '1', '-i', card, '-f', 'lavfi', '-i',
             'anullsrc=r=48000:cl=stereo', '-t', str(CARD_SEG),
             '-vf', 'scale=1080:1920,setsar=1,fps=30,format=yuv420p'] + enc + ['-shortest', card_seg])

        # 3) transição de 0,3 s entre o vídeo e o card (sem tela preta)
        off = main_len - FADE
        run(['ffmpeg', '-y', '-v', 'error', '-i', main_mp4, '-i', card_seg, '-filter_complex',
             f"[0:v][1:v]xfade=transition=fade:duration={FADE}:offset={off:.3f}[v];"
             f"[0:a][1:a]acrossfade=d={FADE}[a]",
             '-map', '[v]', '-map', '[a]'] + enc + [body])

        # 4) capa ilustrada de 0,5 s na frente
        run(['ffmpeg', '-y', '-v', 'error', '-loop', '1', '-i', cover, '-f', 'lavfi', '-i',
             'anullsrc=r=48000:cl=stereo', '-t', str(CAPA_SEG),
             '-vf', 'scale=1080:1920,setsar=1,fps=30,format=yuv420p'] + enc + ['-shortest', cover_seg])

        # 5) capa + corpo
        run(['ffmpeg', '-y', '-v', 'error', '-i', cover_seg, '-i', body, '-filter_complex',
             '[0:v]setsar=1[c];[1:v]setsar=1[m];[c][0:a][m][1:a]concat=n=2:v=1:a=1[v][a]',
             '-map', '[v]', '-map', '[a]'] + enc + ['-movflags', '+faststart', out])
    print('ok', out)


if __name__ == '__main__':
    main()
