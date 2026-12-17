"""Sound for CaraDeRicaReel2 "POV: a ordem certa da rotina": effects only, no music.
Every time comes from the timeline.

    python3 -m sfx sfx/cues/caradericaskincare_reel2.py
"""

import random

from sfx.samples import load_stereo as load
from sfx.synth import blip, chime, pop, scratch, whoosh

TIMELINE = "timelines/caradericaskincare-reel2.json"
OUT = "public/caradericaskincare-reel2.wav"
TARGET_LUFS = -14.0

A = "public/audio/mixkit/"
F_MAJ = [698.46, 880.0, 1046.5, 1396.9]


def mono(path, *args, **kw):
    left, right = load(path, *args, **kw)
    return [(a + b) * 0.5 for a, b in zip(left, right)]


def score(mix, tl):
    hook, morning, night, rule, end = tl["hook"], tl["morning"], tl["night"], tl["rule"], tl["end"]
    put = mix.put
    random.seed(2)
    drop = mono(A + "sfx-water-bubble-1317.mp3", 0, 0.24, fade_out=0.05)
    sparkle = mono(A + "sfx-magic-sparkle-touch-3083.mp3", 0, 1.4, fade_out=0.5)
    bell = mono(A + "sfx-relaxing-bell-chime-3109.mp3", 0, 1.8, fade_out=0.6)
    glow = mono(A + "sfx-sparkling-fairy-glow-870.mp3", 0, 1.4, fade_out=0.5)
    liquid = mono(A + "sfx-liquid-bubble-3000.mp3", 0, 0.42, fade_out=0.08)
    clink = mono(A + "sfx-glasses-clinking-2836.mp3", 0, 0.56, fade_out=0.1)

    for t in tl["ripples"]:
        if t >= 0:
            put(t, drop, 0.38, random.uniform(-0.15, 0.15))

    # gancho
    put(hook["pov"], whoosh(0.7, 300, 1600, peak=0.3), 0.10)
    put(hook["underline"], scratch(0.6), 0.16, 0.2)
    put(hook["exit"] - 0.1, whoosh(0.8, 2600, 500, peak=0.4), 0.16)

    # manhã: o sol sobe com brilho; cartões entram
    put(morning["enter"] + 0.1, sparkle, 0.24, -0.1)
    for i, t in enumerate(morning["cards"]):
        pan = 0.1 + i * 0.1
        put(t - 0.08, whoosh(0.4, 500, 2200, peak=0.6), 0.08, pan)
        put(t + 0.05, pop(800 + i * 120, 480), 0.18, pan)
        put(t + 0.05, blip(F_MAJ[i], dur=0.35, tau=0.1), 0.08, pan)
    put(morning["exit"], whoosh(0.5, 2400, 400, peak=0.4), 0.14, -0.2)

    # noite: sino quando a lua nasce
    put(night["enter"] + 0.25, bell, 0.22, 0.1)
    for i, t in enumerate(night["cards"]):
        pan = 0.1 + i * 0.1
        put(t - 0.08, whoosh(0.4, 400, 1800, peak=0.6), 0.08, pan)
        put(t + 0.05, pop(600 + i * 100, 360), 0.18, pan)
        put(t + 0.05, blip(F_MAJ[i] / 2, dur=0.4, tau=0.12), 0.08, pan)
    put(night["exit"], whoosh(0.5, 2400, 400, peak=0.4), 0.14, -0.2)

    # regra de ouro: frasco sobe, enche de dourado
    put(rule["enter"], whoosh(0.5, 300, 1800, peak=0.7), 0.10)
    put(rule["text"], whoosh(0.3, 700, 2600, peak=0.4), 0.07)
    put(rule["bottle"], liquid, 0.30)
    put(rule["bottle"] + 0.15, glow, 0.22, 0.2)

    # final
    put(end["iris"], whoosh(0.9, 300, 3000, peak=0.7, q=0.7), 0.18)
    put(end["text"], whoosh(0.3, 700, 2600, peak=0.4), 0.07)
    put(end["tag"], pop(1046.5, 523.25, dur=0.2), 0.26, 0.2)
    put(end["logo"] + 0.05, clink, 0.32)
    put(end["logo"] + 0.1, chime(F_MAJ, dur=0.9, tau=0.5), 0.09)
