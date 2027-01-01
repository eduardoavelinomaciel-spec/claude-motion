"""Sound for the single-shot humour Reels: a quiet bed of water, drops or cream; the trending music goes on in the app.

    HUMOR_ID=2026-12-29 python3 -m sfx sfx/cues/caraderica_humor.py
"""

import math
import os

from sfx.samples import load as _load
from sfx.synth import SR, bandnoise, chime

ID = os.environ["HUMOR_ID"]
TIMELINE = "timelines/caraderica-humor.json"
OUT = f"public/caraderica-humor-{ID}.wav"
TARGET_LUFS = -24.0  # baixo de propósito: a música entra no app

V = os.path.abspath("public/audio/vidiq") + "/"


def rub(dur, fc=1300):
    n = int(dur * SR)
    s = bandnoise(n, lambda k: fc * (0.7 + 0.5 * math.sin(math.pi * k / n)), q=0.7)
    return [x * math.sin(math.pi * k / n) ** 1.5 for k, x in enumerate(s)]


def score(mix, tl):
    kind = next(v["sound"] for v in tl["videos"] if v["id"] == ID)
    d = tl["duration"]
    if kind == "agua":
        mix.put(0, _load(V + "pour.wav", 0.5, 5.2, fade_in=0.2, fade_out=1.0), 0.4)
        mix.put(d * 0.55, _load(V + "splash2.wav"), 0.25, 0.1)
        mix.put(d * 0.8, _load(V + "drops.wav"), 0.3, 0.2)
    elif kind == "gota":
        for k in (0.06, 0.24, 0.45, 0.66, 0.86):
            mix.put(d * k, _load(V + "drop.wav"), 0.4, 0.1)
    elif kind == "festa":  # taças e brilho de longe, com a festa já no fim
        mix.put(0.25, _load(V + "clink.wav"), 0.35, -0.2)
        mix.put(d * 0.3, chime([1046.5, 1318.5], dur=1.4, tau=0.5), 0.08, 0.3)
        mix.put(d * 0.52, _load(V + "clink.wav"), 0.18, 0.3)
        mix.put(d * 0.74, chime([880.0, 1174.7], dur=1.4, tau=0.5), 0.07, -0.3)
    else:
        t, i = 0.2, 0
        while t < d - 1.0:
            mix.put(t, rub(0.8), 0.2, 0.2 - (i % 3) * 0.2)
            t, i = t + 0.95, i + 1
