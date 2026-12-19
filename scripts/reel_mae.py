"""Reels 'mãe real' do @brotinhodemae: capa ilustrada, corte, 9:16 e textos.

Fonte oficial da marca: Fredoka (títulos e textos na tela), peso 600.
Arquivo: public/fonts/Fredoka.ttf. Nunca usar outra fonte (regra de 19/12).
Uso: python3 scripts/reel_mae.py <entrada.mp4> <saida.mp4>
"""
import os
import subprocess
import sys
import tempfile

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT = os.path.join(ROOT, 'public', 'fonts', 'Fredoka.ttf')  # fonte oficial da marca
WEIGHT = 600
EMOJI = '/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf'  # fonts-noto-color-emoji
COVER_BASE = os.path.join(ROOT, 'entregas', 'brotinho-r07-capa.png')  # personagem ilustrada
GREEN = (78, 120, 80, 255)  # sageDark do tema (src/brotinho/theme.ts)

# Cortes e tempos (segundos do arquivo original)
CUT_FROM, CUT_TO = 13.5, 16.5
MAIN_LEN = 39.57            # duração depois do corte
CTA_AT = 35.57              # CTA nos últimos 4 s
OFFER_AT = 37.4             # 'aproveite a oferta' cobre a legenda original
CAPA_SEG = 0.5


def font(size):
    f = ImageFont.truetype(FONT, size)
    f.set_variation_by_axes([WEIGHT, 100])  # eixos da Fredoka: Weight, Width
    return f


def text_w(t, f):
    return f.getlength(t)


def draw_runs(img, runs, f, size, x, y, color):
    """runs: lista de (texto, 't' | 'e'). 'e' é emoji colorido."""
    d = ImageDraw.Draw(img)
    for t, kind in runs:
        if kind == 'e':
            e = Image.new('RGBA', (109, 128), (0, 0, 0, 0))
            ImageDraw.Draw(e).text((0, 0), t, font=ImageFont.truetype(EMOJI, 109), embedded_color=True)
            s = int(size * 1.25)
            e = e.resize((s, int(s * 128 / 109)), Image.LANCZOS)
            img.alpha_composite(e, (int(x), int(y + size * 0.05)))
            x += s
        else:
            d.text((x, y), t, font=f, fill=color)
            x += text_w(t, f)


def make_images(workdir):
    # capa: mesma ilustração, título antigo coberto e novo texto na Fredoka
    base = Image.open(COVER_BASE).convert('RGBA')
    base.alpha_composite(Image.new('RGBA', (1080, 380), (252, 226, 210, 255)), (0, 340))
    f = font(70)
    d = ImageDraw.Draw(base)
    for i, t in enumerate(['Como aumentar a', 'produção de leite']):
        d.text((540 - text_w(t, f) / 2, 480 + i * 100), t, font=f, fill=GREEN)
    cover = os.path.join(workdir, 'cover.png')
    base.convert('RGB').save(cover)

    # pílula da oferta: cobre a legenda original (opaca, largura total)
    size = 56
    fo = font(size)
    W, H = 1040, 225
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(img).rounded_rectangle((0, 0, W - 1, H - 1), radius=H // 2, fill=(60, 40, 30, 255))
    t = 'aproveite a oferta'
    ImageDraw.Draw(img).text(((W - text_w(t, fo)) / 2, (H - size * 1.15) / 2), t, font=fo, fill=(255, 255, 255, 255))
    offer = os.path.join(workdir, 'offer.png')
    img.save(offer)

    # CTA dos últimos 4 s
    size = 52
    fc = font(size)
    runs = [('Link do app Mamãe Nutre na Bio ', 't'), ('👆', 'e')]
    total = sum(int(size * 1.25) if k == 'e' else text_w(t, fc) for t, k in runs)
    W, H = int(total) + 90, int(size * 2.2)
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(img).rounded_rectangle((0, 0, W - 1, H - 1), radius=H // 2, fill=(60, 40, 30, 215))
    draw_runs(img, runs, fc, size, 45, (H - size * 1.15) / 2, (255, 255, 255, 255))
    cta = os.path.join(workdir, 'cta.png')
    img.save(cta)
    return cover, offer, cta


def run(cmd):
    subprocess.run(cmd, check=True)


def main():
    src, out = sys.argv[1], sys.argv[2]
    with tempfile.TemporaryDirectory() as w:
        cover, offer, cta = make_images(w)
        main_mp4 = os.path.join(w, 'main.mp4')
        cover_mp4 = os.path.join(w, 'cover_seg.mp4')
        fg = (
            "[0:v]trim=0:{a},setpts=PTS-STARTPTS[a];[0:v]trim=start={b},setpts=PTS-STARTPTS[b];"
            "[a][b]concat=n=2:v=1:a=0[v0];"
            "[0:a]atrim=0:{a},asetpts=PTS-STARTPTS[aa];[0:a]atrim=start={b},asetpts=PTS-STARTPTS[ab];"
            "[aa][ab]concat=n=2:v=0:a=1[a0];"
            "[v0]split=2[bgs][fgs];"
            "[bgs]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=25:3,eq=brightness=-0.05[bg];"
            "[fgs]scale=1080:-2,setsar=1[fg];"
            "[bg][fg]overlay=(W-w)/2:(H-h)/2[v1];"
            "[v1][1:v]overlay=(W-w)/2:(H-h)/2:enable='gte(t,{cta})'[v2];"
            "[v2][2:v]overlay=(W-w)/2:1450:enable='gte(t,{offer})'[v3]"
        ).format(a=CUT_FROM, b=CUT_TO, cta=CTA_AT, offer=OFFER_AT)
        run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-loop', '1', '-i', cta, '-loop', '1', '-i', offer,
             '-filter_complex', fg, '-map', '[v3]', '-map', '[a0]', '-t', str(MAIN_LEN), '-r', '30',
             '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p',
             '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', '-movflags', '+faststart', main_mp4])
        run(['ffmpeg', '-y', '-v', 'error', '-loop', '1', '-i', cover, '-f', 'lavfi', '-i',
             'anullsrc=r=48000:cl=stereo', '-t', str(CAPA_SEG),
             '-vf', 'scale=1080:1920,setsar=1,fps=30,format=yuv420p', '-c:v', 'libx264', '-crf', '20',
             '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2',
             '-shortest', cover_mp4])
        run(['ffmpeg', '-y', '-v', 'error', '-i', cover_mp4, '-i', main_mp4, '-filter_complex',
             '[0:v]setsar=1[c];[1:v]setsar=1[m];[c][0:a][m][1:a]concat=n=2:v=1:a=1[v][a]',
             '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p',
             '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out])
    print('ok', out)


if __name__ == '__main__':
    main()
