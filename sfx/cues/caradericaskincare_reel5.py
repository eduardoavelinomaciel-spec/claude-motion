"""Sound for Reel 5 "Isso ou Aquilo: rotina": effects only, no music, every time from the timeline.

    python3 -m sfx sfx/cues/caradericaskincare_reel5.py
"""

import random

from sfx.samples import load_stereo as load
from sfx.synth import blip, chime, pop, whoosh

TIMELINE = "timelines/caradericaskincare-reel5-isso-ou-aquilo.json"
OUT = "public/caradericaskincare-reel5-isso-ou-aquilo.wav"
TARGET_LUFS = -14.0

A = "public/audio/mixkit/"
F_MAJ = [698.46, 880.0, 1046.5, 1396.9]


def mono(path, *args, **kw):
    left, right = load(path, *args, **kw)
    return [(a + b) * 0.5 for a, b in zip(left, right)]


def score(mix, tl):
    hook, pairs, cta, end = tl["hook"], tl["pairs"], tl["cta"], tl["end"]
    put = mix.put
    random.seed(17)
    drop = mono(A + "sfx-water-bubble-1317.mp3", 0, 0.24, fade_out=0.05)
    clink = mono(A + "sfx-glasses-clinking-2836.mp3", 0, 0.56, fade_out=0.1)
    check = mono(A + "sfx-modern-click-box-check-1120.mp3")

    for t in tl["ripples"]:
        if t >= 0:
            put(t, drop, 0.36, random.uniform(-0.15, 0.15))

    # gancho
    put(hook["title"], whoosh(0.7, 300, 1600, peak=0.3), 0.10)
    put(hook["sub"], whoosh(0.35, 700, 2600, peak=0.4), 0.08)
    put(hook["exit"] - 0.1, whoosh(0.8, 2600, 500, peak=0.4), 0.16)

    # pares: "ou" pousa, 1 e 2 entram de lados opostos, texto final
    for i, p in enumerate(pairs):
        put(p["enter"] + 0.05, whoosh(0.3, 800, 2800, peak=0.4), 0.07)
        put(p["enter"] + 0.1, pop(700 + i * 60, 420), 0.15)
        for j in range(2):
            pan = -0.3 + j * 0.6
            put(p["options"] + j * 0.22, pop(800 + j * 220, 420), 0.17, pan)
            put(p["options"] + j * 0.22 + 0.02, blip(F_MAJ[(i + j) % 4], dur=0.3, tau=0.09), 0.08, pan)
        put(p["final_at"], whoosh(0.3, 600, 2400, peak=0.4), 0.07)
        put(p["final_at"] + 0.1, chime(F_MAJ[i:i + 2], dur=1.0, tau=0.4), 0.07, 0.2)
        put(p["exit"], whoosh(0.35, 2400, 700, peak=0.4), 0.10)

    # pedido: 1 e 2 saltam
    put(cta["enter"], whoosh(0.4, 500, 2600, peak=0.5), 0.1)
    for i in range(2):
        put(cta["chips"] + i * 0.18, pop(900 + i * 200, 500), 0.18, -0.3 + i * 0.6)
    put(cta["chips"] + 0.7, check, 0.3, 0.3)

    # final
    put(end["iris"], whoosh(0.9, 300, 3000, peak=0.7, q=0.7), 0.20)
    put(end["logo"] + 0.1, clink, 0.34)
    put(end["logo"] + 0.15, chime(F_MAJ, dur=2.0, tau=0.8), 0.10)
