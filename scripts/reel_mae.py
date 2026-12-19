"""Reels 'mãe real' do @brotinhodemae: capa ilustrada, corte, 9:16, textos e card final.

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
GREEN = (78, 120, 80, 255)   # sageDark do tema (src/brotinho/theme.ts)
BROWN = (91, 58, 44, 255)    # brown do tema
CREAM = (255, 248, 242, 255)  # cream do tema
PEACH = (250, 215, 195, 255)  # bg do tema

# Tempos (segundos do arquivo original, MOV 1112x624 com rotação)
CUT_FROM, CUT_TO = 13.5, 16.5   # corte do áudio antigo ("Mama Mais")
MAIN_TO = 42.15                 # fim da última palavra da mãe (silêncio depois)
MAIN_LEN = MAIN_TO - (CUT_TO - CUT_FROM)  # 39.15 s depois do corte
OFFER_AT = 37.4                 # 'aproveite a oferta' cobre a legenda original
CAPA_SEG = 0.5                  # capa ilustrada inicial
CARD_SEG = 1.5                  # card final
FADE = 0.3                      # transição suave entre o vídeo e o card

# Enquadramento da capa: zoom de 5% e subida de 40 px (preenche 1080x1920 sem sobras)
COVER_ZOOM_W, COVER_ZOOM_H = 1134, 2016   # 1080x1920 * 1.05
COVER_X, COVER_Y = 27, 88                 # recorte: centro horizontal e 40 px acima do centro


def font(size):
    f = ImageFont.truetype(FONT, size)
    f.set_variation_by_axes([WEIGHT, 100])  # eixos da Fredoka: Weight, Width
    return f


def text_w(t, f):
    return f.getlength(t)


def runs_w(runs, f, size):
    return sum(int(size * 1.25) if k == 'e' else text_w(t, f) for t, k in runs)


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
    base = base.resize((COVER_ZOOM_W, COVER_ZOOM_H), Image.LANCZOS)
    base = base.crop((COVER_X, COVER_Y, COVER_X + 1080, COVER_Y + 1920))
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

    # card final (1,5 s): ilustração da mesma personagem, painel creme, texto centralizado
    card = Image.open(COVER_BASE).convert('RGBA')
    card = card.resize((COVER_ZOOM_W, COVER_ZOOM_H), Image.LANCZOS)
    card = card.crop((COVER_X, COVER_Y, COVER_X + 1080, COVER_Y + 1920))
    card.alpha_composite(Image.new('RGBA', (1080, 540), PEACH), (0, 250))  # cobre o título antigo inteiro
    cd = ImageDraw.Draw(card)
    cd.rounded_rectangle((70, 290, 1010, 740), radius=60, fill=CREAM)
    fs = 58
    ff = font(fs)
    lines = [
        ([('Quer aumentar sua produção', 't')], GREEN),
        ([('em 4 dias? ', 't'), ('🥛', 'e')], GREEN),
        ([('Acesse o app Mamãe Nutre', 't')], BROWN),
        ([('pelo link na Bio ', 't'), ('👆', 'e')], BROWN),
    ]
    y = 368
    for i, (runs, color) in enumerate(lines):
        x = 540 - runs_w(runs, ff, fs) / 2
        draw_runs(card, runs, ff, fs, x, y, color)
        y += 84 + (22 if i == 1 else 0)  # respiro entre a pergunta e o convite
    card_png = os.path.join(workdir, 'card.png')
    card.convert('RGB').save(card_png)
    return cover, offer, card_png


def run(cmd):
    subprocess.run(cmd, check=True)


def main():
    src, out = sys.argv[1], sys.argv[2]
    with tempfile.TemporaryDirectory() as w:
        cover, offer, card = make_images(w)
        main_mp4 = os.path.join(w, 'main.mp4')
        cover_seg = os.path.join(w, 'cover_seg.mp4')
        card_seg = os.path.join(w, 'card_seg.mp4')
        body = os.path.join(w, 'body.mp4')
        enc = ['-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p',
               '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2']

        # 1) corpo: corte, 9:16 com fundo desfocado e texto da oferta (sem CTA antigo, sem frase do topo)
        fg = (
            "[0:v]trim=0:{a},setpts=PTS-STARTPTS[a];[0:v]trim=start={b}:end={c},setpts=PTS-STARTPTS[b];"
            "[a][b]concat=n=2:v=1:a=0[v0];"
            "[0:a]atrim=0:{a},asetpts=PTS-STARTPTS[aa];[0:a]atrim=start={b}:end={c},asetpts=PTS-STARTPTS[ab];"
            "[aa][ab]concat=n=2:v=0:a=1[a0];"
            "[v0]split=2[bgs][fgs];"
            "[bgs]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=25:3,eq=brightness=-0.05[bg];"
            "[fgs]scale=1080:-2,setsar=1[fg];"
            "[bg][fg]overlay=(W-w)/2:(H-h)/2[v1];"
            "[v1][1:v]overlay=(W-w)/2:1450:enable='gte(t,{offer})'[v2]"
        ).format(a=CUT_FROM, b=CUT_TO, c=MAIN_TO, offer=OFFER_AT)
        run(['ffmpeg', '-y', '-v', 'error', '-i', src, '-loop', '1', '-i', offer,
             '-filter_complex', fg, '-map', '[v2]', '-map', '[a0]', '-t', str(MAIN_LEN), '-r', '30'] + enc +
            ['-movflags', '+faststart', main_mp4])

        # 2) card final de 1,5 s (imagem fixa + silêncio)
        run(['ffmpeg', '-y', '-v', 'error', '-loop', '1', '-i', card, '-f', 'lavfi', '-i',
             'anullsrc=r=48000:cl=stereo', '-t', str(CARD_SEG),
             '-vf', 'scale=1080:1920,setsar=1,fps=30,format=yuv420p'] + enc + ['-shortest', card_seg])

        # 3) transição de 0,3 s sem tela preta (cruzamento vídeo e áudio)
        off = MAIN_LEN - FADE
        run(['ffmpeg', '-y', '-v', 'error', '-i', main_mp4, '-i', card_seg, '-filter_complex',
             f"[0:v][1:v]xfade=transition=fade:duration={FADE}:offset={off:.3f}[v];"
             f"[0:a][1:a]acrossfade=d={FADE}[a]",
             '-map', '[v]', '-map', '[a]'] + enc + [body])

        # 4) capa ilustrada de 0,5 s na frente
        run(['ffmpeg', '-y', '-v', 'error', '-loop', '1', '-i', cover, '-f', 'lavfi', '-i',
             'anullsrc=r=48000:cl=stereo', '-t', str(CAPA_SEG),
             '-vf', 'scale=1080:1920,setsar=1,fps=30,format=yuv420p'] + enc + ['-shortest', cover_seg])

        # 5) junta capa + corpo
        run(['ffmpeg', '-y', '-v', 'error', '-i', cover_seg, '-i', body, '-filter_complex',
             '[0:v]setsar=1[c];[1:v]setsar=1[m];[c][0:a][m][1:a]concat=n=2:v=1:a=1[v][a]',
             '-map', '[v]', '-map', '[a]'] + enc + ['-movflags', '+faststart', out])
    print('ok', out)


if __name__ == '__main__':
    main()
