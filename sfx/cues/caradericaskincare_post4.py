"""Sound for Post 4 "Antes e depois da sua rotina": effects only, no music. Times from the timelines.

    python3 -m sfx sfx/cues/caradericaskincare_post4.py                       # capa do carrossel (3 s)
    python3 -m sfx sfx/cues/caradericaskincare_post4.py --timeline timelines/caradericaskincare-post4-reel.json \
        --out public/caradericaskincare-post4-reel.wav                         # versão Reel (22 s)
"""

from sfx.samples import load_stereo as load
from sfx.synth import blip, chime, click, pop, scratch, whoosh

TIMELINE = "timelines/caradericaskincare-post4-capa.json"
OUT = "public/caradericaskincare-post4-capa.wav"
TARGET_LUFS = -14.0

A = "public/audio/mixkit/"
F_MAJ = [698.46, 880.0, 1046.5, 1396.9]
CAPA = "timelines/caradericaskincare-post4-capa.json"


def mono(path, *args, **kw):
    left, right = load(path, *args, **kw)
    return [(a + b) * 0.5 for a, b in zip(left, right)]


def cover(mix, c, at=0.0):
    put = mix.put
    clink = mono(A + "sfx-glasses-clinking-2836.mp3", 0, 0.3, fade_out=0.08)
    drop = mono(A + "sfx-water-bubble-1317.mp3", 0, 0.24, fade_out=0.05)
    put(at, whoosh(0.6, 300, 1400, peak=0.3), 0.08)
    put(at + c["out"][0], whoosh(0.6, 2200, 500, peak=0.3), 0.07)
    for k, t in enumerate(c["land"]):
        pan = -0.45 + 0.3 * k
        put(at + t - 0.03, clink, 0.16, pan)
        put(at + c["numbers"][k], blip(F_MAJ[k], dur=0.35, tau=0.1), 0.08, pan)
    put(at + c["land"][-1], drop, 0.35)
    put(at + c["underline"], scratch(0.5), 0.12, 0.2)
    put(at + c["sparkle"], pop(1568.0, 1046.5), 0.2, 0.5)
    put(at + c["sparkle"] + 0.05, chime(F_MAJ[:3], dur=1.3, tau=0.5), 0.12, 0.3)


def reel(mix, tl):
    import json

    put = mix.put
    with open(CAPA) as f:
        cover(mix, json.load(f))
    check = mono(A + "sfx-modern-click-box-check-1120.mp3")
    sparkle = mono(A + "sfx-magic-sparkle-touch-3083.mp3", 0, 1.4, fade_out=0.5)
    s, e, b = tl["starts"], tl["enter"], tl["beats"]
    for i, t0 in enumerate(s[1:], start=2):
        put(t0 - tl["exit"], whoosh(0.4, 2400, 700, peak=0.4), 0.08)
        put(t0 + e["big"], whoosh(0.45, 500, 2200, peak=0.5), 0.09)
    for k, t in enumerate(b["2"]["drop"]):
        put(s[1] + t + 0.3, click(900 + 60 * k, 0.05), 0.10, -0.4 + 0.11 * k)
    for k, t in enumerate(b["3"]["ask"]):
        put(s[2] + t, pop(600 + 120 * k, 900 + 120 * k), 0.16, -0.3 + 0.3 * k)
    put(s[3] + b["4"]["dim"], whoosh(0.5, 1800, 500, peak=0.4), 0.07)
    for k, t in enumerate(b["4"]["keep"]):
        put(s[3] + t, check, 0.30, -0.3 + 0.2 * k)
        put(s[3] + t + 0.05, blip(F_MAJ[k], dur=0.35, tau=0.1), 0.07)
    for k, t in enumerate(b["5"]["steps"]):
        put(s[4] + t, pop(700 + 110 * k, 420), 0.16, -0.3 + 0.2 * k)
    for k, t in enumerate(b["6"]["days"]):
        put(s[5] + t + 0.1, check, 0.22, -0.45 + 0.15 * k)
    put(s[6] + b["7"]["cta"], pop(600, 300, dur=0.2), 0.24)
    put(s[6] + b["7"]["cta"] + 0.08, sparkle, 0.28, 0.25)
    put(s[6] + b["7"]["cta"] + 0.15, chime(F_MAJ, dur=2.4, tau=0.9), 0.10)


def score(mix, tl):
    if "starts" in tl:
        reel(mix, tl)
    else:
        cover(mix, tl)
