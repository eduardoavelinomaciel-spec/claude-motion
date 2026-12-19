"""Sound for Post 5 "O verão começa em 21/12": effects only, no music. Times from the timelines.

    python3 -m sfx sfx/cues/caradericaskincare_post5.py                       # capa do carrossel (3 s)
    python3 -m sfx sfx/cues/caradericaskincare_post5.py --timeline timelines/caradericaskincare-post5-reel.json \
        --out public/caradericaskincare-post5-reel.wav                         # Reel "3 sinais" (15 s)
"""

import json

from sfx.samples import load_stereo as load
from sfx.synth import blip, chime, click, pop, whoosh

TIMELINE = "timelines/caradericaskincare-post5-capa.json"
OUT = "public/caradericaskincare-post5-capa.wav"
TARGET_LUFS = -14.0

A = "public/audio/mixkit/"
F_MAJ = [698.46, 880.0, 1046.5, 1396.9]


def mono(path, *args, **kw):
    left, right = load(path, *args, **kw)
    return [(a + b) * 0.5 for a, b in zip(left, right)]


def cover(mix, c, at=0.0):
    put = mix.put
    sparkle = mono(A + "sfx-magic-sparkle-touch-3083.mp3", 0, 1.2, fade_out=0.4)
    put(at + c["rise"][0], whoosh(0.8, 250, 1600, peak=0.3), 0.10)
    put(at + c["rays"][0], whoosh(0.7, 600, 2400, peak=0.3), 0.08)
    put(at + c["date"], pop(900, 600, dur=0.2), 0.22, 0.3)
    put(at + c["date"] + 0.05, blip(F_MAJ[2], dur=0.35, tau=0.1), 0.08, 0.3)
    put(at + c["underline"], whoosh(0.5, 900, 1900, peak=0.3), 0.08, 0.2)
    put(at + c["sparkle"], sparkle, 0.26, -0.3)
    put(at + c["sparkle"] + 0.05, chime(F_MAJ[:3], dur=1.3, tau=0.5), 0.12, 0.2)


def reel(mix, tl):
    put = mix.put
    s, e, b = tl["starts"], tl["enter"], tl["beats"]
    sparkle = mono(A + "sfx-magic-sparkle-touch-3083.mp3", 0, 1.2, fade_out=0.4)
    bubble = mono(A + "sfx-water-bubble-1317.mp3", 0, 0.24, fade_out=0.05)
    for i, t0 in enumerate(s):
        if i:
            put(t0 - tl["exit"], whoosh(0.4, 2400, 700, peak=0.4), 0.08)
        put(t0 + e["big"], whoosh(0.45, 500, 2200, peak=0.5), 0.09)
    put(s[0] + b["1"]["sun"], whoosh(0.7, 500, 2200, peak=0.3), 0.09)
    put(s[0] + b["1"]["sun"] + 0.35, sparkle, 0.24, 0.2)
    for k, t in enumerate(b["2"]["glint"]):
        put(s[1] + t, blip(F_MAJ[k], dur=0.35, tau=0.1), 0.09, -0.3 + 0.3 * k)
        put(s[1] + t, pop(1200 + 150 * k, 800), 0.10, -0.3 + 0.3 * k)
    for k, t in enumerate(b["3"]["heat"]):
        put(s[2] + t, bubble, 0.22, -0.3 + 0.3 * k)
    put(s[3] + b["4"]["flush"], pop(500, 300, dur=0.22), 0.20)
    put(s[3] + b["4"]["note"], click(900, 0.05), 0.12)
    for k, t in enumerate(b["5"]["nums"]):
        put(s[4] + t, pop(600 + 120 * k, 900 + 120 * k), 0.16, -0.3 + 0.3 * k)
    put(s[4] + b["5"]["nums"][-1] + 0.25, chime(F_MAJ, dur=2.4, tau=0.9), 0.10)


def score(mix, tl):
    if "starts" in tl:
        reel(mix, tl)
    else:
        cover(mix, tl)
