"""Sound for CaraDeRicaReel1: effects only, no music. Each sound follows something on screen.
Every time comes from the timeline.

    python3 -m sfx sfx/cues/caradericaskincare_reel1.py
"""

import math
import random

from sfx.samples import load_stereo as load
from sfx.synth import SR, bandnoise, blip, chime, pop, scratch, whoosh

TIMELINE = "timelines/caradericaskincare-reel1.json"
OUT = "public/caradericaskincare-reel1.wav"
TARGET_LUFS = -14.0

A = "public/audio/mixkit/"
F_MAJ = [698.46, 880.0, 1046.5, 1396.9]


def mono(path, *args, **kw):
    left, right = load(path, *args, **kw)
    return [(a + b) * 0.5 for a, b in zip(left, right)]


def steam(dur):
    """Chiado de vapor: ruído agudo que oscila, para a água quente."""
    n = int(dur * SR)
    x = bandnoise(n, lambda k: 3600 + 600 * math.sin(k / SR * 9), q=0.5)
    return [s * min(1, k / (0.25 * SR), (n - k) / (0.35 * SR)) * (0.7 + 0.3 * math.sin(k / SR * 23)) for k, s in enumerate(x)]


def rub(dur, rate=3.0):
    """Toalha esfregando: ruído médio no ritmo do vai-e-vem do ícone."""
    n = int(dur * SR)
    x = bandnoise(n, lambda k: 1500 + 700 * abs(math.sin(math.pi * rate * k / SR)), q=0.7)
    return [s * abs(math.sin(math.pi * rate * k / SR)) ** 1.5 * min(1, (n - k) / (0.2 * SR)) for k, s in enumerate(x)]


def tap():
    """Batidinha leve com a toalha."""
    n = int(0.09 * SR)
    x = bandnoise(n, lambda k: 700, q=0.9)
    return [s * math.exp(-k / (0.018 * SR)) for k, s in enumerate(x)]


def score(mix, tl):
    hook, errors, save, end = tl["hook"], tl["errors"], tl["save"], tl["end"]
    put = mix.put
    drop = mono(A + "sfx-water-bubble-1317.mp3", 0, 0.24, fade_out=0.05)
    check = mono(A + "sfx-modern-click-box-check-1120.mp3")
    sparkle = mono(A + "sfx-magic-sparkle-touch-3083.mp3", 0, 1.4, fade_out=0.5)
    liquid = mono(A + "sfx-liquid-bubble-3000.mp3", 0, 0.42, fade_out=0.08)
    clink = mono(A + "sfx-glasses-clinking-2836.mp3", 0, 0.56, fade_out=0.1)

    # gota: cada onda que sai do medalhão
    for i, t in enumerate(tl["ripples"]):
        if t >= 0:
            put(t, drop, 0.42, random.uniform(-0.15, 0.15))

    # gancho: título já na tela, sublinhado desenhado, rótulo
    put(hook["title"], whoosh(0.7, 300, 1600, peak=0.3), 0.10)
    put(hook["underline"], scratch(0.6), 0.16, 0.2)
    put(hook["sub"], whoosh(0.35, 700, 2600, peak=0.4), 0.08)
    put(hook["exit"] - 0.1, whoosh(0.8, 2600, 500, peak=0.4), 0.16)

    e1, e2, e3 = errors
    # erro 1: água quente chiando até virar morna
    put(e1["enter"] + 0.05, steam(e1["fix"] + 0.45 - e1["enter"]), 0.035, -0.1)
    # erro 2: toalha esfregando, depois batidinhas
    put(e2["enter"] + 0.05, rub(e2["fix"] + 0.3 - e2["enter"], rate=3.2), 0.07, 0.1)
    k = 0
    while e2["fix"] + 0.5 + k / 1.4 < e2["exit"]:
        put(e2["fix"] + 0.5 + k / 1.4, tap(), 0.30, 0.25)
        k += 1
    # erro 3: lua; brilhos quando entra a limpeza
    put(e3["enter"] + 0.1, blip(349.23, dur=0.9, tau=0.4), 0.10, -0.2)
    put(e3["fix"] + 0.3, sparkle, 0.28, 0.3)

    for i, e in enumerate(errors):
        pan = -0.2 + i * 0.2
        put(e["enter"] - 0.1, whoosh(0.5, 400, 2000, peak=0.6), 0.10, pan)
        put(e["enter"], pop(700 + i * 110, 420), 0.16, pan)               # numeral do contador
        put(e["line"] + 0.1, whoosh(0.3, 800, 2800, peak=0.4), 0.06, pan)  # texto do erro
        put(e["fix"], scratch(0.5), 0.18, -0.3)                            # risco no erro
        put(e["fix"] + 0.2, pop(900 + i * 90, 600), 0.18, 0.2)             # cartão "Depois"
        put(e["fix"] + 0.35, check, 0.40, 0.45)                            # visto
        put(e["exit"], whoosh(0.35, 2400, 700, peak=0.4), 0.10, pan)

    # salvar: contador entra no marcador, que enche de vinho
    put(save["merge"], whoosh(0.45, 2800, 900, peak=0.7), 0.14)
    put(save["pop"], pop(600, 300, dur=0.2), 0.26)
    put(save["pop"] + 0.12, liquid, 0.30)
    put(save["text"], whoosh(0.3, 700, 2600, peak=0.4), 0.08)

    # final
    put(end["iris"], whoosh(0.9, 300, 3000, peak=0.7, q=0.7), 0.20)
    put(end["logo"] + 0.1, clink, 0.34)
    put(end["logo"] + 0.15, chime(F_MAJ, dur=2.4, tau=0.9), 0.10)
