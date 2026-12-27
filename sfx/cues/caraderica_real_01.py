"""Sound for "Real 1: rotina satisfatória": water, drops and cream only, no music (added in the app).

    python3 -m sfx sfx/cues/caraderica_real_01.py
"""

import math
import os

from sfx.samples import load as _load
from sfx.synth import SR, bandnoise, chime

TIMELINE = "timelines/caraderica-real-01.json"
OUT = "public/caraderica-real-01.wav"
TARGET_LUFS = -18.0  # baixo de propósito: a música entra no app

V = os.path.abspath("public/audio/vidiq") + "/"
M = os.path.abspath("public/audio/mixkit") + "/"


def rub(dur, fc=2600):
    """Mão deslizando na pele: ruído macio que cresce e some."""
    n = int(dur * SR)
    s = bandnoise(n, lambda k: fc * (0.7 + 0.5 * math.sin(math.pi * k / n)), q=0.7)
    return [x * math.sin(math.pi * k / n) ** 1.5 for k, x in enumerate(s)]


def score(mix, tl):
    s = {x["id"]: x["at"] for x in tl["shots"]}
    put = mix.put

    # corte: sopro leve
    for x in tl["shots"][1:]:
        put(x["at"] - 0.12, _load(V + "feather.wav"), 0.10)

    # água nas mãos e no rosto
    put(s["agua"], _load(V + "pour.wav", 1.0, 1.7, fade_out=0.4), 0.55)
    put(s["agua"] + 0.3, _load(V + "splash2.wav"), 0.42, -0.1)
    put(s["agua"] + 0.75, _load(V + "splash.wav"), 0.55, 0.1)
    put(s["limpar"] - 0.1, _load(V + "drops.wav"), 0.20, 0.2)

    # espuma no rosto
    for i in range(3):
        put(s["limpar"] + 0.05 + i * 0.36, rub(0.4, 1500), 0.12, -0.25 + i * 0.25)

    # conta-gotas
    put(s["serum"] + 0.02, _load(V + "clink.wav"), 0.14, 0.2)
    put(s["serum"] + 0.68, _load(V + "drop.wav"), 0.50)

    # dedo no creme
    put(s["pote"] + 0.1, _load(M + "sfx-liquid-bubble-3000.mp3", 0, 0.5, fade_out=0.15), 0.28, -0.1)
    put(s["pote"] + 0.4, rub(0.6, 1000), 0.13)

    # espátula riscando a textura
    put(s["textura"], rub(0.9, 1200), 0.16, 0.1)

    # creme no rosto
    for i in range(3):
        put(s["aplicar"] + 0.05 + i * 0.4, rub(0.45, 1300), 0.13, 0.25 - i * 0.2)
    put(s["trancas"] + 0.1, rub(0.7, 1300), 0.10)

    # fim
    put(tl["end"]["line"], chime([698.46, 880.0, 1046.5], dur=1.6, tau=0.6), 0.06)
    put(tl["end"]["save"], _load(V + "drop.wav"), 0.22, 0.1)
