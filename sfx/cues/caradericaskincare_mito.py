"""Sound for the "Mito ou Verdade" Reels: effects only, no music. Every time comes from the timeline JSON,
so part 2 reuses this file:

    python3 -m sfx sfx/cues/caradericaskincare_mito.py
    python3 -m sfx sfx/cues/caradericaskincare_mito.py --timeline timelines/caradericaskincare-mito-parte2.json --out public/caradericaskincare-mito-parte2.wav
"""

import random

from sfx.samples import load_stereo as load
from sfx.synth import blip, chime, pop, scratch, whoosh

TIMELINE = "timelines/caradericaskincare-mito-parte1.json"
OUT = "public/caradericaskincare-mito-parte1.wav"
TARGET_LUFS = -14.0

A = "public/audio/mixkit/"
F_MAJ = [698.46, 880.0, 1046.5, 1396.9]


def mono(path, *args, **kw):
    left, right = load(path, *args, **kw)
    return [(a + b) * 0.5 for a, b in zip(left, right)]


def score(mix, tl):
    hook, items, sc, end = tl["hook"], tl["items"], tl["score"], tl["end"]
    put = mix.put
    random.seed(4)
    drop = mono(A + "sfx-water-bubble-1317.mp3", 0, 0.24, fade_out=0.05)
    check = mono(A + "sfx-modern-click-box-check-1120.mp3")
    sparkle = mono(A + "sfx-magic-sparkle-touch-3083.mp3", 0, 1.4, fade_out=0.5)
    liquid = mono(A + "sfx-liquid-bubble-3000.mp3", 0, 0.42, fade_out=0.08)
    clink = mono(A + "sfx-glasses-clinking-2836.mp3", 0, 0.56, fade_out=0.1)

    for t in tl["ripples"]:
        if t >= 0:
            put(t, drop, 0.36, random.uniform(-0.15, 0.15))

    # gancho
    put(hook["title"], whoosh(0.7, 300, 1600, peak=0.3), 0.10)
    put(hook["underline"], scratch(0.6), 0.16, 0.2)
    put(hook["sub"], whoosh(0.35, 700, 2600, peak=0.4), 0.08)
    put(hook["exit"] - 0.1, whoosh(0.8, 2600, 500, peak=0.4), 0.16)

    for i, e in enumerate(items):
        pan = -0.2 + i * 0.13
        put(e["enter"] - 0.1, whoosh(0.5, 400, 2000, peak=0.6), 0.10, pan)
        put(e["enter"], pop(700 + i * 110, 420), 0.16, pan)               # pílula do contador
        put(e["enter"] + 0.15, whoosh(0.3, 800, 2800, peak=0.4), 0.06, pan)  # texto da afirmação
        step = (e["reveal"] - e["count"]) / 3
        for k in range(3):                                                 # 3, 2, 1
            put(e["count"] + k * step, blip(523.25 - k * 65.4, dur=0.25, tau=0.07), 0.13)
            put(e["count"] + k * step, pop(1100, 700, dur=0.06), 0.08)
        if e["answer"] == "verdade":
            put(e["reveal"], pop(900, 600), 0.2, 0.2)
            put(e["reveal"] + 0.2, check, 0.42, 0.45)
            put(e["reveal"] + 0.05, chime(F_MAJ[:3], dur=1.2, tau=0.45), 0.10, 0.1)
        else:
            put(e["reveal"], pop(420, 220, dur=0.2), 0.24, 0.2)
            put(e["reveal"] + 0.2, pop(600, 300, dur=0.12), 0.18, 0.45)
            put(e["explain"], scratch(0.5), 0.18, -0.3)                    # risco na afirmação
        if e["icon"] == "drop":
            put(e["explain"] + 0.3, sparkle, 0.24, 0.3)
        elif e["icon"] == "moon":
            put(e["explain"] + 0.3, sparkle, 0.2, 0.3)
        elif e["icon"] == "cloudsun":
            put(e["explain"] + 0.2, whoosh(0.9, 1800, 600, peak=0.5), 0.07, 0.2)
        put(e["exit"], whoosh(0.35, 2400, 700, peak=0.4), 0.10, pan)

    # placar: contador cai no marcador, que enche de vinho
    put(sc["merge"], whoosh(0.45, 2800, 900, peak=0.7), 0.14)
    put(sc["merge"] + 0.3, pop(600, 300, dur=0.2), 0.24)
    put(sc["text"], whoosh(0.3, 700, 2600, peak=0.4), 0.08)
    for i in range(len(items)):
        put(sc["chips"] + i * 0.15, pop(900 + i * 120, 500), 0.14, -0.3 + i * 0.2)
    put(sc["save"], liquid, 0.30)

    # final
    put(end["iris"], whoosh(0.9, 300, 3000, peak=0.7, q=0.7), 0.20)
    put(end["logo"] + 0.1, clink, 0.34)
    put(end["logo"] + 0.15, chime(F_MAJ, dur=2.0, tau=0.8), 0.10)
