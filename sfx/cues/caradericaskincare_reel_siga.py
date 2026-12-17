"""Sound for CaraDeRicaReelSiga: effects only, no music. Every time comes from the timeline.

    python3 -m sfx sfx/cues/caradericaskincare_reel_siga.py
"""

import random

from sfx.samples import load_stereo as load
from sfx.synth import blip, chime, pop, scratch, whoosh

TIMELINE = "timelines/caradericaskincare-reel-siga.json"
OUT = "public/caradericaskincare-reel-siga.wav"
TARGET_LUFS = -14.0

A = "public/audio/mixkit/"
F_MAJ = [698.46, 880.0, 1046.5, 1396.9]


def mono(path, *args, **kw):
    left, right = load(path, *args, **kw)
    return [(a + b) * 0.5 for a, b in zip(left, right)]


def score(mix, tl):
    hook, items, week, follow, end = tl["hook"], tl["items"], tl["week"], tl["follow"], tl["end"]
    put = mix.put
    random.seed(7)
    drop = mono(A + "sfx-water-bubble-1317.mp3", 0, 0.24, fade_out=0.05)
    check = mono(A + "sfx-modern-click-box-check-1120.mp3")
    sparkle = mono(A + "sfx-magic-sparkle-touch-3083.mp3", 0, 1.4, fade_out=0.5)
    clink = mono(A + "sfx-glasses-clinking-2836.mp3", 0, 0.56, fade_out=0.1)

    for t in tl["ripples"]:
        if t >= 0:
            put(t, drop, 0.42, random.uniform(-0.15, 0.15))

    # gancho
    put(hook["title"], whoosh(0.7, 300, 1600, peak=0.3), 0.10)
    put(hook["underline"], scratch(0.6), 0.16, 0.2)
    put(hook["sub"], whoosh(0.35, 700, 2600, peak=0.4), 0.08)
    put(hook["exit"] - 0.1, whoosh(0.8, 2600, 500, peak=0.4), 0.16)

    # "se você...": cada frase entra, ganha o visto
    for i, e in enumerate(items):
        pan = -0.2 + i * 0.2
        put(e["enter"] - 0.1, whoosh(0.5, 400, 2000, peak=0.6), 0.10, pan)
        put(e["enter"], pop(700 + i * 110, 420), 0.16, pan)
        put(e["line"] + 0.1, whoosh(0.3, 800, 2800, peak=0.4), 0.06, pan)
        put(e["check"], check, 0.40, 0.45)
        put(e["check"] + 0.1, blip(F_MAJ[i], dur=0.4, tau=0.12), 0.09, 0.3)
        put(e["exit"], whoosh(0.35, 2400, 700, peak=0.4), 0.10, pan)

    # toda semana: título e etiquetas
    put(week["enter"], whoosh(0.45, 500, 2400, peak=0.5), 0.12)
    for i, t in enumerate(week["chips"]):
        put(t, pop(900 + i * 140, 450 + i * 60), 0.2, -0.3 + i * 0.2)
        put(t + 0.02, blip(F_MAJ[i], dur=0.35, tau=0.1), 0.08, -0.3 + i * 0.2)
    put(week["exit"], whoosh(0.35, 2400, 700, peak=0.4), 0.10)

    # seguir: botão entra, toque, vira "Seguindo"
    put(follow["enter"], pop(600, 300, dur=0.2), 0.24)
    put(follow["tap"], check, 0.45)
    put(follow["tap"] + 0.08, sparkle, 0.30, 0.25)
    put(follow["text"], whoosh(0.3, 700, 2600, peak=0.4), 0.08)

    # final
    put(end["iris"], whoosh(0.9, 300, 3000, peak=0.7, q=0.7), 0.20)
    put(end["logo"] + 0.1, clink, 0.34)
    put(end["logo"] + 0.15, chime(F_MAJ, dur=2.4, tau=0.9), 0.10)
