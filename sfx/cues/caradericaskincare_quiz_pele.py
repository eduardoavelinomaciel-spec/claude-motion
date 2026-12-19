"""Sound for Reel 4 "Quiz: qual é o seu tipo de pele?": effects only, no music, every time from the timeline.

    python3 -m sfx sfx/cues/caradericaskincare_quiz_pele.py
"""

import random

from sfx.samples import load_stereo as load
from sfx.synth import blip, chime, pop, scratch, whoosh

TIMELINE = "timelines/caradericaskincare-quiz-pele.json"
OUT = "public/caradericaskincare-quiz-pele.wav"
TARGET_LUFS = -14.0

A = "public/audio/mixkit/"
F_MAJ = [698.46, 880.0, 1046.5, 1396.9]


def mono(path, *args, **kw):
    left, right = load(path, *args, **kw)
    return [(a + b) * 0.5 for a, b in zip(left, right)]


def score(mix, tl):
    hook, q, results, note, cta, end = tl["hook"], tl["question"], tl["results"], tl["note"], tl["cta"], tl["end"]
    put = mix.put
    random.seed(15)
    drop = mono(A + "sfx-water-bubble-1317.mp3", 0, 0.24, fade_out=0.05)
    sparkle = mono(A + "sfx-magic-sparkle-touch-3083.mp3", 0, 1.4, fade_out=0.5)
    clink = mono(A + "sfx-glasses-clinking-2836.mp3", 0, 0.56, fade_out=0.1)
    check = mono(A + "sfx-modern-click-box-check-1120.mp3")

    for t in tl["ripples"]:
        if t >= 0:
            put(t, drop, 0.36, random.uniform(-0.15, 0.15))

    # gancho
    put(hook["title"], whoosh(0.7, 300, 1600, peak=0.3), 0.10)
    put(hook["underline"], scratch(0.6), 0.16, 0.2)
    put(hook["sub"], whoosh(0.35, 700, 2600, peak=0.4), 0.08)
    put(hook["exit"] - 0.1, whoosh(0.8, 2600, 500, peak=0.4), 0.16)

    # pergunta, 3 respostas, contagem
    put(q["enter"] + 0.1, whoosh(0.3, 800, 2800, peak=0.4), 0.07)
    for i in range(3):
        pan = -0.3 + i * 0.3
        put(q["options"] + i * 0.22, pop(800 + i * 140, 420), 0.17, pan)
        put(q["options"] + i * 0.22 + 0.02, blip(F_MAJ[i], dur=0.3, tau=0.09), 0.08, pan)
    step = (q["reveal"] - q["count"]) / 3
    for k in range(3):
        put(q["count"] + k * step, blip(523.25 - k * 65.4, dur=0.25, tau=0.07), 0.13)
        put(q["count"] + k * step, pop(1100, 700, dur=0.06), 0.08)
    put(q["reveal"], pop(1046.5, 523.25, dur=0.15), 0.2)
    put(q["exit"], whoosh(0.35, 2400, 700, peak=0.4), 0.10)

    # resultados
    for i, r in enumerate(results):
        pan = -0.2 + i * 0.2
        put(r["enter"] - 0.1, whoosh(0.5, 400, 2000, peak=0.6), 0.10, pan)
        put(r["enter"], pop(700 + i * 110, 420), 0.18, pan)
        put(r["enter"] + 0.25, chime(F_MAJ[i:i + 2], dur=1.0, tau=0.4), 0.08, 0.2)
        put(r["enter"] + 0.35, whoosh(0.3, 800, 2600, peak=0.4), 0.06)
        put(r["enter"] + 0.45, sparkle if r["letter"] != "B" else scratch(0.4), 0.2, 0.3)
        put(r["exit"], whoosh(0.35, 2400, 700, peak=0.4), 0.10, pan)

    # aviso
    put(note["enter"], pop(600, 380, dur=0.12), 0.18)
    put(note["enter"] + 0.15, whoosh(0.4, 600, 2200, peak=0.4), 0.07)
    put(note["exit"], whoosh(0.35, 2400, 700, peak=0.4), 0.10)

    # pedido: A, B, C saltam
    put(cta["enter"], whoosh(0.4, 500, 2600, peak=0.5), 0.1)
    for i in range(3):
        put(cta["chips"] + i * 0.18, pop(900 + i * 140, 500), 0.18, -0.3 + i * 0.3)
    put(cta["chips"] + 0.7, check, 0.3, 0.3)

    # final
    put(end["iris"], whoosh(0.9, 300, 3000, peak=0.7, q=0.7), 0.20)
    put(end["logo"] + 0.1, clink, 0.34)
    put(end["logo"] + 0.15, chime(F_MAJ, dur=2.0, tau=0.8), 0.10)
